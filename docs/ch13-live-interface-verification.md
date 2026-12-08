# Chapter 13 production interface verification — December 7, 2026 (Eastern)

Scope: published StockLens deployment 18, UC.2 stock-period research and inline article analysis. IO.03/07 market data, IO.04/08 news, IO.05/09 AI, IO.02 user status, IO.06 maintainer status (SYS-IF-05/SR-06). Normal browser workflow; no artificial high-volume traffic or credentials extracted. Production Worker invocation records provide route, HTTP status and wall duration; these measure the deployed application boundary, including service calls where applicable, not isolated upstream latency. Cache hits versus upstream requests are not distinguished by these logs.

| UTC event timestamp | Route | HTTP | Worker wall time (ms) |
|---|---|---:|---:|
| 2026-12-08T03:50:11.632Z | GET /api/history | 200 | 57 |
| 2026-12-08T03:50:11.633Z | GET /api/history | 200 | 69 |
| 2026-12-08T03:50:11.641Z | GET /api/history | 200 | 64 |
| 2026-12-08T03:50:11.671Z | GET /api/news | 200 | 104 |
| 2026-12-08T03:50:18.656Z | POST /api/event-analysis | 200 | 6856 |
| 2026-12-08T03:50:55.774Z | GET /api/market-window | 429 | 405 |
| 2026-12-08T03:52:09.432Z | GET /api/market-window | 200 | 576 |
| 2026-12-08T03:52:11.899Z | POST /api/event-analysis | 200 | 2318 |

The browser submitted one AAPL stock-period request for December 1–7, 2026. Three history requests and one news request completed within 39 ms of one another; their logged execution intervals overlap. All four returned 200. The period AI request completed successfully, and the UI presented calculated results and a ranked story. Opening the story produced a real HTTP 429 and a visible 60-second provider cooldown. After approximately 74 seconds, reselecting the story returned market-window HTTP 200, followed by AI HTTP 200; the UI displayed the matched December 2–4 market window and an explanation. No extra retry was attempted before the cooldown.

Seven of eight API invocations returned 200; one returned the expected rate-limit status and recovered. All four routes were exercised against the deployed configuration. This covers a normal low-concurrency workflow and real provider throttling under the current plan. The controlled 240/240 shared-cache and 120/120 cold-cache checks remain the separate higher-volume evidence; no maximum live-provider throughput or independent verification of returned financial/news facts is asserted.

## IO.06 maintainer status

The Site owner accessed production Worker logs using the authenticated hosting management interface. The existing console supplies timestamp, route, response status and wall duration. It exposed the failed market-window invocation (429, 405 ms) and successful recovery (200, 576 ms) as distinct records, with the subsequent AI request (200, 2318 ms). This verifies the maintainer's pull-based operational-status path, with no public status endpoint, secrets or raw request metadata exposed. Owner/authorized maintainer reviews the logs and takes action after cooldown; browser-facing error and retry notices remain IO.02. Automated push alerts and independent handover sign-off are outside this verified path. No code, deployment or user-interface modification was made.

Only route-level operational aggregates are retained in this record; no raw headers, credentials, visitor identifiers, IP addresses, content or upstream response bodies are included.
