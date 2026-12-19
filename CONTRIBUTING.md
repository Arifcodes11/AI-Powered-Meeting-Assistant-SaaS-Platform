# Contributing to Meetzo

Thanks for helping. Meetzo is maintained by Mohammed Arif
([@Arifcodes11](https://github.com/Arifcodes11)). Please read
[docs/PRINCIPLES.md](docs/PRINCIPLES.md) and
[docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) first — especially the
internal server/client separation (this is a single Next.js app; do not
introduce a `frontend/`/`backend/` split).

## Branching

- `main` is the deployable branch.
- Short-lived branches: `feature/<slug>`, `fix/<slug>`, `docs/<slug>`,
  `refactor/<slug>`, `chore/<slug>`.

## Commits — Conventional Commits

```text
feat(meetings): add action-item export
fix(auth): handle expired session on dashboard
docs: document deployment checklist
```

Types: `feat`, `fix`, `docs`, `refactor`, `test`, `chore`, `ci`.
One concern per commit; explain *why* in the body when it is not obvious.

## Pull requests

1. Keep PRs small and single-concern; add screenshots for UI changes.
2. Fill in the PR template and link the issue.
3. Checks before requesting review:
   - `npm run lint && npm run typecheck && npm run build`
   - Manual verification of the affected flow, described in the PR.
4. Schema changes must include the generated `drizzle/` migration.
   New env vars must be added (name only) to `.env.example`.
5. A maintainer review is required before merge. Address comments with new
   commits; do not force-push over a review in progress without saying so.

## Local setup

See [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md): Node 20+, `npm install`,
copy `.env.example` to `.env.local`, `npm run db:push`, `npm run dev`.
Never commit a filled env file, tokens, or real meeting/personal data.

## Code style

- TypeScript strict, 2-space indent (`.editorconfig`); ESLint config in
  the repo is authoritative.
- Feature code goes in `src/modules/<feature>/` (`ui/` vs `server/`);
  shared UI in `src/components/`; provider wrappers in `src/lib/`.
- Server-only code (DB, secrets, Stream server SDK) must never be imported
  by client components.

## Reporting bugs and requesting features

Use the issue templates. For security problems, follow
[SECURITY.md](SECURITY.md) instead of opening a public issue. By
participating you agree to the [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).
