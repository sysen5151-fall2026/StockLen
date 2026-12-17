# Chapter 13–14 integration and verification record

Baseline date: 2026-12-07; latest native model synchronization: 2026-12-17. Current product: Start with News and Start with Stocks, not the historical two-stock score fixture. All verification evidence retains its original scope. For the current native Test Suite verdicts, 65-requirement traceability inventory, detailed heuristic dispositions, and final matrix exports, see the [December 17 model-quality record](model-quality-2026-12-17.md) and [current traceability snapshot](traceability.md#current-native-verification-snapshot--december-17-2026).

## Decision record ADR-I05 — bounded AI output containment

Affected entities: SR-02 (216548), SWR-04 (290907), F.4 (269037), P.4 (290843), IO.05, IO.09, IF.04, INT.1 (327728), and D-01. The previous AI-02 test returned HTTP 200 for a well-formed ranking claiming a 900% return when closing prices were 100 and 101. The server now rejects unsupported numeric percentage claims and direct causal phrasing before returning the generated analysis. It keeps the computed price data separate. A rejected result returns HTTP 502 and an explicit retry message. This check is bounded: it does not establish that every factual statement is true or that the on-device fallback is checked.

## Integration defect and retest

| Defect | Root cause | Original result | Correction and result |
|---|---|---|---|
| D-01 | Interface specification: structure checked but unsupported numerical content not checked | HTTP 200, false 900% claim accepted | AI-02 regression: rejection HTTP 502; positive 1% control HTTP 200; unsupported ranked reason and invalid ID rejected. 11/11 focused Node tests passed in an isolated source-file environment, Node 24.22.3. |

This closes the reproduced counterexample only, not general semantic verification or deployed service acceptance. Technical changes are confined to the server handler and regression tests. Earlier defects without retained records are not invented.

## Selected verification requirements

| Need | Requirement and model entity | Method | Success criterion | Activity and historical result |
|---|---|---|---|---|
| N-01 | SR-01 / 216547 | Test, Demonstration | 60/60 matched cases, error <= 1e-12; display covered stocks and signed difference | A1 60/60; LIVE-03 observed; human acceptance pending |
| N-03 | SR-03 / 216549 | Inspection, Demonstration | Two retained article cases; source/publication/observation dates distinct; unconfirmed event date identified | LIVE-02/03 partial; independent claim support and human task pending |
| N-01, N-03 | SYS-F-02 / 290910 | Test | T1 named acquisition checks pass; A2 60/60 exact scope and dates | T1 31/31; A2 60/60; controlled only |
| N-01 | SYS-F-03 / 290911 | Analysis, Modeling & Simulation | A1 seed 1401, 60 cases; max absolute error <= 1e-12, zero date mismatches | 60/60; max 4.44e-16 |
| N-03 | SWR-01 / 290904 | Test, Analysis | A2 seed 1402, zero scope/date mismatches; source/date fields preserved in T1 | 60/60; display check partial |
| N-01 | SWR-04 / 290907 | Test | Identical evidence yields unchanged numeric results under absent/invalid AI | T2 48/48 historical; AI-02 regression passed in bounded local test |
| N-03 | DR-03 / 290948 | Test | Named full-universe/pair query assertions pass | T1 passed; historical component baseline |
| N-01, N-03 | DR-04 / 290949 | Test | Zero invalid releases on malformed/missing/duplicate fixtures | T1 passed; historical component baseline |

The VVT-1 figures are the previously retained report evidence, not a rerun on the new branch. Native Innoslate model labels and Test Case links are maintained separately; this Markdown is not a native VCRM export.

## Remaining independent acceptance

Human historical review signatures and assumption dispositions require the original reviewers' records. Human-user validation, supplier account entitlement and independent clean-machine operation need real evidence. Do not mark them passed from a code test.

## Repository scope and local operation (ADR-I06)

The older fixture source is preserved at the fixed course-evidence commit. It is removed from the current branch, with historical tests run separately at that commit. The current product was copied from the cleanup branch into an isolated directory and built; 13/13 current Node tests passed. The local server served both entry links, returned HTTP 503 for a missing market-provider key and stopped on termination. This is a controlled operation check, not live provider or independent human acceptance.


## December 7 supplementary Chapter 13 integration record

### Current API and realistic-volume controlled replay

The [current interface contract](current-api-contract.md) distinguishes the actual REST routes from the historical v0.1 YAML. Run [interface-load.mjs](../scripts/interface-load.mjs) with Node. Six batches of ten concurrent requests per route, 60 per route, 240 total; deterministic fixture transport, warm cache/coalescing included, no provider credentials. Each response is checked for status and expected payload. Node 24.22.3, isolated source, latest code/test commit [e9fcbe1](https://github.com/sysen5151-fall2026/StockLen/commit/e9fcbe1f5ffd654bccb17b364a89b21d010c36b9).

| Interface | Trials | Failures | Median ms | P95 ms | Max response bytes | Fixture provider calls |
|---|---:|---:|---:|---:|---:|---:|
| News (200 articles) | 60 | 0 | 38.903 | 55.469 | 40898 | 1 |
| Market window (100 stocks + SPY) | 60 | 0 | 2.340 | 7.557 | 8594 | 2 |
| History (2 bars) | 60 | 0 | 0.550 | 0.989 | 76 | 1 |
| AI (200 article inputs) | 60 | 0 | 3.521 | 5.607 | 117 | 60 |

These are handler and serialization timings, not live vendor latency or browser rendering. The 60 repeated requests share inputs; uncached distinct-request and actual quota tests remain open. The same replay offers a clearly labeled synthetic API demonstration when keys are unavailable, not a complete offline UI demonstration.

### Defect and root cause register

| ID | Observed defect | Root cause | Correction / retest | Evidence |
|---|---|---|---|---|
| D-01 | Unsupported 900% output accepted | Interface specification defect | Bounded semantic check; AI-02 passes | [10e50cc](https://github.com/sysen5151-fall2026/StockLen/commit/10e50cc15e1f1dcc5e92f5abbd791f4790e23e50) |
| D-02 | History route accepted explicit adjusted=false, returning HTTP 200 | Code defect: missing adjustment guard, although adjusted input was requested | HTTP 502 now; new test fails before correction and passes after; 16/16 full Node checks | [455fe12](https://github.com/sysen5151-fall2026/StockLen/commit/455fe12762992fb49d4c72f919eb2de9721e333c), [e9fcbe1](https://github.com/sysen5151-fall2026/StockLen/commit/e9fcbe1f5ffd654bccb17b364a89b21d010c36b9) |

Two reproduced defects: interface 1/2, code 1/2, requirements 0/2. Chapter 7 should specify explicit adjustment flags and erroneous-but-valid AI content; Chapters 8 and 12 should test both rejection paths before integration. This distribution is only for reproduced defects. The historical [rate-limit record](../prompt-log/market-provider-rate-limits.md) describes a service constraint addressed by caching/cooldown; [news relevance](../prompt-log/news-relevance.md) and [scope revision](../prompt-log/event-and-stock-research.md) describe requirements/design changes, not additional proven defects. No fabricated historical defect count.

### ADR-I07 — current interface contract and historical separation

F.1 (269034), F.2 (269035), F.3 (269036), F.4 (269037), P.2 (290840), P.4 (290843), SYS-IF-02 (290915), SYS-IF-03 (290916), SYS-IF-04 (290917), IO.03/04/05/07/08/09, IF.01–04 and UC.1/2. The earlier pair/ten-stock local YAML contract no longer matches the live four-route REST adapter. Preserve it as historical and use current-api-contract.md for current routes. IF.01's explicit versioned request envelope is not implemented as a separate message. No change to accepted requirements.

### ADR-I08 — adjusted history and remaining limits

F.2.2 (269046), SYS-IN-02 (290920), CR-02 (290933), SYS-F-03 (290911), UC.2 (320075), IO.03/07 and IF.02. Reject explicitly unadjusted history instead of feeding it into observed-return calculations. An absent adjustment flag remains unconfirmed; full provider contract evidence remains open. The regression proves the explicit-false path, not live adjustment compliance.

### ADR-I09 — residual interface realization

SWR-03, SR-08, P.4 (290843), F.4 (269037), IO.05/09: server forwards the supplied evidence object, and on-device explanation lacks equivalent bounded semantic guard. SYS-IF-05 and IO.06: local errors/logs exist but dedicated maintainer delivery is not implemented. Do not equate these gaps with verified conformance. The receiving maintainer must confirm approved outbound schema, actual account entitlement, deployment model version and independent live handover. No new historical reviews or human acceptance claimed.


## Additional cold-cache interface verification

A second controlled replay was executed against the repository handler, using a fresh API instance per trial, distinct fixture requests, 25 ms injected delay per provider call, and ten trials at each of concurrency 1, 5 and 10 per route. Stock selection sizes ranged from 1 to 100. The replay checks HTTP status, payload and selected-stock coverage. It made no external requests and used no credentials. Reproduce with `node scripts/interface-cold-load.mjs` ([fixed script commit](https://github.com/sysen5151-fall2026/StockLen/commit/1ba150ac7d6f9dfeeacd2a4c73e50f142062242b)).

| Route | Trials | Failures | Median ms | P95 ms | P95 at concurrency 1 / 5 / 10 (ms) | Max response bytes | Fixture provider calls |
|---|---:|---:|---:|---:|---|---:|---:|
| News | 30 | 0 | 35.587 | 59.605 | 43.555 / 63.886 / 59.605 | 41698 | 30 |
| Market window | 30 | 0 | 51.835 | 54.442 | 54.442 / 53.199 / 54.781 | 8594 | 60 |
| History | 30 | 0 | 25.721 | 26.387 | 26.332 / 26.810 / 26.213 | 76 | 30 |
| AI analysis | 30 | 0 | 28.178 | 33.569 | 28.564 / 28.986 / 33.856 | 93 | 30 |

120/120 nominal checks passed; a separate cooldown sequence produced HTTP 429, 429, 200. The first response supplied Retry-After=1; the next request was blocked without calling the fixture provider, and retry after 1.1 seconds succeeded. This is repeatable controlled evidence rather than measured live service latency. The previous 240 warm/shared-cache checks remain separate. The hosting log review returned four events (three successful static asset loads and one sitemap 404), without supplier API timing measurements. No additional live calls were made on the non-authorized public-data deployment. Actual vendor latency and quotas require authorized private account measurements; no live-load pass is claimed. No production product code or deployment changed.


## Backend-only deployment reconciliation (December 7, 2026)

The existing public StockLens site was updated to version 17 (site-source commit `8833babab71c9bec8fb71e5ad92209c17fb23eda`). The version 15 bundle was the layout and functionality baseline. The corrected repository backend incorporates D-01 bounded output containment and D-02 explicit unadjusted-history rejection. The seven embedded browser assets, stock universe and Worker routing suffix were byte-for-byte identical to version 15. No build-version route or user-facing feature was added. Bundle SHA-256: `a09535d3c53f84496ed7eca5580e2a90b4f8b392074e5e0bb5f408c02b98b5ca`. The actual candidate bundle passed the D-01 invalid/valid controls, D-02 check and all seven asset HTTP checks with no vendor calls; the repository test suite passed 16/16. Publication reported success. Browser inspection confirmed the home page and both workflow entry pages opened. No live supplier requests were made; independent end-to-end live acceptance and provider data authorization remain separate from deployment reconciliation.

## December 17 — final native model verification synchronization

The eight Chapter 14 VCRM requirements remain unchanged, with six case columns and 14 direct verification links. The earlier December 17 exported TVM recorded 17 Passed, 8 Not Run and 2 In Progress. Those unchanged XLSX files establish the relationship inventory and point-in-time verdicts; the current table below combines that inventory with the recorded later retest verdicts rather than presenting a regenerated native export. The latest native verdicts after the December 17 controlled and production retests are **23 Passed, 4 In Progress, 0 Not Run, 0 Failed**. All 65 distinct requirements retain native test relationships (78 links across 27 cases); 57 have at least one linked Passed case. Eight currently have no linked Passed case: SR-08, 1.2.4, SWR-03, CR-12, DR-07 (V-124), and SR-07, SWR-02, CR-11 (V-SWR-02). V-122 and V-123 also remain In Progress for permitted provider access; 1.2.2 and 1.2.3 have other linked Passed cases. Coverage is not universal conformance.

The four In Progress cases are V-122 (market permitted access), V-123 (news permitted access), V-124 (approved AI evidence use) and V-SWR-02 (provider conditions). Technical checks were exercised, but exact supplier agreement scope, retention and onward AI processing permissions are not independently established. V-132 and V-134 passed their original technical criteria; provider permissions are separate. V-135 retains the native Passed verdict and team-reported maintainer sign-off, not an independently inspected handover record. The project-owner-reported VVT-LIVE/VVT-A3 result was 5/5 for N-01 and 5/5 for N-03 with the same five participants; observed 100% exceeds the 80% criterion, but raw task sheets are unavailable and the Wilson interval is [0.5655, 1.0000]. Supplier display authorization was reported by the team; evidence of full retention and onward AI use is separate. The [16-case retest](verification-retest-2026-12-17.md) and [December 17 production retest](request-context-verification-2026-12-17.md#production-deployment-and-live-verification--2026-12-17-supersedes-the-initial-disposition) supersede earlier verdicts while preserving the underlying test scope.

The model's December 17 Intelligence rerun was 79% overall; requirements, conduits, and I/O checks pass 100%, with remaining findings retained and explained in [the quality record](model-quality-2026-12-17.md). No new product execution or supplier measurement is claimed by this documentation synchronization.
