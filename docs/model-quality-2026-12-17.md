# StockLens — Final model quality and Intelligence record

Date: 2026-12-17 (Eastern). Scope: StockLens Team 29, Innoslate project 659, published UC.1 and UC.2. Lab Manual §§13.6, 14.6 and 15, pp. 188, 195–198. This record describes the live model and native reports; it is not an independent rerun of product or supplier tests.

## As-built model inspection

UC.2 description now identifies UC.2.26 / UC.2.27 as the distinct optional article-window market-data request and response in the generated Sequence Diagram; UC.2.14 subsequently computes the comparison. The no-article branch does not issue the optional request. The existing actions, I/O and workflow logic were not changed. F.0's numbered direct trace and UC.2 narrative now agree on steps 20–21.

[UC.2 source action](https://cloud.innoslate.com/cornell/p/659/database/entity/320075) · [Sequence view](https://cloud.innoslate.com/cornell/p/659/diagrams/sequence/320075)

## Native Intelligence result

The Intelligence check was rerun on December 17 with its existing settings; no heuristics were disabled, no warnings were ignored, and no artificial relationships were added to improve the score.

| Analysis | Entities analyzed | Applicable heuristics passing | Rate |
|---|---:|---:|---:|
| Asset | 32 | 5/11 | 45% |
| Conduit | 40 | 5/5 | 100% |
| Input/Output | 48 | 7/7 | 100% |
| Requirement | 65 | 9/9 | 100% |
| Action | 115 | 9/12 | 75% |
| Global | 364 | 4/5 | 80% |
| Overall (dashboard) | — | — | 79% |

The dashboard rates are heuristic-level, not fractions of entities satisfying requirements or test pass rates. The previously reported unnamed I/O (ID 333138) was deleted; no current I/O or conduit issues are flagged. Individual requirement quality ratings are distinct from the 100% aggregate Requirement Analysis.

## Remaining findings and disposition

| Intelligence finding | Count | Explanation and disposition |
|---|---:|---|
| Assets with more than one parent | 6 | P.0 and external actors X.01–X.05 participate in the Universe and operational/physical context views. Reused assets preserve identity across views. Retain the warning; do not duplicate assets or remove legitimate context relationships. |
| Assets that do not perform an action | 6 | Trade-study parent and its two alternative assets, course evaluators, Universe, and context container are structural/stakeholder/alternative representations rather than executable production mechanisms. Retain rather than invent runtime actions. |
| Assets not connected by any conduit | 4 | The two trade alternatives and project team/course evaluator assets represent candidate designs or stakeholders outside the operational data path. They do not require fictional production data connections. |
| Assets exchanging I/O but without a common conduit | 11 | A reused abstract I/O may appear at multiple functional levels and in use-case actor branches. The current operational chain is F.1/P.1 → F.2/P.2 → F.3/P.3 → F.4/P.4 and F.5/P.5, with F.2 and F.3 also feeding F.5 and F.4 feeding F.5. The market, news and AI providers are distinct logical external boundaries behind the StockLens product; users and providers do not directly interface with each other. The 40 modeled conduits pass their own heuristics. Do not add unsupported direct pairwise links. The remaining specific subsystem/leaf pairs require review against the existing IF/LF and conduit allocations if a genuinely direct exchange is required; not all pairs have been independently proven indirect. |
| Assets that do not interact through exchanged I/O | 7 | Alternative design assets, evaluators/team, Dashboard/UI, External API, and ranking work-slot resource/asset are not uniformly active at the same operational abstraction. Some are structural or simulation concepts and some may be historical. Retain for review; do not remove while artifact usage is uncertain. |
| Assets with no child and no parent | 2 | Project team and course evaluators are stakeholder roles, not decomposed production components. Their role does not imply a physical subsystem hierarchy. |
| Actions generating no I/O | 3 | UC.1.5 receives matching articles, UC.1.10 receives observed returns, UC.1.15 receives AI explanation. They are terminal reception actions from the user perspective; no additional output is required for reception itself. |
| Actions receiving no I/O | 1 | UC.1.1 submits the initial news search; this starts the modeled user transaction. An invented incoming I/O is not needed merely for the heuristic. |
| Actions with neither parent nor child | 33 | Independent verification cases, management/control actions and SIM.1 analysis are not necessarily children of a runtime functional action. The 27 Test Cases are in the native VVT-TS Test Suite. Preserve the distinct verification and execution scopes. |
| Entities with no relationships | 8 | TM.SR, TM.RVTM, TM.F0 and the allocation spider are saved artifacts; native matrices derive their contents from model relationships, not artifact-edge connections. AI explanation Request Decision, Dashboard / UI, External API and RES.01 Ranking Work Slot are residual standalone records; whether they can be removed is not established. Retained rather than deleting or inserting artificial links. |

The flagged common-conduit groups include X.01–X.04, P.1, P.2/P.2.2, P.3/P.3.2 and P.4/P.4.2. These reflect abstraction and context reuse in many cases; remaining genuine interface discrepancies are not claimed closed by the heuristic interpretation. Lab Manual p. 195 and p. 198 accept resolved or explained findings. The retained dashboard is the authoritative current status: https://cloud.innoslate.com/cornell/p/659/intelligence.

## Native matrices, traceability and verification evidence

Six XLSX reports were regenerated directly using Innoslate's report controls on December 17. They are unchanged native exports.

| Native artifact | Scope | Export-checked result |
|---|---|---|
| TM.SR (333193) | Stakeholder needs → requirements | 8 needs and 8 stakeholder requirements linked (8 edges) |
| TM.RVTM (333194) | Numbered system requirement document → Test Cases | 26 connected requirement rows, 35 edges, 21 distinct linked cases; 27 case columns available |
| TM.F0 (333195) | System requirements satisfaction | 26 connected requirement columns; 53 satisfaction edges across 16 function rows |
| TM.P2 (292369) | P.2 component specification satisfaction | All 18 component requirements linked; 43 edges across 3 asset rows |
| VCRM-01 (327903) | Chapter 14 selected requirement set | 8 requirement rows, 6 case columns, 14 native verification links |
| VVT-TS (327905) | Full Test Verification Matrix | 65 unique requirements (number + name), 78 requirement-to-case links, 27 distinct Test Cases |

The numbered system requirements document has its own scope; the consolidated 65-requirement inventory is not the sum of the overlapping matrix views. VVT-TS contains all six new cases. The exported status totals are 17 Passed, 8 Not Run and 2 In Progress; 57 of 65 requirements have at least one linked Passed case, and 8 have only Not Run links. Coverage of all 65 is a traceability result, not universal verified conformance. No unexecuted test was marked Passed to improve coverage.

The eight requirements with no linked Passed case in the full TVM are 1.1.4 (V-114), 1.1.5 (V-115), 1.3.1 (V-131), SR-08, 1.2.4, SWR-03, CR-12 and DR-07 (the latter five via V-124). V-132 and V-134 retain In Progress for their full cases; their scoped regression and other linked Passed results are separate. V-135 has a native Passed status but retains planned wording in its title/description; its detailed independent handover result has not been separately inspected in this synchronization. Preserve the existing native status and the distinction from inspected evidence.

The six added cases V-SWR-02, V-SWR-05, V-SR-05, V-IF-01, V-IF-02 and V-UX-01 have explicitly team-confirmed Passed results dated 2026-12-17. Detailed underlying records were not attached to the individual updates. The team-reported Massive display authorization is recorded in service-use.md; documentary scope for retention and onward AI use remains separate. Participant validation of N-01 and N-03 was team-reported as 5/5 each, with the same five participants; individual run records were not supplied. This does not establish all supplier, handover, and live interface acceptance.

| Test Case | Native status | Directly verified requirement numbers |
|---|---|---|
| VVT-LIVE | Passed | SR-01, SR-03 |
| V-111 | Passed | 1.1.1, SYS-F-01, DR-01, DR-02, P1-IN-01 |
| V-112 | Not Run | 1.1.2 |
| V-113 | Not Run | 1.1.3 |
| V-114 | Not Run | 1.1.4 |
| V-115 | Not Run | 1.1.5 |
| V-121 | Passed | 1.2.1, SYS-F-05, DR-05, DR-09 |
| V-122 | Not Run | 1.2.2 |
| V-123 | Not Run | 1.2.3 |
| V-124 | Not Run | SR-08, 1.2.4, SWR-03, CR-12, DR-07 |
| V-125 | Passed | 1.2.5 |
| V-131 | Not Run | 1.3.1 |
| V-132 | In Progress | 1.3.2 |
| V-133 | Passed | 1.3.3, 1.2.3, 1.1.3, SWR-01, SYS-F-02, CR-03, CR-06, CR-09, DR-03 |
| V-134 | In Progress | 1.3.4 |
| V-135 | Passed | SR-06, 1.3.5 |
| V-141 | Passed | 1.4.1 |
| V-IF-01 | Passed | CR-01, CR-13, CR-15, P1-IN-02, P1-OUT-01, P1-IF-01 |
| V-IF-02 | Passed | CR-07, CR-10, CR-14, CR-16 |
| V-SR-05 | Passed | SR-05 |
| V-SWR-02 | Passed | SR-07, SWR-02, CR-11 |
| V-SWR-05 | Passed | SWR-05, CR-04, CR-17 |
| V-UX-01 | Passed | SR-04, DR-10 |
| VVT-A1 | Passed | SR-01, SYS-F-03, DR-04, DR-06 |
| VVT-A2 | Passed | 1.3.2, 1.2.2, 1.1.2, SWR-01, SYS-F-02, CR-02, CR-05, CR-08, DR-03 |
| VVT-A3 | Passed | SR-01, SR-03 |
| VVT-AI-02 | Passed | SR-02, 1.3.4, SWR-04, SYS-F-04, SYS-F-05, DR-08 |

## Evidence boundaries

The native exports establish model structure, links and recorded case verdicts at the capture time. They do not establish that a test was independently rerun, validate unpublished logs, or replace the pre-existing detailed interface, controlled regression and participant records. No product functionality, provider configuration, test verdict or Intelligence setting was changed in the final synchronization.
