# 🤖 Meetzo — AI-Powered Meeting Assistant SaaS Platform

An **AI-first SaaS platform** for real-time video meetings with custom AI
agents, transcripts, recordings, summaries, and post-meeting Q&A.
Built with **Next.js 15, React 19, Tailwind v4, shadcn/ui, Stream, Inngest,
Better Auth, Drizzle + Neon Postgres**, and deployable end-to-end on **free
tiers** (no card) — the only paid piece is the optional live voice agent.

🌐 **Live:** [meetzo.vercel.app](https://meetzo.vercel.app) ·
📖 **Guide:** [meetzo.vercel.app/how-to-use](https://meetzo.vercel.app/how-to-use) ·
🔑 **Demo:** `demo@meetai.app` / `Demo@12345`

<p align="center">
  <img src="docs/screenshots/landing.jpg" alt="Meetzo landing page — Meetings that remember everything" width="820" />
</p>

## 📸 Screenshots

| Meetings workspace | AI agents |
| --- | --- |
| <img src="docs/screenshots/meetings.jpg" alt="Meetzo meetings workspace with deep-green sidebar and mint canvas" width="410" /> | <img src="docs/screenshots/agents.jpg" alt="Meetzo AI agents workspace" width="410" /> |

<p align="center">
  <img src="docs/screenshots/how-to-use.jpg" alt="Meetzo how-to-use guide with step-by-step instructions" width="700" />
</p>

---

## ✨ Features

- 📞 Real-time video meetings (Stream Video) with lobby, recording and
  auto-transcription
- 🧠 Custom AI agents with your own instructions per meeting, plus one-click
  templates (Interviewer, Sales Coach, Standup Host, Tutor, Brainstorm
  Partner)
- 🔊 Optional live AI voice agent that joins the call and speaks
  (OpenAI Realtime via Stream — paid, see "AI providers" below)
- 📝 Automatic meeting summaries from the transcript (free Gemini key)
- ✅ AI-extracted action items (owner + due date, tick them off), decisions
  log, and a ready-to-copy follow-up email after every meeting
- 💬 Post-meeting chat Q&A about the meeting (Stream Chat + Gemini/OpenAI)
- 📂 Meeting history with status tracking (upcoming / active / processing /
  completed / cancelled)
- 🔍 Transcript search and video playback with synced transcript
- 📊 Talk-time analytics per speaker, one-click Markdown meeting report
  export, and copy-summary
- ✉️ Copy-invite and add-to-calendar (.ics) for upcoming meetings; meeting
  search matches summaries too
- 🔐 Email/password auth with Better Auth, plus optional GitHub/Google
  social sign-in
- 💳 Optional Polar subscriptions with free-plan limits (3 agents /
  3 meetings) — the app runs free-plan-only when billing is not configured
- ⚙️ Inngest background jobs for transcript processing and summarization
- 📱 Mobile-responsive UI with Tailwind v4 + shadcn/ui

## 📖 How to use

Full step-by-step guide (with demo login, tips and FAQ):
**[/how-to-use](https://meetzo.vercel.app/how-to-use)**

Quick version:

1. **Create an account** (or try the demo: `demo@meetai.app` / `Demo@12345` —
   shared, so use your own account for private meetings)
2. **Create an AI agent** — pick a template (Interviewer, Sales Coach,
   Standup Host, Tutor, Brainstorm Partner) or write your own instructions
3. **Create a meeting** — Copy invite to share the join link, or Add to
   calendar (.ics)
4. **Start the call** — allow camera/mic; recording, captions and transcript
   are automatic. Leave when done.
5. **After the call** — summary, action items, decisions, follow-up email,
   transcript search, talk-time analytics, report download and Ask AI chat

## 🛠️ Tech Stack

| Layer | Technology |
| --- | --- |
| Frontend | Next.js 15 (App Router), React 19, Tailwind CSS v4, shadcn/ui |
| API | tRPC + TanStack Query |
| Auth | Better Auth (email/password, optional GitHub/Google OAuth) |
| Database | Neon Postgres + Drizzle ORM (`drizzle-kit`) |
| Video & chat | Stream Video SDK, Stream Chat SDK |
| Background jobs | Inngest |
| AI (text) | Gemini (free tier) with OpenAI fallback |
| AI (live voice) | OpenAI Realtime via Stream (optional, paid) |
| Billing | Polar (optional, sandbox available) |

## 🤖 AI providers — what needs what

| Feature | Free Gemini key | Paid OpenAI key |
| --- | --- | --- |
| Meeting summary after the call | ✅ | ✅ (fallback) |
| Action items, decisions & follow-up email | ✅ | ✅ (fallback) |
| Post-meeting chat Q&A | ✅ | ✅ (fallback) |
| Live voice agent speaking in the call | ❌ | ✅ required |

With **neither** key, calls, recording, transcripts and history still work;
summaries/Q&A show a clear "AI not configured" placeholder instead of
crashing. See [GEMINI_INTEGRATION.md](./GEMINI_INTEGRATION.md).

---

## 🚀 Getting Started (local)

Prerequisites: Node.js 20+ and free accounts for
[Neon](https://console.neon.tech) (Postgres) and
[Stream](https://dashboard.getstream.io) (Video + Chat). A free
[Gemini API key](https://aistudio.google.com/apikey) enables summaries/Q&A.

```bash
# 1. Clone the repo
git clone https://github.com/Arifcodes11/AI-Powered-Meeting-Assistant-SaaS-Platform.git
cd AI-Powered-Meeting-Assistant-SaaS-Platform

# 2. Install dependencies (npm - this repo uses package-lock.json)
npm install

# 3. Configure environment variables
cp .env.example .env.local
#    then fill in .env.local - every variable is documented in .env.example
#    generate BETTER_AUTH_SECRET with: openssl rand -base64 32

# 4. Create the database tables (Drizzle)
npm run db:push

# 5. Start the dev server
npm run dev
```

Open http://localhost:3000, sign up, create an agent, and start a meeting.

### Local webhooks & background jobs

Stream webhooks and Inngest need to reach your machine:

```bash
# Inngest dev server (no keys needed locally)
npx inngest-cli@latest dev

# Expose localhost for Stream webhooks, then set the webhook URL in BOTH
# Stream apps (Video + Chat) to https://<your-tunnel>/api/webhook
npm run dev:webhook   # ngrok http 3000
```

Enable these Stream webhook events: `call.session_started`,
`call.session_participant_left`, `call.session_ended`,
`call.transcription_ready`, `call.recording_ready`, `message.new`.

### Useful scripts

| Script | What it does |
| --- | --- |
| `npm run dev` | Start the Next.js dev server |
| `npm run build` | Production build |
| `npm start` | Run the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript check (`tsc --noEmit`) |
| `npm run db:push` | Push the Drizzle schema to Postgres |
| `npm run db:studio` | Open Drizzle Studio |

---

## 🌐 Deployment (free tiers, no card)

1. **Database** — create a free [Neon](https://console.neon.tech) project
   and copy the pooled connection string.
2. **Stream** — create a free app at
   [dashboard.getstream.io](https://dashboard.getstream.io) (one app can
   serve both Video and Chat) and copy the API key + secret.
3. **Inngest** — create a free app at [inngest.com](https://www.inngest.com)
   and copy the event key + signing key.
4. **Gemini** — get a free key at
   [aistudio.google.com/apikey](https://aistudio.google.com/apikey).
5. **Vercel** — import this repo at [vercel.com](https://vercel.com)
   (Hobby plan, no card). Framework preset: Next.js. Add every variable
   from [`.env.example`](./.env.example) in Project Settings →
   Environment Variables, with `NEXT_PUBLIC_APP_URL` set to your deployed
   URL (e.g. `https://your-app.vercel.app`) and a freshly generated
   `BETTER_AUTH_SECRET`. Deploy.
6. **Create tables** — run `npm run db:push` once against the production
   `DATABASE_URL` (locally with the prod value in `.env.local`, or via
   Neon's SQL editor).
7. **Wire webhooks** — in both Stream apps set the webhook URL to
   `https://your-app.vercel.app/api/webhook` with the events listed above.
8. **Sync Inngest** — in the Inngest dashboard, sync the app using
   `https://your-app.vercel.app/api/inngest`.
9. **Optional** — add GitHub/Google OAuth apps (callback URLs are in
   `.env.example`), Polar sandbox billing, and/or an OpenAI key for the
   live voice agent. Redeploy after changing env vars.

> The build succeeds even before optional services are configured: missing
> Stream/Gemini/OpenAI/Polar/OAuth keys degrade gracefully with clear
> in-app messages instead of crashing. `DATABASE_URL`,
> `BETTER_AUTH_SECRET` and `NEXT_PUBLIC_APP_URL` are the minimum for a
> working live deployment; Stream + Inngest keys unlock calls and
> post-meeting processing.

## 🔐 Environment variables

Every variable — required vs optional, and where to get it — is documented
in [`.env.example`](./.env.example). Never commit a filled-in `.env` file.

## 📄 License

Private project — all rights reserved.
