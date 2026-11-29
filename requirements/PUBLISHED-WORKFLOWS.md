# Published StockLens requirements

This specification describes the [published StockLens website](https://sysen5151-fall2026.github.io/StockLen/). It uses the same use-case and action IDs as Innoslate. The submitted coursework baseline is recorded in [SPEC.md](../SPEC.md).

## Research entry

StockLens shall let a visitor choose **Start with news** or **Start with stocks** from the home page. Each workflow shall have its own view and a return link to the home page.

## [UC.2 Start with News](https://cloud.innoslate.com/cornell/p/659/database/entity/320074)

| Innoslate action | Requirement | Acceptance check |
|---|---|---|
| [UC.2.1 Select News and Comparison Inputs](https://cloud.innoslate.com/cornell/p/659/database/entity/320076) | StockLens shall let a user search historical news by keyword and filter by date and company, select an article and one or more eligible stocks, and choose 1, 3, or 5 post-anchor trading sessions. The news search end date shall be at least seven calendar days before today in New York. | Select an eligible article and stocks, exercise each window option, and verify the date cutoff. |
| [UC.2.2 Calculate Observed Stock Reactions](https://cloud.innoslate.com/cornell/p/659/database/entity/320078) | StockLens shall calculate stock and SPY returns from split-adjusted closes over matching observation dates. It shall rank covered stocks by the absolute difference from SPY and report the signed difference in percentage points. | Recompute returns and differences from the closing prices and verify the displayed order. With insufficient observations, check that the interface explains the limitation. |
| [UC.2.3 Explain Results with Article Evidence](https://cloud.innoslate.com/cornell/p/659/database/entity/320081) | StockLens shall automatically request a plain-language AI explanation once valid results are available. It shall display the article source and publication date separately from the analysis anchor and market-data dates. An unverified underlying event date remains unknown. | Open the source, identify the dates, confirm that a successful explanation hides the retry button, and verify that a failed generation can be retried. |

## [UC.3 Start with Stocks](https://cloud.innoslate.com/cornell/p/659/database/entity/320075)

| Innoslate action | Requirement | Acceptance check |
|---|---|---|
| [UC.3.1 Select Stocks and Date Range](https://cloud.innoslate.com/cornell/p/659/database/entity/320077) | StockLens shall let the user select one or more of the 100 eligible stocks and an inclusive date range of up to 31 calendar days ending no later than today in New York. | Run a valid selection and verify that an empty selection, future end date, or longer range is rejected. |
| [UC.3.2 Calculate and Display Period Price Moves](https://cloud.innoslate.com/cornell/p/659/database/entity/320079) | Given sufficient observations, StockLens shall display each stock's daily closes, period return, and largest observed close-to-close move by magnitude. | Compare the display with the returned daily closes and independently recompute both returns. |
| [UC.3.3 Explain Period and Rank Related News](https://cloud.innoslate.com/cornell/p/659/database/entity/320080) | StockLens shall request an AI overview of the period and display up to five ranked articles per stock, each with a brief reason for relevance. The overview shall use available price and reference data and identify evidentiary limitations. | Verify that the list only uses returned articles, contains at most five distinct items, and can show fewer when evidence is limited. |
| [UC.3.4 Inspect Selected News Inline](https://cloud.innoslate.com/cornell/p/659/database/entity/320082) | StockLens shall let the user select an article and view the stock return, matched SPY return, relative difference, and AI explanation within the same stock result. | Select a ranked article and verify that the detail panel opens in place, with the period chart and ranked list still present. |

## Verification references

- UI and workflow implementation: [event-dashboard.mjs](../website/research/event-dashboard.mjs).
- Market, news and AI service handling: [market-api.mjs](../server/market-api.mjs).
- Automated data and calculation checks: [site-data-api.test.mjs](../tests/site-data-api.test.mjs).
- The acceptance checks above describe what to verify. They do not record a passed stakeholder acceptance session.
