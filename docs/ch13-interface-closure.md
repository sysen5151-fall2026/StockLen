# Chapter 13 supplemental interface verification

Execution: December 7, 2026 (Eastern time). Current repository source blobs verified byte-for-byte: server/market-api.mjs 406e16b8bcbfaa312f0d2b341dd4e8186a24e5fa; website/research/event-dashboard.mjs 7cb8dc5eb71f003a56f6171a41bc30103f4865c4. Node v24.22.3, Python 3.12.16. Baseline: `node --test tests/*.test.mjs` 16/16. No production source, layout, deployment, model or real vendor account was changed.

Reproduce:
```sh
node --test tests/*.test.mjs
node scripts/ch13-interface-closure.mjs
node scripts/ch13-interface-ui.mjs
```

The scripts run unchanged repository API/UI modules against injected synthetic responses. The UI harness uses a minimal DOM and dispatches the actual module's event handlers; it is not a real Chromium rendering benchmark. The attempted headless Chromium launch failed because the executable was unavailable. No external provider calls were made.

| Check | Model link | Result | Evidence |
|---|---|---|---|
| IV-10A | IO.10/IF.01, SYS-IN-05, SWR-05, CR-17 | PASS (controlled) | 20 interleaved history responses for separate ticker/date scopes; exact dates and closes, 2 upstream fixture calls after caching. |
| IV-10B | IO.10/IF.01, SYS-IN-05 | PASS (controlled) | 20 simultaneous grouped-window responses; AAPL and MSFT/NVDA request projections remained separate. |
| IV-05A | IO.05/09, SYS-IF-04, SWR-03 | PASS (controlled) | Expected period evidence arrived unchanged at the mocked Gemini endpoint; server-side authentication header and host confirmed. |
| IV-05B | IO.05/09, SR-08/SWR-03 | OPEN | Unknown synthetic sentinel field forwarded unchanged, HTTP 200; complete approved allowlist absent. No sensitive data used. |
| IV-05C | IO.05/09, IF.04 | PASS (controlled) | Five invalid requests (cross-origin, GET, invalid ticker, excessive payload, missing key) yielded 403/405/400/413/503; zero upstream invocations. |
| IV-05D | IO.05/09, IF.04 | PASS (controlled) | Three simulated Gemini statuses 429/401/500 yielded 429/502/502. |
| IV-06A | IO.06, SYS-IF-05, SR-06 | PASS (controlled) | Four routes returned 503 without keys; zero upstream calls. |
| IV-06B | IO.06, SYS-IF-05, SR-06 | OPEN | Dedicated maintainer channel absent; HTTP 503 does not verify maintainer delivery. |
| IV-02A/B | IO.02/IF.04, SYS-IF-01, SWR-04 | PASS (controlled UI logic) | UC.1 actual mocked API rejected 900% causal output (502); computed AAPL/MSFT 3.92% results retained, invalid analysis hidden, retry visible; valid retry preserved table text. |
| IV-02C/D | IO.02/IF.04, SYS-IF-01, SWR-04 | PASS (controlled UI logic) | UC.2 actual mocked API returned 502; 8.00% period result and chart element retained, invalid analysis hidden, retry visible; valid retry returned ranked news and kept result. No canvas rendering measured. |
| IV-05E | IO.05/09, SYS-IF-04, SR-08/SWR-03 | OPEN | Missing-key 503 triggered simulated browser model. Unsupported 900% causal text was displayed; server guard not applied to fallback. No actual browser model used. |

Reconciliation: IV-10A/B close the bounded interleaving checks, not a separately versioned IF.01 message or all possible contexts. IV-02A-D establish controlled UI state/retry behavior, not real browser rendering timing. IV-05B/E concretely reproduce the already identified ADR-I09 allowlist and on-device containment gaps. Classify D-05 as interface specification/approval gap and D-06 as code containment gap. IO.06 dedicated status channel remains absent. No real-provider capacity or data-display authorization is claimed. Human review of this supplemental increment is pending.

Source links: scripts/ch13-interface-closure.mjs (ac16327), scripts/ch13-interface-ui.mjs (06ddece); current API contract docs/current-api-contract.md; native I-squared P.0 (171150) and P.2 (290840).
