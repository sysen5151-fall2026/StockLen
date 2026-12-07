# Current product route audit

| Entry / route | Use case | Model function | Implementation |
|---|---|---|---|
| /, #news | UC.1 | F.1–F.5 | website/index.html; event-dashboard.mjs |
| /, #stocks | UC.2 | F.1–F.5 | website/index.html; event-dashboard.mjs |
| GET /api/news | UC.1 and UC.2 | F.2 | server/market-api.mjs |
| GET /api/history | UC.2 | F.2/F.3 | server/market-api.mjs |
| GET /api/market-window | UC.1 and optional UC.2 article | F.2/F.3 | server/market-api.mjs |
| POST /api/event-analysis | UC.1 and UC.2 | F.4 | server/market-api.mjs |
| static assets | UC.1 and UC.2 | F.5 | bundled Worker and six research assets |

The previous comparison, evidence lab, skeleton and research lab routes are absent from the current build. [Historical route record](https://github.com/sysen5151-fall2026/StockLen/tree/96f4f866bbcb7ad495b3b5735189f60f7ef5d74d/docs/route-table.md) is preserved for interpreting earlier evidence. The current API is handled by the same Worker as the UI. No trading or portfolio endpoints are provided.
