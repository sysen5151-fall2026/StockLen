# SR-08 / SWR-03: outbound evidence projection and fallback containment

## Locate and extract
User requested fixing D-05 and D-06. Sources: current API contract, PUBLISHED-WORKFLOWS, IO.05/09, IF.04, SR-02/08, SWR-03/04, SYS-IF-04, ADR-I09, supplemental IV-05B/E. The current UI constructs event evidence and stock-period evidence; the backend forwards the entire JSON, and missing-key local fallback bypasses bounded validation.

## Constrain and prompt
Implement typed, recursive field projection matching only the two existing UI evidence payloads; exclude unknown top-level and nested fields, keep valid field names, source dates, references, ranking IDs and numerical units. Use one shared bounded semantic check for both server and browser fallback. Keep existing workflows, layout, retry behavior, calculated results, endpoints and dependencies. Do not treat a technical schema as external provider authorization or general factual verification. Verify both modes with synthetic fixtures, no live keys. Changes limited to news-ai.mjs, market-api.mjs, event-dashboard.mjs, Worker build, relevant tests, interface documentation, this log and evidence. Reconcile D-05/06 and model IDs; review not yet confirmed by a human.

## Review and reconcile
18/18 repository tests passed, plus IV-05B and IV-05E reruns; all 40 interleaved responses and four UI failure/retry checks passed again. The bundled Worker passed a synthetic event allowlist control and three required asset checks. The fallback harness invokes UI event handlers using simulated DOM and model, not a real browser model. Technical field projection and shared guard are implemented; formal outbound data approval, live provider acceptance, general semantic accuracy and maintainer delivery remain open. Human review pending.
