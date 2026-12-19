# Changelog

All notable changes to Meetzo are documented here.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project aims to follow [Semantic Versioning](https://semver.org/spec/v2.0.0.html).
No version tags have been published yet, so entries are grouped under
Unreleased until a first tagged release is cut.

## [Unreleased]

### Added

- Professional development structure: `docs/` (principles, architecture
  documenting the internal Next.js separation, development, deployment),
  contributing guide, code of conduct, security/support policies, issue &
  PR templates, CODEOWNERS, Dependabot (npm), `.editorconfig`,
  `.gitattributes`.

### Existing live product (for context)

- AI meeting assistant: agents, Stream video/chat meetings, transcripts,
  Gemini summaries/Q&A, action items, talk-time analytics, meeting
  reports, and an in-app how-to-use guide.
- Stack: Next.js 15 App Router + React 19, tRPC + TanStack Query, Better
  Auth, Drizzle on Neon Postgres, Stream, Inngest, Gemini; Vercel free
  tier, no card. Optional OpenAI live voice and Polar billing degrade
  gracefully when unconfigured.
