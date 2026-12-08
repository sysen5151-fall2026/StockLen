# Published StockLens requirements

This specification describes the [published StockLens website](https://sysen5151-fall2026.github.io/StockLen/). The workflow tables link to Innoslate entities. Both workflow tables use the current sequence action IDs. The submitted coursework baseline is recorded in [SPEC.md](../SPEC.md).

## Operational context

The [Innoslate operational context](https://cloud.innoslate.com/cornell/p/659/database/entity/199029) describes historical stock and news research for beginning investors. Massive supplies daily prices and news through separate logical interfaces. Gemini provides explanations and ranks related articles in the stock workflow.

## Stakeholder requirements

[N-01 Comparable observed stock results](https://cloud.innoslate.com/cornell/p/659/database/entity/216538) — I need to see how selected stocks moved over the chosen period and compare their returns with the market over matching dates when a benchmark comparison is shown.

[SR-01 Comparable observed stock results](https://cloud.innoslate.com/cornell/p/659/database/entity/216547) — StockLens shall show observed price movements for one or more eligible stocks over the selected research window. When comparing a stock with SPY, StockLens shall calculate both returns from split-adjusted closing prices on matching dates and report their signed difference in percentage points.

Innoslate traces SR-01 to [UC.1.9](https://cloud.innoslate.com/cornell/p/659/database/entity/320132) in Start with News and to [UC.2.6](https://cloud.innoslate.com/cornell/p/659/database/entity/320085), [UC.2.12](https://cloud.innoslate.com/cornell/p/659/database/entity/320089), [UC.2.14](https://cloud.innoslate.com/cornell/p/659/database/entity/320171) in Start with Stocks.

[N-02 Understand observed stock movements](https://cloud.innoslate.com/cornell/p/659/database/entity/216539): I need to understand how selected stocks moved, how their returns compare with the market when a benchmark is available, and what the available news may explain.

[SR-02 Explain observed stock movements](https://cloud.innoslate.com/cornell/p/659/database/entity/216548): StockLens shall explain observed stock movements in plain language using available price data and news evidence. The explanation shall distinguish observed returns and benchmark differences from possible explanations and state relevant evidence limitations.

Innoslate traces SR-02 to [UC.1.14](https://cloud.innoslate.com/cornell/p/659/database/entity/320138) in Start with News and to [UC.2.7](https://cloud.innoslate.com/cornell/p/659/database/entity/320087), [UC.2.9](https://cloud.innoslate.com/cornell/p/659/database/entity/320170), [UC.2.18](https://cloud.innoslate.com/cornell/p/659/database/entity/320166) in Start with Stocks.

[SR-03 Dated supporting evidence](https://cloud.innoslate.com/cornell/p/659/database/entity/216549) — StockLens shall display the source and publication date of each article used to explain stock movements. Where an article anchors a price comparison, StockLens shall show the analysis anchor and market observation dates separately. If the underlying event date is unverified, the explanation shall identify it as unconfirmed.

Innoslate traces SR-03 to [UC.1.3](https://cloud.innoslate.com/cornell/p/659/database/entity/320122) in Start with News and to [UC.2.7](https://cloud.innoslate.com/cornell/p/659/database/entity/320087), [UC.2.12](https://cloud.innoslate.com/cornell/p/659/database/entity/320089) in Start with Stocks.

[SR-04 Executable research workflow](https://cloud.innoslate.com/cornell/p/659/database/entity/216550) covers both published entry points. Its satisfaction links include UC.1 Start with News and UC.2 Start with Stocks. Each workflow provides a route home and identifies relevant service or evidence limitations.

## Research entry

StockLens shall let a visitor choose **Start with news** or **Start with stocks** from the home page. Each workflow shall have its own view and a return link to the home page.

## [UC.1 Start with News](https://cloud.innoslate.com/cornell/p/659/database/entity/320074)

| Innoslate action | Requirement | Acceptance check |
|---|---|---|
| [UC.1.1 Submit News Search](https://cloud.innoslate.com/cornell/p/659/database/entity/320117) and [UC.1.6 Select Article, Stocks and Window](https://cloud.innoslate.com/cornell/p/659/database/entity/320126) | StockLens shall let a user search historical news by keyword and filter by date and company, select an article and one or more eligible stocks, and choose 1, 3, or 5 post-anchor trading sessions. The search shall cover up to 31 calendar days, counting both endpoints. The news search end date shall be at least seven calendar days before today in New York. | Select an eligible article and stocks, exercise each window option, and verify that a 31-day range ending exactly seven days ago is accepted. Verify rejection for a 32-day range and for an end date six days ago. |
| [UC.1.9 Show Observed and Relative Returns](https://cloud.innoslate.com/cornell/p/659/database/entity/320132) | StockLens shall calculate stock and SPY returns from split-adjusted closes over matching observation dates. It shall rank covered stocks by the absolute difference from SPY and report the signed difference in percentage points. | Recompute returns and differences from the closing prices and verify the displayed order. With insufficient observations, check that the interface explains the limitation. |
| [UC.1.11 Send Article and Observed Returns](https://cloud.innoslate.com/cornell/p/659/database/entity/320134) and [UC.1.14 Show AI Explanation](https://cloud.innoslate.com/cornell/p/659/database/entity/320138) | StockLens shall automatically request a plain-language AI explanation once valid results are available. It shall display the article source and publication date separately from the analysis anchor and market-data dates. An unverified underlying event date remains unknown. | Open the source, identify the dates, confirm that successful generation identifies the provider and hides the retry button. With a supported browser model, simulate HTTP 503 with `missing_ai_key` and check for an on-device explanation. Simulate a different failure and verify that the calculated results and retry option remain visible. |

## [UC.2 Start with Stocks](https://cloud.innoslate.com/cornell/p/659/database/entity/320075)

| Innoslate action | Requirement | Acceptance check |
|---|---|---|
| [UC.2.1 Select Stocks and Date Range](https://cloud.innoslate.com/cornell/p/659/database/entity/320084) | StockLens shall let the user select one or more of the 100 eligible stocks and an inclusive date range of up to 31 calendar days ending no later than today in New York. | Run a valid selection and verify that an empty selection, future end date, or longer range is rejected. |
| [UC.2.6 Calculate and Display Period Price Moves](https://cloud.innoslate.com/cornell/p/659/database/entity/320085) | Given sufficient observations, StockLens shall display each stock's daily closes, period return, and largest observed close-to-close move by magnitude. | Compare the display with the returned daily closes and independently recompute both returns. |
| [UC.2.7 Request AI Period Analysis](https://cloud.innoslate.com/cornell/p/659/database/entity/320087) and [UC.2.9 Show Overview and Ranked News](https://cloud.innoslate.com/cornell/p/659/database/entity/320170) | StockLens shall request an AI overview of the period and display up to five ranked articles per stock, each with a brief reason for relevance. The overview shall use available price and reference data and identify evidentiary limitations. | Verify that the list only uses returned articles, contains at most five distinct items, and can show fewer when evidence is limited. |
| [UC.2.12 Optional: Open Article](https://cloud.innoslate.com/cornell/p/659/database/entity/320089) and [UC.2.18 Show Article Analysis Inline](https://cloud.innoslate.com/cornell/p/659/database/entity/320166) | StockLens shall let the user select an article and view the stock return, matched SPY return, relative difference, and AI explanation within the same stock result. | Select a ranked article and verify that the detail panel opens in place, with the period chart and ranked list still present. |

## System asset

[P.0 StockLens System](https://cloud.innoslate.com/cornell/p/659/database/entity/171150) covers both historical research workflows, dated prices and news, observed returns and SPY comparisons where applicable, and plain-language AI analysis. Its P.1–P.5 children describe logical software responsibilities.

### Subsystems

- [P.1](https://cloud.innoslate.com/cornell/p/659/database/entity/290841). Accept the selected research workflow, eligible stock symbols and date inputs. Validate the date range or event window before requesting market evidence.
- [P.2 Evidence Acquisition Subsystem](https://cloud.innoslate.com/cornell/p/659/database/entity/290840). Obtain and check split-adjusted daily prices and dated articles from Massive for both workflows. Return the available observations and identify gaps in coverage.
- [P.3 Observed Return and Comparison Subsystem](https://cloud.innoslate.com/cornell/p/659/database/entity/290842). Compute observed price returns and the largest daily close-to-close move where applicable. For event comparisons, calculate matched SPY returns and rank stocks by the magnitude of the return difference. Keep the signed difference for display.
- [P.4](https://cloud.innoslate.com/cornell/p/659/database/entity/290843). Send observed prices, returns and available news evidence to Gemini for plain-language interpretation. In the stock workflow, validate returned article identifiers and display up to five related articles per stock. Report unavailable AI results. For a Start with News article explanation, HTTP 503 with `missing_ai_key` triggers an on-device generation attempt when the browser model is available. If generation fails, the calculated comparison stays visible and the user can retry.
- [P.5](https://cloud.innoslate.com/cornell/p/659/database/entity/290844). Present observed prices and returns, source links and dates, AI explanations and service status. In the stock workflow, open single-article analysis inline and show the stock return, SPY return and signed difference.

## Innoslate functional hierarchy

[F.0 Provide Stock Research](https://cloud.innoslate.com/cornell/p/659/database/entity/264782) decomposes into the following functions.

| Function | Published behavior |
|---|---|
| [F.1 Accept and Validate Research Request](https://cloud.innoslate.com/cornell/p/659/database/entity/269034) | Validate eligible stocks and the selected dates or observation window. |
| [F.2 Acquire and Validate Dated Evidence](https://cloud.innoslate.com/cornell/p/659/database/entity/269035) | Acquire dated news and split-adjusted daily closes from Massive, check price coverage and report unavailable evidence. |
| [F.3 Calculate Observed Stock Returns](https://cloud.innoslate.com/cornell/p/659/database/entity/269036) | Calculate observed returns, rank news-workflow stocks by absolute deviation from SPY, and compute stock-workflow period returns and largest daily moves. |
| [F.4 Coordinate Evidence-Based AI Analysis](https://cloud.innoslate.com/cornell/p/659/database/entity/269037) | Generate plain-language explanations, rank up to five articles per stock in the stock workflow, validate returned article IDs and report failures. |
| [F.5 Present Research Results and Service Status](https://cloud.innoslate.com/cornell/p/659/database/entity/269038) | Show dated results, evidence, available explanations and limitations. Open selected articles inline in the stock workflow. |

The [F.0 IDEF0 diagram](https://cloud.innoslate.com/cornell/p/659/diagrams/idef0/264782) shows the research request, validated research request, observed returns and evidence, AI research evidence package, AI analysis and ranked news, checked AI analysis and availability, and research results and evidence.

## Evidence acquisition and validation

| Innoslate function and component | Published behavior |
|---|---|
| [F.2.1 Acquire and Pass Dated Records for Validation](https://cloud.innoslate.com/cornell/p/659/database/entity/269045) and [P.2.1](https://cloud.innoslate.com/cornell/p/659/database/entity/290845) | Request Massive news and daily prices for the selected filters, symbols and dates. Apply provider cooldown and reuse equivalent requests when applicable. |
| [F.2.2](https://cloud.innoslate.com/cornell/p/659/database/entity/269046) and [P.2.2](https://cloud.innoslate.com/cornell/p/659/database/entity/290846) | Check price coverage and matched observation dates when comparing with SPY. Preserve the article source, publication date, analysis anchor and market dates. Report unavailable evidence. |

### Evidence interfaces

| Interface | Published behavior |
|---|---|
| [IO.03 Market Query](https://cloud.innoslate.com/cornell/p/659/database/entity/264797) | Request split-adjusted daily closes for the selected date range or observation window. Include SPY when comparing with the benchmark. |
| [IO.04 News Query](https://cloud.innoslate.com/cornell/p/659/database/entity/264832) | Use the selected dates and available search filters. Stock-period queries use the selected ticker and date range. |
| [IO.07 Dated Market Records](https://cloud.innoslate.com/cornell/p/659/database/entity/264835) | Return symbol, observation date and daily close. Grouped event-window records may also carry volume. |
| [IO.08 Dated News Evidence](https://cloud.innoslate.com/cornell/p/659/database/entity/264836) | Return article ID, title, source link, publication date and available summary and company tags. |
| [IF.02 Validated Dated Evidence](https://cloud.innoslate.com/cornell/p/659/database/entity/269040) | Retain checked daily closes, dated article evidence and coverage limitations. Benchmark comparisons use matching observation dates. |

[IO.10 Research Configuration](https://cloud.innoslate.com/cornell/p/659/database/entity/264838) records the 100-stock universe, New York date convention, the inclusive 31-calendar-day limit for news searches and stock studies, the seven-day historical news cutoff, the 1/3/5-session event windows, and matched split-adjusted closes for SPY comparisons.

[LF.02 Evidence Acquisition Context](https://cloud.innoslate.com/cornell/p/659/database/entity/269090) carries the selected workflow, symbols, dates, and article or search context between the acquisition and validation functions.

The [F.2 sequence diagram](https://cloud.innoslate.com/cornell/p/659/diagrams/sequence/269035) shows the internal handoff from provider acquisition to evidence validation.

## Published workflow risks

[R-03 Provider interruption or access restriction](https://cloud.innoslate.com/cornell/p/659/database/entity/319232) records Massive HTTP 429 responses observed in the published workflows. Missing required closes blocks an event comparison. A throttled stock-period study may display partial results. StockLens reuses eligible cached responses, combines equivalent in-flight requests, and reports the provider cooldown. Gemini failures are reported separately and can be retried.

- [R-01](https://cloud.innoslate.com/cornell/p/659/database/entity/319231). Missing or misaligned daily closes can make a stock comparison misleading. StockLens uses matching observation dates for stock and SPY returns, excludes stocks without both endpoints, and reports when a complete benchmark window is unavailable.
- [R-02](https://cloud.innoslate.com/cornell/p/659/database/entity/319229). Gemini may misstate a return, confuse an article publication date with the underlying event date, or attribute a price move to unsupported news. StockLens computes returns independently and validates ranked article IDs. The explanatory text is not independently checked for every factual or causal claim.
- [R-04](https://cloud.innoslate.com/cornell/p/659/database/entity/319233). The live website, Innoslate and GitHub specifications can diverge as workflows or interface fields change. Check both published workflows and their data exchanges against the current model after each release. Verify that older coursework records are identified by their version.
- [R-05](https://cloud.innoslate.com/cornell/p/659/database/entity/319235). Article text enters Gemini requests as evidence and can contain unintended instructions. Provider credentials are sent separately in request headers. The server checks request size and selected fields, but approval and conformance of a complete outbound field allowlist remain unverified.

The [RA-06 risk register](https://cloud.innoslate.com/cornell/p/659/database/entity/319226) lists the five modeled risks. The following consequences are recorded in the corresponding Innoslate fields.

| Risk | Consequence |
|---|---|
| R-01 | The comparison may misstate stock performance relative to SPY. Missing required prices can block the result. |
| R-02 | A user may misread an observed return, confuse the publication date with the event date, or infer causation without evidence. |
| R-03 | Users may have to wait before retrying, and a multi-stock study can stop after showing only some selected stocks. |
| R-04 | Requirements, diagrams and tests may describe a workflow different from the published website, making verification evidence unreliable. |
| R-05 | Untrusted article content or unexpected request fields may affect the generated analysis or send unnecessary data to the external model service. |

## System boundary sequence

The [SEQ.0 boundary exchange catalogue](https://cloud.innoslate.com/cornell/p/659/database/entity/296705) describes the observations exchanged across the system boundary. StockLens calculates observed returns from closing prices and compares each covered stock with SPY over matching dates for article-based comparisons. AI availability affects the explanation. The calculated figures remain available.

The [shared system boundary sequence](https://cloud.innoslate.com/cornell/p/659/diagrams/sequence/296798) uses IO.01 Research Request, IO.05 AI Research Evidence Package, IO.09 AI Analysis and Ranked News, and IO.02 Research Results and Evidence. StockLens calculates observed returns before requesting the AI explanation. The ranked-news response applies to stock-period research. User-facing availability and retry notices are part of IO.02. IO.06 models maintainer-facing operational status. The realized pull-based operational status path is authenticated production Worker logs (IV-06B); push notification and independent handover remain unverified.

In SEQ.2, IO.01, IO.04, IO.06, IO.07 and IO.08 have paired `_ORIGIN_` actions linked through `_ORIGIN_IO_` entities. Each pair corresponds to a single visible message and a single interface entry in the specification. IO.04 is displayed as News Query and runs from StockLens to the News Provider; IO.08 carries news evidence back to StockLens.

## End-to-end interactions

### UC.1 Start with News

1. The Research User enters news filters. StockLens requests dated articles from Massive and displays matching results.
2. The user selects an article, stocks and an observation window. StockLens obtains matched stock and SPY closing prices from Massive and computes observed and relative returns.
3. StockLens displays the comparison and sends the observed returns and article evidence to Gemini. It displays the returned explanation and identifies the provider. For a Start with News article explanation, HTTP 503 with `missing_ai_key` triggers an on-device generation attempt when the browser model is available. If generation fails, the calculated comparison stays visible and the user can retry.

### UC.2 Start with Stocks

1. The Research User selects stocks and a date range. StockLens requests daily closing prices, dated ticker news and available benchmark or peer prices from Massive.
2. StockLens displays period price movements and requests a period explanation and related-news ranking from Gemini. It validates the returned article IDs and displays up to five articles per stock.
3. If the user chooses an article, StockLens requests the matching event-window closes, calculates observed stock and SPY returns, and requests an article explanation. It displays the comparison and explanation inline.

### UC.1 message order

```mermaid
sequenceDiagram
    actor User as Research User
    participant App as StockLens
    participant News as Massive News
    participant Prices as Massive Prices
    participant AI as Gemini
    User->>App: Submit news filters
    App->>News: Query dated articles
    News-->>App: Return articles
    App-->>User: Show matching articles
    User->>App: Select article, stocks and window
    App->>Prices: Request window closing prices
    Prices-->>App: Return stock and SPY closes
    Note over App: Calculate observed and relative returns
    App-->>User: Show price comparison
    App->>AI: Send article evidence and observed returns
    alt Gemini returns an explanation
        AI-->>App: Return interpretation
        App-->>User: Show Gemini explanation
    else HTTP 503 missing_ai_key and browser model available
        App->>App: Attempt on-device explanation using article evidence and returns
        App-->>User: Show on-device explanation or offer retry on failure
    else Other generation failure
        App-->>User: Keep comparison visible and offer retry
    end
```

### UC.2 message order

```mermaid
sequenceDiagram
    actor User as Research User
    participant App as StockLens
    participant Massive
    participant AI as Gemini
    User->>App: Select stocks and date range
    App->>Massive: Request daily closes and ticker news
    Massive-->>App: Return dated price and news records
    App-->>User: Show period price movements
    App->>AI: Send period prices and news evidence
    AI-->>App: Return explanation and article ranking
    App-->>User: Show overview and up to five articles per stock
    opt User opens a related article
        User->>App: Select article
        App->>Massive: Request event-window closes
        Massive-->>App: Return stock and SPY closes
        App->>AI: Send article and matched returns
        AI-->>App: Return article explanation
        App-->>User: Show comparison and analysis inline
    end
```

## Verification references

- UI and workflow implementation: [event-dashboard.mjs](../website/research/event-dashboard.mjs).
- Market, news and AI service handling: [market-api.mjs](../server/market-api.mjs).
- Automated data and calculation checks: [site-data-api.test.mjs](../tests/site-data-api.test.mjs).
- The acceptance checks above describe what to verify. They do not record a passed stakeholder acceptance session.
