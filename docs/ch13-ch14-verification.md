# Chapter 13–14 integration and verification record

Date: 2026-12-07. Current product: Start with News and Start with Stocks, not the historical two-stock score fixture. All verification evidence retains its original scope.

## Decision record ADR-I05 — bounded AI output containment

Affected entities: SR-02 (216548), SWR-04 (290907), F.4 (269037), P.4 (290843), IO.05, IO.09, IF.04, INT.1 (327728), and D-01. The previous AI-02 test returned HTTP 200 for a well-formed ranking claiming a 900% return when closing prices were 100 and 101. The server now rejects unsupported numeric percentage claims and direct causal phrasing before returning the generated analysis. It keeps the computed price data separate. A rejected result returns HTTP 502 and an explicit retry message. This check is bounded: it does not establish that every factual statement is true or that the on-device fallback is checked.

## Integration defect and retest

| Defect | Root cause | Original result | Correction and result |
|---|---|---|---|
| D-01 | Interface specification: structure checked but unsupported numerical content not checked | HTTP 200, false 900% claim accepted | AI-02 regression: rejection HTTP 502; positive 1% control HTTP 200; unsupported ranked reason and invalid ID rejected. 11/11 focused Node tests passed in an isolated source-file environment, Node 24.22.3. |

This closes the reproduced counterexample only, not general semantic verification or deployed service acceptance. Technical changes are confined to the server handler and regression tests. Earlier defects without retained records are not invented.

## Selected verification requirements

| Need | Requirement and model entity | Method | Success criterion | Activity and historical result |
|---|---|---|---|---|
| N-01 | SR-01 / 216547 | Test, Demonstration | 60/60 matched cases, error <= 1e-12; display covered stocks and signed difference | A1 60/60; LIVE-03 observed; human acceptance pending |
| N-03 | SR-03 / 216549 | Inspection, Demonstration | Two retained article cases; source/publication/observation dates distinct; unconfirmed event date identified | LIVE-02/03 partial; independent claim support and human task pending |
| N-01, N-03 | SYS-F-02 / 290910 | Test | T1 named acquisition checks pass; A2 60/60 exact scope and dates | T1 31/31; A2 60/60; controlled only |
| N-01 | SYS-F-03 / 290911 | Analysis, Modeling & Simulation | A1 seed 1401, 60 cases; max absolute error <= 1e-12, zero date mismatches | 60/60; max 4.44e-16 |
| N-03 | SWR-01 / 290904 | Test, Analysis | A2 seed 1402, zero scope/date mismatches; source/date fields preserved in T1 | 60/60; display check partial |
| N-01 | SWR-04 / 290907 | Test | Identical evidence yields unchanged numeric results under absent/invalid AI | T2 48/48 historical; AI-02 regression passed in bounded local test |
| N-03 | DR-03 / 290948 | Test | Named full-universe/pair query assertions pass | T1 passed; historical component baseline |
| N-01, N-03 | DR-04 / 290949 | Test | Zero invalid releases on malformed/missing/duplicate fixtures | T1 passed; historical component baseline |

The VVT-1 figures are the previously retained report evidence, not a rerun on the new branch. Native Innoslate model labels and Test Case links are maintained separately; this Markdown is not a native VCRM export.

## Remaining independent acceptance

Human historical review signatures and assumption dispositions require the original reviewers' records. Human-user validation, supplier account entitlement and independent clean-machine operation need real evidence. Do not mark them passed from a code test.

## Repository scope and local operation (ADR-I06)

The older fixture source is preserved at the fixed course-evidence commit. It is removed from the current branch, with historical tests run separately at that commit. The current product was copied from the cleanup branch into an isolated directory and built; 13/13 current Node tests passed. The local server served both entry links, returned HTTP 503 for a missing market-provider key and stopped on termination. This is a controlled operation check, not live provider or independent human acceptance.
