# D-07: Weekend date integrity and IO.06 trace reconciliation (December 7, 2026 Eastern)

## Locate and extract
The Chapter 13 production UC.2 run displayed a December 6 Sunday bar. SYS-IN-02, SWR-01, CR-02, F.2.2/P.2.2, IO.07 and SR-01/03 require dated evidence. Massive custom daily aggregates use Eastern Time; the history route already converts timestamps to Eastern dates but did not exclude weekend dates. The grouped event-window path already skips weekends. Raw upstream timestamps from the observed live run were not retained, so supplier-origin versus timezone-origin cannot be established definitively. IO.06 / SYS-IF-05 / SR-06 had already been verified through authenticated production logs but the repository trace retained stale status.

## Constrain and prompt
Modify only history date filtering, preserve actual Eastern date mapping and positive closes; do not relabel observations or fill missing data. Omit Saturdays/Sundays, retain weekday bars, do not claim a comprehensive exchange-holiday calendar. No new dependencies, UI/layout changes or secret handling changes. Regression includes Saturday, a UTC-midnight timestamp mapping to Sunday, Friday and correctly timestamped Monday. Reconcile trace, contract, operational evidence and report.

## Review and reconcile
19/19 Node regression tests passed, supplemental controlled boundary and UI checks executed, Worker syntax and bundled D-07 test passed. Repository code 61b29df and test 5a15328; Site version 19 source 80f59b7 published at unchanged origin. A live AAPL history request for December 1–7 returned four weekday dates (December 1–4), no weekend bars. No raw upstream timestamps were obtained, and exchange holidays and factual accuracy remain outside the verified scope. IO.06 trace and published workflow now record verified pull-based status; independent handover and push alerts are not claimed. Human review of this new increment awaits team confirmation.
