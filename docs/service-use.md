# Service and AI access evidence

| Boundary | Current implementation | Acceptance status |
|---|---|---|
| X.02 market data | Synthetic sample or user-imported Yahoo Finance daily CSV in browser memory | User supplies authorized files. Public redistribution and automated service use are unassessed. |
| X.03 news | Synthetic sample or user-imported dated titles and links | User supplies permitted evidence. Provider access and article support are unassessed. |
| X.04 AI | Same-host checked model for dashboard; fixed stub for the transport demo | Dashboard makes no external model request. Hosted access is unassessed. |

SR-07 requires actual use to conform to dated access, retention and display conditions. Before integrating a real provider, the team records the provider, dated conditions, intended use, applicable access arrangement and actual-use evidence. No selected service means not assessed, not 100% success.

N-08 includes approved AI access; SR-08 covers request content. The submitted report keeps their coverage distinction open. Record the access arrangement separately from the permitted analysis-content schema. Do not store credentials in either evidence or prompts. Existing historical research-site data remain illustrative and unverified; they do not close either requirement.

## Public event dashboard

The public event workflow uses the same-origin data routes with a deployment-level `MASSIVE_API_KEY`. The key must be associated with terms permitting the intended audience to view news, prices and derived results. The website returns an explicit service status if no account is configured. Automated tests use local provider responses and do not establish live authorization, coverage or actual-use conformance.


## Current service acceptance — December 7

The first table above is the retained historical local baseline, not the current deployed architecture.

| Supplied element | Decision, source and version | Technical acceptance evidence | Remaining approval |
|---|---|---|---|
| Massive data | Reuse, api.massive.com v2 news and aggregate endpoints; team-reported free tier | Current route tests, D-02 rejection, 180 controlled market/news/history calls; server-only key | Account-owner permission, redistribution audience, retention and cost limits not independently established |
| Gemini | Reuse, hosted REST v1beta; source default gemini-3.5-flash-lite; optional GEMINI_MODEL | AI-02 rejection/positive control, 60 controlled concurrent replay calls | Actual deployed model override and approved outbound fields not confirmed; provider agreement and data handling approval needed |
| Node/Python | Reuse, clean-runner Node 22.15.0 / Python 3.12.10; local test Node 24.22.3 | No application dependency installation; local 16/16 tests and 240/240 controlled replay | No-key fixture is not actual vendor acceptance |
| Worker / Pages | Reuse; Worker module bundled from source and Pages entry redirects to separate deployment | Clean runner and local server smoke; synthetic demo separately tested | Exact deployed revision and account permissions not established |
| Product-specific source | Make, Team 29 repo, current test commit e9fcbe1 | Build and 16/16 tests; both published workflow observations recorded earlier | Independent user and production deployment acceptance remain separate |

Published supplier terms were previously referenced in the report. No new account-owner verification or human approval is claimed. See [current API contract](current-api-contract.md) and [integration evidence](ch13-ch14-verification.md).


## Earlier account-owner specification (December 7, 2026; superseded by current update below)

The team confirms the Massive account is an individual free plan with no additional redistribution authorization and Gemini API uses the unpaid tier. The plan cost is zero subscription cost as reported by the team; exact quota limits and account billing evidence were not supplied. This is a team-confirmed account description, not provider-issued permission.

- Massive: [individual terms](https://massive.com/legal/individuals-terms-of-service), updated November 24, 2026; [market data terms](https://massive.com/legal/market-data-terms-of-service); [redistribution guidance](https://massive.com/knowledge-base/article/how-can-i-redistribute-massives-market-data). Individual access is for personal non-business use; public display or onward sharing needs an appropriate redistribution license. No such authorization is held. The technical integration is demonstrated, but public-data distribution acceptance is not established. The synthetic offline fixture is the available no-provider alternative. Before public use of live data, obtain suitable authorization from Massive; do not assume educational or noncommercial use creates an exception.
- Gemini: [Additional Terms](https://ai.google.dev/gemini-api/terms), effective March 23, 2026. Unpaid service inputs and outputs may be used to improve Google's services and reviewed by people. Do not submit sensitive, confidential or personal information. The intended research evidence contains dated market/news records and calculated returns; complete outbound field and third-party data permission checks remain open. The intended audience is adult university users in a supported region. Exact deployed model override and quotas are not verified.
- Acceptance disposition: technical controlled checks passed; Massive public display authorization is not held, Gemini data-handling acceptance is conditional on permitted inputs and access. The course can use the separate synthetic demo without provider data or credentials. No provider credentials were disclosed and the existing product was not changed.


## Current supplier acceptance update — December 7, 2026 (Eastern)

Team representative now confirms that the appropriate additional Massive data-display authorization has been obtained for the StockLens product, superseding the earlier statement of no authorization. This is a team-reported authorization, not an independently inspected supplier license. Exact license ID, audience scope, retention/redistribution conditions, permission for onward AI processing, and incremental fees were not supplied. The earlier individual free-plan description is retained as historical evidence; no unverified commercial plan or pricing is asserted. The Gemini API account is confirmed by the team as free tier.

The Site production configuration was inspected without exposing secret values: environment revision 2 lists MASSIVE_API_KEY and GEMINI_API_KEY, with no GEMINI_MODEL override. Site source commit 80f59b73e166b925d4d33f215cecb772d2a29bd0 (version 19) defaults to gemini-3.5-flash-lite via Gemini REST v1beta. Thus the configured model ID is established from the deployed bundle, not inferred from the free-tier plan. Actual vendor model-response metadata and exact quotas were not independently measured.

| Supplied system element | Source / version / make-buy-reuse rationale | Acceptance method and observable evidence | Disposition |
|---|---|---|---|
| X.02 Massive market-data service | Reuse: Massive v2 grouped aggregates and ticker daily aggregates; existing team account; entitlement reported by team | D-02 rejects explicit unadjusted history; D-07 excludes weekend dates, with a successful live AAPL history retest; 120 controlled market-window/history route checks; 60 independent matched-return references and IV-10A/B (40/40 scope checks) verify dates, positive USD closes, selections, benchmark matching and context; recorded LIVE-01/02/03 and the production 429-to-200 recovery show delivered data and bounded real workload | Controlled technical acceptance; additional display authorization reported by team; live capacity, exact license conditions and fees not independently inspected |
| X.03 Massive news service | Reuse: Massive v2 reference/news; same account; avoids separate feed | 60 controlled news-route checks; existing regression tests check Eastern dates, safe source links, paging, ticker/keyword filtering and missing-key status; LIVE-03 returned 200 articles; production news route returned 200 in 104 ms | Controlled technical acceptance; team-reported display authorization; live volume/retention conditions not independently inspected |
| X.04 Gemini model service | Reuse: Google Gemini REST v1beta; configured gemini-3.5-flash-lite (no override); team-reported free tier ($0 subscription, usage limits not independently measured); hosted model avoids a model deployment | AI-02 valid control plus four rejections; D-05/06 corrective retest: typed nested field projection and equivalent local output guard; IV-05A-E pass; five invalid requests avoid downstream invocation, three simulated provider responses mapped correctly; two live Gemini calls returned 200 (2318 and 6856 ms), alongside earlier live demonstrations | Controlled technical acceptance of tested behavior; actual deployed-model response metadata, broad accuracy, free-tier data handling and onward-data permission separate |
| Browser UI / API / calculation modules | Make: team-defined workflows; GitHub implementation/test commit 5a15328c6ad05e1916af0cdd6b30663944e61417; HTML/CSS and calculation source unchanged in Site 19 | Fresh rerun Node 24.22.3, 19/19 regression checks; IV-02A-D verify retained results and retry through both workflows in a minimal DOM harness; earlier independent fixture and sequential live demonstrations | Accepted for controlled integration scope; independent full browser timing/user validation separate |
| Node.js runtime | Reuse: Node 22.15.0 clean-runner baseline; Node 24.22.3 local corrective rerun; no third-party app packages | 19/19 tests and both supplemental scripts rerun on Node 24.22.3; Worker syntax check, fixture logic and no-key smoke pass | Accepted for documented local verification environment; broader platform coverage open |
| Python build tooling | Reuse: Python 3.12.10 clean runner and earlier Windows evidence; Python 3.12.16 current rerun | build_site.py and build_worker.py complete; explicit UTF-8 reads and writes; Python 3.12.16 rerun with C locale, PYTHONUTF8=0, preferred ASCII encoding, without -X utf8; bundled Worker syntax check passes | Accepted reproducible packaging on checked environments; non-UTF-8 locale regression passed; independent Windows rerun not performed |
| Worker hosting and GitHub Pages entry | Reuse: public Site version 19, source 80f59b7; no new routes or access change; Pages redirects to the separate Worker site | Native deployment appgdep_6b1780c9e2888191a84155fca747e92b succeeded; current live origin confirmed; bundled D-07 and three static asset checks passed; version 19 backend-only change retains all browser assets | Deployment accepted for version 19; provider capacity/hosting limits and actual external service behavior separate |

Evidence: [corrective retest](ch13-ai-boundary-retest.md), [earlier integration verification](ch13-interface-closure.md), [current interface contract](current-api-contract.md), [clean-runner execution](https://github.com/sysen5151-fall2026/StockLen/actions/runs/47920232608), [production site](https://stocklens-event-stock-research.shuxuanwang-624.chatgpt.site/). Current regression and build checks use synthetic data; separate production evidence covers the eight live API invocations and D-07 history retest. See [live verification](ch13-live-interface-verification.md) and [D-07 corrective record](../prompt-log/2026-12-07-weekend-date-reconciliation.md). Credentials are not included. The free tier and authorization confirmation are team-reported; supplier acceptance is scoped to the evidence above, not an unconditional attestation of vendor terms.

## Supplier evidence follow-up — December 16, 2026 (Eastern)

The backend now selects the exact API model identifier `gemini-3.5-flash-lite` in source. Environment configuration cannot change it. The production environment key inventory had no `GEMINI_MODEL` override before the change. The identifier fixes the requested API model; an immutable provider build identifier has not been established. The regression test verifies the requested model path even if an obsolete override variable is present.

| Supplier check | Verified evidence | Acceptance scope still to document |
|---|---|---|
| Massive external display | The published individual and market-data terms limit redistribution. Massive's redistribution guidance identifies public display as requiring separate licensing. A prior team statement records separate display authorization. | Retain the applicable signed agreement or written confirmation identifying covered datasets, users and display rights. A working API key establishes technical access only. |
| Massive retention and AI onward use | The published terms set deletion obligations on termination and restrict AI services from using supplied information for their own purposes. The Worker uses short-lived in-memory market caches. The current AI projection can send article text and observed market evidence to Gemini. | Confirm the team's written permission for each dataset and that it covers the actual cache, Gemini transfer, and downstream use. Do not infer those permissions from display rights. |
| Gemini handling | The published unpaid-service terms permit Google to use submitted content and generated responses for service improvement, and permit human review, subject to their stated exceptions. The team has reported use of the unpaid tier. | Verify the applicable account tier and regional terms from the account record. Obtain authorization covering the actual payload and receiving service before recording full supplier acceptance. |

Primary sources reviewed: [Massive Individual Terms](https://massive.com/legal/individuals-terms-of-service), [Massive Market Data Terms](https://massive.com/legal/market-data-terms-of-service), [Massive redistribution guidance](https://massive.com/knowledge-base/article/how-can-i-redistribute-massives-market-data), and [Gemini API Additional Terms](https://ai.google.dev/gemini-api/terms).


## Current deployment evidence — December 17, 2026

The published Site version 23 was verified against product commit `095257fd3738811fb2ae79f02a5c65c20e9830d4`; the API requests the source-pinned model `gemini-3.5-flash-lite`. Both live workflows were exercised; rate limiting and a rejected/unavailable AI response were observed alongside successful results. The [latest production verification](request-context-verification-2026-12-17.md) establishes request/configuration identity and technical connectivity in the documented scope, not permission to retain, redistribute or transmit third-party evidence. V-122, V-123, V-124 and V-SWR-02 remain In Progress. The account and license evidence described above is unchanged.
