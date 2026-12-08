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


## Account-owner specification and acceptance clarification (December 7, 2026)

The team confirms the Massive account is an individual free plan with no additional redistribution authorization and Gemini API uses the unpaid tier. The plan cost is zero subscription cost as reported by the team; exact quota limits and account billing evidence were not supplied. This is a team-confirmed account description, not provider-issued permission.

- Massive: [individual terms](https://massive.com/legal/individuals-terms-of-service), updated November 24, 2026; [market data terms](https://massive.com/legal/market-data-terms-of-service); [redistribution guidance](https://massive.com/knowledge-base/article/how-can-i-redistribute-massives-market-data). Individual access is for personal non-business use; public display or onward sharing needs an appropriate redistribution license. No such authorization is held. The technical integration is demonstrated, but public-data distribution acceptance is not established. The synthetic offline fixture is the available no-provider alternative. Before public use of live data, obtain suitable authorization from Massive; do not assume educational or noncommercial use creates an exception.
- Gemini: [Additional Terms](https://ai.google.dev/gemini-api/terms), effective March 23, 2026. Unpaid service inputs and outputs may be used to improve Google's services and reviewed by people. Do not submit sensitive, confidential or personal information. The intended research evidence contains dated market/news records and calculated returns; complete outbound field and third-party data permission checks remain open. The intended audience is adult university users in a supported region. Exact deployed model override and quotas are not verified.
- Acceptance disposition: technical controlled checks passed; Massive public display authorization is not held, Gemini data-handling acceptance is conditional on permitted inputs and access. The course can use the separate synthetic demo without provider data or credentials. No provider credentials were disclosed and the existing product was not changed.
