# Meetzo — Architecture

Meetzo is an AI-powered meeting assistant: users create agents, run video
meetings with Stream, and get transcripts, summaries, action items, and
talk-time analytics processed in the background, with Gemini for text AI.

- **Live app:** https://meetzo.vercel.app (Vercel, repository root)
- **Stack:** Next.js 15 (App Router) + React 19, tRPC + TanStack Query,
  Better Auth, Drizzle ORM on Neon Postgres, Stream Video/Chat, Inngest,
  Gemini (OpenAI fallback / optional live voice), Polar (optional billing)

## Why there is no frontend/ + backend/ split

Meetzo is a single full-stack Next.js deployable. The App Router serves
pages, API routes, and server code from one build with one Vercel root
directory (the repository root). Splitting it into `frontend/` and
`backend/` folders would break Next.js routing, imports, and the Vercel
build, and would not create a real boundary — the same process serves
both sides. Separation is therefore **internal and explicit**, enforced by
folder structure and Next.js server/client component rules:

```text
meetzo/
├── src/
│   ├── app/                  # Routes (App Router) — the "frontend" surface
│   │   ├── (auth)/           # sign-in / sign-up pages
│   │   ├── (dashboard)/      # authenticated app pages
│   │   ├── call/             # in-call experience
│   │   ├── how-to-use/       # in-app guide
│   │   ├── api/              # Route handlers — the "backend" surface
│   │   │   ├── auth/         # Better Auth handler
│   │   │   ├── trpc/         # tRPC endpoint
│   │   │   ├── webhook/      # Stream webhooks (signature-verified)
│   │   │   └── inngest/      # Inngest serve endpoint
│   │   ├── layout.tsx · page.tsx · globals.css
│   ├── modules/              # Feature slices (agents, auth, call,
│   │   └── <feature>/        #   dashboard, home, meetings, premium)
│   │       ├── ui/           #   client components for the feature
│   │       ├── server/       #   server procedures/logic (never in client)
│   │       ├── hooks/ · schemas.ts · types.ts · params.ts
│   ├── trpc/                 # init, routers, client, query client, server caller
│   ├── db/                   # Drizzle client (index.ts) + schema.ts — server only
│   ├── lib/                  # auth, Stream, Gemini/AI, Polar, utils wrappers
│   ├── inngest/              # client.ts + functions.ts (background jobs)
│   ├── components/           # shared UI (+ ui/ primitives)
│   ├── hooks/                # shared client hooks
│   └── constants.ts
├── drizzle/                  # generated SQL migrations + meta
├── public/                   # static assets
├── docs/                     # principles, architecture, dev, deployment
│   └── screenshots/
├── .env.example              # every variable name, documented
└── package.json              # npm scripts: dev/build/lint/typecheck/db:*
```

Rules that keep the boundary real:

1. Client components (`ui/`, `components/`, pages) never import `src/db`,
   server SDKs, or secrets. They call tRPC procedures.
2. Server code (`modules/*/server`, `src/trpc/routers`, `src/app/api`,
   `src/inngest`, `src/lib` server wrappers) owns auth checks, DB access,
   and provider calls.
3. Shared contracts are Zod schemas + TypeScript types, not DB rows.

## Request / data flow

```text
Browser (React, TanStack Query)
  → tRPC client → /api/trpc → module server procedures
      → Better Auth session check → Drizzle → Neon Postgres
      → Stream (video/chat tokens, calls) · Gemini (summaries/Q&A)
Stream webhooks → /api/webhook → Inngest events
  → src/inngest/functions.ts (transcription/summary/action-item processing)
  → results stored in Postgres, read back via tRPC
```

## Key design points

- **Auth:** Better Auth with email/password and optional GitHub/Google
  OAuth; session/authorisation enforced server-side in procedures.
- **Meetings:** Stream Video for calls, Stream Chat for in-call chat;
  webhook events (`call.session_started/ended`,
  `call.transcription_ready`, `message.new`, …) drive post-meeting
  processing through Inngest rather than blocking requests.
- **AI:** Gemini for summaries/Q&A/insights with graceful fallback;
  OpenAI is optional (fallback text and the paid live voice agent).
  See `GEMINI_INTEGRATION.md` in the repo root.
- **Billing:** Polar is optional/sandbox; the app works without it.
- **Graceful degradation:** the build and app succeed before optional
  services are configured; missing keys produce clear in-app messages.
  Minimum live config: `DATABASE_URL`, `BETTER_AUTH_SECRET`,
  `NEXT_PUBLIC_APP_URL`.

## Data and deployment

Neon Postgres (via Drizzle) is the source of truth; schema changes go
through `drizzle-kit` (`npm run db:generate` / `db:push`) and the SQL in
`drizzle/` is committed. Deployment is Vercel from the repository root —
see [DEPLOYMENT.md](DEPLOYMENT.md) and [DEVELOPMENT.md](DEVELOPMENT.md).
