# Implementation provenance and retrospective reconciliation

Record date: 2026-12-07. Scope: SR-05, current published UC.1 and UC.2. The team confirms that Yihan Zhou, Shuxuan Wang, Henian Li and Xinyuan Yan jointly reviewed the implementation records. This register preserves retrospective record-level dispositions, not a reconstruction of missing historical decisions.

## Record inventory

A total of 24 documented AI-assisted engineering records were covered by the team-reported review. Of these, 22 were accepted and 2 were marked Modified. Three additional conversation-based revisions were recovered from historical summaries. Five native assumption-to-requirement trace links were established and verified. The denominator is the 24 preserved engineering records, excluding the template; individual AI-generation attempts may not correspond one-to-one with records.

| Metric | Result |
|---|---|
| Existing engineering change records | 24 files (excluding TEMPLATE.md) |
| Records inventoried in this review | 24 |
| Human review team | Yihan Zhou, Shuxuan Wang, Henian Li, Xinyuan Yan (collective review) |
| Recorded retrospective dispositions | 24 of 24 (22 Accepted, 2 Modified, 0 Rejected); not historical generation counts |
| Original review evidence | Team confirms collective review; per-generation dates and individual signed records not supplied. |
| Controlled AI-02 fixture outputs | 1 accepted, 4 rejected by automated checks |
| Historical accepted, modified or rejected AI output counts | Not established; change descriptions do not establish output-level decisions |
| Explicit current requirement mappings below | 5 |
| Version-evidenced constraint-to-requirement chains | 5 (3 stakeholder and 2 workflow shall-statements) |
| Historical implementation dispositions recovered from Git diffs | 3 (1 rejected feature, 2 modified implementations) |
| Native assumption-to-requirement links added and verified in current model | 5 |
| Historical native assumptions formally promoted into requirements | Original count not established |
| Recovered conversation-based revision cases | 3 (documentation/presentation; summaries, not raw transcripts) |

## Review register

The four named reviewers jointly reviewed the preserved engineering records. The earlier individual allocations were retrospective indexing rather than exclusive reviewers. The group label below identifies the collective review team. The recorded dispositions apply to engineering records, not every historical generated output; original per-generation review dates are incomplete.

| ID | Existing record | Documented scope or disposition | Human review |
|---|---|---|---|
| 1 | [2026-12-07-repository-separation](../prompt-log/2026-12-07-repository-separation.md) | Repository separation; current product preserved | Accepted — collective review team |
| 2 | [F1-component-spec-completion](../prompt-log/F1-component-spec-completion.md) | P.1 requirements added; interfaces retained | Accepted — collective review team |
| 3 | [F1-video-evidence-alignment](../prompt-log/F1-video-evidence-alignment.md) | DR-01/02 tests relocated without changing assertions | Accepted — collective review team |
| 4 | [M1-baseline-2026-10-06](../prompt-log/M1-baseline-2026-10-06.md) | Historical AI boundary aligned; approvals pending | Accepted — collective review team |
| 5 | [M1-ci-status-repair](../prompt-log/M1-ci-status-repair.md) | CI status repaired; acceptance explicitly not assessed | Accepted — collective review team |
| 6 | [M1-completion-2026-10-06](../prompt-log/M1-completion-2026-10-06.md) | Historical baseline and provenance preserved | Accepted — collective review team |
| 7 | [M1-demo-review-2026-10-07](../prompt-log/M1-demo-review-2026-10-07.md) | Rehearsal scope and evidence reviewed | Accepted — collective review team |
| 8 | [M1-folder-consolidation](../prompt-log/M1-folder-consolidation.md) | Historical folder consolidated | Accepted — collective review team |
| 9 | [UC1-pages-reconciliation](../prompt-log/UC1-pages-reconciliation.md) | Stub/demo and provider boundary reconciled | Accepted — collective review team |
| 10 | [UC1-walking-skeleton](../prompt-log/UC1-walking-skeleton.md) | Historical nominal stub scoped | Accepted — collective review team |
| 11 | [beginner-market-explanations](../prompt-log/beginner-market-explanations.md) | Explanation and dates refined; unverified event date stays null | Accepted — collective review team |
| 12 | [event-and-stock-research](../prompt-log/event-and-stock-research.md) | Forecasting excluded from current interface | Modified — collective review team |
| 13 | [expanded-universe](../prompt-log/expanded-universe.md) | Historical universe expanded within 100 | Accepted — collective review team |
| 14 | [generated-event-analysis](../prompt-log/generated-event-analysis.md) | Evidence-grounded event interpretation scoped | Modified — collective review team |
| 15 | [local-market-import](../prompt-log/local-market-import.md) | Historical local import and constraints | Accepted — collective review team |
| 16 | [market-provider-rate-limits](../prompt-log/market-provider-rate-limits.md) | Provider cooldown and cache handling scoped | Accepted — collective review team |
| 17 | [multi-stock-news](../prompt-log/multi-stock-news.md) | Historical expanded selection and observed event returns | Accepted — collective review team |
| 18 | [news-relevance](../prompt-log/news-relevance.md) | Evidence-backed relevance scoped | Accepted — collective review team |
| 19 | [research-dashboard](../prompt-log/research-dashboard.md) | Historical dashboard and chart scope | Accepted — collective review team |
| 20 | [research-workflow-entry](../prompt-log/research-workflow-entry.md) | Inline article detail, scrolling, and retry-only-on-failure specified | Accepted — collective review team |
| 21 | [single-product-site](../prompt-log/single-product-site.md) | Historical public site consolidation | Accepted — collective review team |
| 22 | [stock-period-analysis](../prompt-log/stock-period-analysis.md) | Maximum five eligible distinct articles and ID validation specified | Accepted — collective review team |
| 23 | [website-data-integration](../prompt-log/website-data-integration.md) | Licensed data routes and missing evidence handling scoped | Accepted — collective review team |
| 24 | [yahoo-event-ranking](../prompt-log/yahoo-event-ranking.md) | Historical observed relative return ranking scoped | Accepted — collective review team |

## Retrospective review examples

Collective reviewers: Yihan Zhou, Shuxuan Wang, Henian Li and Xinyuan Yan. Retrospective register snapshot: [8654246](https://github.com/sysen5151-fall2026/StockLen/commit/8654246f729e8a6372770ee141049361912691e4). The six examples retain the recorded dispositions. Modified means a qualified disposition, not a claim that further code changes were made during review.

| Record | Decision | Reason and evidence |
|---|---|---|
| 11 Beginner Market Explanations | Accepted | Plain-language explanation and distinct dates; unknown underlying date remains null. [Dashboard](../website/research/event-dashboard.mjs#L390-L421); SR-02/03. |
| 12 Event and Stock Research | Modified | Forecasting removed from current interface; unused historical forecast helpers remain in [news-ai.mjs](../website/research/news-ai.mjs#L134-L222). SR-01/02. |
| 14 Generated Event Analysis | Modified | Automatic generation and fallback exist, but on-device AI does not use the same bounded server-side output guard. [Dashboard](../website/research/event-dashboard.mjs#L384-L437); [server](../server/market-api.mjs#L269-L302). SR-02/03. |
| 16 Market Provider Rate Limits | Accepted | Cache, request coalescing and HTTP 429 cooldown are implemented; [controlled test](../tests/site-data-api.test.mjs#L194-L213). F.2.1/R-03. |
| 20 Research Workflow Entry | Accepted | Inline article detail, automatically started analysis and retry-on-failure behavior are present. [Dashboard](../website/research/event-dashboard.mjs#L442-L465), [period UI](../website/research/event-dashboard.mjs#L567-L623); UC.2.12/18. |
| 22 Stock Period Analysis | Accepted | Server limits rankings to five unique supplied IDs and requires reasons. [Server](../server/market-api.mjs#L354-L368); UC.2.9/F.4. |

## Collective reviewer confirmation

The team confirms that all four named reviewers participated in the joint review of the implementation records. The earlier retrospective assignment of records to particular teammates does not establish separate individual signatures. Original per-generation dates, output-level counts and assumption disposition history remain incomplete.

## Separate automated AI output evidence

The [AI-02 regression test](../tests/site-data-api.test.mjs#L215-L235) uses controlled simulated Gemini responses. It asserts four rejected outputs (HTTP 502): fabricated 900% return with causal attribution; direct unsupported causal attribution; incorrect return in a news reason; and invalid article ID. One valid 1.00% return fixture is accepted (HTTP 200). The [Verify and publish CI run](https://github.com/sysen5151-fall2026/StockLen/actions/runs/47957671292) succeeded on the reviewed snapshot. These five cases are automated fixture outcomes, not five historical human review decisions or live Gemini samples.

## Current design constraints and requirement reconciliation

These are retrospective mappings from the recorded design constraints to existing native entity identifiers. They do not assert that each constraint originated in an AI output or that a separate native assumption relationship exists.

| Constraint / assumption | Existing model requirement or action | Evidence |
|---|---|---|
| Beginning investors need plain-language interpretation; observed returns do not prove causation. | SR-02 (216548), F.4 (269037) | [beginner-market-explanations](../prompt-log/beginner-market-explanations.md) |
| An article publication date is not necessarily the event date. | SR-03 (216549), UC.1.14 (320138) | [beginner-market-explanations](../prompt-log/beginner-market-explanations.md) |
| Users need a bounded, relevant article list. | UC.2.9 (320170), F.4 (269037): at most five distinct eligible articles | [stock-period-analysis](../prompt-log/stock-period-analysis.md) |
| A selected article should not interrupt the stock-period view. | UC.2.12 (320089), UC.2.18 (320166) | [research-workflow-entry](../prompt-log/research-workflow-entry.md) |
| Price observations must be distinguished from forecasts. | SR-01 (216547), SR-02 (216548), F.3 (269036) | [event-and-stock-research](../prompt-log/event-and-stock-research.md) |

See [current published workflow requirements](../requirements/PUBLISHED-WORKFLOWS.md) for native Innoslate entity links and acceptance checks. Current regression test sources are [site-data-api.test.mjs](../tests/site-data-api.test.mjs) and [product-package.test.mjs](../tests/product-package.test.mjs). Historical comparison-component tests and results remain historical, not current product acceptance evidence.

## Historical implementation decisions with version evidence

The following three cases are recovered from original Git diffs, not invented prompt transcripts. They are design/code dispositions and are separate from the runtime AI-02 fixture counts and the 24 record-level human review dispositions.

| Case | Earlier implementation or proposed scope | Verified later decision | Version evidence |
|---|---|---|---|
| HD-01 | News forecast and actual-return comparison; a separate forecast panel and Generate news forecast button existed. | Forecast feature rejected from the current product scope; historical observed returns retained. | [Earlier version, PR 8](https://github.com/sysen5151-fall2026/StockLen/commit/76b63681c63275c7e5d16ed7083ed6e170aaa5d2), [removal, PR 9](https://github.com/sysen5151-fall2026/StockLen/commit/145caa954b0dcd9d0918f5bd0bbb3d3c27dc83d5) |
| HD-02 | Earlier UI used a manual Analyze article button. | Modified to automatic interpretation and a Retry AI analysis button shown on failure. | [PR 9 diff](https://github.com/sysen5151-fall2026/StockLen/commit/145caa954b0dcd9d0918f5bd0bbb3d3c27dc83d5), [record 20](../prompt-log/research-workflow-entry.md) |
| HD-03 | AI responses were previously not checked by the current bounded quantitative/causal guard. | Modified server implementation to reject unsupported numeric and explicit causal claims; added four negative and one positive controlled fixture. | [Guard implementation](https://github.com/sysen5151-fall2026/StockLen/commit/10e50cc15e1f1dcc5e92f5abbd791f4790e23e50), [regression fixtures](https://github.com/sysen5151-fall2026/StockLen/commit/7ef4f6c46518a8ec52fe0d8a3aa54f7df5b5aedc) |

## Design assumptions documented as formal requirements

Five examples have an identifiable earlier development constraint and a versioned shall-statement tied to current native model identifiers. The table records the documentation history, not an assertion that the assumption was originally generated by AI or that a native Assumption-to-Requirement relationship was created at that time.

| ID | Earlier assumption or design constraint | Existing formal requirement | Versioned evidence |
|---|---|---|---|
| AT-01 | Users are beginning investors and need understandable, evidence-limited explanations. | SR-02 (216548): plain-language explanation that distinguishes observed returns from possible explanations. | [Record 11](../prompt-log/beginner-market-explanations.md); [SR-02 requirement synchronization](https://github.com/sysen5151-fall2026/StockLen/commit/62d7b2083f9f5b686577e51dd2713631e620b66e) |
| AT-02 | News publication date does not establish when an event happened. | SR-03 (216549): source and publication date, analysis anchor and market dates separately, unknown event date unconfirmed. | [Record 11](../prompt-log/beginner-market-explanations.md); [SR-03 requirement synchronization](https://github.com/sysen5151-fall2026/StockLen/commit/016dd078d8ee37009a456a9a682b6524a690c329) |
| AT-03 | Historical observations provide comparison evidence, not forecasts; benchmark dates must match. | SR-01 (216547): observed movements and matched split-adjusted stock/SPY returns with signed percentage-point difference. | [Record 12](../prompt-log/event-and-stock-research.md); [SR-01 requirement synchronization](https://github.com/sysen5151-fall2026/StockLen/commit/016dd078d8ee37009a456a9a682b6524a690c329) |
| AT-04 | A beginner needs a bounded, relevant article list. | UC.2.9 (320170) workflow shall-statement: up to five ranked articles per stock with a relevance reason. | [Record 22](../prompt-log/stock-period-analysis.md); [workflow requirement/action synchronization](https://github.com/sysen5151-fall2026/StockLen/commit/af5c536b54a52f7444f736502deee3b5d0b4b00b) |
| AT-05 | Article drill-down should preserve the user's stock-period research context. | UC.2.12 (320089) / UC.2.18 (320166) workflow shall-statement: show article analysis inline with stock/SPY comparisons. | [Record 20](../prompt-log/research-workflow-entry.md); [workflow requirement/action synchronization](https://github.com/sysen5151-fall2026/StockLen/commit/af5c536b54a52f7444f736502deee3b5d0b4b00b) |

Summary: 3 version-evidenced historical implementation decisions (1 rejected feature, 2 modified implementations); 5 documented constraint-to-requirement chains (3 stakeholder requirements, 2 workflow shall-statements); 5 controlled AI-02 outputs (4 rejected, 1 accepted). These are different denominators. The complete historical raw AI output inventory and the count of native assumptions formally promoted at the time remain unknown.

## Native assumption reconciliation (current model)

Five Statement entities with Assumption labels and native **traced to** relationships were added in the current Innoslate project on December 7, 2026 (Eastern time). The relationships were checked in the saved entity views. They formalize the five earlier design constraints now; they are not backdated to the original implementation.

| Assumption | Native relation target | Entity ID |
|---|---|---|
| [AS-01 Beginner investor knowledge](https://cloud.innoslate.com/cornell/p/659/database/entity/328011) | [SR-02 Explain observed stock movements](https://cloud.innoslate.com/cornell/p/659/database/entity/216548) | 328011 |
| [AS-02 Uncertain underlying event date](https://cloud.innoslate.com/cornell/p/659/database/entity/328016) | [SR-03 Dated supporting evidence](https://cloud.innoslate.com/cornell/p/659/database/entity/216549) | 328016 |
| [AS-03 Comparable observation window](https://cloud.innoslate.com/cornell/p/659/database/entity/328017) | [SR-01 Comparable observed stock results](https://cloud.innoslate.com/cornell/p/659/database/entity/216547) | 328017 |
| [AS-04 Limited news attention](https://cloud.innoslate.com/cornell/p/659/database/entity/328021) | [1.2.1 Provide Research Results and Evidence](https://cloud.innoslate.com/cornell/p/659/database/entity/264899) (five-article limit) | 328021 |
| [AS-05 Continuous stock research context](https://cloud.innoslate.com/cornell/p/659/database/entity/328022) | [1.2.1 Provide Research Results and Evidence](https://cloud.innoslate.com/cornell/p/659/database/entity/264899) (inline article analysis) | 328022 |

No requirement was duplicated or rewritten. The model uses the native trace relationship, not Requirement-to-Requirement derivation.

## Selected historical conversation-based revisions

The following three cases come from retrieved dated summaries of last week's StockLens project conversations. They are paraphrased and relate to documentation and presentation outputs; the raw transcripts are not available in this register. They are not counted as implementation-code or live model-output cases.

| Date (UTC, 2026) | Human feedback | AI-assisted result and disposition |
|---|---|---|
| Nov 30, 05:03–05:13 | Replace long Key need descriptions with short keywords and retain an editable table. | Revised six-row, four-column stakeholder table; Modified. |
| Nov 30, 06:11 | Distinguish the traceability excerpt from the complete set of eight stakeholder requirements; fill missing content. | Explained the four-entry excerpt versus SR-01–SR-08 coverage; Modified documentation response. |
| Nov 30, 19:31–19:34 | Use a one-trading-session demonstration and avoid hard-coding example stocks, so the demo works for any two eligible selections. | Revised three-minute demo script includes generic news-first and stock-first workflows, SPY comparison and AI interpretation; Modified. |

These three cases provide specific human feedback and a revised assistant output. Their inclusion does not imply that all original generation attempts, exact words, or all historical accept/reject decisions have been recovered.

## Disposition and evidence limits

Forecasting was explicitly removed from product scope; inline article analysis and the five-article limit are documented design refinements. These are not counted as rejected AI outputs without the original output and an actual review decision. The six direct and 18 reported retrospective decisions cover all 24 engineering records. The reported teammate approvals are not independently signed evidence or a complete historical AI-output disposition count. No product code, model entity, requirement wording or test verdict was changed by this documentation review.
