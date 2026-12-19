# Developing Meetzo

## Prerequisites

- Node.js 20+ and npm (this repo uses `package-lock.json`)
- Free accounts for Neon (Postgres) and Stream (Video + Chat) for full
  functionality; a free Gemini API key enables summaries/Q&A

## Repository structure

Meetzo is one full-stack Next.js app — no `frontend/`/`backend/` split.
Internal separation (`src/app`, `src/modules`, `src/trpc`, `src/db`,
`src/lib`, `src/inngest`, `src/components`) is documented in
[ARCHITECTURE.md](ARCHITECTURE.md); design rules are in
[PRINCIPLES.md](PRINCIPLES.md). Keep server-only code out of client
components.

## Local setup

```bash
git clone https://github.com/Arifcodes11/meetzo.git
cd meetzo
npm install
cp .env.example .env.local   # fill in values; every variable is documented there
                             # BETTER_AUTH_SECRET: openssl rand -base64 32
npm run db:push              # create tables in your Neon database
npm run dev                  # http://localhost:3000
```

Sign up, create an agent, and start a meeting to smoke-test the flow.

### Local webhooks and background jobs

Stream webhooks and Inngest need to reach your machine:

```bash
npx inngest-cli@latest dev   # Inngest dev server (no keys needed locally)
npm run dev:webhook          # ngrok http 3000 — set the tunnel URL + /api/webhook
                             # in BOTH Stream apps (Video + Chat)
```

Enable the Stream webhook events listed in the README
(`call.session_started`, `call.session_participant_left`,
`call.session_ended`, `call.transcription_ready`,
`call.recording_ready`, `message.new`).

## Scripts

| Script | What it does |
|---|---|
| `npm run dev` | Next.js dev server |
| `npm run build` | Production build |
| `npm start` | Run the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run db:push` | Push Drizzle schema to Postgres |
| `npm run db:generate` | Generate a Drizzle migration |
| `npm run db:studio` | Open Drizzle Studio |

## Environment variables (names only)

`.env.example` is the single source of truth — required vs optional and
where to get each value. Names include `DATABASE_URL`,
`BETTER_AUTH_SECRET`, `NEXT_PUBLIC_APP_URL`, the Stream Video/Chat key
pairs, `INNGEST_EVENT_KEY` / `INNGEST_SIGNING_KEY`, `GEMINI_API_KEY`, and
optional `OPENAI_API_KEY`, GitHub/Google OAuth, and Polar variables.
Only `NEXT_PUBLIC_*` values are exposed to the browser. Never commit a
filled `.env`/`.env.local`.

## Before opening a PR

1. `npm run lint && npm run typecheck && npm run build` pass.
2. Manually verify the affected flow (auth, agent, meeting, summary) —
   note what you tested in the PR.
3. Schema changes include the generated `drizzle/` migration.
4. No secrets added; `.env.example` updated if a variable was added.
5. Conventional Commit message; see [CONTRIBUTING.md](../CONTRIBUTING.md).
