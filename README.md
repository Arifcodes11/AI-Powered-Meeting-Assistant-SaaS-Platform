<div align="center">

<img src="public/logo.svg" alt="Meetzo logo" width="72" />

# Meetzo

### AI-powered meeting assistant — meetings that remember everything

Video calls with custom AI agents, automatic transcripts and recordings,
and Gemini-powered summaries, action items and follow-ups after every call.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-meetzo.vercel.app-059669?style=for-the-badge)](https://meetzo.vercel.app)
[![How to Use](https://img.shields.io/badge/Guide-How%20to%20Use-0d4a34?style=for-the-badge)](https://meetzo.vercel.app/how-to-use)
[![Next.js](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)

| 🌐 Live app | 📖 Guide | 🔑 Demo login |
| :---: | :---: | :---: |
| [meetzo.vercel.app](https://meetzo.vercel.app) | [/how-to-use](https://meetzo.vercel.app/how-to-use) | `demo@meetai.app` / `Demo@12345` |

</div>

---

## 📸 Screenshots

<table>
  <tr>
    <td align="center" width="50%">
      <img src="docs/screenshots/landing.jpg" alt="Meetzo landing page" width="380" /><br />
      <sub><b>Landing</b> — product overview &amp; sign-up</sub>
    </td>
    <td align="center" width="50%">
      <img src="docs/screenshots/meetings.jpg" alt="Meetzo meetings workspace" width="380" /><br />
      <sub><b>Meetings</b> — workspace, status &amp; search</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <img src="docs/screenshots/agents.jpg" alt="Meetzo AI agents workspace" width="380" /><br />
      <sub><b>AI Agents</b> — templates &amp; custom instructions</sub>
    </td>
    <td align="center" width="50%">
      <img src="docs/screenshots/how-to-use.jpg" alt="Meetzo how-to-use guide" width="380" /><br />
      <sub><b>How to Use</b> — step-by-step guide &amp; FAQ</sub>
    </td>
  </tr>
</table>

---

## ✨ Features

| | Feature |
| :---: | --- |
| 📞 | **Video meetings** — Stream Video with lobby, 1080p recording, live captions & auto-transcription |
| 🧠 | **Custom AI agents** — your instructions per meeting + templates: Interviewer, Sales Coach, Standup Host, Tutor, Brainstorm Partner |
| 📝 | **AI summaries** — generated from the transcript with a free Gemini key |
| ✅ | **Action items & decisions** — owner + due date, tick them off; ready-to-copy follow-up email |
| 💬 | **Ask AI** — post-meeting chat Q&A about what was discussed |
| 📊 | **Talk-time analytics** — per-speaker bars, Markdown report export, copy summary |
| ✉️ | **Invites** — copy-invite link & add-to-calendar (.ics); search matches summaries |
| 🔍 | **Transcript search** — find any moment, watch the recording |
| 🔐 | **Auth** — Better Auth email/password + optional GitHub/Google sign-in |
| ⚙️ | **Background processing** — Inngest jobs for transcript → summary pipeline |
| 💳 | **Optional billing** — Polar subscriptions with free-plan limits (3 agents / 3 meetings) |
| 🔊 | **Live voice agent** *(optional, paid)* — OpenAI Realtime agent that speaks in the call |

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
git clone https://github.com/Arifcodes11/meetzo.git
cd meetzo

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


## 🛠️ Development & project structure

Meetzo is a single full-stack Next.js app (no `frontend/`/`backend/`
split): UI routes in `src/app/`, feature modules in `src/modules/`, typed
API in `src/trpc/`, data in `src/db/`, background jobs in `src/inngest/`.

| Guide | What it covers |
|---|---|
| [docs/PRINCIPLES.md](docs/PRINCIPLES.md) | Development principles: SOLID, DRY, KISS, YAGNI, security, testing |
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | Internal separation, request/data flow, why no frontend/backend split |
| [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md) | Local setup, scripts, env var names |
| [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) | Vercel root directory, webhooks, Inngest sync, rollback |
| [CONTRIBUTING.md](CONTRIBUTING.md) | Branching, Conventional Commits, PR process |
| [CHANGELOG.md](CHANGELOG.md) | Release history (Keep a Changelog) |
| [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) · [SECURITY.md](SECURITY.md) · [SUPPORT.md](SUPPORT.md) | Community, security reporting, help |

## 🛡️ Security

- **Authentication** — Better Auth email/password (min. 10-char passwords,
  secure httpOnly cookies, 7-day sessions) with built-in rate limiting on
  sign-in/sign-up endpoints; optional GitHub/Google OAuth.
- **Ownership isolation** — every meeting, agent, transcript and action item
  is scoped to its owner server-side (tRPC); Stream video/chat tokens are
  only minted for meetings you own, with least-privilege `user` role.
- **Webhooks** — Stream webhooks require a matching API key (timing-safe
  compare) **and** a valid signature; payloads are schema-validated,
  size-capped and idempotent, so redeliveries can't re-trigger AI jobs.
- **SSRF protection** — transcript files are fetched server-side only from
  allowlisted Stream storage hosts (HTTPS, redirect re-validation, timeout
  and size caps).
- **Browser hardening** — Content-Security-Policy, HSTS, frame denial,
  `nosniff`, strict referrer policy and a Permissions-Policy that grants
  camera/microphone to this origin only.
- **Rate limits & input caps** — token minting, meeting/agent creation and
  AI Q&A are rate-limited; names, instructions and questions are
  length-capped and validated with Zod.
- **Secrets** — keys live only in environment variables (never committed;
  `.env*` is git-ignored). Only public Stream API keys use `NEXT_PUBLIC_`.

Found a vulnerability? Please report it privately to the maintainer via
[GitHub](https://github.com/Arifcodes11) instead of opening a public issue.

## 📄 License

[MIT](./LICENSE) © Mohammed Arif

---

<div align="center">
<sub>Built by <a href="https://github.com/Arifcodes11">Mohammed Arif</a> · © 2026 Mohammed Arif</sub>
</div>
