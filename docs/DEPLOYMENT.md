# Deploying Meetzo

Free tiers, no card. Live app: https://meetzo.vercel.app

## Topology

| Piece | Service | Root directory / notes |
|---|---|---|
| Web app (UI + API routes) | Vercel Hobby, Next.js preset | Root directory is the **repository root** — do not set it to a subfolder; there is no `frontend/`/`backend/` split |
| Database | Neon Free Postgres | Pooled `DATABASE_URL`; tables created with `npm run db:push` |
| Video & chat | Stream (free app) | One app can serve Video + Chat; webhooks → `https://<app>.vercel.app/api/webhook` in both Stream apps |
| Background jobs | Inngest (free) | Sync the app at `https://<app>.vercel.app/api/inngest` |
| AI (text) | Gemini free tier | `GEMINI_API_KEY`; OpenAI optional (fallback / paid live voice) |
| Billing | Polar (optional, sandbox) | App works without it |

## Configuration

Add every variable from `.env.example` in Vercel Project Settings →
Environment Variables, with `NEXT_PUBLIC_APP_URL` set to the deployed URL
and a freshly generated `BETTER_AUTH_SECRET`. Minimum for a working live
deployment: `DATABASE_URL`, `BETTER_AUTH_SECRET`, `NEXT_PUBLIC_APP_URL`.
Stream + Inngest keys unlock calls and post-meeting processing; missing
optional keys degrade gracefully with clear in-app messages. Redeploy
after changing env vars. Never commit real values.

## Deploy checklist

1. Import the repo in Vercel (Hobby), framework preset Next.js, root
   directory = repository root, install/build commands left as detected
   (`npm install` / `npm run build`).
2. Set env vars (above) and deploy.
3. Run `npm run db:push` once against the production `DATABASE_URL`.
4. Wire Stream webhooks (both apps) to `/api/webhook` with the events
   listed in the README; sync Inngest at `/api/inngest`.
5. Verify: live URL loads, sign-up/login works, agent creation works, and
   (with Stream keys) a meeting can be created/joined.
6. Optional: GitHub/Google OAuth apps (callback URLs in `.env.example`),
   Polar sandbox, OpenAI key — then redeploy.

## Free-tier caveats (known, accepted)

- Vercel Hobby has a daily deployment limit; batch pushes instead of
  deploying every small commit. A docs-only change needs no redeploy.
- Neon/Stream/Inngest/Gemini free quotas apply; the app degrades with
  clear messages when an optional provider is unavailable.
- The live voice agent needs a paid OpenAI key and is off by default.

## Rollback

Redeploy the previous known-good deployment from the Vercel dashboard (or
revert the commit on `main` and push). Keep Drizzle schema changes
additive/backward-compatible so the previous build can run against the
current database during a rollback. Re-check webhook/Inngest URLs if the
production domain ever changes.
