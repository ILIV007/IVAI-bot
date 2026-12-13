import { FREE_MODEL_POLICY } from "./config.js";
import { reserveWorkersAiBudget } from "./security.js";
import { withTimeout } from "./ai.js";

const TELEGRAM_FILE_BASE = "https://api.telegram.org/file";
const MAX_MEDIA_BYTES = 8 * 1024 * 1024;
// Voice gets a tighter cap than other media (v3.7.5): transcription spreads
// the audio into a plain number array, which multiplies its memory footprint
// several times over, so large voice messages are refused before download.
const VOICE_MAX_BYTES = 2 * 1024 * 1024;
const NETWORK_TIMEOUT_MS = 15_000;
// Same 25s binding race as the text path (BINDING_TIMEOUT_MS in ai.js): a
// stuck Workers AI call must never hang a media turn.
const AI_BINDING_TIMEOUT_MS = 25_000;

async function fetchWithTimeout(url, init = {}, timeoutMs = NETWORK_TIMEOUT_MS) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...init, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

async function telegramApi(env, method, body) {
  const response = await fetchWithTimeout(`https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/${method}`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body)
  });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok || !payload.ok) throw new Error(`Telegram ${method} failed`);
  return payload.result;
}

export async function downloadTelegramFile(fileId, env, { maxBytes = MAX_MEDIA_BYTES } = {}) {
  if (!env.TELEGRAM_BOT_TOKEN) throw new Error("Telegram token is not configured");
  const metadata = await telegramApi(env, "getFile", { file_id: fileId });
  if (!metadata?.file_path) throw new Error("Telegram file metadata is incomplete");
  if (Number(metadata.file_size || 0) > maxBytes) throw new Error("Media is too large for the free-tier policy");
  const response = await fetchWithTimeout(`${TELEGRAM_FILE_BASE}/bot${env.TELEGRAM_BOT_TOKEN}/${metadata.file_path}`);
  if (!response.ok) throw new Error("Telegram file download failed");
  const bytes = new Uint8Array(await response.arrayBuffer());
  if (bytes.byteLength > maxBytes) throw new Error("Media is too large for the free-tier policy");
  return { bytes, filePath: metadata.file_path, mimeType: response.headers.get("content-type") || "application/octet-stream" };
}

// BYOK ("My API", v3.8.0): the user's own OpenAI-compatible provider for
// voice and vision. A preset without a compatible transcription endpoint
// (DeepSeek, xAI, Gemini) always falls back to our Whisper, and a vision
// refusal ("I can't see images") falls back to our vision — both with the
// same one-line notice the text path shows (fellBackFromByok).
async function runCustomTranscription({ media, languageHint, byokConfig }, env) {
  const baseUrl = String(byokConfig.baseUrl).replace(/\/+$/, "");
  const form = new FormData();
  form.append("file", new File([media.bytes], "voice.ogg", { type: "audio/ogg" }));
  form.append("model", byokConfig.transcriptionModel);
  if (languageHint) form.append("language", languageHint);
  const response = await fetchWithTimeout(`${baseUrl}/audio/transcriptions`, {
    method: "POST",
    headers: { authorization: `Bearer ${byokConfig.apiKey}` },
    body: form
  });
  if (!response.ok) throw new Error(`Custom API failed: ${response.status}`);
  const payload = await response.json();
  const text = payload?.text;
  if (!String(text || "").trim()) throw new Error("Custom API returned an empty transcription");
  return { text: String(text).trim(), provider: "byok", model: byokConfig.transcriptionModel };
}

const VISION_REFUSAL = /(can't|cannot|unable to|not able to|don't have|do not have).{0,40}(see|view|process|analyze|interpret|access).{0,20}(image|photo|picture|visual)/i;
const VISION_SYSTEM = { role: "system", content: "You are IVAI. Answer about the image directly and concretely, in the user's language — what matters in it, not an inventory of everything visible. No \"This image shows\" opener." };

async function runCustomVision({ prompt, dataUrl, byokConfig }, env) {
  const baseUrl = String(byokConfig.baseUrl).replace(/\/+$/, "");
  const model = byokConfig.visionModel || byokConfig.model;
  const response = await fetchWithTimeout(`${baseUrl}/chat/completions`, {
    method: "POST",
    headers: { authorization: `Bearer ${byokConfig.apiKey}`, "content-type": "application/json" },
    body: JSON.stringify({
      model,
      messages: [VISION_SYSTEM, { role: "user", content: [{ type: "text", text: prompt }, { type: "image_url", image_url: { url: dataUrl } }] }],
      max_tokens: 320
    })
  });
  if (!response.ok) throw new Error(`Custom API failed: ${response.status}`);
  const payload = await response.json();
  const message = payload?.choices?.[0]?.message;
  const text = message?.content || message?.reasoning_content;
  if (!String(text || "").trim()) throw new Error("Custom API returned an empty response");
  if (VISION_REFUSAL.test(String(text))) throw new Error("Custom API cannot see images");
  return { text: String(text).trim(), provider: "byok", model: payload.model || model };
}

function byokActive(byokConfig) {
  return Boolean(byokConfig?.enabled && byokConfig?.status === "valid" && byokConfig?.apiKey && byokConfig?.baseUrl);
}

async function transcribeWithWhisper(media, languageHint, env) {
  if (!env.AI?.run) throw new Error("Workers AI is not configured");
  // Reserve enough of the daily free budget for transcription plus a bounded response; refusal is safer than nearing the paid boundary.
  const budget = await reserveWorkersAiBudget(600, env);
  if (!budget.allowed) throw new Error("Workers AI free quota guard blocked voice transcription");
  const model = FREE_MODEL_POLICY.workersAi.speech[0];
  const result = await withTimeout(env.AI.run(model, {
    audio: [...media.bytes],
    task: "transcribe",
    language: languageHint === "fa" ? "fa" : undefined
  }), AI_BINDING_TIMEOUT_MS, "Workers AI");
  const text = result?.text || result?.transcription || result?.result?.text;
  if (!String(text || "").trim()) throw new Error("Voice transcription returned an empty result");
  return { text: String(text).trim(), provider: "workers-ai", model };
}

export async function transcribeVoice({ fileId, languageHint, byokConfig }, env) {
  const media = await downloadTelegramFile(fileId, env, { maxBytes: VOICE_MAX_BYTES });
  let fellBackFromByok = false;
  let byokAuthFailed = false;
  if (byokActive(byokConfig)) {
    fellBackFromByok = true;
    if (byokConfig.transcriptionModel) {
      try {
        return { ...(await runCustomTranscription({ media, languageHint, byokConfig }, env)), fellBackFromByok: false, byokAuthFailed: false };
      } catch (error) {
        const message = String(error.message || error);
        byokAuthFailed = /401/.test(message);
        console.error(JSON.stringify({ event: "provider_attempt_failed", provider: "byok", error: message.slice(0, 120) }));
      }
    }
    // No compatible transcription endpoint on this preset: Whisper + notice.
  }
  return { ...(await transcribeWithWhisper(media, languageHint, env)), fellBackFromByok, byokAuthFailed };
}

export async function analyzePhoto({ fileId, caption = "", language = "en", byokConfig }, env) {
  const media = await downloadTelegramFile(fileId, env);
  const prompt = caption || (language === "fa" ? "این تصویر را دقیق و کوتاه توضیح بده." : "Describe this image accurately and concisely.");
  const dataUrl = `data:${media.mimeType};base64,${bytesToBase64(media.bytes)}`;
  let fellBackFromByok = false;
  let byokAuthFailed = false;
  if (byokActive(byokConfig)) {
    fellBackFromByok = true;
    try {
      return { ...(await runCustomVision({ prompt, dataUrl, byokConfig }, env)), fellBackFromByok: false, byokAuthFailed: false };
    } catch (error) {
      const message = String(error.message || error);
      byokAuthFailed = /401/.test(message);
      console.error(JSON.stringify({ event: "provider_attempt_failed", provider: "byok", error: message.slice(0, 120) }));
    }
  }
  if (!env.AI?.run) throw new Error("Workers AI is not configured");
  // Image understanding is comparatively expensive, so it receives the largest fixed reservation.
  const budget = await reserveWorkersAiBudget(1000, env);
  if (!budget.allowed) throw new Error("Workers AI free quota guard blocked image analysis");
  const model = FREE_MODEL_POLICY.workersAi.vision[0];
  const result = await withTimeout(env.AI.run(model, {
    messages: [VISION_SYSTEM, {
      role: "user",
      content: [
        { type: "text", text: prompt },
        { type: "image_url", image_url: { url: dataUrl } }
      ]
    }],
    // Photo replies are concise by design; a bounded completion preserves the daily free allocation.
    max_tokens: 320
  }), AI_BINDING_TIMEOUT_MS, "Workers AI");
  const text = result?.response || result?.result?.response || result?.choices?.[0]?.message?.content;
  if (!String(text || "").trim()) throw new Error("Vision model returned an empty result");
  return { text: String(text).trim(), provider: "workers-ai", model, fellBackFromByok, byokAuthFailed };
}

function bytesToBase64(bytes) {
  let binary = "";
  const chunk = 0x8000;
  for (let index = 0; index < bytes.length; index += chunk) {
    binary += String.fromCharCode(...bytes.subarray(index, index + chunk));
  }
  return btoa(binary);
}
