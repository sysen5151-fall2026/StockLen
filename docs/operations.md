# StockLens handover and operation

## Installation

Install Python 3.12.10 and Node 22.15.0; obtain the current repository. From its root:

```sh
python scripts/build_site.py
python scripts/build_worker.py .site dist/server/index.mjs
node --test tests/*.test.mjs
node scripts/run_local.mjs
```

Visit http://127.0.0.1:8080. No third-party package installation or local data seeding is required. For real use, obtain approved Massive and Gemini access and set MASSIVE_API_KEY and GEMINI_API_KEY in the local shell environment before starting. The Worker uses the source-pinned Gemini API model ID `gemini-3.5-flash-lite`. Changing models requires a source change, verification, and redeployment. Stop the server with Ctrl+C. For the hosted Worker, configure the same keys as server secrets, not browser fields. The public site is a separate deployment.

## Demonstration and acceptance

1. Choose Start with News. Select a historical date range at least seven days before today, search, choose an article and stock, and select a 1/3/5-session window. Verify observed stock and SPY returns and signed difference; inspect dated evidence and AI explanation.
2. Return home and choose Start with Stocks. Select one or more eligible stocks and a recent historical range. Compare displayed period movements with daily closes. If ranked articles are available, open one and inspect the inline analysis.
3. Without keys, verify explicit limitations. Do not treat these as successful live results. Stop the local server and confirm it is no longer reachable.

Record operator, commit, date, environment, actual results and assistance required. An independent operator has not yet signed off. Automated clean-runner checks do not replace this exercise.

## Data and known limits

The 100-stock universe is a fixed November 20, 2026 iShares OEF holdings snapshot in website/research/universe.mjs. It is not a dynamically refreshed index. Review the snapshot before changing eligibility. Massive provides historical news and split-adjusted daily closes on request; the product reuses eligible cached responses and handles rate limits. Corporate actions, coverage gaps, outages or schema changes can prevent matched-window calculations or reduce coverage. Gemini generates explanations and article rankings using current evidence; a valid shape does not guarantee a true claim. The server rejects selected unsupported percentage and causal claims and invalid ranked IDs. On-device fallback and general factual accuracy remain limited. Always inspect original evidence. StockLens does not provide trading advice.

## Support and retirement

The receiving project maintainer is responsible for reviewing service terms, keeping keys secure, checking CI, monitoring provider schema/limits and updating the universe after review. The team must confirm the named maintainer at handover.

Likely failures: (1) provider throttling or missing market data: allow cooldown and report missing coverage; (2) failed Gemini or invalid output: preserve computed results and retry only after resolving the service issue; (3) changed provider schema or stale stock universe: run regression tests, check source fields and update the model and requirements before deployment.

On retirement, stop hosting and local processes, revoke dedicated service keys and remove retained local copies or cached generated outputs subject to provider terms. Preserve only the approved course model, source history, test records and decision records, with access limited as appropriate. Verify disposal with the receiving maintainer.


## Offline demonstration (synthetic data)

Run `node scripts/run_fixture_demo.mjs` and open http://127.0.0.1:8081. No keys or remote calls. The page explicitly labels all prices, news and explanations as synthetic. Start with News: search Apple on February 26, 2025, choose the synthetic article, AAPL/MSFT and one session. Start with Stocks: choose AAPL, February 24–28, 2025, then open the ranked article. The fixture uses the actual current browser modules and API handler with injected provider responses. HTTP smoke checks confirmed the page and all four API routes. This is not live provider or independent human acceptance. Stop with Ctrl+C. For route load verification run `node scripts/interface-load.mjs`. See [current API contract](current-api-contract.md).

## Production maintainer status (IO.06)

Use the owner or authorized maintainer account in the hosting management interface, select StockLens and inspect production Worker invocation logs. Filter to the affected API route and time window. Read timestamp, HTTP status and wall duration in milliseconds; do not export raw headers or request content. On 429, wait for the user-visible cooldown before retrying; verify that the next invocation returns 200 and results appear. On missing credentials or 502, inspect configuration and the relevant service status; retain calculated results and avoid repeated calls. The [December 7 live verification](ch13-live-interface-verification.md) demonstrates this pull-based status path, including a real 429 followed by successful recovery. Automated push notification and receiving-maintainer handover are not signed off.
