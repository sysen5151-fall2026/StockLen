# Implementation provenance and retrospective reconciliation

Record date: 2026-12-07. Scope: SR-05, current published UC.1 and UC.2. This is a retrospective AI-assisted documentation review, not an independent human sign-off or a reconstruction of undocumented historical decisions.

## Record inventory

| Metric | Result |
|---|---|
| Existing engineering change records | 24 files (excluding TEMPLATE.md) |
| Records inventoried in this review | 24 |
| Named independent human reviewer confirmed in records | Not established |
| Historical accepted, modified or rejected AI output counts | Not established; change descriptions do not establish output-level decisions |
| Explicit current requirement mappings below | 5 |
| Historical assumptions formally converted into requirements | Not established |

## Review register

The following inventory records the documented decision or requested scope, not an assertion that all generated changes were accepted. For each record, a teammate can add reviewer name, actual review date, Accepted/Modified/Rejected decision, rationale and evidence link following their own review.

| ID | Existing record | Documented scope or disposition | Human review |
|---|---|---|---|
| 1 | [2026-12-07-repository-separation](../prompt-log/2026-12-07-repository-separation.md) | Repository separation; current product preserved | Not confirmed |
| 2 | [F1-component-spec-completion](../prompt-log/F1-component-spec-completion.md) | P.1 requirements added; interfaces retained | Not confirmed |
| 3 | [F1-video-evidence-alignment](../prompt-log/F1-video-evidence-alignment.md) | DR-01/02 tests relocated without changing assertions | Not confirmed |
| 4 | [M1-baseline-2026-10-06](../prompt-log/M1-baseline-2026-10-06.md) | Historical AI boundary aligned; approvals pending | Not confirmed |
| 5 | [M1-ci-status-repair](../prompt-log/M1-ci-status-repair.md) | CI status repaired; acceptance explicitly not assessed | Not confirmed |
| 6 | [M1-completion-2026-10-06](../prompt-log/M1-completion-2026-10-06.md) | Historical baseline and provenance preserved | Not confirmed |
| 7 | [M1-demo-review-2026-10-07](../prompt-log/M1-demo-review-2026-10-07.md) | Rehearsal scope and evidence reviewed | Not confirmed |
| 8 | [M1-folder-consolidation](../prompt-log/M1-folder-consolidation.md) | Historical folder consolidated | Not confirmed |
| 9 | [UC1-pages-reconciliation](../prompt-log/UC1-pages-reconciliation.md) | Stub/demo and provider boundary reconciled | Not confirmed |
| 10 | [UC1-walking-skeleton](../prompt-log/UC1-walking-skeleton.md) | Historical nominal stub scoped | Not confirmed |
| 11 | [beginner-market-explanations](../prompt-log/beginner-market-explanations.md) | Explanation and dates refined; unverified event date stays null | Not confirmed |
| 12 | [event-and-stock-research](../prompt-log/event-and-stock-research.md) | Forecasting excluded from current interface | Not confirmed |
| 13 | [expanded-universe](../prompt-log/expanded-universe.md) | Historical universe expanded within 100 | Not confirmed |
| 14 | [generated-event-analysis](../prompt-log/generated-event-analysis.md) | Evidence-grounded event interpretation scoped | Not confirmed |
| 15 | [local-market-import](../prompt-log/local-market-import.md) | Historical local import and constraints | Not confirmed |
| 16 | [market-provider-rate-limits](../prompt-log/market-provider-rate-limits.md) | Provider cooldown and cache handling scoped | Not confirmed |
| 17 | [multi-stock-news](../prompt-log/multi-stock-news.md) | Historical expanded selection and observed event returns | Not confirmed |
| 18 | [news-relevance](../prompt-log/news-relevance.md) | Evidence-backed relevance scoped | Not confirmed |
| 19 | [research-dashboard](../prompt-log/research-dashboard.md) | Historical dashboard and chart scope | Not confirmed |
| 20 | [research-workflow-entry](../prompt-log/research-workflow-entry.md) | Inline article detail, scrolling, and retry-only-on-failure specified | Not confirmed |
| 21 | [single-product-site](../prompt-log/single-product-site.md) | Historical public site consolidation | Not confirmed |
| 22 | [stock-period-analysis](../prompt-log/stock-period-analysis.md) | Maximum five eligible distinct articles and ID validation specified | Not confirmed |
| 23 | [website-data-integration](../prompt-log/website-data-integration.md) | Licensed data routes and missing evidence handling scoped | Not confirmed |
| 24 | [yahoo-event-ranking](../prompt-log/yahoo-event-ranking.md) | Historical observed relative return ranking scoped | Not confirmed |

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

Forecasting was explicitly removed from product scope; inline article analysis and the five-article limit are documented design refinements. These are not counted as rejected AI outputs without the original output and an actual review decision. The records contain historical automated verification evidence, but do not establish independent human approval. No product code, model entity, requirement wording or test verdict was changed by this documentation review.
