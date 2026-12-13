# IVAI Bot v3.16.2 — Free-Tier, Secure Telegram AI Assistant

[![Continuous Integration](https://github.com/ILIV007/IVAI-bot/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/ILIV007/IVAI-bot/actions/workflows/ci.yml) [![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

> **IVAI** is an English-first Telegram AI assistant built for Cloudflare Workers. Persian is an optional second language. In v3.16.2, group reply/mention typing is visible again — awaited before generation, chat-level instead of hidden inside a discussion thread, and refreshed while the model runs; channel-post comments stay typing-free. In v3.16.1, channel-post comments ease off forced fun — the FUN share drops from 60% to 40% and a fourth FUN example teaches the voice on a dry, low-angle post — while group replies keep the GLM 4.7 Flash pin. In v3.16.0, Mistral Small 3.1 24B joins the free-model catalog — a non-reasoning model with official Persian support and a 128K context — while group replies keep the GLM 4.7 Flash pin. In v3.15.0, Cloudflare retires five Workers AI models on 2026-11-20 — Nemotron 3 120B, Llama 3.2 1B, Llama 3.2 3B, Llama 3.1 8B FP8, and Qwen3 30B — so they leave the free-model catalog; Qwen3.8 27B and Gemma 4 26B stay. In v3.11.3, footers follow the answer's direction — an English footer inside a Persian answer is now right-aligned with its IVAI/model/mode sequence intact (RLM + LRI isolate), and the BYOK fallback notice gets the same treatment. In v3.11.4, the separate "Ready!" message is gone — its line is now the first line of the persistent BYOK indicator, so activation ends with exactly two messages: the green-tick confirmation, then the indicator with its Stop button. In v3.14.1, the PV footer is pinned left again (the v3.11.3 RTL pin is reverted), Auto answers go short by default with a 700-token backstop, channel-post comments are capped at 3 sentences / 70 words in code, and the typing indicator no longer blocks the thinking draft. In v3.14.0, the free model catalog is refreshed: Gemini 2.5 Flash (deprecated) is removed, Nemotron 3 120B and Qwen3.8 27B join Workers AI, Gemini 4 Hydrogen and Gemini 3.1 Flash-Lite join Google, and channel-post comments move to Qwen3.8 27B while group replies keep the GLM 4.7 Flash pin. In v3.13.2, the Terminal goes Neon Console — the near-black leans navy, a faint dot-grid sits behind the workspace, the composer glows jade on focus with a blinking block cursor after the ❯ prompt, suggestion chips read as command chips, and the Send button keeps its label on mobile. In v3.13.1, stopping BYOK ends with a Ready message — IVAI is ready, chat with IVAI models now. In v3.13.0, the Terminal and the Admin panel stop auto-switching to Persian — the UI stays English unless the user explicitly picks Persian (Terminal settings, or the Admin topbar toggle), even after a Persian prompt; the Admin panel topbar also gains a Terminal button that opens the Terminal web chat, and the Terminal itself is redesigned as a modern Warp-like terminal (flat surfaces, one jade accent, mono-first chrome, `❯` command blocks). In v3.12.0, IVAI Terminal catches up with the bot — My API works on the web (add, activate, Stop; the active config answers first with the same fallback notice), settings are editable from the web (mode, model, memory, language), answers render fully (headings, lists, small tables, code blocks), and the session history loads on open. In v3.11.2, an active My API shows a persistent indicator message («🔑 Using your API — {name} · {model}») with a ⏹ Stop BYOK button; changing the config or model re-sends it, and Stop switches back to IVAI models. In v3.11.1, Rich screens keep their line breaks — newlines are converted to `<br>` for the Rich send (the plain fallback is unchanged) — fixing the v3.11.0 bug where the menu and other screens rendered as one flowing paragraph. In v3.11.0, all bot copy was refreshed (English-first, Persian when the stored language is `fa`) and 13 screens became Telegram Rich Messages with a plain fallback; the menu shows the active engine, busy messages name the approximate reset window, and every empty state names one next action. In v3.9.3, the key-saved message no longer asks for a connection test — pick a model and you're ready — and the activation confirmation is one short green-tick message followed by a separate "Ready!" message. In v3.9.2, activating a config runs no connection test (tests would burn the user's own API tokens; the manual Test button stays). In v3.9.1, setting a model finishes the setup (the test runs at once and a working test activates the config with a ready-to-chat message), the model menu per API lists added models, and the main-menu My API button is red. In v3.9.0, My API moves from Settings to the main menu and supports several saved APIs per user (one active at a time), each with its own name, key, and models. In v3.8.0, BYOK ("My API") lets a user add their own API key + models in private chats so text, photo vision, and voice transcription run through their own OpenAI-compatible provider (OpenRouter, Groq, DeepSeek, Together, Mistral, xAI, Gemini, or a custom endpoint); keys are stored AES-256-GCM encrypted, a config activates only after a successful connection test, and any BYOK failure falls back to the free chain with a one-line notice — groups keep the free models and Guard mode never uses BYOK. In v3.7.9, the `post_reply` group trigger is removed (owner decision, superseding 2026-11-01): the bot no longer answers users who merely comment directly on a channel post in the linked discussion group — in groups it speaks only on a mother-channel post (whose automatic comment is unchanged), a reply to its own message, or a mention/command addressed to it. In v3.7.8, edited messages are ignored in private chats too, not just in groups: an edit no longer triggers a second AI reply or consumes quota (owner decision). In v3.7.7, a resilience pass hardens the failure paths an audit found: session KV writes are fail-soft so a KV outage can no longer 500 a turn or /start, webhook-secret rejections are logged with their reason, owners are exempt from the membership gate so a check outage cannot lock them out, voice and photo AI calls get the same 25 s timeout race as text, the Memory settings button applies an explicit target so redelivered callbacks cannot toggle twice, update-claim release clears both stores, the runtime-guard cleanup compares ISO timestamps in matching formats, the model-catalog fetch is time-bounded, and group media turns no longer persist a caption-derived language as the user's UI language. In v3.7.6, channel-post comment modes are assigned in code instead of being picked by the model — its self-selection skewed heavily to ANALYSIS — with a deterministic 60% FUN / 40% ANALYSIS draw and a per-chat streak cap (randomly 2–3 per run) that forces a switch, so neither mode floods the comments; the state persists only when a comment is actually sent. In v3.7.5, rejected group triggers are nearly free — the anti-spam limit check runs before any settings, membership, upsert, or session work — voice transcription is capped at 2 MB before download, and the classic thinking animation ticks every 2 seconds without a per-tick typing call. In v3.7.4, the private-chat thinking label leads with a lightning bolt (⚡) instead of the hourglass. In v3.7.3, channel posts sent as Telegram Rich Messages are read and commented on like ordinary posts: their blocks are flattened to plain text — headings, paragraphs, lists, tables, and media captions included — language detection works from the same flattened text, and rich posts whose blocks carry no text still get no comment, exactly like media-only posts. In v3.7.2, channel-post comments work in two modes chosen per post: FUN — the witty comedy reaction, unchanged — or ANALYSIS, a smart-friend take that names what is genuinely good about the topic and what else matters (the catch, the trade-off, the limit), balanced rather than a roast or a verdict; two new worked examples teach the analysis voice alongside the three fun ones, and the two modes never mix in one comment. In v3.7.1, channel-post comments can no longer arrive truncated mid-sentence: the comment model is a reasoning model whose thinking shared the Fast profile's token budget, so comments now generate with reasoning disabled (Qwen3's /no_think switch) under their own larger 1600-token budget, and a completeness guard in code trims any comment that still stops mid-sentence back to its last complete sentence — or skips the post entirely — instead of sending it broken. In v3.7.0, the channel-post comment prompt is rewritten from scratch: a short persona — a sharp, witty group regular — plus three worked examples that teach the voice and a short hard-rules block (always land a real take, no summaries or report-speak, first person is opinions only, comparisons only when they map exactly) replace the accreted rule list of v3.4.1–v3.6.4; the comment model stays Qwen3 30B. In v3.6.4, channel-post comments drop the comparison habit: the default shape is a sharp observation or a clear verdict with no comparison at all — a comparison is the rare exception, allowed only when its mapping is exact — and when a post carries numbers or prices, the take anchors on the relationship between them, the ratio or gap that actually stings. In v3.6.3, channel-post comments run on Qwen3 30B for stronger multilingual quality and anchor on the post's most human moment, worked out silently before writing; group reply/mention turns keep the Fast GLM pin. In v3.6.2, channel-post comments are kept honest: fabricated first-person memories and possessions are banned, a comparison is allowed only when it makes the post's number or point feel real, sentences stay short and simple, and a post's hedge or catch — an "up to" price, fine-print conditions, "selected users only" — is the preferred anchor for the take. In v3.6.1, channel-post comments get a voice with a soul — first-person, vivid, and shorter (typically 1–3 lines), with report-speak banned — and the typing indicator returns for group reply/mention turns while channel-post comments stay typing-free. In v3.6.0, channel-post comments follow the Mira style — anchored in a specific detail from the post with a short observation and a clear personal take, generic one-liners banned — and groups no longer show a typing indicator at all, so answers simply arrive without cluttering the chat. In v3.5.5, short-post detection for channel comments measures content amount (under 200 characters or under 20 words) instead of line count, so long paragraph-style posts are no longer wrongly skipped. In v3.5.4, channel-post comments are generated from a post's text or, for media posts, its caption — and media-only posts without text or a caption, photo-only ones included, no longer receive comments. In v3.5.3, the private-chat thinking label gained a leading hourglass so Telegram's thinking shimmer cannot visually eat the first letter of the brand. In v3.5.2, AI provider calls and Telegram API calls gained hard timeouts with an overall generation deadline and per-provider failure logging, so a stuck provider can no longer stall replies indefinitely. In v3.5.1, channel-post comments are sampled (about 75% of eligible posts, by a stable per-post hash) and skipped entirely for short posts and for sticker/GIF/document/video/audio posts, with skips decided before the hourly comment quota so they consume none of it. In v3.5.0, group turns run the Fast profile on a pinned lightweight free model with a refreshed typing indicator, carry no model/mode footer, answer in the triggering message's own language, and remember the last 5 messages of a reply chain (including the channel post and the bot's comment on it); channel-post comments must add a new take rather than summarize the post. In v3.4.1, groups have a strict trigger gate (channel posts, replies to the bot or directly on a channel post, and mentions only) with two-tier rate limits, English is the true default language, and channel posts receive one short comment in the post's own language with no footer. In v3.3.46, the Mode/Model Route contract was completed across Telegram, Terminal and provider execution: **Response mode** controls only the response profile, answer style and footer; **Model route** is independently `Auto` or `Pinned`. Auto remains Auto in the footer, while IVAI selects an eligible free model/provider independently of Response Mode only when the route is Auto. Selecting a model never silently changes the response Mode. The Worker cron remains failure-isolated, every route is free-only, and the normal path makes one AI call. See the [current release status](docs/CURRENT_RELEASE_STATUS.md) for the canonical operational snapshot.>
> **Use IVAI on Telegram:** [@IVAI_Llm_bot](https://t.me/IVAI_Llm_bot)
> **Channel on Telegram:** [@ILIVIR3](https://t.me/ILIVIR3)

## Learn with IVAI on Telegram

[**@ILIVIR3**](https://t.me/ILIVIR3) is the public learning and discovery channel for this project. Its curated posts cover **software development, IT, technology, AI, open-source projects, practical programming resources, and hardware exploration**. IVAI Bot is the free Telegram companion that helps turn those topics into an active learning workflow.

| Learn in the channel | Continue with IVAI Bot |
|---|---|
| Discover a project, tool, lesson, video, repository, or technical idea. | Ask for a clear explanation, a beginner-friendly breakdown, a comparison, a study plan, code help, or a next practical exercise. |
| Follow Persian-language and international resources across AI, development, IT, open source, and maker hardware. | Use **Fast** for quick questions, **Deep** for analysis, **Code** for implementation work, and **Terminal** for a focused chat workspace. |
| Keep track of topics worth revisiting. | Use `/task` for a reminder, `/new` for a clean topic, `/lang` to change the interface language, and `/models` to select an available free route. |

> **A practical learning loop:** open a post in [@ILIVIR3](https://t.me/ILIVIR3), paste a harmless excerpt or describe the topic to [@IVAI_Llm_bot](https://t.me/IVAI_Llm_bot), ask one focused question, then request a small project or exercise. IVAI does not claim direct access to channel-history; share the context you want it to discuss.

For Persian-speaking learners, the detailed [Telegram learning guide (FA)](docs/TELEGRAM_LEARNING_GUIDE_FA.md) provides ready-to-use prompts, a seven-step study loop, and safe usage notes.

## Product principles

| Principle | Implementation |
|---|---|
| **Free-only operation** | Every model must pass the `FREE_MODEL_POLICY`; no paid fallback, Telegram Stars, or paid broadcast route exists. |
| **Low resource consumption** | One model call by default, sequential fallback only after a failure, compact context, strict media limits, cache/TTL storage, and per-user quotas. |
| **English-first** | English is the default for all new users and admin UX. `/lang` changes the persistent interface preference. Persian/Arabic script detection may set the answer and active-Session language without changing an English Menu, status text, or footer; fallback messages seed each RTL paragraph with a safe mark while Rich Messages use Telegram-native `is_rtl`. |
| **Privacy-aware memory** | Every active conversation keeps a bounded, TTL-limited context for natural multi-turn chat. The optional Memory preference never disables that active Session; `/new`, `/start`, `/memory off`, and `/memory clear` reset it explicitly. |
| **Safe administration** | Admin IDs belong in a Worker Secret; broadcast uses draft → preview → confirmation → queued batches with audit logging. |

## Debug assurance

The current [full debug map](docs/DEBUG_PLAN_2026-08-21.md) records the scope, evidence and outcome for ingress, membership, Telegram UX, AI, media, D1/KV, Mini App, admin, scheduled jobs and production checks. Its rendered [system map](docs/debug-map-2026-08-21.png) provides the corresponding execution flow. The separate [multimodal model audit](docs/MULTIMODAL_MODEL_AUDIT_2026-08-21.md) records the official pricing, free-tier guardrails and live compatibility checks for voice and image handling.

## Current capabilities

| Area | Included in v3.9.0 |
|---|---|
| Core commands | `/start`, `/new`, `/menu`, `/help`, `/terminal`, `/auto`, `/fast`, `/deep`, `/code`, `/guard`, `/lang`, `/notify on|off`, `/debug`, `/reset`. `/new` starts a new chat and restores Agent defaults: Auto mode, automatic free model route, and Memory off; UI language is retained. |
| Secretary | `/task title`, `/task in 30m | title`, `/task <ISO-8601-with-offset> | title`, `/tasks`, `/done <id>`, `/cancel <id>`; reminders are delivered in a small free cron batch |
| Model controls | `/models`, `/refreshmodels`, `/pick <number>`, `/model off` with a unified free-only picker. It offers 🟣 Cloudflare, 🔵 OpenRouter, 🟠 Groq and 🟢 Gemini filters, use-case filters for Fast/Deep/Code, preserved pagination, selected-state highlighting and provider/use-case details after selection. Menu buttons carry stable model-ID tokens and a stale picker safely reloads instead of silently discarding a choice. The UI now shows **Response mode** separately from **Model route**: `Auto` or `Pinned`. Choosing Menu **Auto** or `/auto` atomically clears a selected provider model and restores automatic free-route selection. `/model off` makes only the model route Auto and leaves the response Mode unchanged. Auto remains visibly **Auto** while only the model/provider route is selected automatically; that automatic provider-specific default model is independent of Auto/Fast/Deep/Code. Fast/Deep/Code require an explicit user choice. |
| Memory controls | `/memory on`, `/memory off`, `/memory show`, `/memory clear`; every active Session retains at most three complete turns, expires after 30 minutes of inactivity and cannot outlive two hours. Memory Off resets existing context but never breaks continuity of new turns inside the active Session. `/new` also switches Memory off as part of its full Agent-default reset; `/start` begins a new Session without changing persistent settings. |
| Providers | A conservative Workers AI allowlist spanning GLM, Gemma, GPT-OSS, Granite, Llama and Qwen; the official OpenRouter Free Router plus dynamically verified zero-price `:free` entries; active Groq GPT-OSS/Qwen routes; and free-tier eligible Gemini Flash/Flash-Lite models. Every selected route still retains a sequential free fallback. |
| BYOK ("My API") | Private chats only: the user's own OpenAI-compatible provider (OpenRouter, Groq, DeepSeek, Together, Mistral, xAI, Gemini, or a custom endpoint) via the main menu → 🔑 My API. Several APIs can be saved per user (one active at a time), each with its own name, key, and models; switching is one tap and keys are never re-asked. Keys are stored AES-256-GCM encrypted, the key message is deleted right after saving, a config activates only after a successful connection test, and any BYOK failure falls back to the free chain with a one-line notice. Groups keep the free models; Guard mode never uses BYOK. Requires the `BYOK_ENCRYPTION_KEY` Worker secret and migrations `db/0007_user_api_configs.sql` + `db/0008_byok_multi_config.sql` (migration 0006 must never run — see `docs/DEPLOYMENT_CHECKLIST.md`). |
| Telegram UX | Rich Draft + Rich Message fallback, safe tables and opt-in details, bounded visible footnotes, Deep/Code-only allow-listed LaTeX math, colored inline buttons, a focused Start surface, a descriptive five-row Menu, **a separate visible confirmation message before each Auto/Fast/Deep/Code Menu redraw**, and a footer that shows Auto whenever Auto is selected rather than an inferred Fast/Deep/Code label. Fast and Auto receive complete-answer instructions and bounded output budgets, while Telegram's unchanged-message edit response is recognized as a successful idempotent no-op. |
| Multimodal | Voice transcription uses `@cf/openai/whisper-large-v3-turbo`; photo understanding uses live-validated `@cf/meta/llama-4-scout-17b-16e-instruct`, with Gemma 4 fallback. Downloads are capped at 8 MiB, networked for at most 15 seconds, capped at four requests per user/day, and use one guarded Workers AI call. Photo output is limited to 320 tokens. |
| Admin | Owner/admin roles, Telegram-native admin controls, reviewable broadcast drafts, audit logging, responsive `/admin` Mini App shell, and server-side `initData` validation |
| IVAI Terminal | A polished navy/blue/jade user Mini App at `/app` with explicit secure-session, reconnect, timeout and New Chat states; localized English/Persian/Arabic copy, a language-flag chip, an Engine chip (active BYOK config or IVAI models), settings and My API sheets, full answer rendering (headings, lists, small tables, code blocks) and the Terminal session history stay synchronized after each turn. Terminal New Chat now uses the same Agent-default reset as Telegram `/new`: Auto mode, no selected model pin and Memory off, with interface language retained. It uses server-validated Telegram identity, a same-origin JSON API, a separate short-lived Terminal Session, the active BYOK config answering first with the free chain as fallback, and no polling. |
| Context routing | Thread/topic, direct-message topic, and business-connection context are preserved for typing, draft, text and media replies |
| Re-engagement | A consent-controlled, at-most-once-per-15-days check-in for inactive users; five sequential deliveries per scheduled run, no AI call and `/notify on|off` control. Each delivery is protected by a D1 affected-row claim, so overlapping cron executions cannot send the same user twice. |
| Languages | English-first, Persian-second, plus Arabic, Spanish, Turkish, Russian, Portuguese (Brazil), Indonesian, Hindi, French and German via `/lang`; selection uses an atomic D1 upsert so it remains available after the required-channel Join callback. |
| Access control | Required membership in [@ILIVIR3](https://t.me/ILIVIR3) is verified with Telegram `getChatMember` before bot, inline, guest, media, callback and IVAI Terminal AI access; non-members receive only Join and Check membership actions |
| Security | Telegram webhook secret validation, retry-safe update deduplication, no Secret in source control, user-level rate limits, strict zero-price catalog admission, and a conservative 8,000-Neuron daily Workers AI budget guard that is reported consistently in admin metrics |

## Project layout

```text
src/
├── index.js          # Worker entry point, webhook routing, scheduled broadcast processing
├── router.js         # Commands, callbacks, Inline Mode, text and media routing
├── ai.js             # Free-only provider policy and sequential fallback
├── catalog.js        # Cached OpenRouter free-model catalog and model picking
├── config.js         # Product constants, limits, free policy and version
├── membership.js     # Required-channel membership verification
├── rich-renderer.js  # Allow-listed rich Telegram response rendering
├── media.js          # Telegram download, Whisper transcription, image analysis
├── security.js       # Webhook check, owner role, dedupe, quotas
├── storage.js        # D1/KV persistence
├── broadcast.js      # Draft/confirm/queue/batch delivery flow
├── secretary.js      # Task reminder claim and delivery flow
├── reengagement.js   # Consent-controlled inactive-user check-ins
├── admin.js          # Validated Mini App admin API
├── admin-page.js     # Responsive English-first admin Mini App UI
├── webapp-auth.js    # Shared server-side Telegram initData validation
├── app-api.js        # Public IVAI Terminal session and chat API
├── app-page.js       # Lightweight navy/blue/jade terminal Mini App UI
└── telegram.js       # Telegram API, rich drafts, keyboards, context-aware safe rendering

db/0001_initial_schema.sql  # D1 base schema
db/0002_runtime_guards.sql  # Atomic dedupe and quota guards
db/0003_secretary_reminders.sql # Task reminder delivery state and indexes
db/0004_reengagement.sql # Consent and delivery state for inactivity check-ins
db/0005_broadcast_claims.sql # Atomic delivery lease and claim index for broadcast
test/                       # Node regression suites for Worker, broadcast and scheduled delivery
legacy/TeleLLMBot.v3.2.reference.js # Archived v3.2 reference; not the production entrypoint
wrangler.jsonc               # Binding-only Worker configuration
```

## Required Worker bindings

The repository deliberately includes binding IDs but **no secret values**.

| Binding | Resource |
|---|---|
| `IVAI_KV` | Cloudflare Workers KV namespace `IVAI_KV` |
| `IVAI_DB` | Cloudflare D1 database `ivai_db` |
| `AI` | Cloudflare Workers AI binding |

## Required Worker Secrets

Set the following values only as Cloudflare Worker Secrets. Do not put them in `wrangler.jsonc`, commit them, or paste them into a repository issue.

| Secret | Required | Purpose |
|---|---:|---|
| `TELEGRAM_BOT_TOKEN` | Yes | Telegram Bot API access |
| `TELEGRAM_WEBHOOK_SECRET` | Yes | Validates the Telegram webhook header |
| `ADMIN_TELEGRAM_IDS` | Yes | Comma-separated bootstrap owner IDs |
| `OPENROUTER_API_KEY` | Optional | Free-model catalog and `:free` fallback |
| `GROQ_API_KEY` | Optional | Configured free-tier fallback |
| `GOOGLE_API_KEY` | Optional | Configured free-tier fallback |

Copy `.dev.vars.example` to `.dev.vars` for local-only development and never commit that file.

## Local checks

```bash
pnpm install
npm run check
npm test
```

## Deployment sequence

1. Apply `db/0001_initial_schema.sql`, `db/0002_runtime_guards.sql`, `db/0003_secretary_reminders.sql`, `db/0004_reengagement.sql`, and then `db/0005_broadcast_claims.sql` to the production D1 database.
2. Attach `IVAI_KV`, `IVAI_DB`, and `AI` bindings to `ivai-bot`.
3. Register actual values as Worker Secrets.
4. Deploy the Worker.
5. Set the Telegram webhook with a random `secret_token` that matches `TELEGRAM_WEBHOOK_SECRET`; subscribe only to needed update types.
6. Enable Inline Mode in BotFather. Configure the private-chat bot menu button with the deployed value of `APP.terminalAppUrl`; keep `/admin` as the separate role-protected operations panel. Configuring the **Main Mini App** with the same URL is optional and adds a profile-level Telegram entry point. The public entry point for users is [@IVAI_Llm_bot](https://t.me/IVAI_Llm_bot).
7. Validate `/start`, `/help`, language picker, model picker, private Rich Draft/fallback, text, inline query, Guest reply, reaction feedback, Business/Thread context, role checks, broadcast preview, `/task in 30m | reminder test`, and `/notify off` on a staging chat before production use. Cron reminders and inactive-user check-ins are batch-delivered within roughly ten minutes of eligibility.
8. After the code is live, refresh the Telegram webhook with `guest_message` and `message_reaction` in `allowed_updates`; enable Guest Mode and Inline Mode in BotFather. See `docs/TELEGRAM_FEATURE_MATRIX_FA.md`.

> The Worker must remain on the free-only policy. If a provider changes access terms or a model is no longer eligible, remove it from the allowlist rather than silently moving to a paid model.

## Documentation and contribution

| Resource | Purpose |
|---|---|
| [Current release status](docs/CURRENT_RELEASE_STATUS.md) | Canonical v3.4.0 operating snapshot, validation gates, user-visible behavior, and how to read historical records. |
| [Architecture](docs/ARCHITECTURE.md) | Module boundaries, Response Profile and reset contracts, request lifecycle, scheduled lifecycle, and data ownership. |
| [Deployment checklist](docs/DEPLOYMENT_CHECKLIST.md) | Required D1 migrations, secrets, webhook updates, and acceptance checks. |
| [Telegram feature matrix (FA)](docs/TELEGRAM_FEATURE_MATRIX_FA.md) | Telegram capability coverage and remaining BotFather actions. |
| [Production configuration status (FA)](docs/PRODUCTION_CONFIGURATION_STATUS_2026-08-22_FA.md) | Historical v3.3.27 production snapshot: webhook, Worker bindings, Mini App access and client-side configuration state. |
| [Re-engagement and language decision](docs/REENGAGEMENT_AND_LANGUAGE_DECISION.md) | Consent, delivery limits, and language-selection rationale. |
| [Provider research](docs/PROVIDER_RESEARCH_2026-08-20.md) | Source-backed model eligibility, deprecation review, provider limits, and safe fallback policy. |
| [IVAI Terminal proposal (FA)](docs/USER_TERMINAL_MINI_APP_PROPOSAL_FA.md) | Security boundary, low-cost architecture, UI design, and rollout plan for the public terminal Mini App. |
| [Telegram real-world test plan (FA)](docs/TELEGRAM_REAL_WORLD_TEST_PLAN_FA.md) | Executed checks, Telegram acceptance scenarios, recovery behavior and safe failure reporting. |
| [Public launch readiness (FA)](docs/PUBLIC_LAUNCH_READINESS_2026-08-22_FA.md) | Historical v3.3.31 launch-readiness review and owner-only final checks; use Current release status for the live snapshot. |
| [Public launch smoke test (FA)](docs/PUBLIC_LAUNCH_SMOKE_TEST_FA.md) | Short manual Go/No-Go verification for Telegram, Mini App, required membership, modes, model picker, language and production health. |
| [Public launch marketing checklist (FA)](docs/TELEGRAM_PUBLIC_LAUNCH_MARKETING_CHECKLIST_FA.md) | Permission-first, manual introduction checklist for the official channel and third-party Telegram groups; includes anti-spam safeguards, 24-hour monitoring and approved copy templates. |
| [Telegram learning guide (FA)](docs/TELEGRAM_LEARNING_GUIDE_FA.md) | Channel-to-bot learning loop, ready-to-use prompts, study flow, and safe usage notes. |
| [Required channel access](docs/REQUIRED_CHANNEL_ACCESS_FA.md) | Required channel policy, bot administrator prerequisite, join/recheck flow and acceptance checks. |
| [Terminal engineering review (FA)](docs/TERMINAL_ENGINEERING_REVIEW_2026-08-21_FA.md) | Root cause, v3.3.8 hotfix, security review, quality checks and final Telegram acceptance scenario. |
| [Full project engineering review (FA)](docs/PROJECT_ENGINEERING_REVIEW_2026-08-21_FA.md) | v3.3.9 code, queue, security, test, CI and GitHub review with remaining real-world acceptance checks. |
| [Production check notes (FA)](docs/PRODUCTION_CHECK_NOTES_2026-08-21.md) | Historical v3.3.10 read-only endpoint, Terminal recovery and API-surface verification. |
| [Repository automation sources](docs/REPOSITORY_AUTOMATION_SOURCES_2026-08-21.md) | Official sources behind pnpm CI and Dependabot hygiene. |
| [Telegram rich formatting research](docs/TELEGRAM_RICH_FORMATTING_RESEARCH_2026-08-21.md) | Official rich-message, HTML and quote-formatting research behind v3.3.11. |
| [Changelog](CHANGELOG.md) | Release-level changes through v3.6.2. |
| [Contributing](CONTRIBUTING.md) | Free-only, privacy, testing, and migration rules for contributors. |
| [Security policy](SECURITY.md) | Private reporting process for vulnerabilities and exposed credentials. |

> The supplied `multi-bot` archive was reviewed as a private implementation reference. Its safe file-size checks, mode routing, Worker error boundary, and Workers AI response normalization informed v3.3. Its missing webhook validation, unrestricted KV-only architecture, and direct hard-coded model selection were not adopted.
