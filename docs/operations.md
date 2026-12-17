# StockLens handover and operation

## Installation

Install Python 3.12.10 and Node 22.15.0; obtain the current repository. From its root:

```sh
python scripts/build_site.py
python scripts/build_worker.py .site dist/server/index.mjs
node --test tests/*.test.mjs
node scripts/run_local.mjs
```

Visit http://127.0.0.1:8080. No third-party package installation or local data seeding is required. For real use, obtain approved Massive and Gemini access and set MASSIVE_API_KEY and GEMINI_API_KEY in the local shell environment before starting. The Worker uses the source-pinned Gemini API model ID `gemini-3.5-flash-lite`. Changing models requires a source change, verification, and redeployment. Stop the server with Ctrl+C. For the hosted Worker, configure the same keys as server secrets, not browser fields. The public site is a separate deployment. Site version 23 was verified on December 17, 2026 against product commit `095257fd3738811fb2ae79f02a5c65c20e9830d4` using its `/api/build-version` endpoint. See [December 17 production retest](request-context-verification-2026-12-17.md#production-deployment-and-live-verification--2026-12-17-supersedes-the-initial-disposition). The current source supports tagged research request/response identity; Provider keys stay server-side and are used only for their intended supplier calls; internal request identifiers are not forwarded to suppliers.

## Demonstration and acceptance

1. Choose Start with News. Select a historical date range at least seven days before today, search, choose an article and stock, and select a 1/3/5-session window. Verify observed stock and SPY returns and signed difference; inspect dated evidence and AI explanation.
2. Return home and choose Start with Stocks. Select one or more eligible stocks and a recent historical range. Compare displayed period movements with daily closes. If ranked articles are available, open one and inspect the inline analysis.
3. Without keys, verify explicit limitations. Do not treat these as successful live results. Stop the local server and confirm it is no longer reachable.

Record operator, commit, date, environment, actual results and assistance required. Yihan Zhou signed off as receiving maintainer on 2026-12-05, as reported by the project owner. Automated clean-runner checks do not replace this exercise.

## Data and known limits

The 100-stock universe is a fixed November 20, 2026 iShares OEF holdings snapshot in website/research/universe.mjs. It is not a dynamically refreshed index. Review the snapshot before changing eligibility. Massive provides historical news and split-adjusted daily closes on request; the product reuses eligible cached responses and handles rate limits. Corporate actions, coverage gaps, outages or schema changes can prevent matched-window calculations or reduce coverage. Gemini generates explanations and article rankings using current evidence; a valid shape does not guarantee a true claim. The server rejects selected unsupported percentage and causal claims and invalid ranked IDs. On-device fallback and general factual accuracy remain limited. Always inspect original evidence. StockLens does not provide trading advice.

## Support and retirement

The receiving project maintainer is responsible for reviewing service terms, keeping keys secure, checking CI, monitoring provider schema/limits and updating the universe after review. The project owner reports Yihan Zhou accepted the receiving-maintainer role on December 5; confirm the recorded receiving role for a later transfer.

Likely failures: (1) provider throttling or missing market data: allow cooldown and report missing coverage; (2) failed Gemini or invalid output: preserve computed results and retry only after resolving the service issue; (3) changed provider schema or stale stock universe: run regression tests, check source fields and update the model and requirements before deployment.

On retirement, stop hosting and local processes, revoke dedicated service keys and remove retained local copies or cached generated outputs subject to provider terms. Preserve only the approved course model, source history, test records and decision records, with access limited as appropriate. Verify disposal with the receiving maintainer.


## Offline demonstration (synthetic data)

Run `node scripts/run_fixture_demo.mjs` and open http://127.0.0.1:8081. No keys or remote calls. The page explicitly labels all prices, news and explanations as synthetic. Start with News: search Apple on February 26, 2025, choose the synthetic article, AAPL/MSFT and one session. Start with Stocks: choose AAPL, February 24–28, 2025, then open the ranked article. The fixture uses the actual current browser modules and API handler with injected provider responses. HTTP smoke checks confirmed the page and all four API routes. This is not live provider or independent human acceptance. Stop with Ctrl+C. For route load verification run `node scripts/interface-load.mjs`. See [current API contract](current-api-contract.md).

## Production maintainer status (IO.06)

Use the owner or authorized maintainer account in the hosting management interface, select StockLens and inspect production Worker invocation logs. Filter to the affected API route and time window. Read timestamp, HTTP status and wall duration in milliseconds; do not export raw headers or request content. On 429, wait for the user-visible cooldown before retrying; verify that the next invocation returns 200 and results appear. On missing credentials or 502, inspect configuration and the relevant service status; retain calculated results and avoid repeated calls. The [December 7 live verification](ch13-live-interface-verification.md) demonstrates this pull-based status path, including a real 429 followed by successful recovery. The receiving maintainer signed off on the pull-based operating path. Automated push notification is outside this acceptance.

## Final handover and independent acceptance

The release owner records the source revision, hosted deployment version, receiving maintainer, and test date before handover. The receiver uses their own authorized accounts. Transfer access through the organization and providers' account controls. Keep credentials out of the repository, screenshots, and handover records.

| Receiver check | Evidence to retain | Current evidence boundary |
|---|---|---|
| Build, operate, and stop | Record runtime versions, build and test commands, local startup, successful page load, shutdown, and any help needed. | Automated clean-runner and local verification exist. Receiving-maintainer sign-off was recorded on 2026-12-05. |
| Try both published workflows | Record one dated news event with matched stock/SPY results and one stocks-period request with an inline article analysis. Exercise the unavailable-AI or provider-cooldown path. | Innoslate [V-121](https://cloud.innoslate.com/cornell/p/659/database/entity/267730) and [V-141](https://cloud.innoslate.com/cornell/p/659/database/entity/267740) passed within their case scope. |
| Check provider and maintainer interfaces | Record route, timestamp, outcome and recovery. Confirm the maintainer can locate the relevant request in the authorized console. | [Production evidence](ch13-live-interface-verification.md) shows the market, news and Gemini routes and owner-console recovery. Full provider scope remains open. Independent acceptance covers the documented pull-based maintenance path. |
| Confirm service entitlements and disposition | Record the access arrangement, intended audience, permitted retention and display, support owner and approved data-disposal action. | See the [service-use record](service-use.md). Keep supplier approval separate from technical connectivity. |
| Complete handover | The receiver records pass, fail or blocked for each activity and signs with date, role, revision, and any assistance or residual risks. | Yihan Zhou reported successful startup, operation, shutdown and review of throttling and recovery records on 2026-12-05, with no assistance beyond the guide, and accepted the handover. See [Innoslate V-135](https://cloud.innoslate.com/cornell/p/659/database/entity/267739). |

### Independent stakeholder MOE session

Use the stakeholder proxy and success threshold in the verification plan for N-01 and N-03. Give each independent participant the same instructions and allow them to work without coaching. Record anonymized participant ID, date, deployment, assigned task, outcome, and assistance. Only share results at the level authorized by the participant.

- N-01: show observed stock returns and explain the signed stock–SPY difference using the same market dates.
- N-03: identify the article source, publication date, market observation dates, and whether the underlying event date was confirmed.

Record each outcome separately. Calculate the unassisted success proportion for each need using the actual participant count. Compare each to the 80% threshold and report the numerator, denominator, and observed residual gaps. If the cohort or evidence is missing, keep the result open. Owner and automated checks are recorded separately.

### Current verification and supplier acceptance

The latest native verdicts after the December 17 controlled and production retests are **23 Passed, 4 In Progress, 0 Not Run, 0 Failed**. All 65 distinct requirements retain native test relationships (78 links across 27 cases); 57 have at least one linked Passed case. Eight currently have no linked Passed case: SR-08, 1.2.4, SWR-03, CR-12, DR-07 (V-124), and SR-07, SWR-02, CR-11 (V-SWR-02). V-122 and V-123 also remain In Progress for permitted provider access; 1.2.2 and 1.2.3 have other linked Passed cases. Coverage is not universal conformance.

The four In Progress cases are V-122 (market permitted access), V-123 (news permitted access), V-124 (approved AI evidence use) and V-SWR-02 (provider conditions). Technical checks were exercised, but exact supplier agreement scope, retention and onward AI processing permissions are not independently established. V-132 and V-134 passed their original technical criteria; provider permissions are separate. V-135 retains the native Passed verdict and team-reported maintainer sign-off, not an independently inspected handover record. The current source-pinned Gemini model and deployed revision are established; successful API access does not establish redistribution, retention or onward AI-use rights. For authorized real use, retain the relevant agreement and account evidence. Use the separate synthetic demonstration if permissions are not established. See [service use](service-use.md), [latest native status](model-quality-2026-12-17.md) and the [December 17 production retest](request-context-verification-2026-12-17.md#production-deployment-and-live-verification--2026-12-17-supersedes-the-initial-disposition).

### Model handoff references

Open [F.0 IDEF0](https://cloud.innoslate.com/cornell/p/659/diagrams/idef0/264782) and the decompositions [F.1](https://cloud.innoslate.com/cornell/p/659/diagrams/idef0/269034), [F.2](https://cloud.innoslate.com/cornell/p/659/diagrams/idef0/269035), [F.3](https://cloud.innoslate.com/cornell/p/659/diagrams/idef0/269036), [F.4](https://cloud.innoslate.com/cornell/p/659/diagrams/idef0/269037), and [F.5](https://cloud.innoslate.com/cornell/p/659/diagrams/idef0/269038). The corresponding native function descriptions carry the numbered UC.1 and UC.2 exchanges and the decomposition trace keys. The optional UC.2 article-window market request and response are both traced at the IDEF0 boundary and displayed as separate sequence messages UC.2.26/UC.2.27 before UC.2.14 computes the observed comparison. The no-article branch does not issue this request. See the [current UC.2 Sequence Diagram](https://cloud.innoslate.com/cornell/p/659/diagrams/sequence/320075). Open the [VVT requirements document](https://cloud.innoslate.com/cornell/p/659/documents/327948), [VCRM](https://cloud.innoslate.com/cornell/p/659/database/entity/327903), and [test suite](https://cloud.innoslate.com/cornell/p/659/test-center/327905) for retained verification evidence.
