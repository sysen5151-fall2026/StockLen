# Request context increment — 2026-12-17

## LOCATE / EXTRACT

The existing 16-case retest identified missing explicit context identity in V-115 (accepted/applied configuration version), V-IF-01 (IF.01 P.1/P.2 request context trace), and V-SWR-05 (analysis date plus request/configuration identity through processing and display). Existing guards and selected stock/date/window fields did not by themselves prove identity correspondence. Preserve the existing two workflows, market calculation, AI evidence allowlist, and UI layout.

## CONSTRAIN / PROMPT

Implement only an internal immutable research request context and an explicit shared configuration identity derived from versioned research policy and eligible stock universe. Bind the context at the validated user action, attach Request ID, Configuration ID, and analysis date to same-origin API requests, validate configuration/date on the receiving side, and verify identity correspondence on returned responses before use. Maintain per-caller identity even when supplier data are cached. Carry identity to downstream evidence processing, retry calls and result DOM metadata. New logical research operations receive a unique request ID; retries of the same operation retain it. Do not send internal identity metadata to Massive or Gemini. Do not modify the visible layout, calculations, accepted business scope, supplier agreements, or authentication. Only change the relevant research modules, server data routes, product packaging, tests/harness and verification documentation. Use existing native JavaScript and Python build scripts; add no dependency. Preserve untagged legacy direct API clients.

Acceptance: matching config identities at browser and server; reject stale, incomplete or mismatched identity/date; preserve 40 interleaved scoped responses without cross-mixing; verify both workflows and retries from frontend through API to results; reject tampered response identity rather than displaying it; regression and packaged build pass. Use deterministic supplier fixtures, disclose any live-deployment limitation, and do not convert missing supplier permissions into a pass.

## GENERATE / REVIEW / RECONCILE

Implementation and verification are documented in `docs/request-context-verification-2026-12-17.md`. The existing requirement acceptance criteria are not rewritten.
