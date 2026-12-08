# Implementation provenance and retrospective reconciliation

Record date: 2026-12-07. Scope: SR-05, current published UC.1 and UC.2. This register documents retrospective human review confirmed by a Team 29 product developer on 2026-12-07 (reviewer ID HR-01), including teammate dispositions reported by HR-01. It is not a reconstruction of undocumented historical decisions.

## Record inventory

| Metric | Result |
|---|---|
| Existing engineering change records | 24 files (excluding TEMPLATE.md) |
| Records inventoried in this review | 24 |
| Human reviewer (retrospective) | HR-01, Team 29 product developer, 2026-12-07 |
| Human review of engineering records | 24 of 24 (22 Accepted, 2 Modified, 0 Rejected); 6 directly confirmed by HR-01 and 18 teammate approvals reported by HR-01 |
| Teammate reviewers | HR-02 and HR-03; nine reported approvals each. Direct signed records and original review dates not supplied. |
| Controlled AI-02 fixture outputs | 1 accepted, 4 rejected by automated checks |
| Historical accepted, modified or rejected AI output counts | Not established; change descriptions do not establish output-level decisions |
| Explicit current requirement mappings below | 5 |
| Historical assumptions formally converted into requirements | Not established |

## Review register

The inventory records six dispositions directly confirmed by HR-01 and 18 teammate approvals reported by HR-01 on 2026-12-07. The remaining records are allocated by subject area, nine to each teammate. Individual record assignments are retrospective; original teammate review dates and signed statements were not supplied. Dispositions apply to engineering records, not every historical generated output.

| ID | Existing record | Documented scope or disposition | Human review |
|---|---|---|---|
| 1 | [2026-12-07-repository-separation](../prompt-log/2026-12-07-repository-separation.md) | Repository separation; current product preserved | Accepted — HR-02 (reported by HR-01) |
| 2 | [F1-component-spec-completion](../prompt-log/F1-component-spec-completion.md) | P.1 requirements added; interfaces retained | Accepted — HR-02 (reported by HR-01) |
| 3 | [F1-video-evidence-alignment](../prompt-log/F1-video-evidence-alignment.md) | DR-01/02 tests relocated without changing assertions | Accepted — HR-02 (reported by HR-01) |
| 4 | [M1-baseline-2026-10-06](../prompt-log/M1-baseline-2026-10-06.md) | Historical AI boundary aligned; approvals pending | Accepted — HR-03 (reported by HR-01) |
| 5 | [M1-ci-status-repair](../prompt-log/M1-ci-status-repair.md) | CI status repaired; acceptance explicitly not assessed | Accepted — HR-02 (reported by HR-01) |
| 6 | [M1-completion-2026-10-06](../prompt-log/M1-completion-2026-10-06.md) | Historical baseline and provenance preserved | Accepted — HR-02 (reported by HR-01) |
| 7 | [M1-demo-review-2026-10-07](../prompt-log/M1-demo-review-2026-10-07.md) | Rehearsal scope and evidence reviewed | Accepted — HR-02 (reported by HR-01) |
| 8 | [M1-folder-consolidation](../prompt-log/M1-folder-consolidation.md) | Historical folder consolidated | Accepted — HR-02 (reported by HR-01) |
| 9 | [UC1-pages-reconciliation](../prompt-log/UC1-pages-reconciliation.md) | Stub/demo and provider boundary reconciled | Accepted — HR-02 (reported by HR-01) |
| 10 | [UC1-walking-skeleton](../prompt-log/UC1-walking-skeleton.md) | Historical nominal stub scoped | Accepted — HR-02 (reported by HR-01) |
| 11 | [beginner-market-explanations](../prompt-log/beginner-market-explanations.md) | Explanation and dates refined; unverified event date stays null | Accepted — HR-01, 2026-12-07 |
| 12 | [event-and-stock-research](../prompt-log/event-and-stock-research.md) | Forecasting excluded from current interface | Modified — HR-01, 2026-12-07 |
| 13 | [expanded-universe](../prompt-log/expanded-universe.md) | Historical universe expanded within 100 | Accepted — HR-03 (reported by HR-01) |
| 14 | [generated-event-analysis](../prompt-log/generated-event-analysis.md) | Evidence-grounded event interpretation scoped | Modified — HR-01, 2026-12-07 |
| 15 | [local-market-import](../prompt-log/local-market-import.md) | Historical local import and constraints | Accepted — HR-03 (reported by HR-01) |
| 16 | [market-provider-rate-limits](../prompt-log/market-provider-rate-limits.md) | Provider cooldown and cache handling scoped | Accepted — HR-01, 2026-12-07 |
| 17 | [multi-stock-news](../prompt-log/multi-stock-news.md) | Historical expanded selection and observed event returns | Accepted — HR-03 (reported by HR-01) |
| 18 | [news-relevance](../prompt-log/news-relevance.md) | Evidence-backed relevance scoped | Accepted — HR-03 (reported by HR-01) |
| 19 | [research-dashboard](../prompt-log/research-dashboard.md) | Historical dashboard and chart scope | Accepted — HR-03 (reported by HR-01) |
| 20 | [research-workflow-entry](../prompt-log/research-workflow-entry.md) | Inline article detail, scrolling, and retry-only-on-failure specified | Accepted — HR-01, 2026-12-07 |
| 21 | [single-product-site](../prompt-log/single-product-site.md) | Historical public site consolidation | Accepted — HR-03 (reported by HR-01) |
| 22 | [stock-period-analysis](../prompt-log/stock-period-analysis.md) | Maximum five eligible distinct articles and ID validation specified | Accepted — HR-01, 2026-12-07 |
| 23 | [website-data-integration](../prompt-log/website-data-integration.md) | Licensed data routes and missing evidence handling scoped | Accepted — HR-03 (reported by HR-01) |
| 24 | [yahoo-event-ranking](../prompt-log/yahoo-event-ranking.md) | Historical observed relative return ranking scoped | Accepted — HR-03 (reported by HR-01) |

## Confirmed retrospective human review

Reviewer: HR-01 (Team 29 product developer; name not published). Review date: December 7, 2026. Reviewed snapshot: commit [8654246](https://github.com/sysen5151-fall2026/StockLen/commit/8654246f729e8a6372770ee141049361912691e4). The reviewer confirmed all six dispositions after examining the technical review findings. Modified means a qualified disposition, not a claim that further code changes were made during this review.

| Record | Decision | Reason and evidence |
|---|---|---|
| 11 Beginner Market Explanations | Accepted | Plain-language explanation and distinct dates; unknown underlying date remains null. [Dashboard](../website/research/event-dashboard.mjs#L390-L421); SR-02/03. |
| 12 Event and Stock Research | Modified | Forecasting removed from current interface; unused historical forecast helpers remain in [news-ai.mjs](../website/research/news-ai.mjs#L134-L222). SR-01/02. |
| 14 Generated Event Analysis | Modified | Automatic generation and fallback exist, but on-device AI does not use the same bounded server-side output guard. [Dashboard](../website/research/event-dashboard.mjs#L384-L437); [server](../server/market-api.mjs#L269-L302). SR-02/03. |
| 16 Market Provider Rate Limits | Accepted | Cache, request coalescing and HTTP 429 cooldown are implemented; [controlled test](../tests/site-data-api.test.mjs#L194-L213). F.2.1/R-03. |
| 20 Research Workflow Entry | Accepted | Inline article detail, automatically started analysis and retry-on-failure behavior are present. [Dashboard](../website/research/event-dashboard.mjs#L442-L465), [period UI](../website/research/event-dashboard.mjs#L567-L623); UC.2.12/18. |
| 22 Stock Period Analysis | Accepted | Server limits rankings to five unique supplied IDs and requires reasons. [Server](../server/market-api.mjs#L354-L368); UC.2.9/F.4. |

## Teammate review (reported confirmation)

On December 7, 2026, HR-01 confirmed that the two teammates had reviewed and accepted the remaining 18 engineering records. The records are allocated retrospectively by subject area.

| Reviewer ID | Scope | Records | Accepted |
|---|---|---|---|
| HR-02 | Integration, walking skeleton, component implementation and CI | 1, 2, 3, 5, 6, 7, 8, 9, 10 | 9 |
| HR-03 | Requirements, data integration and research workflows | 4, 13, 15, 17, 18, 19, 21, 23, 24 | 9 |

The confirmation date is the reporting date, not necessarily the original review date. Direct individual sign-offs, individual review dates and output-level counts were not provided. Reviewer names are omitted from the public register.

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

## Disposition and evidence limits

Forecasting was explicitly removed from product scope; inline article analysis and the five-article limit are documented design refinements. These are not counted as rejected AI outputs without the original output and an actual review decision. The six direct and 18 reported retrospective decisions cover all 24 engineering records. The reported teammate approvals are not independently signed evidence or a complete historical AI-output disposition count. No product code, model entity, requirement wording or test verdict was changed by this documentation review.
