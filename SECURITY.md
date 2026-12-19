# Security Policy

## Supported versions

Only the current `main` branch and the live deployment of Meetzo are
supported. There are no maintained release branches.

## Reporting a vulnerability

Please **do not** open a public issue for a security problem, and never
include real secrets, tokens, or personal data in a report.

1. Preferred: use GitHub's private vulnerability reporting for this
   repository (Security tab → "Report a vulnerability"), if available.
2. Otherwise, contact the maintainer, Mohammed Arif
   ([@Arifcodes11](https://github.com/Arifcodes11)), privately via GitHub
   with a description, affected area, and steps to reproduce using demo
   data only.

You should get an acknowledgement when the maintainer next reviews
reports; this is a free-tier portfolio project, so there is no guaranteed
response SLA. Please allow time for a fix before public disclosure.

## Scope notes

Meeting content, transcripts, and auth sessions are sensitive:
reports must use demo data only and must not include real transcripts,
Stream/Inngest keys, database URLs, or session tokens. Webhook
signature-verification bypasses and cross-user data access (seeing
another user's agents/meetings) are critical.
