# Meetzo — Development Principles

These principles describe how Meetzo is built today and how changes
should be made. Each one points at real structure in this repository.
Meetzo is a full-stack Next.js app, so its separation of concerns is
*internal* (see [ARCHITECTURE.md](ARCHITECTURE.md)) rather than a
frontend/backend folder split.

Live app: https://meetzo.vercel.app

## 1. SOLID

- **Single responsibility:** route files in `src/app/` compose pages;
  feature logic lives in `src/modules/<feature>/` (`ui/`, `server/`,
  `hooks/`, `schemas.ts`, `types.ts`); shared primitives live in
  `src/components/` and `src/lib/`. A module should be understandable
  without reading the whole app.
- **Open/closed:** new meeting/agent behaviour is added as a new module,
  tRPC procedure, or Inngest function — not by growing one giant handler.
- **Interface segregation / dependency inversion:** UI components depend on
  tRPC procedure inputs/outputs and typed schemas (Zod), not on Drizzle
  tables or Stream SDK internals. Server code depends on small wrappers in
  `src/lib/` (`auth.ts`, `stream-video.ts`, `stream-chat.ts`, `gemini*.ts`,
  `polar.ts`) so providers can degrade or be swapped in one place.

## 2. DRY — Don't Repeat Yourself

One schema per concept: Drizzle schema in `src/db/schema.ts`, request/
response validation in module `schemas.ts`, shared constants in
`src/constants.ts`, shared UI in `src/components/` (including `ui/`
primitives). If the same validation or formatting appears in a form, a
tRPC procedure, and a webhook handler, extract it — do not copy it.

## 3. KISS — Keep It Simple

Prefer the framework's way: App Router pages/layouts, tRPC + TanStack
Query for data, Drizzle for SQL, Inngest for background work. No extra
state library, ORM, or queue unless a concrete problem demands it.

## 4. YAGNI — You Aren't Gonna Need It

Optional integrations stay optional. Polar billing, OAuth providers, and
the paid OpenAI live voice agent are feature-flagged by env presence;
missing Stream/Gemini/OpenAI/Polar/OAuth keys degrade gracefully with
clear in-app messages instead of crashing the build or the app. Do not
build for hypothetical scale or providers.

## 5. Separation of concerns (internal, Next.js style)

Meetzo deliberately does **not** split into `frontend/` + `backend/`
folders: Next.js App Router co-locates UI, API routes, and server code in
one deployable, and splitting would break the build and Vercel root
directory for no benefit. The boundary is enforced by folder and by
Next.js server/client rules instead:

- `src/app/` — routes, layouts, and API route handlers
  (`api/auth`, `api/trpc`, `api/webhook`, `api/inngest`).
- `src/modules/*/` — feature slices; `server/` code never imports into
  client components, `ui/` never touches the database.
- `src/trpc/` — typed API layer between UI and server procedures.
- `src/db/` — Drizzle client + schema; only server code imports it.
- `src/lib/` — provider/auth/AI wrappers; secrets stay server-side.
- `src/inngest/` — background functions (post-meeting processing).
- `src/components/`, `src/hooks/` — shared client UI and hooks.

Never import server-only code (DB, secrets, Stream server SDK) into a
client component; `server-only`/`client-only` markers and the build will
complain — treat that as a design error, not an annoyance.

## 6. Twelve-Factor App

- **Config in the environment:** every variable is documented in
  `.env.example` (names only in git; values in Vercel/your `.env.local`).
  `DATABASE_URL`, `BETTER_AUTH_SECRET`, and `NEXT_PUBLIC_APP_URL` are the
  minimum for a working deployment. Only `NEXT_PUBLIC_*` values may reach
  the browser.
- **Backing services as attached resources:** Neon Postgres, Stream,
  Inngest, and Gemini are reached through env-configured clients.
- **Stateless processes / disposability:** auth via Better Auth, data in
  Postgres, background work in Inngest — the web process holds no
  irreplaceable state.
- **Logs as streams:** rely on platform logs; never log secrets, tokens,
  or meeting transcripts.

## 7. Secure by design

- Auth is Better Auth (email/password, optional GitHub/Google OAuth);
  authorisation checks belong in tRPC procedures/server code, never only
  in the UI.
- Webhooks (`/api/webhook` for Stream, `/api/inngest` for Inngest) must
  verify provider signatures/keys before acting.
- Secrets are server-only env vars; rotate anything that ever lands in
  chat, an issue, or a commit. Report vulnerabilities per
  [SECURITY.md](../SECURITY.md).
- Validate all external input (forms, tRPC inputs, webhook payloads) with
  schemas at the boundary.

## 8. Testing and verification

There is no large automated test suite today, so the verification bar is:
`npm run lint`, `npm run typecheck`, and `npm run build` pass, plus a
manual pass over the affected flow (sign-up/login, agent creation, meeting
join, summary) on a preview/local build. New pure logic (parsing,
insights, formatting) should be extracted so it *can* be unit-tested, and
bug fixes should note how they were reproduced and verified.

## 9. Conventional Commits and PR reviews

Commits follow Conventional Commits (`feat:`, `fix:`, `docs:`,
`refactor:`, `chore:`), scoped where useful (e.g. `feat(meetings): ...`).
Work on short-lived `feature/*`/`fix/*`/`docs/*` branches and land via a
reviewed pull request — see [CONTRIBUTING.md](../CONTRIBUTING.md).
Reviewers check, in order: auth/data exposure, server/client boundary,
correctness, then style.

## 10. Honest product behaviour

If a provider key is missing, the UI says so plainly instead of failing
silently or faking results. AI output is labelled as AI-generated, sample
or illustrative content is labelled as such, and metrics are never
invented.
