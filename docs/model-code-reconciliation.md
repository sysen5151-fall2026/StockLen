# As-built model and code reconciliation

The current application implements the two workflows in [the published requirements](../requirements/PUBLISHED-WORKFLOWS.md). The [current consolidated trace](traceability.md) links the main functions, modules, tests and gaps. Earlier model-code observations remain available at [the fixed course baseline](https://github.com/sysen5151-fall2026/StockLen/tree/96f4f866bbcb7ad495b3b5735189f60f7ef5d74d/docs/model-code-reconciliation.md).

| Model view | Realized implementation | Difference / record |
|---|---|---|
| UC.1 Start with News | search, select, matched market returns and article explanation | replaces two-stock score flow; ADR-I06 |
| UC.2 Start with Stocks | daily prices, overview and ranked news, optional inline analysis | uses the same Worker and shared interface functions |
| F.1 / P.1 | browser input checks and server query validation | historical frozen-pair component not the deployed product |
| F.2 / P.2 | Massive market/news queries, filtering, cached responses | one shared server handler implements both logical provider boundaries |
| F.3 / P.3 | event-ranking.mjs and event-dashboard.mjs calculate observed moves | no weighted stock score or forecast |
| F.4 / P.4 | news-ai.mjs and market-api.mjs | Gemini with bounded semantic guard, ADR-I05; browser fallback has separate limits |
| F.5 / P.5 | current views and limitations in browser | no old comparison or evidence lab route |
| P.0 / system boundary | one bundled Worker with static assets and API | local Node harness is a transition tool, not a second production architecture |

The earlier design artifacts are historical; they must not be counted as current interface conformance. The current product has no old scoring source in the current branch. Native model-wide consistency and independent stakeholder acceptance remain to be checked.
