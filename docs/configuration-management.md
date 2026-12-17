# Configuration management — StockLens (Team 29)

**Control objective:** Chapter 14 / final-report Product Realization: Configuration Management. Model trace: [SR-05 and its native model/verification evidence](traceability.md), [SR-04 executable workflows](../requirements/PUBLISHED-WORKFLOWS.md#stakeholder-requirements), and SWR-05 (Configuration and Request Consistency). This record identifies controlled project artifacts; it does not add or change a product acceptance criterion.

## Configuration baseline

| Configuration item | Controlled repository location or source | Model asset / requirement |
|---|---|---|
| CI-01 Research input and configuration | `website/research/universe.mjs`, `request-context.mjs`, `event-dashboard.mjs` (all under `website/research/`) | [P.1](https://cloud.innoslate.com/cornell/p/659/database/entity/290841), F.1, IO.10; SYS-IN-05, SWR-05 |
| CI-02 Evidence acquisition and REST handler | `server/market-api.mjs`, `website/research/market-csv.mjs` | [P.2](https://cloud.innoslate.com/cornell/p/659/database/entity/290840), F.2, SYS-IF-02/03 |
| CI-03 Return calculations | `website/research/event-ranking.mjs`, `website/research/event-dashboard.mjs` | [P.3](https://cloud.innoslate.com/cornell/p/659/database/entity/290842), F.3, SYS-F-03, SR-01 |
| CI-04 Interpretation and AI interface | `website/research/news-ai.mjs`, `server/market-api.mjs` | [P.4](https://cloud.innoslate.com/cornell/p/659/database/entity/290843), F.4, SYS-IF-04, SR-02 |
| CI-05 Research presentation | `website/index.html`, `website/research/dashboard.css`, `website/research/event-dashboard.mjs` | [P.5](https://cloud.innoslate.com/cornell/p/659/database/entity/290844), F.5, SYS-IF-01, SR-04 |
| CI-06 Build and deployment | `scripts/build_site.py`, `scripts/build_worker.py`, `scripts/run_local.mjs`, `.github/workflows/pages.yml`, `.github/workflows/ch13-clean-runner.yml` | [P.0](https://cloud.innoslate.com/cornell/p/659/database/entity/171150), SR-04/06 |
| CI-07 Model and requirement baseline | Native Innoslate project 659; `requirements/PUBLISHED-WORKFLOWS.md`, `docs/traceability.md`, `docs/current-api-contract.md` | P.0–P.5, F.0–F.5, UC.1/2, SR-05 |
| CI-08 Verification and release evidence | `tests/`, `acceptance/`, `docs/model-quality-2026-12-17.md`, `docs/request-context-verification-2026-12-17.md`, `.github/workflows/` | Native [Test Suite](https://cloud.innoslate.com/cornell/p/659/test-center/327905) and [VCRM](https://cloud.innoslate.com/cornell/p/659/database/entity/327903), SR-05 |
| CI-09 Interface and operational configuration | `docs/current-api-contract.md`, `docs/operations.md`, `docs/service-use.md`; hosted secrets are configured separately, never stored in Git | SYS-IF-01–05, IO.10; SR-06/07/08 |

Baseline evidence inspected on December 17, 2026:

- Repository documentation baseline: [`342cf80`](https://github.com/sysen5151-fall2026/StockLen/commit/342cf80a53434cf2bc0f3fee4831406bf0f31f47).
- Published product source: [`095257f`](https://github.com/sysen5151-fall2026/StockLen/commit/095257fd3738811fb2ae79f02a5c65c20e9830d4), Site version 23 verified using `/api/build-version`; see the [production retest](request-context-verification-2026-12-17.md).
- Research configuration: `stocklens-research-2026.12.17-r1-614dc4c7`; this is the request policy/universe identifier, not a Git revision or secret. The eligible universe is a fixed November 20 OEF holdings snapshot.
- Current build environment: Python 3.12.10, Node 22.15.0; source-pinned Gemini model `gemini-3.5-flash-lite`. Source, model and deployments are separately versioned; successful technical tests do not establish supplier data-use permission.

## Change-control procedure

1. Identify the affected model entity, requirement ID(s), configuration item(s), interfaces and acceptance evidence. Record their IDs in the change branch, commit, and PR.
2. Make the smallest change on a dedicated branch. Run applicable regression or documentation validation and reconcile the code, requirements and model; record limitations and any model-to-build divergence.
3. Open a PR against `main` with the requirement IDs, exact scope, evidence, and reviewer instructions.
4. Have a teammate other than the author inspect the actual diff, confirm the requirement trace, and submit a formal GitHub review. Resolve requested changes and obtain approval before merging.
5. Repository administrators should enforce PR-based updates to `main`, at least one approval, and restrictions on force pushes and deletion. Record required CI jobs if configured; use only jobs that execute on PRs. No bypass of the review control for this evidence example.
6. After an approved merge, record the merge revision and any resulting deployment version and verification status. Compare `/api/build-version` where runtime files changed. Model/source-only documentation changes do not require a new hosted product deployment.

## Audit evidence and remaining controls

The December 17 inspection found `main` unprotected and no repository rulesets returned. PRs #1–13 are closed; their formal review lists were empty. [PR #12](https://github.com/sysen5151-fall2026/StockLen/pull/12) is a merged, requirement-labelled change (SR-04/05/06), but its merge is not a formal review. The present documentation PR creates a real, narrowly scoped SR-05 review example, rather than retroactively claiming historical approval. Its independent reviewer, approval and merge must be evidenced by GitHub after they occur. Immediately after that audit, on December 17, 2026, the repository administrator enabled a classic branch protection rule matching `main`: require pull requests, require one approval, prevent administrator bypass, and disallow force pushes and branch deletion. GitHub displayed “Branch protection rule created”; a subsequent branch metadata read returned `protected: true` and `protection.enabled: true`. See [Branches settings](https://github.com/sysen5151-fall2026/StockLen/settings/branches). Required status checks were not configured in this change. [PR #14](https://github.com/sysen5151-fall2026/StockLen/pull/14) remains open for independent review; no approval or merge is claimed yet.

## Scope and reconciliation of this documentation change

LOCATE: final-report Configuration Management criterion, SR-05 and existing model-to-source trace. EXTRACT: P.0–P.5 assets, repository paths, baseline and verification evidence. CONSTRAIN: documentation only; no business logic, layout, provider credentials, acceptance criteria or Innoslate configuration changes. PROMPT: document key configuration items and their model mapping, current baselines, and a truthful review/change-control procedure. GENERATE: this record and a README link. REVIEW: check that paths and model IDs correspond to the existing published-workflow specification and traceability record; no new product test execution is represented by this document. RECONCILE: no changes to as-built functionality or model relationships; baseline and prior verification verdicts remain unchanged. Independent human review remains to be performed on the PR.
