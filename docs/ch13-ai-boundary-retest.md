# D-05 and D-06 corrective retest — December 7, 2026 (Eastern)

**Scope:** SR-08, SWR-03/04, SYS-IF-04, IO.05/09, IF.04, P.4, ADR-I09. No real provider calls, secrets, new dependencies, UI layout or use-case changes. Both current UI payload types use a typed recursive projection in news-ai.mjs. The Worker and browser share containedAnalysis; local fallback errors use the existing retry/status path. The server validates required period closes and distinct article IDs before calling the model.

| Check | Before | After (controlled) |
|---|---|---|
| D-05 / IV-05B | Extra sentinel field forwarded | Top-level and nested unknown fields removed from event and period inputs; required fields and IDs retained. Wrong-type required title or missing article ID returns 400. Unknown numeric field cannot authorize a 900% claim. |
| D-06 / IV-05E | Mock on-device 900% causal text displayed | Mocked invalid percentage and direct causality rejected; AI result hidden; calculated price table retained; valid 3.92% fallback retry displayed. |
| D-01 / AI-02 | Bounded server control | Original rejection and valid control pass. |
| D-02 / adjusted history | Existing correction | Regression pass. |
| IV-10A/B | 40/40 | 40/40 interleaved responses passed. |
| IV-02A-D | 4/4 | Both workflows retain computed results on error and recover on valid retry. |
| IV-06 | Partial | Four missing-key 503 responses pass; dedicated maintainer channel remains absent. |

Execution: Node 24.22.3; baseline + two new tests **18/18** passed. Supplemental API and UI scripts passed all assertions; IV-06B remains OPEN. The UI script executes actual product JS with a minimal DOM/event harness, not real browser rendering. The built Worker passed a mocked event request allowlist check and returned HTTP 200 for three required static assets.

Reproduce:
```sh
node --test tests/*.test.mjs
node scripts/ch13-interface-closure.mjs
node scripts/ch13-interface-ui.mjs
python scripts/build_site.py
python -X utf8 scripts/build_worker.py .site dist/server/index.mjs
node --check dist/server/index.mjs
```

The earlier observation remains preserved at c8a0daa. Technical D-05/D-06 closure is bounded to tested behavior. The schema is not proof of formal approval of free-text, licensed data, or supplier terms. The guard is not a general factual verifier. Real model/browser performance and live provider acceptance remain open.
