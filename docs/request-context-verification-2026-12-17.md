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
| `node scripts/ch13-interface-closure.mjs` | 7 controlled checks passed; IV-06B remains OPEN in the controlled harness for a dedicated status channel. The separate authenticated pull-based IO.06 path and real recovery were already verified in [the December 7 live record](ch13-live-interface-verification.md). |
| `python scripts/build_site.py`; `python scripts/build_worker.py .site dist/server/index.mjs`; `node --check dist/server/index.mjs` | Pass. Packaged Worker smoke checks: 4/4 pass (tagged missing-key 503 echoes IDs; stale configuration 400; legacy 503; context module asset served). |

## Initial disposition and limitations (before deployment; superseded below)

| Native test case | Controlled integrated result | Deployment disposition |
| --- | --- | --- |
| V-115 | PASS: accepted and independently applied configuration IDs match; invalid configuration rejected. | Live deployment/version correspondence still to be confirmed. |
| V-IF-01 | PASS: validated selected stocks, date/anchor/window and request/configuration context retained across P.1/P.2; 40 concurrent scoped calls and UI mismatch rejection. | Live deployment/version correspondence still to be confirmed. |
| V-SWR-05 | PASS: request ID, configuration ID and analysis date retained in acquired/processed evidence, AI calls/retries and final result DOM metadata over both workflows. | Live deployment/version correspondence still to be confirmed. |

The hosted site source connection encountered a TLS certificate verification error; no TLS validation was disabled. The controlled implementation evidence does not by itself establish that the published site is running this revision. Until the hosted build is confirmed, the native operational verification disposition remains In Progress. V-122, V-123, V-124 and V-SWR-02 (supplier terms and onward-use authorization) and IV-06B are outside this increment and are not closed. The existing test criteria and historical results remain unchanged.



## Production deployment and live verification — 2026-12-17 (supersedes the initial disposition)

The TLS issue was resolved by using the execution environment's existing trusted CA bundle for Git. TLS verification remained enabled. All build inputs were checked against the Git blob hashes of product commit `095257fd3738811fb2ae79f02a5c65c20e9830d4`, then rebuilt and retested (24/24 Node tests; 8/8 UI/API harness checks). The existing Site's deployed HTML and dashboard CSS were byte-for-byte identical to the new package. Site version 23 was published successfully at the original public URL, preserving runtime settings; the live `/api/build-version` endpoint returned exactly the product commit above. Hosted source commit `698157f91c0e8ac7cda05eeaf18c2b29bb0c0893`. Publication time: 13:38 EST.

### Browser execution evidence

Configuration ID for every observed research operation: `stocklens-research-2026.12.17-r1-614dc4c7`.

| Operation | Selected input and observed outcome | Request ID | Analysis date | Identity check |
| --- | --- | --- | --- | --- |
| Live news discovery | MSFT, Nov 17–24; 50 matching articles loaded | `d119ddc9-6fd1-4042-b1b6-3be527511def` | 2026-11-24 | News list stamped with matching configuration and date. |
| Live UC.1 event analysis | Akamai/Microsoft article Nov 23; AAPL and MSFT; one post-anchor session; 2/2 stocks ranked using Nov 20–24 prices; Gemini returned a nonempty explanation | `de675547-dc1a-4b32-85a3-9c17eec87e44` | 2026-11-23 | Exact same metadata on ranking container, both stock rows, source evidence and AI result/text; distinct from discovery ID. |
| Live UC.2 stock period, degraded path | AAPL Nov 17–24; observed 0.61% period return and chart; the AI guard rejected an unverifiable output, then a retry returned a Gemini service error | `82e29fbb-eab6-4429-8d5d-d3315e1a0edc` | 2026-11-24 | Result card and container retained the same metadata before and after retry; invalid/unavailable AI output was not displayed. |
| Live UC.2 stock period, successful AI path | MSFT Nov 17–20; observed -4.29% period return; nonempty Gemini explanation and three ranked articles; a separate market-data query was rate limited | `437a2b64-765d-40e8-9f2b-ccadc408b71e` | 2026-11-20 | Exact same metadata on stock result, AI explanation and ranked news. New operation had a different Request ID and date. |

Observed zero identity mismatches or cross-request mixes in these live UI executions. These are actual published-browser observations of result DOM metadata, together with source inspection and the separate 40/40 controlled interleaving and request/response validation checks; they are not 40 live-provider load tests. Supplier service failures and rate limiting are reported above, not concealed. Availability and contractual authorization are separate from identity correspondence.

**Final verdict for the three identity-related native cases: V-115 Passed; V-IF-01 Passed; V-SWR-05 Passed.** The configuration, handoff, ID/date association and result identity criteria were verified by the controlled and published-browser checks together. No original acceptance criterion was rewritten. V-122, V-123, V-124 and V-SWR-02 remain In Progress; this deployment does not establish additional supplier permissions or fault-free provider availability. IV-06B was not rerun against the maintainer console in this increment; the existing December 7 pull-based console evidence remains valid at its original scope. Dedicated push notifications are not claimed. The latest full suite disposition is 23 Passed, 4 In Progress, 0 Not Run, 0 Failed. See [final status and matrix inventory](model-quality-2026-12-17.md).
