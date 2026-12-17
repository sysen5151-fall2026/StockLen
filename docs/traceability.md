# Consolidated implementation traceability — StockLens

Current product: UC.1 Start with News and UC.2 Start with Stocks. The single table below connects needs, stakeholder and lower-level requirements, logical functions/assets, current implementation and verification evidence. It covers the stakeholder, system, P.2 and other leaf requirement views and the numbered system requirements. These views overlap; the authoritative distinct native inventory is 65 requirements and 78 verification links. Earlier scoring behavior is not a current acceptance criterion. A mapping is not a native satisfaction relationship or a passing test. **Current native verification disposition: December 17, 2026, after the production retest.** Dated evidence cells preserve their original scope; the latest case table below and [final model quality record](model-quality-2026-12-17.md) supersede earlier pending status descriptions. See the [request-context verification](request-context-verification-2026-12-17.md) and [16-case retest](verification-retest-2026-12-17.md) for current test evidence.

Model sources: [workflow allocations](../requirements/PUBLISHED-WORKFLOWS.md), [system specification](https://cloud.innoslate.com/cornell/p/659/documents/290903), [P.2 specification](https://cloud.innoslate.com/cornell/p/659/documents/290931), [other leaf requirements](https://cloud.innoslate.com/cornell/p/659/documents/290950), [VCRM](https://cloud.innoslate.com/cornell/p/659/database/entity/327903).

| Need | Stakeholder requirement | Requirement / baseline | Function / asset / interface | Current module or evidence | Test evidence and remaining scope |
|---|---|---|---|---|---|
| N-01 | SR-01 | SR-01 | F.1/F.2/F.3/F.5; P.1/P.2/P.3/P.5 | event-dashboard.mjs, market-api.mjs, event-ranking.mjs | selected price route, A1 historical; independent current return comparison and user task open |
| N-02 | SR-02 | SR-02 | F.4; UC.1.11/14, UC.2.7/9/15/18 | news-ai.mjs, market-api.mjs | site-data-api: AI-02, evidence scope and ranked IDs; broad factual accuracy and on-device fallback pending |
| N-03 | SR-03 | SR-03 | F.2/F.4/F.5; P.2/P.4/P.5 | market-api.mjs, news-ai.mjs, event-dashboard.mjs | historical news search and evidence join; source/date display demonstration open |
| N-04 | SR-04 | SR-04 | F.0; UC.1/2 | build_site.py, build_worker.py, run_local.mjs | clean-runner build and no-secret smoke; real-service end-to-end acceptance pending |
| N-05 | SR-05 | SR-05 | model and verification management | this table, native VCRM and Test Suite | inspect eight need links, methods and evidence; independent review pending |
| N-06 | SR-06 | SR-06 | transition and maintenance | operations.md, run_local.mjs | clean-runner automated operation; independent human handover pending |
| N-07 | SR-07 | SR-07 | provider interfaces | market-api.mjs | mocked request headers and cooldown; actual access/retention/display terms pending |
| N-08 | SR-08 | SR-08 | F.4, IF.04 | market-api.mjs, news-ai.mjs | AI-02 and checked input handling; complete approved outbound schema review pending |
| N-01, N-03 | SR-01, SR-03 | SWR-01 Evidence Date and Provenance Integrity | F.2/F.3/F.5; P.2/P.3/P.5; IF.02 | market-api.mjs, event-ranking.mjs, event-dashboard.mjs | T1 and A2 controlled pass; source/date display partially demonstrated |
| N-07 | SR-07 | SWR-02 Provider Conditions | F.2/F.4/F.5; P.2/P.4/P.5 | market-api.mjs, operations.md | Inspect applicable access, retention and display conditions; independent entitlement and compliance review open |
| N-08 | SR-08 | SWR-03 Approved AI Boundary | F.4; P.4; IO.05/IO.09 | market-api.mjs, news-ai.mjs | AI-02 bounded regression; complete approved outbound field allowlist and conformance review open |
| N-01, N-02 | SR-01, SR-02 | SWR-04 Preserve Observed Results When AI Is Unavailable | F.3/F.4/F.5; P.3/P.4/P.5 | event-ranking.mjs, market-api.mjs, event-dashboard.mjs | T2 historical pass; AI-02 controlled regression; live fallback acceptance open |
| N-01, N-03, N-04 | SR-01, SR-03, SR-04 | SWR-05 Configuration and Request Consistency | F.1/F.2; P.1/P.2; IO.10 | universe.mjs, event-dashboard.mjs, market-api.mjs | site-data-api: selected tickers, ranges and cooldown; complete interleaved-request inspection open |
| N-01, N-04 | SR-01, SR-04 | SYS-F-01 Validate Research Requests | F.1; P.1; UC.1.1/6, UC.2.1 | event-dashboard.mjs, universe.mjs, market-api.mjs | site-data-api: stock-first range and selected ticker checks; full UI boundary demonstration open |
| N-01, N-03 | SR-01, SR-03 | SYS-F-02 Acquire and validate dated evidence | F.2; P.2; IO.03/04/07/08 | market-api.mjs, market-csv.mjs | T1 31/31 and A2 60/60 historical controlled baseline; current provider route checks; live service acceptance open |
| N-01 | SR-01 | SYS-F-03 Calculate Observed Returns and Benchmark Differences | F.3; P.3; UC.1.9, UC.2.6/14 | event-ranking.mjs, event-dashboard.mjs | A1 60/60, max error 4.44e-16 in retained controlled analysis; current selected-stock tests; human verification open ; 60 matched-return reference cases passed (current) |
| N-02, N-03, N-08 | SR-02, SR-03, SR-08 | SYS-F-04 Coordinate Evidence-Based AI Analysis | F.4; P.4; UC.1.11/14, UC.2.7/9/18 | news-ai.mjs, market-api.mjs | AI-02 bounded regression; ranked IDs checked; broad factual accuracy, fallback and user acceptance open |
| N-01, N-02, N-03, N-04 | SR-01–04 | SYS-F-05 Present Research Results and Service Status | F.5; P.5; IO.02 | index.html, dashboard.css, event-dashboard.mjs | product-package tests and retained live observations; complete usability demonstration open |
| N-04 | SR-04 | SYS-IF-01 Research User Interface | F.1/F.5; P.1/P.5; IO.01/02 | index.html, dashboard.css, event-dashboard.mjs | product-package tests verify research entry links; independent two-workflow usability open |
| N-01, N-07 | SR-01, SR-07 | SYS-IF-02 Market Data Provider Interface | F.2; P.2; IO.03/07 | market-api.mjs, market-csv.mjs | site-data-api: selected price requests and cooldown; live provider compliance open ; D-02 unadjusted history rejected; D-07 weekend bars omitted; 60 controlled window/history requests; bounded live route evidence |
| N-03, N-07 | SR-03, SR-07 | SYS-IF-03 News Provider Interface | F.2; P.2; IO.04/08 | market-api.mjs | site-data-api: historical filters, Eastern dates, safe source links and pagination; live provider compliance open |
| N-02, N-08 | SR-02, SR-08 | SYS-IF-04 AI Model Service Interface | F.4; P.4; IO.05/09 | market-api.mjs, news-ai.mjs | AI-02 controlled response regression and ID validation; live and approved boundary review open |
| N-06 | SR-06 | SYS-IF-05 System Maintainer Interface | F.0/F.5; P.0/P.5; IO.06 | operations.md, run_local.mjs, market-api.mjs | Controlled local startup and service errors observed; IV-06B authenticated production logs verified (429 and 200 recovery); independent handover remains open |
| N-01, N-04 | SR-01, SR-04 | SYS-IN-01 Accept Research Inputs | F.1; P.1; IO.01 | event-dashboard.mjs, market-api.mjs | site-data-api: selected symbols and invalid ranges; full UI demonstration open |
| N-01, N-03 | SR-01, SR-03 | SYS-IN-02 Accept Dated Market Records | F.2; P.2; IO.07 | market-api.mjs, market-csv.mjs | Selected-price route checks; T1/A2 historical controlled pass; live provider coverage open ; D-02 unadjusted history rejected; D-07 weekend bars omitted; 60 controlled window/history requests; bounded live route evidence |
| N-03 | SR-03 | SYS-IN-03 Accept Dated News Evidence | F.2; P.2; IO.08 | market-api.mjs | site-data-api: safe source links, dates, ticker filters and evidence join; live evidence inspection open |
| N-02, N-08 | SR-02, SR-08 | SYS-IN-04 Accept AI Explanation Text | F.4; P.4; IO.09 | market-api.mjs, news-ai.mjs | AI-02 rejects unsupported numeric claims and invalid IDs; general semantic verification open |
| N-01, N-04 | SR-01, SR-04 | SYS-IN-05 Accept Research Configuration | F.1/F.2; P.1/P.2; IO.10 | universe.mjs, event-dashboard.mjs, market-api.mjs | site-data-api: 1/2/99/100 selected tickers, date limits; configuration inspection and all UI options open |
| N-01, N-03 | SR-01, SR-03 | SYS-OUT-01 Provide Observed Results and Dated Evidence | F.3/F.5; P.3/P.5; IO.02 | event-ranking.mjs, event-dashboard.mjs | A1 controlled calculation; source display partially observed; complete user task open |
| N-01, N-07 | SR-01, SR-07 | SYS-OUT-02 Provide Market Query | F.2.1; P.2.1; IO.03 | market-api.mjs | site-data-api: selected prices and date scope; live request conformance open |
| N-03, N-07 | SR-03, SR-07 | SYS-OUT-03 Provide News Query | F.2.1; P.2.1; IO.04 | market-api.mjs | site-data-api: ticker filters, dates, keyword aliases and pagination; live request conformance open |
| N-02, N-08 | SR-02, SR-08 | SYS-OUT-04 Provide AI Research Evidence Package | F.4; P.4; IO.05 | market-api.mjs, news-ai.mjs | AI-02 preserves submitted evidence in controlled test; complete outbound schema approval open |
| N-04, N-06 | SR-04, SR-06 | SYS-OUT-05 Provide Service Status | F.5; P.5; IO.02/06 | market-api.mjs, event-dashboard.mjs, operations.md | site-data-api cooldown and no-key local smoke test; IV-06B authenticated production status and live cooldown/retry verified |
| N-01, N-03 | SR-01, SR-03 | DR-03 (SYS-F-02; SYS-OUT-02/03; SWR-05) | F.2.1 / P.2.1 | market-api.mjs | route selected prices, news filters and dates; historical ``test_DR_03_full_universe_and_pair_queries`` (pinned baseline only) |
| N-01, N-03 | SR-01, SR-03 | DR-04 (SYS-F-02; SYS-IN-02/03; SWR-01/05) | F.2.2 / P.2.2 | market-api.mjs, market-csv.mjs | selected prices and evidence join; full missing-data behavior open; historical ``test_DR_04_invalid_core_never_released`` (pinned baseline only) ; D-02 unadjusted history rejected; D-07 weekend bars omitted; 60 controlled window/history requests; bounded live route evidence |
| N-01, N-03 | SR-01, SR-03 | CR-01 (SYS-IN-01 / IF.01) | F.2.1 / P.2.1 | market-api.mjs | selected tickers and date scope; historical ``test_CR_01_accepts_request_context`` (pinned baseline only) |
| N-01, N-03 | SR-01, SR-03 | CR-02 (SYS-IN-02 / IO.07) | F.2.2 / P.2.2 | market-api.mjs, market-csv.mjs | selected price route; historical ``test_CR_02_retains_market_fields`` (pinned baseline only) ; D-02 unadjusted history rejected; D-07 weekend bars omitted; 60 controlled window/history requests; bounded live route evidence |
| N-03 | SR-03 | CR-03 (SYS-IN-03 / IO.08) | F.2.2 / P.2.2 | market-api.mjs | historical news and evidence join; historical ``test_CR_03_excludes_unsupported_news`` (pinned baseline only) |
| N-01, N-03 | SR-01, SR-03 | CR-04 (SYS-IN-05 / IO.10) | F.2.2 / P.2.2 | market-api.mjs | selected ticker and date scope; configuration drift open; historical ``test_CR_04_rejects_configuration_drift`` (pinned baseline only) |
| N-01, N-03 | SR-01, SR-03 | CR-05 (SYS-OUT-02 / IO.03) | F.2.1 / P.2.1 | market-api.mjs | selected prices; historical ``test_CR_05_market_contract`` (pinned baseline only) |
| N-03 | SR-03 | CR-06 (SYS-OUT-03 / IO.04) | F.2.1 / P.2.1 | market-api.mjs | historical news filters and pagination; historical ``test_CR_06_news_contract_and_limit`` (pinned baseline only) |
| N-01, N-03 | SR-01, SR-03 | CR-07 (SYS-F-02 / IF.02) | F.2.2 / P.2.2 | market-api.mjs | evidence join and missing sentiment; full gap reporting open; historical ``test_CR_07_valid_and_failed_envelopes`` (pinned baseline only) |
| N-01, N-03 | SR-01, SR-03 | CR-08 (SYS-IF-02 / IO.03↔IO.07) | F.2.2 / P.2.2 | market-api.mjs | selected prices; query association live check open; historical ``test_CR_08_market_query_response_association`` (pinned baseline only) ; D-02 unadjusted history rejected; D-07 weekend bars omitted; 60 controlled window/history requests; bounded live route evidence |
| N-03 | SR-03 | CR-09 (SYS-IF-03 / IO.04↔IO.08) | F.2.2 / P.2.2 | market-api.mjs | historical news filters; query association live check open; historical ``test_CR_09_news_query_response_association`` (pinned baseline only) |
| N-03 | SR-03 | CR-10 (SWR-01 / distinct dates, equivalence) | F.2.2 / P.2.2 | market-api.mjs | Eastern dates and safe source links; full distinct-date display open; historical ``test_CR_10_preserves_distinct_dates_and_sources`` (pinned baseline only) |
| N-07 | SR-07 | CR-11 (SWR-02 / local provider gate only) | F.2.1 / P.2.1 | market-api.mjs | cooldown only; provider terms review open; historical ``test_CR_11_unreviewed_provider_blocked`` (pinned baseline only) |
| N-01, N-03 | SR-01, SR-03 | CR-13 (SYS-IN-01 / P.1↔P.2) | F.2.1 / P.2.1 | market-api.mjs | selected tickers and date scope; explicit IF.01 inspection open; historical ``test_CR_13_preserves_P1_boundary`` (pinned baseline only) |
| N-01, N-03 | SR-01, SR-03 | CR-14 (SYS-F-02 / P.2→P.3) | F.2.2 / P.2.2 | market-api.mjs, market-csv.mjs | selected prices; explicit IF.02 inspection open; historical ``test_CR_14_P3_receives_only_checked_core`` (pinned baseline only) |
| N-06 | SR-06 | CR-15 (SYS-IF-05 / configuration conduit) | F.2.2 / P.2.2 | market-api.mjs | configuration consistency inspection open; historical ``test_CR_15_both_modules_use_frozen_configuration`` (pinned baseline only) |
| N-01, N-03 | SR-01, SR-03 | CR-16 (SWR-04 / AI independence, synthesis) | F.2.2 / P.2.2 | market-api.mjs | AI-02 checks evidence preservation; full acquisition independence inspection open; historical ``test_CR_16_evidence_decision_has_no_AI_dependency`` (pinned baseline only) |
| N-01, N-03 | SR-01, SR-03 | CR-17 (SWR-05 / LF.02 + IF.02) | F.2.2 / P.2.2 | market-api.mjs | cache/cooldown; interleaved context inspection open; historical ``test_CR_17_interleaved_requests_preserve_identity`` (pinned baseline only) |
| N-08 | SR-08 | CR-12 | F.4 / P.4 | market-api.mjs, news-ai.mjs | AI-02; complete outbound allowlist inspection open |
| N-01, N-04 | SR-01, SR-04 | DR-01 | F.1.1 / P.1.1 | universe.mjs, event-dashboard.mjs, market-api.mjs | selected ticker and invalid range checks; full UI eligibility open |
| N-01, N-04 | SR-01, SR-04 | DR-02 | F.1.2 / P.1.2; IF.01 | event-dashboard.mjs, market-api.mjs | stock-first ranges and Eastern date checks; explicit handoff inspection open |
| N-01 | SR-01 | DR-05 | F.3.1 / P.3.1 | event-ranking.mjs, event-dashboard.mjs | selected price route; A1 historical controlled calculation; current largest move test open |
| N-01 | SR-01 | DR-06 | F.3.2 / P.3.2 | event-ranking.mjs, event-dashboard.mjs | A1 historical; independent current matched-SPY comparison check open ; 60 matched-return reference cases passed (current) |
| N-02, N-08 | SR-02, SR-08 | DR-07 | F.4.1 / P.4.1 | market-api.mjs, news-ai.mjs | AI-02; outbound schema inspection open |
| N-02, N-03, N-08 | SR-02, SR-03, SR-08 | DR-08 | F.4.2 / P.4.2 | market-api.mjs, news-ai.mjs | AI-02 and on-device outlook selected ID/source check; general accuracy open |
| N-01, N-03 | SR-01, SR-03 | DR-09 | F.5.1 / P.5.1 | event-dashboard.mjs, index.html | package entry checks; full displayed values and dates demonstration open |
| N-04, N-06 | SR-04, SR-06 | DR-10 | F.5.2 / P.5.2 | event-dashboard.mjs, market-api.mjs | cooldown and missing evidence check; complete status demonstration open |
| N-01, N-04 | SR-01, SR-04 | P1-IN-01 | F.1.1/F.1.2 / P.1 | event-dashboard.mjs, market-api.mjs | V-111 Passed: two workflow inputs, dates and ticker selection |
| N-01, N-04 | SR-01, SR-04 | P1-IN-02 | F.1.1/F.1.2 / P.1; IO.10 | universe.mjs, event-dashboard.mjs | V-IF-01 Passed: controlled and published request/configuration handoff; see request-context-verification-2026-12-17.md |
| N-01, N-04 | SR-01, SR-04 | P1-OUT-01 | F.1.2 / P.1.2; IF.01 | event-dashboard.mjs, market-api.mjs | V-IF-01 Passed: controlled and published request/configuration handoff; see request-context-verification-2026-12-17.md |
| N-01, N-04 | SR-01, SR-04 | P1-IF-01 | F.1.2 → F.2.1 / P.1 → P.2 | event-dashboard.mjs, market-api.mjs | V-IF-01 Passed: controlled and published request/configuration handoff; see request-context-verification-2026-12-17.md |
| N-01, N-04 | SR-01, SR-04 | 1.1.1 / 264904 stock pair/date input → SYS-IN-01 | F.1; P.1; IO.01 | event-dashboard.mjs, market-api.mjs | site-data-api: selected symbols and invalid ranges; full UI demonstration open; earlier numbered baseline, not a new verdict |
| N-01, N-03 | SR-01, SR-03 | 1.1.2 / 264903 market input → SYS-IN-02 | F.2; P.2; IO.07 | market-api.mjs, market-csv.mjs | Selected-price route checks; T1/A2 historical controlled pass; live provider coverage open; earlier numbered baseline, not a new verdict ; D-02 unadjusted history rejected; D-07 weekend bars omitted; 60 controlled window/history requests; bounded live route evidence |
| N-03 | SR-03 | 1.1.3 / 264902 news input → SYS-IN-03 | F.2; P.2; IO.08 | market-api.mjs | site-data-api: safe source links, dates, ticker filters and evidence join; live evidence inspection open; earlier numbered baseline, not a new verdict |
| N-02, N-08 | SR-02, SR-08 | 1.1.4 / 264901 AI text input → SYS-IN-04 | F.4; P.4; IO.09 | market-api.mjs, news-ai.mjs | AI-02 rejects unsupported numeric claims and invalid IDs; general semantic verification open; earlier numbered baseline, not a new verdict |
| N-01, N-04 | SR-01, SR-04 | 1.1.5 / 264900 configuration input → SYS-IN-05 | F.1/F.2; P.1/P.2; IO.10 | universe.mjs, event-dashboard.mjs, market-api.mjs | site-data-api: 1/2/99/100 selected tickers, date limits; configuration inspection and all UI options open; earlier numbered baseline, not a new verdict |
| N-01, N-03 | SR-01, SR-03 | 1.2.1 / 264899 comparison output → SYS-OUT-01 | F.3/F.5; P.3/P.5; IO.02 | event-ranking.mjs, event-dashboard.mjs | A1 controlled calculation; source display partially observed; complete user task open; earlier numbered baseline, not a new verdict |
| N-01, N-07 | SR-01, SR-07 | 1.2.2 / 264898 market query → SYS-OUT-02 | F.2.1; P.2.1; IO.03 | market-api.mjs | site-data-api: selected prices and date scope; live request conformance open; earlier numbered baseline, not a new verdict |
| N-03, N-07 | SR-03, SR-07 | 1.2.3 / 264897 news query → SYS-OUT-03 | F.2.1; P.2.1; IO.04 | market-api.mjs | site-data-api: ticker filters, dates, keyword aliases and pagination; live request conformance open; earlier numbered baseline, not a new verdict |
| N-02, N-08 | SR-02, SR-08 | 1.2.4 / 264896 AI package → SYS-OUT-04 | F.4; P.4; IO.05 | market-api.mjs, news-ai.mjs | AI-02 preserves submitted evidence in controlled test; complete outbound schema approval open; earlier numbered baseline, not a new verdict |
| N-04, N-06 | SR-04, SR-06 | 1.2.5 / 264895 service status → SYS-OUT-05 | F.5; P.5; IO.02/06 | market-api.mjs, event-dashboard.mjs, operations.md | site-data-api cooldown and no-key local smoke test; IV-06B authenticated production status and live cooldown/retry verified; earlier numbered baseline, not a new verdict |
| N-04 | SR-04 | 1.3.1 / 264894 user interface → SYS-IF-01 | F.1/F.5; P.1/P.5; IO.01/02 | index.html, dashboard.css, event-dashboard.mjs | product-package tests verify research entry links; independent two-workflow usability open; earlier numbered baseline, not a new verdict |
| N-01, N-07 | SR-01, SR-07 | 1.3.2 / 264893 market interface → SYS-IF-02 | F.2; P.2; IO.03/07 | market-api.mjs, market-csv.mjs | site-data-api: selected price requests and cooldown; live provider compliance open; earlier numbered baseline, not a new verdict ; D-02 unadjusted history rejected; D-07 weekend bars omitted; 60 controlled window/history requests; bounded live route evidence |
| N-03, N-07 | SR-03, SR-07 | 1.3.3 / 264892 news interface → SYS-IF-03 | F.2; P.2; IO.04/08 | market-api.mjs | site-data-api: historical filters, Eastern dates, safe source links and pagination; live provider compliance open; earlier numbered baseline, not a new verdict |
| N-02, N-08 | SR-02, SR-08 | 1.3.4 / 264891 AI interface → SYS-IF-04 | F.4; P.4; IO.05/09 | market-api.mjs, news-ai.mjs | AI-02 controlled response regression and ID validation; live and approved boundary review open; earlier numbered baseline, not a new verdict |
| N-06 | SR-06 | 1.3.5 / 264890 maintenance interface → SYS-IF-05 | F.0/F.5; P.0/P.5; IO.06 | operations.md, run_local.mjs, market-api.mjs | Controlled local startup and service errors observed; IV-06B authenticated production logs verified (429 and 200 recovery); independent handover remains open; earlier numbered baseline, not a new verdict |
| N-01, N-02, N-03, N-04 | SR-01–04 | 1.4.1 / 264940 → SYS-F-01–05 collectively | F.1–F.5 / P.1–P.5 | event-dashboard.mjs, market-api.mjs, event-ranking.mjs, news-ai.mjs, index.html | current route and package tests; historical synthetic comparison; full live user-task acceptance open |
| N-01 | SR-01 | [1.3.3 / 290897](https://cloud.innoslate.com/cornell/p/659/database/entity/290897) | F.2.2 / 269046; IO.03/IO.07 | market-api.mjs, market-csv.mjs | Native satisfaction link saved; controlled market response checks |
| N-03 | SR-03 | [1.3.4 / 290899](https://cloud.innoslate.com/cornell/p/659/database/entity/290899) | F.2.2 / 269046; IO.04/IO.08 | market-api.mjs, news-ai.mjs | Native satisfaction link saved; controlled dated news checks |

## Current test names

The verification column uses short names for the earlier and current tests. The current suite includes the added request-context tests in `tests/request-context.test.mjs`; see the linked retest for their names and evidence.

- Route: `historical news search supports ticker filters, Eastern dates, safe source links and pages`
- Route: `data routes compare 1, 2, 99, and 100 selected tickers and omit unselected prices`
- Route: `article evidence is joined to selected tickers and never fills missing sentiment`
- Route: `keyword-first search defaults to seven Eastern dates and recognizes company ticker aliases`
- Route: `evidence explanation stays useful when sentiment or market data is missing`
- Route: `news forecast abstains without sentiment and evaluates later relative returns separately`
- Route: `on-device outlook accepts only selected linked tickers and exact source quotes`
- Route: `news relevance connects industry news without inventing a directional forecast`
- Route: `stock-first history uses Eastern dates and rejects invalid ranges`
- Route: `market data reuses successful requests and honors provider cooldown`
- Route: `AI-02 contains well-formed but incorrect generated output while preserving submitted evidence`
- Package: `Pages package contains only the StockLens product and connects its research views`
- Package: `the GitHub Pages entry hands off to the running site without redirecting other hosts`

- Route: `DR-06 / SYS-F-03: matched SPY returns agree with an independent reference over 60 cases`
- Route: `DR-04 / DR-06: incomplete matched windows are reported and not silently filled`
- Route: `D-02 / SYS-IN-02: explicitly unadjusted history is rejected rather than reported as adjusted evidence`

## Coverage and evidence scope

- Inventory represented: eight stakeholder requirements and the overlapping system, P.2 and other leaf requirement views. The native TVM export contains 65 unique requirements by number and name; the separate RVTM contains 26 connected rows. Do not add overlapping views. The current P.1 interface obligation is P1-IF-01 and the system-wide obligation is SWR-05.
- The current test files are [site-data-api.test.mjs](../tests/site-data-api.test.mjs), [product-package.test.mjs](../tests/product-package.test.mjs), and [request-context.test.mjs](../tests/request-context.test.mjs). The latest product regression was 24/24 (19 earlier tests plus five context tests); 40/40 controlled concurrent requests and 8/8 UI/API harness checks passed.
- Historical named Python checks are in [the pinned test file](https://github.com/sysen5151-fall2026/StockLen/blob/96f4f866bbcb7ad495b3b5735189f60f7ef5d74d/tests/test_functional_requirements.py). Historical results do not prove current live behavior.
- The latest native verdicts after the December 17 controlled and production retests are **23 Passed, 4 In Progress, 0 Not Run, 0 Failed**. All 65 distinct requirements retain native test relationships (78 links across 27 cases); 57 have at least one linked Passed case. Eight currently have no linked Passed case: SR-08, 1.2.4, SWR-03, CR-12, DR-07 (V-124), and SR-07, SWR-02, CR-11 (V-SWR-02). V-122 and V-123 also remain In Progress for permitted provider access; 1.2.2 and 1.2.3 have other linked Passed cases. Coverage is not universal conformance. The VCRM has eight selected requirements, six Test Cases and 14 native verification links. See the case table below for the latest verdicts.
- Module names identify current responsibilities; P.0–P.5 are logical assets, not necessarily separate deployment packages. See [published workflow specification](../requirements/PUBLISHED-WORKFLOWS.md) and [integration and verification record](ch13-ch14-verification.md).

## Decision record ADR-I06 — repository scope

The current public build already excluded the earlier scoring pages. The old source and test fixtures are removed from the current product branch and preserved at the fixed commit above for course reproducibility. Current product checks run against current source. Historical checks run separately against the pinned commit and report their scope. Model entities affected: F.0–F.5, P.0–P.5, UC.1/2 and older fixture views. No requirement threshold or historical verdict is changed.


## Earlier supplementary native verification and scoped test evidence

December 7: the current source and tests were executed locally from isolated copies. All 15 Node tests passed, including two new cases in [the fixed test commit](https://github.com/sysen5151-fall2026/StockLen/commit/f9b9a6f38914ea673716a0ea6c84b9a211a8d1a6). The matched-SPY test covered 60 deterministic reference cases (1, 3, 5 sessions), max absolute relative-return error 1.942890293094024e-16, against tolerance 1e-12. The missing-window test checked missing stock, missing SPY, incomplete window and unsupported window.

| Existing Innoslate Test Case | Newly saved native verifies relationships | Evidence scope |
|---|---|---|
| [VVT-AI-02](https://cloud.innoslate.com/cornell/p/659/database/entity/327896) | SYS-IF-04, SYS-F-04, DR-08 | Controlled response containment and supported positive control |
| [VVT-A1](https://cloud.innoslate.com/cornell/p/659/database/entity/327899) | DR-06, DR-04 | Matched return and missing-window checks, not full provider validation |
| [VVT-A2](https://cloud.innoslate.com/cornell/p/659/database/entity/327900) | SYS-IF-02, SYS-IN-02, SYS-OUT-02, CR-02, CR-05, CR-08 | Mocked market transport, selected scope and dates |
| [V-133](https://cloud.innoslate.com/cornell/p/659/database/entity/267737) | SYS-IF-03, SYS-IN-03, SYS-OUT-03, CR-03, CR-06, CR-09 | Mocked news query, provenance, pagination, no live compliance verdict |
| [V-111](https://cloud.innoslate.com/cornell/p/659/database/entity/267725) | SYS-F-01, SYS-IN-01, DR-01, DR-02, P1-IN-01 | Controlled input scope and date validation; historical verdict unchanged |

At that earlier stage, 22 new native links were saved without creating a requirement or Test Case. This historical update is superseded for native coverage by the December 17 snapshot below; its original test evidence retains its scope. The original VVT-1 eight selected requirements remain unchanged.

## Current module reverse coverage

| Module / build artifact | Requirement and function | Current evidence |
|---|---|---|
| index.html, dashboard.css, event-dashboard.mjs | SR-01–04; SYS-F-01/03/05; F.1/F.3/F.5 | package and data-route checks; live UI observations; full rendering test open |
| universe.mjs | DR-01, SYS-IN-05; F.1 | 1/2/99/100 selection scope |
| request-context.mjs | SWR-05, SYS-IN-05, P1-IF-01, CR-17; F.1/F.2/F.3/F.4/F.5 | 40/40 controlled interleaving, valid and invalid header/identity checks, 8/8 UI/API harness checks and live metadata correspondence (V-115/V-IF-01/V-SWR-05 Passed) |
| market-csv.mjs, event-ranking.mjs | DR-05/06, SYS-F-03; F.3 | 60 matched returns, missing window |
| news-ai.mjs | SR-02/03, DR-08; F.4 | relevance, missing evidence and on-device bounded tests |
| server/market-api.mjs | SYS-IF-02/03/04, SYS-F-02/04; F.2/F.4 | current route suite, D-02/D-07, AI-02, 240 controlled load trials |
| build_site.py, build_worker.py, run_local.mjs | SR-04/06; P.0/P.5 | clean-runner and no-key smoke; independent live acceptance open |
| scripts/interface-load.mjs | SYS-IF-02/03/04, SYS-F-02/04 | 240 controlled route checks |

Current contract and precise divergence records: [interface contract](current-api-contract.md), [ADR-I07–I09 and defect register](ch13-ch14-verification.md). This covers the identified deployed modules and build entry points, not every historical source file.

## Current production reconciliation: IV-06B and D-07

- [Live interface evidence](ch13-live-interface-verification.md): IO.06 / SYS-IF-05 / SR-06 verified via authenticated Worker logs; user-facing HTTP 429 and recovery remain IO.02. No separate push alert or independent handover claim.
- D-07 / SYS-IN-02, SWR-01, CR-02, F.2.2/P.2.2, IO.07: weekend observations are omitted after Eastern-date conversion, never relabeled. The grouped event-window path already skipped weekends. Regression 19/19 and packaged Worker control passed. Site deployment 19 (source 80f59b7) was verified using AAPL Dec 1–7: four displayed weekday bars (Dec 1–4), no weekend bars. Upstream raw timestamp evidence was not captured; full exchange-holiday calendar and source-data audit remain separate.

## Current native verification snapshot — December 17, 2026

Source: the regenerated [native Test Suite](https://cloud.innoslate.com/cornell/p/659/test-center/327905) TVM spreadsheet, with 78 data rows, 65 distinct requirements (number and name) and 27 distinct test cases. The native [RVTM](https://cloud.innoslate.com/cornell/p/659/matrices/traceability/exported/entity/333194) has the numbered system requirements as its separate scope: 26 connected rows, 35 verification links. [Stakeholder needs trace](https://cloud.innoslate.com/cornell/p/659/matrices/traceability/exported/entity/333193), [F.0 satisfaction](https://cloud.innoslate.com/cornell/p/659/matrices/traceability/exported/entity/333195), [P.2 satisfaction](https://cloud.innoslate.com/cornell/p/659/matrices/traceability/exported/entity/292369) and [VCRM](https://cloud.innoslate.com/cornell/p/659/matrices/traceability/exported/entity/327903) were likewise freshly exported. The six test cases added on December 17 verify 19 requirement records. Their initial team-confirmed verdicts were subsequently retested in the [16-case retest](verification-retest-2026-12-17.md) and [December 17 production retest](request-context-verification-2026-12-17.md#production-deployment-and-live-verification--2026-12-17-supersedes-the-initial-disposition). The earlier December 17 exported TVM recorded 17 Passed, 8 Not Run and 2 In Progress. Those unchanged XLSX files establish the relationship inventory and point-in-time verdicts; the current table below combines that inventory with the recorded later retest verdicts rather than presenting a regenerated native export.

| Test Case | Native status | Directly verified requirement numbers |
|---|---|---|
| VVT-LIVE | Passed | SR-01, SR-03 |
| V-111 | Passed | 1.1.1, SYS-F-01, DR-01, DR-02, P1-IN-01 |
| V-112 | Passed | 1.1.2 |
| V-113 | Passed | 1.1.3 |
| V-114 | Passed | 1.1.4 |
| V-115 | Passed | 1.1.5 |
| V-121 | Passed | 1.2.1, SYS-F-05, DR-05, DR-09 |
| V-122 | In Progress | 1.2.2 |
| V-123 | In Progress | 1.2.3 |
| V-124 | In Progress | SR-08, 1.2.4, SWR-03, CR-12, DR-07 |
| V-125 | Passed | 1.2.5 |
| V-131 | Passed | 1.3.1 |
| V-132 | Passed | 1.3.2 |
| V-133 | Passed | 1.3.3, 1.2.3, 1.1.3, SWR-01, SYS-F-02, CR-03, CR-06, CR-09, DR-03 |
| V-134 | Passed | 1.3.4 |
| V-135 | Passed | SR-06, 1.3.5 |
| V-141 | Passed | 1.4.1 |
| V-IF-01 | Passed | CR-01, CR-13, CR-15, P1-IN-02, P1-OUT-01, P1-IF-01 |
| V-IF-02 | Passed | CR-07, CR-10, CR-14, CR-16 |
| V-SR-05 | Passed | SR-05 |
| V-SWR-02 | In Progress | SR-07, SWR-02, CR-11 |
| V-SWR-05 | Passed | SWR-05, CR-04, CR-17 |
| V-UX-01 | Passed | SR-04, DR-10 |
| VVT-A1 | Passed | SR-01, SYS-F-03, DR-04, DR-06 |
| VVT-A2 | Passed | 1.3.2, 1.2.2, 1.1.2, SWR-01, SYS-F-02, CR-02, CR-05, CR-08, DR-03 |
| VVT-A3 | Passed | SR-01, SR-03 |
| VVT-AI-02 | Passed | SR-02, 1.3.4, SWR-04, SYS-F-04, SYS-F-05, DR-08 |

The latest native verdicts after the December 17 controlled and production retests are **23 Passed, 4 In Progress, 0 Not Run, 0 Failed**. All 65 distinct requirements retain native test relationships (78 links across 27 cases); 57 have at least one linked Passed case. Eight currently have no linked Passed case: SR-08, 1.2.4, SWR-03, CR-12, DR-07 (V-124), and SR-07, SWR-02, CR-11 (V-SWR-02). V-122 and V-123 also remain In Progress for permitted provider access; 1.2.2 and 1.2.3 have other linked Passed cases. Coverage is not universal conformance.

The four In Progress cases are V-122 (market permitted access), V-123 (news permitted access), V-124 (approved AI evidence use) and V-SWR-02 (provider conditions). Technical checks were exercised, but exact supplier agreement scope, retention and onward AI processing permissions are not independently established. V-132 and V-134 passed their original technical criteria; provider permissions are separate. V-135 retains the native Passed verdict and team-reported maintainer sign-off, not an independently inspected handover record. The N-01 and N-03 validation was team-reported as 5/5 for each need; raw individual records were not supplied. Earlier evidence statements preserve their own test scope, not a denial of the latest native links or verdicts.

The [model quality record](model-quality-2026-12-17.md) reports the rerun Intelligence scores and explains the remaining heuristic findings without changing the check configuration or manufacturing connections.
