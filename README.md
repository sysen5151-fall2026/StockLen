# StockLens — SYSEN 5151, Team 29

StockLens helps new investors study historical news and observed stock movements. It does not predict prices or recommend trades.

- **Start with news** to find a dated article, choose stocks and compare their returns with SPY over the same trading days.
- **Start with stocks** to see daily closes, a period summary and up to five related articles per stock. Open an article to study the price movement around it.

**Team** · Yihan Zhou, Shuxuan Wang, Henian Li, Xinyuan Yan, David Limmer, Rosa Szurgot

[Open the hosted product](https://sysen5151-fall2026.github.io/StockLen/) · [Run offline](#run-offline) · [Build with live services](#build-with-live-services) · [Troubleshooting](#troubleshooting)

## Run offline

**Start here for a repeatable review.** You need [Node.js 22.15.0](https://nodejs.org/dist/v22.15.0/) and a current browser with JavaScript enabled. The demo runs the product UI and API handler with synthetic prices, articles and AI responses. After download, it works offline without Python, API keys, extra packages or a database.

### 1. Get the repository

With Git installed, open a terminal and run these commands.

```sh
git clone https://github.com/sysen5151-fall2026/StockLen.git
cd StockLen
```

Alternatively, choose **Code → Download ZIP** on GitHub, extract it and open a terminal in the extracted folder. Run all commands from the folder containing `README.md`, `scripts/` and `website/`.

### 2. Start the server

```sh
node --version
node scripts/run_fixture_demo.mjs
```

Leave the terminal open. Visit **[http://127.0.0.1:8081](http://127.0.0.1:8081)**. Check for the **OFFLINE SYNTHETIC FIXTURE** banner and **How do you want to start?** Use the dates below in place of the default dates. The demo supplies the data automatically.

### 3. Start with news

1. Choose **Start with news** and enter `Apple` in the search box.
2. Open **Filters**. Set **From (New York)** and **Through (New York)** to **February 26, 2025**. Leave the company set to **All companies** and click **Search**.
3. Choose **Synthetic Apple issuer update**. Click **Clear**, then select **AAPL** and **MSFT**.
4. Leave **Analysis anchor date** blank. Select **1 trading session** and click **Analyze event**.

**Check the result.** Under **Observed market reaction**, both stocks should show a **3.92%** full-window return from February 25 to 27. SPY returned **1.98%**, so each stock finished **1.94 percentage points** above SPY. The explanation should begin with “Synthetic explanation only.”

### 4. Start with stocks

1. Click **← Choose a research workflow**, then **Start with stocks**. Click **Clear** and select only **AAPL**.
2. Set **Start date** to **February 24, 2025** and **End date** to **February 28, 2025**. Click **Research selected stocks**.
3. Open **Daily closes**. You should see 100, 102, 104, 106 and 108 USD, for an **8.00%** return over the five days.
4. Under **Most relevant news**, click **Synthetic Apple issuer update**. The article should open on the same page and show **1.94 pp above SPY** for the shorter event window.

Press **Ctrl+C** in the terminal to stop. Run `node scripts/run_fixture_demo.mjs` again to restart.

## Build with live services

The bundled product serves the UI and API together on port **8080**. This build also runs without keys for startup checks. To get real data and hosted explanations, you need internet access and approved provider accounts. The hosted link on GitHub Pages redirects to a separate deployment with its own keys.

### Build and test

Use the same repository folder. The [clean build workflow](.github/workflows/ch13-clean-runner.yml) uses Node.js 22.15.0 and [Python 3.12.10](https://www.python.org/downloads/release/python-31210/). Both scripts use standard libraries. No `npm install`, `pip install` or data import is needed.

**macOS or Linux** · Bash or Zsh

```sh
python3 --version
PYTHON=python3 node --test
python3 scripts/build_site.py
python3 scripts/build_worker.py .site dist/server/index.mjs
```

**Windows** · PowerShell with Python 3.12 on PATH

```powershell
python --version
node --test
python scripts/build_site.py
python scripts/build_worker.py .site dist/server/index.mjs
```

Expect **24 tests passed, 0 failed**. The first build command creates `.site/`. The second writes `dist/server/index.mjs`. Rebuild after changing source files.

### Configure optional provider access

Skip this step for a startup check. For live use, set these variables in the terminal that will start the server. The launcher reads the process environment. It does not load a `.env` file automatically.

| Variable | Access needed |
| --- | --- |
| `MASSIVE_API_KEY` | Historical news, split-adjusted daily closes and grouped market data from `api.massive.com` |
| `GEMINI_API_KEY` | Gemini access for explanations and article ranking at `generativelanguage.googleapis.com` |

**Bash or Zsh** · Enter each key at its prompt. Input stays hidden.

```sh
{
  printf 'Massive API key: '
  read -rs MASSIVE_API_KEY
  printf '\nGemini API key: '
  read -rs GEMINI_API_KEY
  printf '\n'
  export MASSIVE_API_KEY GEMINI_API_KEY
}
```

**PowerShell 7.1 or later**

```powershell
$env:MASSIVE_API_KEY = Read-Host 'Massive API key' -MaskInput
$env:GEMINI_API_KEY = Read-Host 'Gemini API key' -MaskInput
```

Keep keys out of source files, screenshots and Git. Close the terminal when finished. No local model startup is needed. The server calls the following endpoint on demand. The model is fixed in source and `GEMINI_MODEL` has no effect.

```http
POST https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent
```

### Start and verify the build

```sh
node scripts/run_local.mjs
```

Open **[http://127.0.0.1:8080](http://127.0.0.1:8080)**. Both entry points should appear without the synthetic banner. [Check the build version](http://127.0.0.1:8080/api/build-version) for a JSON response. The default local value is `local-unpinned`.

- **Without keys**, this [sample history request](http://127.0.0.1:8080/api/history?ticker=AAPL&from=2025-01-01&to=2025-01-02) should return HTTP 503 and a market data setup message. The server is running. Run the [offline demo](#run-offline) to try both workflows without keys.
- **With access**, choose **Start with stocks**, select only **AAPL** and choose a trading week covered by your plan that ended at least seven calendar days ago in New York. Check the closes and period return. Open a related article if available. For **Start with news**, search for `Apple` in that week, select an available article and analyze one trading session. Live results depend on coverage and quota.

Press **Ctrl+C** to stop. Restart the server after changing any environment variables.

## Troubleshooting

| Symptom | What to do |
| --- | --- |
| `node` or Python cannot be found | Install the versions above, reopen the terminal and check the version commands. Python is only needed for the build and tests. |
| `EADDRINUSE` | Stop the other server or set `PORT` before starting. Use `export PORT=8090` in Bash/Zsh or `$env:PORT=8090` in PowerShell. Use the printed URL. Run each mode in its own terminal. |
| Page opens but buttons do nothing | Use the printed HTTP address. Opening `website/index.html` directly skips the server. Get the latest files, restart and refresh. |
| No demo results | Check for the synthetic banner and replace both dates with the exact 2025 dates above. |
| Live search is empty or rejected | Choose at most 31 calendar days including both ends. News must end at least seven days before today in New York. Check for trading days and provider coverage. |
| Live data or AI is unavailable | For 503, check the relevant key and restart. For 429, wait before retrying. For 502, check provider access and retry. Keep the calculated values separate from any missing explanation. |

## Data and limits

The 100 eligible stocks come from the November 20, 2026 iShares OEF holdings snapshot. The list stays fixed until the team updates it. Massive supplies prices and news on request. Missing closes can leave a comparison incomplete. Missing news can leave the article list empty.

StockLens calculates returns from prices before asking Gemini to explain them. Check the dates, source and prices yourself. A price change near a headline does not prove that the headline caused it. When an explanation fails validation, the calculated results remain available.

## Project records

- **Handover** · [Operations](docs/operations.md) · [API contract](docs/current-api-contract.md) · [Published workflows](requirements/PUBLISHED-WORKFLOWS.md)
- **Engineering** · [Traceability](docs/traceability.md) · [Configuration management](docs/configuration-management.md) · [Integration and verification](docs/ch13-ch14-verification.md)
- **Verification** · [Published build checks](docs/request-context-verification-2026-12-17.md) · [Model quality](docs/model-quality-2026-12-17.md) · [Controlled route test](scripts/interface-load.mjs)
- **Innoslate** · [Model](https://cloud.innoslate.com/cornell/p/659/dashboard) · [Verification matrix](https://cloud.innoslate.com/cornell/p/659/database/entity/327903) · [Test suite](https://cloud.innoslate.com/cornell/p/659/test-center/327905)

The team verified [the source for Site version 23](https://github.com/sysen5151-fall2026/StockLen/commit/095257fd3738811fb2ae79f02a5c65c20e9830d4) on December 17, 2026. The 24 automated tests are separate from the 27 model test cases. Of those, 23 passed and four supplier checks remain in progress. The [course archive](https://github.com/sysen5151-fall2026/StockLen/tree/96f4f866bbcb7ad495b3b5735189f60f7ef5d74d) preserves the earlier two-stock comparison, walking skeleton and experimental scoring code.

<details>
<summary>Original operational concept from the course baseline (historical two-stock design)</summary>

A normal session begins when a Research User chooses eligible stocks and an analysis date in the Dashboard/User Interface. StockLens then requests market and company records through the Market Data Interface and dated news evidence through the News Interface. The Scoring & Ranking Model applies the same documented factors, observation periods, and weights to both stocks, so the comparison is created before any explanation is written. Only after the score breakdown is complete does the AI Explanation Module send the relevant results and evidence to the external AI Model Service. The returned text explains the calculation; it cannot change the scoring rules or independently decide the ranking. A sentiment factor would enter this flow only after its derivation has been separately specified and checked.

The Dashboard/User Interface brings the result back to the user as a connected story: what was compared, which factors mattered, what evidence supports the explanation, and when that evidence was dated. The user can inspect the sources or begin another comparison. The Maintenance Interface supports approved configuration, updates, and future service-status exchanges, but it does not participate in the normal research path. The session ends with information for the user to review; no trade is placed and no personalized portfolio is created.

</details>
