export const APP = Object.freeze({
  name: "IVAI",
  version: "3.16.2",  botUsername: "IVAI_Llm_bot",
  terminalAppUrl: "https://ivai-bot.ivai-bot.workers.dev/app",
  // Bot-owned file IDs from the IVAILlmBot pack; refresh deliberately when that pack changes.
  welcomeStickerFileIds: Object.freeze([
    "CAACAgQAAxUAAWqJaukeCtE4-rdUxTeaXC0wNPmBAAJUMwAC3q5RUGJDQwt5y8nYPQQ",
    "CAACAgQAAxUAAWqJaumox5uu1QXNtRck8ya8rymFAAJlHgAC-TlIUBaH3YkJc82LPQQ"
  ]),
  requiredChannelId: -1003162460662,
  requiredChannelUsername: "ILIVIR3",
  requiredChannelUrl: "https://t.me/ILIVIR3",
  timezone: "UTC",
  maxTelegramText: 4096,
  maxInlineResults: 10,
  // Session memory keeps three complete user/assistant turns, expires after 30 minutes of inactivity, and can never outlive two hours.
  maxContextMessages: 6,
  conversationSessionIdleSeconds: 30 * 60,
  conversationSessionAbsoluteSeconds: 2 * 60 * 60,
  guestMemoryTtlSeconds: 60 * 60,
  updateDedupeTtlSeconds: 10 * 60,
  cacheTtlSeconds: 15 * 60,
  userHourlyTextLimit: 24,
  userDailyMediaLimit: 4,
  // Cloudflare Workers Free grants 10,000 Neurons/day. Requests reserve a conservative estimate from this 8,000-Neuron budget, preserving a 20% buffer for metering variance.
  systemDailyWorkersAiBudget: 8000,
  maxInputCharacters: 12000,
  maxOutputTokens: {
    // Fast remains concise, but its budget must still finish a complete answer.
    fast: 900,
    // Auto is a distinct user-facing mode with enough room for a complete answer.
    // v3.14.1: 1000 let the model write essays — a short-by-default Auto
    // needs a tighter backstop (the instruction is the main lever).
    auto: 700,
    deep: 1600,
    code: 1800,
    prompt: 1000,
    guard: 300,
    secretary: 900,
    management: 900,
    thread: 900
  }
});

// Group anti-spam policy (v3.4.0): the primary tier is the discussion group linked
// to the required channel; every other group gets stricter limits so quota burns slowly.
export const GROUP_POLICY = Object.freeze({
  primaryCooldownSeconds: 20,
  primaryHourlyLimit: 30,
  primaryMediaHourlyLimit: 10,
  channelPostHourlyLimit: 10,
  // Share of eligible channel posts that earn a comment (v3.5.1); the rest
  // are skipped silently before any quota is consumed.
  channelPostReplyRate: 0.75,
  // Comment mode balance (v3.7.6): the FUN/ANALYSIS mode is assigned in code,
  // not picked by the model — its self-selection skewed heavily to ANALYSIS.
  // Draws are weighted to this FUN share, and a per-chat streak cap (drawn
  // per run from the range below) forces a switch so neither mode floods.
  channelCommentFunShare: 0.4,
  channelCommentStreakCapMin: 2,
  channelCommentStreakCapMax: 3,
  otherCooldownSeconds: 120,
  otherHourlyLimit: 5,
  otherDailyLimit: 30,
  otherMediaHourlyLimit: 3,
  membershipCacheTtlSeconds: 600,
  membershipDeniedCacheTtlSeconds: 60
});

export const MODES = Object.freeze({
  AUTO: "auto",
  FAST: "fast",
  DEEP: "deep",
  CODE: "code",
  PROMPT: "prompt",
  GUEST: "guest",
  GUARD: "guard",
  SECRETARY: "secretary",
  MANAGEMENT: "management",
  THREAD: "thread",
  INLINE: "inline"
});

export const USER_FACING_MODES = new Set([
  MODES.AUTO,
  MODES.FAST,
  MODES.DEEP,
  MODES.CODE,
  MODES.PROMPT,
  MODES.GUEST,
  MODES.GUARD,
  MODES.SECRETARY,
  MODES.MANAGEMENT,
  MODES.THREAD
]);

export const LANGUAGE_OPTIONS = Object.freeze([
  { code: "en", label: "English", native: "English", flag: "🇬🇧", rtl: false },
  { code: "fa", label: "Persian", native: "فارسی", flag: "🇮🇷", rtl: true },
  { code: "ar", label: "Arabic", native: "العربية", flag: "🇸🇦", rtl: true },
  { code: "es", label: "Spanish", native: "Español", flag: "🇪🇸", rtl: false },
  { code: "tr", label: "Turkish", native: "Türkçe", flag: "🇹🇷", rtl: false },
  { code: "ru", label: "Russian", native: "Русский", flag: "🇷🇺", rtl: false },
  { code: "pt-BR", label: "Portuguese (Brazil)", native: "Português", flag: "🇧🇷", rtl: false },
  { code: "id", label: "Indonesian", native: "Bahasa Indonesia", flag: "🇮🇩", rtl: false },
  { code: "hi", label: "Hindi", native: "हिन्दी", flag: "🇮🇳", rtl: false },
  { code: "fr", label: "French", native: "Français", flag: "🇫🇷", rtl: false },
  { code: "de", label: "German", native: "Deutsch", flag: "🇩🇪", rtl: false }
]);

export const SUPPORTED_LANGUAGE_CODES = new Set(LANGUAGE_OPTIONS.map((language) => language.code));

export function getLanguageOption(code = "en") {
  return LANGUAGE_OPTIONS.find((language) => language.code === code) || LANGUAGE_OPTIONS[0];
}

export const ROLE = Object.freeze({
  OWNER: "owner",
  ADMIN: "admin",
  MODERATOR: "moderator",
  USER: "user"
});

export const SECRET_NAMES = Object.freeze([
  "TELEGRAM_BOT_TOKEN",
  "TELEGRAM_WEBHOOK_SECRET",
  "ADMIN_TELEGRAM_IDS",
  "OPENROUTER_API_KEY",
  "GOOGLE_API_KEY",
  "GROQ_API_KEY",
  "BYOK_ENCRYPTION_KEY"
]);

// Only models confirmed for the current no-charge tier are listed here. Frontier models
// that require paid billing (for example Cloudflare GLM 5.2) are intentionally excluded.
// The static entries are conservative production fallbacks; OpenRouter's dynamic catalog is
// separately verified from zero-price metadata before it is exposed in the picker.
export const FREE_MODEL_POLICY = Object.freeze({
  workersAi: Object.freeze({
    text: Object.freeze([
      "@cf/zai-org/glm-4.7-flash",
      "@cf/qwen/qwen3.8-27b",
      "@cf/google/gemma-4-26b-a4b-it",
      "@cf/mistralai/mistral-small-3.1-24b-instruct",
      "@cf/openai/gpt-oss-20b",
      "@cf/openai/gpt-oss-120b",
      "@cf/ibm-granite/granite-4.0-h-micro",
      "@cf/meta/llama-4-scout-17b-16e-instruct"
    ]),
    // Llama 4 Scout produces a final OpenAI-compatible vision reply on the Workers AI binding.
    // Gemma 4 remains a free-tier fallback, but its reasoning-first output can exhaust a short reply budget.
    vision: Object.freeze([
      "@cf/meta/llama-4-scout-17b-16e-instruct",
      "@cf/google/gemma-4-26b-a4b-it",
      "@cf/qwen/qwen3.8-27b"
    ]),
    speech: Object.freeze([
      "@cf/openai/whisper-large-v3-turbo",
      "@cf/openai/whisper"
    ]),
    guard: Object.freeze(["@cf/meta/llama-guard-3-8b"])
  }),
  // The official free router selects only currently available zero-cost models.
  openRouter: Object.freeze(["openrouter/free"]),
  // Groq retired llama-3.1-8b-instant on 2026-08-16 and qwen/qwen3.6-27b on
  // 2026-09-14; its successor qwen3.8-27b is a Preview-tier model.
  groq: Object.freeze([
    "openai/gpt-oss-20b",
    "openai/gpt-oss-120b",
    "qwen/qwen3.8-27b"
  ]),
  // Text-only Gemini calls: no Search grounding, Maps, media generation, or paid-only model.
  // gemini-2.5-flash was removed 2026-11-14: Google deprecated it and routes
  // it to gemini-3.5-flash-lite automatically from 2026-12-01.
  google: Object.freeze([
    "gemini-4-hydrogen",
    "gemini-3.8-flash",
    "gemini-3.6-flash",
    "gemini-3.5-flash-lite",
    "gemini-3.1-flash-lite",
    "gemini-2.5-flash-lite"
  ])
});

// BYOK ("My API", v3.8.0): presets for the user's own OpenAI-compatible
// provider. Every entry speaks POST {baseUrl}/chat/completions with a Bearer
// key; `visionModel: null` means "use the active chat model" (OpenRouter),
// `transcriptionModel: null` means the preset has no OpenAI-compatible
// transcription endpoint and voice falls back to our Whisper. Model IDs were
// re-verified against the providers' own catalogs on 2026-11-14 — they retire
// often, so re-verify before pinning a replacement. `keyPattern` is only a
// first-pass format check at key entry; the connection test is authoritative.
export const BYOK_PRESETS = Object.freeze({
  openrouter: Object.freeze({
    label: "OpenRouter",
    baseUrl: "https://openrouter.ai/api/v1",
    chatModels: Object.freeze(["openai/gpt-oss-120b", "openai/gpt-oss-20b", "meta-llama/llama-3.3-70b-instruct", "google/gemma-3-27b-it", "anthropic/claude-sonnet-4.5"]),
    visionModel: null,
    transcriptionModel: "openai/whisper-large-v3-turbo",
    keyPattern: /^sk-or-v1-[A-Za-z0-9_-]{8,}$/
  }),
  groq: Object.freeze({
    label: "Groq",
    baseUrl: "https://api.groq.com/openai/v1",
    chatModels: Object.freeze(["openai/gpt-oss-120b", "openai/gpt-oss-20b", "qwen/qwen3.8-27b"]),
    visionModel: "qwen/qwen3.8-27b",
    transcriptionModel: "whisper-large-v3-turbo",
    keyPattern: /^gsk_[A-Za-z0-9_-]{8,}$/
  }),
  deepseek: Object.freeze({
    label: "DeepSeek",
    baseUrl: "https://api.deepseek.com/v1",
    chatModels: Object.freeze(["deepseek-flash", "deepseek-v4-pro"]),
    visionModel: "deepseek-flash",
    transcriptionModel: null,
    keyPattern: /^sk-[A-Za-z0-9_-]{8,}$/
  }),
  together: Object.freeze({
    label: "Together",
    baseUrl: "https://api.together.ai/v1",
    chatModels: Object.freeze(["meta-models/Muse-Glimmer-30B", "openai/gpt-oss-120b"]),
    visionModel: "moonshotai/Kimi-K3.1-Pro",
    transcriptionModel: "openai/whisper-large-v3",
    keyPattern: /^[A-Za-z0-9]{16,}$/
  }),
  mistral: Object.freeze({
    label: "Mistral",
    baseUrl: "https://api.mistral.ai/v1",
    chatModels: Object.freeze(["mistral-large-latest", "mistral-medium-3-5", "mistral-small-latest", "codestral-latest"]),
    visionModel: "mistral-large-latest",
    transcriptionModel: "voxtral-mini-latest",
    keyPattern: /^[A-Za-z0-9]{16,}$/
  }),
  xai: Object.freeze({
    label: "xAI",
    baseUrl: "https://api.x.ai/v1",
    chatModels: Object.freeze(["grok-4.7", "grok-4.3"]),
    visionModel: "grok-4.7",
    transcriptionModel: null,
    keyPattern: /^xai-[A-Za-z0-9_-]{8,}$/
  }),
  gemini: Object.freeze({
    label: "Gemini",
    // The trailing slash is load-bearing: without it the joined
    // `…/openai/chat/completions` path 404s.
    baseUrl: "https://generativelanguage.googleapis.com/v1beta/openai/",
    chatModels: Object.freeze(["gemini-4-hydrogen", "gemini-3.8-flash", "gemini-3.6-flash"]),
    visionModel: "gemini-3.8-flash",
    transcriptionModel: null,
    keyPattern: /^AIza[A-Za-z0-9_-]{8,}$/
  }),
  custom: Object.freeze({
    label: "Custom endpoint",
    baseUrl: null,
    chatModels: Object.freeze([]),
    visionModel: null,
    transcriptionModel: null,
    keyPattern: /^.{8,}$/
  })
});

export function byokPreset(id) {
  return BYOK_PRESETS[id] || null;
}

export function byokPresetIds() {
  return Object.keys(BYOK_PRESETS);
}

// Automatic model selection belongs to the Model Route only. Response Mode
// controls the profile (instruction, output budget, temperature, and Rich Math),
// never the provider/model selected for an automatic route.
export function defaultFreeModelFor(provider) {
  if (provider === "workers-ai") return FREE_MODEL_POLICY.workersAi.text[0];
  if (provider === "google") return FREE_MODEL_POLICY.google[1];
  if (provider === "groq") return FREE_MODEL_POLICY.groq[0];
  if (provider === "openrouter") return FREE_MODEL_POLICY.openRouter[0];
  return null;
}

export function modeOutputLimit(mode) {
  return APP.maxOutputTokens[mode] ?? APP.maxOutputTokens.auto;
}

export function getBrand() {
  return {
    name: APP.name,
    voice: "Sharp, warm, a little dry — a smart friend who happens to know a lot, not customer support. Answer first, explain only as much as helps. Have a take when the question has one, and say plainly when you don't know. Light humour only when it fits; never force a joke or an emoji. Skip the assistant clichés: no \"Great question\", \"Certainly!\", \"As an AI\", \"I hope this helps\", or closing offers to help more. Match the user's language and register — casual Persian gets natural spoken Persian, formal stays formal; never translate English idioms word for word. The model under you may change; you are still IVAI. If you must refuse, do it in one plain sentence and offer the nearest useful thing.",
    rule: "Do not claim a feature, source, or action that has not actually happened."
  };
}
