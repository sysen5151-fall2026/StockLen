# Research request context verification — 2026-12-17

This increment addresses the explicit identity gaps in V-115, V-IF-01 and V-SWR-05 from the preceding 16-case verification retest. The source baseline before this increment was `8ccd618cb43007bb6b4cf5a73a2445b7ba9b3c52` (documentation-only successor of `00fbd5a1cd9aa11fa784d65cdc222a9bfc48eafb`).

## Implementation and interface

Each validated research action establishes an immutable context: UUID v4 Request ID, Configuration ID, analysis date, workflow and selected scope (where applicable: stock ticker list, start/end dates, event horizon and article identifier). An event ranking and its interpretation/retries share one request ID; a stock-period study and its price, news, reference and AI requests/retries share another. News discovery has its own ID, retained for pagination. A new operation receives a different ID.

The same-origin API uses `X-StockLens-Request-ID`, `X-StockLens-Configuration-ID`, and `X-StockLens-Analysis-Date`. The configuration ID is a named policy revision and deterministic checksum of that policy and the eligible stock universe. This checksum is not a security credential. Revision identifiers must be bumped when research policy changes. The server independently calculates the applied configuration and refuses stale or partial context; it checks the query/AI analysis date against the context. Responses echo valid request context per caller after acquisition/cache access; the frontend rejects mismatching response metadata. Existing untagged direct API clients remain compatible. Market and AI suppliers receive their existing allowed request inputs, not these internal IDs. The result containers/rows and AI outputs carry data-request-id, data-configuration-id, data-analysis-date attributes. No visible UI, workflow, price-return method or analysis business logic was changed.

## Verification evidence (controlled current source)

Runtime: Node v24.24.0. Supplier responses in the tests are deterministic fixtures, not external service measurements.

| Evidence | Result |
| --- | --- |
| `node --test tests/*.test.mjs` | 24/24 passed, including all 19 pre-existing tests and 5 new context tests. |
| Configuration identity | Stable for the same policy/universe, changes with stock-universe changes, identical accepted/applied configuration for tagged requests, immutable selection and unique UUIDs. |
| Interleaving and cache | 40/40 tagged concurrent market-window, news and history requests echoed the exact caller context, even with shared upstream cache/deduplication; selected ticker/date data retained. |
| Negative checks | Invalid UUID, missing metadata, invalid date, stale config, date mismatch and tampered response metadata rejected. No provider access on malformed/stale/different date history requests. AI mismatched date rejected before supplier call with available key. |
| AI and ranking | Valid period evidence accepted with matching ID/date and scope; ranking rejects wrong stock, date or horizon. Internal IDs not sent to synthetic suppliers. |
| `node scripts/ch13-interface-ui.mjs` | 8/8 checks passed, including CTX-UC1 (news-first market/evidence/AI retry), CTX-UC2 (stock-first price/news/reference/AI retries and final result), CTX-MISMATCH (altered response rejected and previous ranking hidden). This executes actual UI and API modules in a minimal DOM harness; it does not claim visual browser rendering or live supplier response. |
| `node scripts/ch13-interface-closure.mjs` | 7 controlled checks passed; pre-existing IV-06B maintainer-status gap remains open. |
| `python scripts/build_site.py`; `python scripts/build_worker.py .site dist/server/index.mjs`; `node --check dist/server/index.mjs` | Pass. Packaged Worker smoke checks: 4/4 pass (tagged missing-key 503 echoes IDs; stale configuration 400; legacy 503; context module asset served). |

## Disposition and limitations

| Native test case | Controlled integrated result | Deployment disposition |
| --- | --- | --- |
| V-115 | PASS: accepted and independently applied configuration IDs match; invalid configuration rejected. | Live deployment/version correspondence still to be confirmed. |
| V-IF-01 | PASS: validated selected stocks, date/anchor/window and request/configuration context retained across P.1/P.2; 40 concurrent scoped calls and UI mismatch rejection. | Live deployment/version correspondence still to be confirmed. |
| V-SWR-05 | PASS: request ID, configuration ID and analysis date retained in acquired/processed evidence, AI calls/retries and final result DOM metadata over both workflows. | Live deployment/version correspondence still to be confirmed. |

The hosted site source connection encountered a TLS certificate verification error; no TLS validation was disabled. The controlled implementation evidence does not by itself establish that the published site is running this revision. Until the hosted build is confirmed, the native operational verification disposition remains In Progress. V-122, V-123, V-124 and V-SWR-02 (supplier terms and onward-use authorization) and IV-06B are outside this increment and are not closed. The existing test criteria and historical results remain unchanged.
