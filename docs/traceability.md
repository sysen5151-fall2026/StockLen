# Current StockLens implementation trace

Current product: UC.1 Start with News and UC.2 Start with Stocks. See [native workflow allocations](../requirements/PUBLISHED-WORKFLOWS.md), [VCRM](https://cloud.innoslate.com/cornell/p/659/database/entity/327903), and the [fixed historical trace](https://github.com/sysen5151-fall2026/StockLen/tree/96f4f866bbcb7ad495b3b5735189f60f7ef5d74d/docs/traceability.md). The former v0.1 scoring rules are not current acceptance criteria. The following table records implementation, test coverage and remaining gaps; it does not claim every requirement passed.

| Need | Requirement | Function / model | Current module | Test or evidence |
|---|---|---|---|---|
| N-01 | SR-01, SYS-F-01 | F.1; UC.1.1/6, UC.2.1 | event-dashboard.mjs, market-api.mjs, universe.mjs | site-data-api: stock-first ranges, ticker selection and date scope; user task pending |
| N-01, N-03 | SYS-F-02, DR-03/04, SWR-01 | F.2; UC.1/2 provider exchange | market-api.mjs, market-csv.mjs | site-data-api: source links, selected prices, dates, cache and cooldown; native T1/A2 historical baseline |
| N-01 | [1.3.3 / 290897](https://cloud.innoslate.com/cornell/p/659/database/entity/290897) | F.2.2 / 269046; IO.03/IO.07 | market-api.mjs, market-csv.mjs | Native satisfaction link saved; controlled market response checks |
| N-03 | [1.3.4 / 290899](https://cloud.innoslate.com/cornell/p/659/database/entity/290899) | F.2.2 / 269046; IO.04/IO.08 | market-api.mjs, news-ai.mjs | Native satisfaction link saved; controlled dated news checks |
| N-01 | SR-01, SYS-F-03 | F.3; UC.1.9, UC.2.6/14 | event-ranking.mjs, event-dashboard.mjs | site-data-api: selected-stock return calculation; A1 controlled analysis; human verification pending |
| N-02, N-03 | SR-02/03, SYS-F-04, SWR-04 | F.4; UC.1.11/14, UC.2.7/9/15/18 | news-ai.mjs, market-api.mjs | site-data-api: AI-02, evidence scope and ranked IDs; broad factual accuracy and on-device fallback pending |
| N-01–04 | SR-01–04, SYS-F-05 | F.5; UC.1/2 results | index.html, dashboard.css, event-dashboard.mjs | product-package tests: interfaces and public assets; human workflow and usability pending |
| N-04 | SR-04 | F.0; UC.1/2 | build_site.py, build_worker.py, run_local.mjs | clean-runner build and no-secret smoke; real-service end-to-end acceptance pending |
| N-05 | SR-05 | model and verification management | this table, native VCRM and Test Suite | inspect eight need links, methods and evidence; independent review pending |
| N-06 | SR-06 | transition and maintenance | operations.md, run_local.mjs | clean-runner automated operation; independent human handover pending |
| N-07 | SR-07 | provider interfaces | market-api.mjs | mocked request headers and cooldown; actual access/retention/display terms pending |
| N-08 | SR-08 | F.4, IF.04 | market-api.mjs, news-ai.mjs | AI-02 and checked input handling; complete approved outbound schema review pending |

Historical DR/CR/SWR requirements and tests are retained in the fixed course-evidence commit. They are not silently rewritten to pass the current product. Remaining system and component allocation gaps require native model review.

## Decision record ADR-I06 — repository scope

The current public build already excluded the earlier scoring pages. The old source and test fixtures are removed from the current product branch and preserved at the fixed commit above for course reproducibility. Current product checks run against current source. Historical checks run separately against the pinned commit and report their scope. Model entities affected: F.0–F.5, P.0–P.5, UC.1/2 and older fixture views. No requirement threshold or historical verdict is changed.


## System specification: complete requirement-level implementation mapping

The 25 entries below correspond to the current [native system specification](https://cloud.innoslate.com/cornell/p/659/documents/290903). The need and component allocations are report-level reconciliations, not a claim that each corresponding native model link has been saved. The five logical subsystems P.1–P.5 follow the published workflow specification. A test reference is evidence of the stated scope only; any required independent or live verification remains open.

| Requirement | Stakeholder trace | Function / component / interface | Implementation or evidence | Verification and remaining scope |
|---|---|---|---|---|
| SWR-01 Evidence Date and Provenance Integrity | SR-01, SR-03 | F.2/F.3/F.5; P.2/P.3/P.5; IF.02 | market-api.mjs, event-ranking.mjs, event-dashboard.mjs | T1 and A2 controlled pass; source/date display partially demonstrated |
| SWR-02 Provider Conditions | SR-07 | F.2/F.4/F.5; P.2/P.4/P.5 | market-api.mjs, operations.md | Inspect applicable access, retention and display conditions; independent entitlement and compliance review open |
| SWR-03 Approved AI Boundary | SR-08 | F.4; P.4; IO.05/IO.09 | market-api.mjs, news-ai.mjs | AI-02 bounded regression; complete approved outbound field allowlist and conformance review open |
| SWR-04 Preserve Observed Results When AI Is Unavailable | SR-01, SR-02 | F.3/F.4/F.5; P.3/P.4/P.5 | event-ranking.mjs, market-api.mjs, event-dashboard.mjs | T2 historical pass; AI-02 controlled regression; live fallback acceptance open |
| SWR-05 Configuration and Request Consistency | SR-01, SR-03, SR-04 | F.1/F.2; P.1/P.2; IO.10 | universe.mjs, event-dashboard.mjs, market-api.mjs | site-data-api: selected tickers, ranges and cooldown; complete interleaved-request inspection open |
| SYS-F-01 Validate Research Requests | SR-01, SR-04 | F.1; P.1; UC.1.1/6, UC.2.1 | event-dashboard.mjs, universe.mjs, market-api.mjs | site-data-api: stock-first range and selected ticker checks; full UI boundary demonstration open |
| SYS-F-02 Acquire and validate dated evidence | SR-01, SR-03 | F.2; P.2; IO.03/04/07/08 | market-api.mjs, market-csv.mjs | T1 31/31 and A2 60/60 historical controlled baseline; current provider route checks; live service acceptance open |
| SYS-F-03 Calculate Observed Returns and Benchmark Differences | SR-01 | F.3; P.3; UC.1.9, UC.2.6/14 | event-ranking.mjs, event-dashboard.mjs | A1 60/60, max error 4.44e-16 in retained controlled analysis; current selected-stock tests; human verification open |
| SYS-F-04 Coordinate Evidence-Based AI Analysis | SR-02, SR-03, SR-08 | F.4; P.4; UC.1.11/14, UC.2.7/9/18 | news-ai.mjs, market-api.mjs | AI-02 bounded regression; ranked IDs checked; broad factual accuracy, fallback and user acceptance open |
| SYS-F-05 Present Research Results and Service Status | SR-01–04 | F.5; P.5; IO.02 | index.html, dashboard.css, event-dashboard.mjs | product-package tests and retained live observations; complete usability demonstration open |
| SYS-IF-01 Research User Interface | SR-04 | F.1/F.5; P.1/P.5; IO.01/02 | index.html, dashboard.css, event-dashboard.mjs | product-package tests verify research entry links; independent two-workflow usability open |
| SYS-IF-02 Market Data Provider Interface | SR-01, SR-07 | F.2; P.2; IO.03/07 | market-api.mjs, market-csv.mjs | site-data-api: selected price requests and cooldown; live provider compliance open |
| SYS-IF-03 News Provider Interface | SR-03, SR-07 | F.2; P.2; IO.04/08 | market-api.mjs | site-data-api: historical filters, Eastern dates, safe source links and pagination; live provider compliance open |
| SYS-IF-04 AI Model Service Interface | SR-02, SR-08 | F.4; P.4; IO.05/09 | market-api.mjs, news-ai.mjs | AI-02 controlled response regression and ID validation; live and approved boundary review open |
| SYS-IF-05 System Maintainer Interface | SR-06 | F.0/F.5; P.0/P.5; IO.06 | operations.md, run_local.mjs, market-api.mjs | Controlled local startup and service errors observed; dedicated maintainer delivery channel and independent handover not verified |
| SYS-IN-01 Accept Research Inputs | SR-01, SR-04 | F.1; P.1; IO.01 | event-dashboard.mjs, market-api.mjs | site-data-api: selected symbols and invalid ranges; full UI demonstration open |
| SYS-IN-02 Accept Dated Market Records | SR-01, SR-03 | F.2; P.2; IO.07 | market-api.mjs, market-csv.mjs | Selected-price route checks; T1/A2 historical controlled pass; live provider coverage open |
| SYS-IN-03 Accept Dated News Evidence | SR-03 | F.2; P.2; IO.08 | market-api.mjs | site-data-api: safe source links, dates, ticker filters and evidence join; live evidence inspection open |
| SYS-IN-04 Accept AI Explanation Text | SR-02, SR-08 | F.4; P.4; IO.09 | market-api.mjs, news-ai.mjs | AI-02 rejects unsupported numeric claims and invalid IDs; general semantic verification open |
| SYS-IN-05 Accept Research Configuration | SR-01, SR-04 | F.1/F.2; P.1/P.2; IO.10 | universe.mjs, event-dashboard.mjs, market-api.mjs | site-data-api: 1/2/99/100 selected tickers, date limits; configuration inspection and all UI options open |
| SYS-OUT-01 Provide Observed Results and Dated Evidence | SR-01, SR-03 | F.3/F.5; P.3/P.5; IO.02 | event-ranking.mjs, event-dashboard.mjs | A1 controlled calculation; source display partially observed; complete user task open |
| SYS-OUT-02 Provide Market Query | SR-01, SR-07 | F.2.1; P.2.1; IO.03 | market-api.mjs | site-data-api: selected prices and date scope; live request conformance open |
| SYS-OUT-03 Provide News Query | SR-03, SR-07 | F.2.1; P.2.1; IO.04 | market-api.mjs | site-data-api: ticker filters, dates, keyword aliases and pagination; live request conformance open |
| SYS-OUT-04 Provide AI Research Evidence Package | SR-02, SR-08 | F.4; P.4; IO.05 | market-api.mjs, news-ai.mjs | AI-02 preserves submitted evidence in controlled test; complete outbound schema approval open |
| SYS-OUT-05 Provide Service Status | SR-04, SR-06 | F.5; P.5; IO.02/06 | market-api.mjs, event-dashboard.mjs, operations.md | site-data-api cooldown and no-key local smoke test; dedicated maintainer status and live retry demonstration open |

### Traceability coverage and verification scope

- Stakeholder requirement inventory represented: 8/8.
- System specification inventory represented in the report-level mapping: 25/25 (100%); each row identifies a stakeholder trace, functional/component allocation, implementation or evidence location, and a verification method or remaining activity.
- Native verification subset: the VCRM-01 record covers eight selected requirements and six Test Cases. It does not establish 100% native verified-by coverage for the 25 system requirements.
- The retained current product test run reports 13/13 controlled Node tests passed. This test pass rate is separate from traceability coverage. No additional test run or human acceptance is claimed here.
- The earlier P.2 component specification and historical CR/DR tests remain in the original report and pinned repository evidence. They are not silently converted into passes for current workflows.
- Native requirement relationships and independent verification remain separate completion criteria. Do not count a report-level mapping or a planned check as a passed native verification.

Source records: [published workflow specification](../requirements/PUBLISHED-WORKFLOWS.md), [integration and verification record](ch13-ch14-verification.md), [current route tests](../tests/site-data-api.test.mjs), [package tests](../tests/product-package.test.mjs), and [VCRM-01](https://cloud.innoslate.com/cornell/p/659/database/entity/327903).
