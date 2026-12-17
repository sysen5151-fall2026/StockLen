# As-built model and code reconciliation

The current application implements the two workflows in [the published requirements](../requirements/PUBLISHED-WORKFLOWS.md). The [current consolidated trace](traceability.md) links the main functions, modules, tests and gaps. Earlier model-code observations remain available at [the fixed course baseline](https://github.com/sysen5151-fall2026/StockLen/tree/96f4f866bbcb7ad495b3b5735189f60f7ef5d74d/docs/model-code-reconciliation.md).

| Model view | Realized implementation | Difference / record |
|---|---|---|
| UC.1 Start with News | search, select, matched market returns and article explanation | replaces two-stock score flow; ADR-I06 |
| UC.2 Start with Stocks | daily prices, overview and ranked news, optional inline analysis | uses the same Worker and shared interface functions |
| F.1 / P.1 | browser input checks, per-operation immutable request context and server query/configuration validation | current versioned IF.01 metadata preserves selected workflow scope; legacy untagged API compatibility is retained |
| F.2 / P.2 | Massive market/news queries, filtering, cached responses with per-caller context echo | one shared server handler implements both logical provider boundaries; shared cached evidence does not carry another caller's IDs |
| F.3 / P.3 | event-ranking.mjs and event-dashboard.mjs calculate observed moves | no weighted stock score or forecast |
| F.4 / P.4 | news-ai.mjs and market-api.mjs | Gemini with bounded semantic guard, ADR-I05; browser fallback has separate limits |
| F.5 / P.5 | current views and limitations in browser | no old comparison or evidence lab route |
| P.0 / system boundary | one bundled Worker with static assets and API | local Node harness is a transition tool, not a second production architecture |

The earlier design artifacts are historical; they must not be counted as current interface conformance. The current product has no old scoring source in the current branch. The December 17 live-model review and rerun of Intelligence are recorded in [the final model quality and Intelligence record](model-quality-2026-12-17.md). All 65 requirements have native verification relationships; this establishes structural traceability, not universal conformance. Requirement, I/O and Conduit heuristics pass 100%; the dashboard's overall 79% includes retained asset/action/global findings, with explanations and limitations documented. UC.2's description now identifies UC.2.26 and UC.2.27 as separate request/return messages for the optional article path, consistent with F.0 direct-trace steps 20–21. Five participant tasks for each of N-01 and N-03 were reported by the project owner as successful; raw participant records were not supplied. Independent supplier and handover scope must still be distinguished from the native case verdicts.


The December 17 production retest confirmed version 23 matches product commit `095257fd3738811fb2ae79f02a5c65c20e9830d4`. V-115, V-IF-01 and V-SWR-05 passed; both workflows presented matching request ID, configuration ID and analysis date. See [current interface contract](current-api-contract.md), [request-context verification](request-context-verification-2026-12-17.md), and [final model quality record](model-quality-2026-12-17.md) for the 23 Passed / 4 In Progress native disposition. Supplier conditions and independent stakeholder evidence remain separate.
