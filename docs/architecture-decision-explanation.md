# ADR-01: Use Gemini hosted inference for StockLens explanations

**Decision: B — Gemini hosted API (selected and implemented).**

Scope: P.4 Explanation Coordination Subsystem in the published StockLens architecture, supporting [Start with News and Start with Stocks](../requirements/PUBLISHED-WORKFLOWS.md). The current decision is modeled in [TD-01](https://cloud.innoslate.com/cornell/p/659/database/entity/319237), with [TD-01.1, alternative A](https://cloud.innoslate.com/cornell/p/659/database/entity/319238) and [TD-01.2, selected alternative B](https://cloud.innoslate.com/cornell/p/659/database/entity/319239). Both candidates must interpret the approved evidence, produce bounded plain-language explanations and support ranking up to five relevant articles. Numerical stock returns remain independently calculated; neither candidate predicts prices.

## Deployment alternatives

| Criterion | A — Self-hosted generative model (not selected) | B — Gemini hosted API (selected) |
| --- | --- | --- |
| Deployment | Provision and operate an appropriate generative model and its inference service. Implement the same interface, evidence projection, ranked outputs, error handling and verification. | Make server-side REST requests to Gemini using the source-pinned `gemini-3.5-flash-lite` model. No team-managed inference service. |
| TD-C1 Evidence containment (external inference recipients) | 0 by design | 1 by design; bounded evidence and server-side credential |
| TD-C2 Runtime upkeep (team-managed inference runtimes) | 1 | 0 |
| TD-C3 Incremental billed inference cash (USD / four weeks) | Not measured; hardware provision, electricity, hosting and maintenance would need evaluation | Gemini free tier reported by the team; actual billing/quotas and cost at intended usage not independently established |
| Workflow eligibility | A suitable model, hosting capacity, integration and equivalent acceptance tests would be required. Not implemented or verified as the alternative. | Implemented for both workflows; live product and controlled guardrail verification recorded. |
| Key risks | Model capability, provisioned capacity, operational burden, model maintenance and failure recovery | Provider quotas, availability, network latency, third-party data handling and cost exposure |

The selected deployment avoids operating a model runtime and currently supports the required workflows. The potential self-hosted deployment remains a credible alternative if suitable resources and model capability can be demonstrated. The selected design includes restricted evidence, input/output validation and failure containment. Supplier permissions and allowable data use remain separate from technical acceptance.

## Evaluation, value functions and sensitivity

TD-C1, TD-C2 and TD-C3 in Innoslate define the objective and trace the criteria to stakeholder needs N-04, N-06, N-07 and N-08. The swing weights (100, 70, 30) give normalized weights (0.50, 0.35, 0.15). Containment measures the number of external recipients, upkeep measures the number of team-operated inference runtimes, and cash cost measures incremental billed inference over four weeks.

| Criterion | Raw range and objective function | Weight | A normalized value | B normalized value |
| --- | --- | ---: | ---: | ---: |
| TD-C1 | e = external recipients, 0–1; V1 = 100(1 − e) | 0.50 | 100 | 0 |
| TD-C2 | m = managed inference runtimes, 0–1; V2 = 100(1 − m) | 0.35 | 0 | 100 |
| TD-C3 | c = billed inference cost (USD/four weeks); USD 0–20 planning range; V3 = 100 × max(0, 1 − c/20) | 0.15 | Unconfirmed | Unconfirmed |

Maximize S = 0.50 × V1 + 0.35 × V2 + 0.15 × V3.

| Alternative | Weighted score based on the current topology | Range (0 ≤ V3 ≤ 100) |
| --- | --- | ---: |
| A | 50 + 0.15 × V3(A) | 50–65 |
| B | 35 + 0.15 × V3(B) | 35–50 |

These are calculated conditional score ranges, not measured comparative performance or cost totals. For an illustrative equal-inference-cost scenario (V3(A) = V3(B)), moving 7.5 percentage points of weight from TD-C1 to TD-C2 ties the candidates at weights 0.425, 0.425, 0.15; moving more favors B. Greater emphasis on minimizing external recipients favors A; greater emphasis on reducing team-managed runtimes favors B. Unequal actual costs change the crossover. The baseline weighted score alone does not favor B. Functional eligibility, evidence containment and affordable operation are decision constraints: B is selected because it implements the required workflows without a team-managed runtime; A still needs engineering and equivalent acceptance evidence.

Effectiveness is supported by the actual workflow evidence below; life-cycle cost and affordability beyond reported free-tier use need comparable usage, hardware, hosting, maintenance and supplier cost information. No unsupported cost or parallel A/B latency result is claimed. The USD 0–20 scale is a planning assumption, not a supplier quotation or an approved maximum spend.

## Realized architecture and verified behavior

- [Server API](../server/market-api.mjs) sends projected evidence to Gemini through a server-side REST integration. The source pins the model ID to `gemini-3.5-flash-lite`, uses a 25-second provider request timeout, and does not expose the key to the browser.
- [Evidence projection and containment](../website/research/news-ai.mjs) bound fields and responses. The stock workflow validates returned article IDs and limits the ranked set; the user can inspect the independently calculated observed results. These checks are not a guarantee of factual correctness.
- For a Start with News article explanation, only HTTP 503 with `missing_ai_key` permits a browser-local generation attempt where the browser model is supported. This limited fallback is not the self-hosted service alternative. If generation fails, the calculation remains visible and the product allows retry. Other AI errors use the status/retry path.
- [Production interface verification](ch13-live-interface-verification.md) recorded two successful deployed application AI route invocations (6,856 ms and 2,318 ms worker wall time). They include application handling and are not isolated provider latency or an A/B benchmark.
- [December 17 verification retest](verification-retest-2026-12-17.md) records live execution of both workflows, preserving price results and recovering on a successful AI retry; [controlled AI boundary retest](ch13-ai-boundary-retest.md) records projection, containment and fallback checks. See the [current API contract](current-api-contract.md) and [as-built traceability](traceability.md).
- The reported free-tier service arrangement is described in [supplier acceptance evidence](service-use.md#current-supplier-acceptance-update--december-7-2026-eastern). Actual supplier scope, ongoing permitted use and cost limits are not inferred from successful technical tests.

No product code change is required for this decision record: B is already realized in the published StockLens product. The model and current decision record select the same architecture.
