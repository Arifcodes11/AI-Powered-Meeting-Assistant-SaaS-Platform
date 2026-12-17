# Gemini API Integration in Minvara

## Overview

Gemini powers all **text** AI in Minvara on Google's free tier, so meeting
summaries and post-meeting Q&A work at zero cost. The one feature Gemini
cannot cover is the **live voice agent** that joins a call and speaks: that
runs on OpenAI Realtime through Stream and needs a paid `OPENAI_API_KEY`.

| Feature | Gemini (free) | OpenAI (paid) |
| --- | --- | --- |
| Meeting summary (`src/inngest/functions.ts`) | ✅ primary | fallback |
| Post-meeting chat Q&A (`src/app/api/webhook/route.ts`, `message.new`) | ✅ primary | fallback |
| Live voice agent in the call (`connectOpenAi`) | ❌ | ✅ required |

## How it works

- `src/lib/ai-text.ts` is the single entry point (`generateAiText`):
  Gemini first when `GEMINI_API_KEY` is set, otherwise OpenAI when
  `OPENAI_API_KEY` is set, otherwise it returns `null` and callers show a
  clear "AI not configured" placeholder instead of crashing.
- `src/lib/gemini.ts` lazily creates the model on first use, so importing
  it never crashes a build/boot when the key is missing. The model defaults
  to `gemini-3.5-flash-lite` (the previously hard-coded `gemini-1.5-flash`
  has been retired by Google) and can be overridden with `GEMINI_MODEL`.
- `src/lib/gemini-agent.ts`, `src/lib/gemini-chat.ts` and
  `src/lib/gemini-stream.ts` are OpenAI-shaped wrappers kept for
  compatibility; new code should use `generateAiText`.

## Setup

1. Get a free key at https://aistudio.google.com/apikey (no card).
2. Set `GEMINI_API_KEY` in `.env.local` (local) or in Vercel's environment
   variables (production). See `.env.example`.
3. Optionally set `GEMINI_MODEL` to another Gemini model id.

## Limitations

- Free-tier rate limits apply; heavy usage may need a paid Gemini plan or
  the OpenAI fallback.
- The Stream Video realtime integration is OpenAI-only; there is no Gemini
  equivalent wired up for in-call voice.
