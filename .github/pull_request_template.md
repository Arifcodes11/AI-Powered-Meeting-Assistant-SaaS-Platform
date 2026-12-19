## Summary

<!-- What changed and why? Link the issue this closes, e.g. Closes #123. -->

## Type of change

- [ ] `feat` — new feature
- [ ] `fix` — bug fix
- [ ] `docs` — documentation only
- [ ] `refactor` / `test` / `chore` — no behaviour change

## Checklist

- [ ] `npm run lint && npm run typecheck && npm run build` pass, or change is docs-only
- [ ] Affected flow manually verified (auth / agent / meeting / summary) and described below
- [ ] Server/client boundary respected (no DB/secrets/server SDK in client components)
- [ ] Schema change includes `drizzle/` migration; new env var added to `.env.example` (name only)
- [ ] No secrets, tokens, or real personal data added; `.env` files untouched
- [ ] Docs/README/CHANGELOG updated if behaviour or setup changed
- [ ] Change is scoped to one concern and follows [docs/PRINCIPLES.md](docs/PRINCIPLES.md)

## Screenshots / notes

<!-- For UI changes, add before/after screenshots. Note anything reviewers
     should test manually. -->
