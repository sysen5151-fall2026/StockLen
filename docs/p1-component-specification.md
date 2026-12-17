# P.1 Request Management component specification

P.1 performs [F.1 Accept and Validate Research Request](https://cloud.innoslate.com/cornell/p/659/diagrams/idef0/269034) for UC.1 Start with News and UC.2 Start with Stocks. P.1.1 Eligibility Validation Module and P.1.2 Request Context Module provide the logical mechanism for validated inputs and context. The product uses the configured 100 eligible stocks and the current published workflow rules.

Native [StockLens Other Leaf Requirements](https://cloud.innoslate.com/cornell/p/659/documents/290950). The table below reproduces the current native DR and P1 requirement statements and identifies their linked verification cases (December 17 TVM inventory and later retests).

| ID | Native requirement | Upstream and boundary | Current verification |
|---|---|---|---|
| DR-01 | P.1.1 shall verify that the research request selects at least one symbol from the configured list of 100 eligible stock symbols. | SYS-F-01; F.1.1 / P.1.1 | V-111 Passed |
| DR-02 | P.1.2 shall apply the selected workflow's date and observation-window rules and preserve the validated symbols, dates and available article or filter context in IF.01. | SYS-F-01; F.1.2 / P.1.2 | V-111 Passed |
| P1-IN-01 | P.1 shall accept the selected research entry and its inputs: news filters, selected article, stocks and comparison window for UC.1, or selected stocks and an inclusive period for UC.2. | SYS-IN-01, SYS-F-01; IO.01 | V-111 Passed |
| P1-IN-02 | The P.1 Request Management Subsystem shall accept IO.10 Research Configuration with the eligible stock universe and applied configuration identity. | SYS-IN-05, SYS-IF-05; IO.10 | V-IF-01 Passed |
| P1-OUT-01 | P.1 shall pass the validated selection and workflow-specific date context to P.2 for evidence retrieval. | SYS-F-01, DR-01/02; IF.01 | V-IF-01 Passed |
| P1-IF-01 | The P.1 Request Management Subsystem shall provide IF.01 to P.2 through the request interface and preserve the validated stock selection, the applicable workflow date range or article anchor and observation window, the request identifier, and the configuration identifier. | SYS-F-01, DR-02; P.1 → P.2 | V-IF-01 Passed |

## ICOM allocation and implementation

| Function | Input | Control | Output | Mechanism and code |
|---|---|---|---|---|
| F.1.1 | IO.01 selected workflow inputs and eligible stock selection where applicable | IO.10 eligible universe and research rules | LF.01 validated selection to F.1.2 | P.1.1; [universe.mjs](../website/research/universe.mjs), [event-dashboard.mjs](../website/research/event-dashboard.mjs), API input checks |
| F.1.2 | LF.01, selected filters, date range or article/window context | IO.10 configuration, date and window rules | IF.01 validated research request; otherwise rejection | P.1.2; [request-context.mjs](../website/research/request-context.mjs), [event-dashboard.mjs](../website/research/event-dashboard.mjs), [market-api.mjs](../server/market-api.mjs) |

The logical handoff is implemented within the browser and same-origin API, not by separate P.1/P.2 servers. News discovery uses valid New York dates, optional filters and a seven-day historical cutoff; a selected event uses eligible stocks and 1/3/5 post-anchor trading sessions. Stock-period research accepts one or more eligible stocks and an inclusive range of at most 31 calendar days ending no later than the current New York date. The API checks selection and context and rejects invalid input. See the [current API contract](current-api-contract.md).

## Configuration and consistency

SWR-05 remains the system-wide obligation: preserve each comparison's analysis date and request/configuration identifiers throughout all processing stages. The P.1/P.2 contribution is carried by P1-IF-01, P1-IN-02 and P1-OUT-01. The application creates immutable per-operation research context, generates a UUID v4 and a deterministic configuration identity from the policy and stock universe. The server independently computes the configuration identity, rejects stale/malformed metadata or conflicting dates, returns matching headers per caller, and the client checks and attaches the metadata to result elements. No internal identity is forwarded to suppliers.

## Verification

- V-111: scope/date/range input checks, including 1, 2, 99 and 100 eligible ticker selections.
- V-115 and V-IF-01: accepted and applied configuration correspondence and P.1/P.2 handoff; original criteria met by controlled and published-browser checks.
- V-SWR-05: 40/40 interleaved calls, 24/24 Node tests, 8/8 UI/API harness checks, live UC.1 and UC.2 context checks and matching result identifiers.

Current tests: [site-data-api.test.mjs](../tests/site-data-api.test.mjs), [request-context.test.mjs](../tests/request-context.test.mjs), [ch13-interface-ui.mjs](../scripts/ch13-interface-ui.mjs). Detailed execution results: [December 17 production retest](request-context-verification-2026-12-17.md#production-deployment-and-live-verification--2026-12-17-supersedes-the-initial-disposition). These are scoped functional and identity checks; independent stakeholder acceptance and provider authorization are separate.

## Native entity register

| Requirement | Native entity | Allocation |
|---|---|---|
| P1-IN-01 | 308645 | P.1 290841 |
| P1-IN-02 | 308646 | P.1 290841 |
| P1-OUT-01 | 308647 | P.1 290841 |
| P1-IF-01 | 308648 | P.1 290841 |

The four current P1 clauses remain in native document 290950. DR-01/02 and the system-wide SWR-05 retain their separate requirement identities.
