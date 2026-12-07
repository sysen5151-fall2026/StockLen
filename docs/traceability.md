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
