# StockLens — SYSEN 5151, Team 29

[Open StockLens](https://sysen5151-fall2026.github.io/StockLen/). StockLens helps new investors study historical news and observed stock movements. It does not predict prices or recommend trades.

- **Start with News:** find dated articles, select eligible stocks and an observation window, compare observed returns against SPY, and read an explanation.
- **Start with Stocks:** choose stocks and dates, see daily closes and period moves, read an overview and up to five related articles per stock, and optionally open an inline article analysis.

The 100-stock universe uses the November 20, 2026 iShares OEF holdings snapshot. Massive supplies dated news and split-adjusted closes; Gemini explains evidence and ranks related articles. Numerical returns are computed separately.

Team: Yihan Zhou, Shuxuan Wang, Henian Li, Xinyuan Yan, David Limmer, Rosa Szurgot.

## Run and verify

Python 3.12.10 and Node 22.15.0 were used by the clean-runner workflow. No npm or pip installation is required for the current Worker build.

```sh
python scripts/build_site.py
python scripts/build_worker.py .site dist/server/index.mjs
node --test tests/*.test.mjs
node scripts/run_local.mjs
```

Open http://127.0.0.1:8080. For live data and AI, supply MASSIVE_API_KEY and GEMINI_API_KEY as environment variables before starting the local server. The Gemini API model is fixed in source to `gemini-3.5-flash-lite`; `GEMINI_MODEL` does not override it. Changing the model requires a source revision, verification and redeployment. Without keys, the product shows the relevant service limitation. Never commit keys.

The published build (Site version 23) was verified on December 17, 2026 against product commit `095257fd3738811fb2ae79f02a5c65c20e9830d4` using `/api/build-version`. The current product regression suite passed 24/24 checks, with 40/40 controlled interleaved calls and 8/8 UI/API harness checks. Both live workflows were exercised; provider failures and rate limits are recorded separately. The native Test Suite has 27 cases: 23 Passed, 4 In Progress, no Not Run or Failed cases. All 65 requirements have native verification links; supplier and independent stakeholder acceptance are distinct.

- [Handover and operations](docs/operations.md)
- [Current API and research context contract](docs/current-api-contract.md)
- [Final model quality and verification status](docs/model-quality-2026-12-17.md)
- [Published request-context verification](docs/request-context-verification-2026-12-17.md)
- [Current workflow specification](requirements/PUBLISHED-WORKFLOWS.md)
- [Consolidated implementation trace](docs/traceability.md)
- [Configuration management and controlled change process](docs/configuration-management.md)
- [Integration and verification record](docs/ch13-ch14-verification.md)
- [Innoslate model](https://cloud.innoslate.com/cornell/p/659/dashboard)
- [Native VCRM](https://cloud.innoslate.com/cornell/p/659/database/entity/327903)
- [Native Test Suite](https://cloud.innoslate.com/cornell/p/659/test-center/327905)

## Course evidence

The former two-stock comparison, walking skeleton and experimental local scoring interfaces are no longer on the current product branch. Their source, tests, and contemporaneous records are preserved at [the fixed course-evidence commit](https://github.com/sysen5151-fall2026/StockLen/tree/96f4f866bbcb7ad495b3b5735189f60f7ef5d74d). The historical verification workflow checks that fixed commit separately. Historical passes do not establish current-product or stakeholder acceptance. The original requirements and prompt log are retained as course records, not new product interfaces.

GitHub Pages serves an entry point redirecting to the hosted Worker; local startup serves the same bundled UI and data handler. A successful Pages job does not certify live provider availability.


## Offline demonstration (synthetic data)

Run `node scripts/run_fixture_demo.mjs` and open http://127.0.0.1:8081. No keys or remote calls. The page explicitly labels all prices, news and explanations as synthetic. Start with News: search Apple on February 26, 2025, choose the synthetic article, AAPL/MSFT and one session. Start with Stocks: choose AAPL, February 24–28, 2025, then open the ranked article. The fixture uses the actual current browser modules and API handler with injected provider responses. HTTP smoke checks confirmed the page and all four API routes. This is not live provider or independent human acceptance. Stop with Ctrl+C. For route load verification run `node scripts/interface-load.mjs`. See [current API contract](docs/current-api-contract.md).
