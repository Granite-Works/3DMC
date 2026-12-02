# 3DMC | Completion ledger

Initial baseline: all tests NOT STARTED; no implementation, test evidence or benchmarks supplied. Update only after actual execution. PASS requires applicable acceptance criteria; VERIFIED requires independent review. Preserve failures and historical evidence, do not overwrite history. See ACCEPTANCE_CRITERIA.md for full conditions.

## Milestone gates

| Milestone | Status | Evidence / blocker |
|---|---|---|
| M0 Feasibility | NOT STARTED | Java 26.3 fixture measured. Engine not selected. |
| M1 Alpha | NOT STARTED | None |
| M2 Beta | NOT STARTED | None |
| M3 v1.0 | NOT STARTED | None |
| M4 Live | NOT STARTED | None |
| M5 Advanced | NOT STARTED | None |

## Acceptance test register

| Test ID | Objective | Status | Evidence / revision |
|---|---|---|---|
| GEN-01 | Seed interpretation | NOT STARTED | — |
| GEN-02 | Biome identification | FAIL | Java 26.3 and 1.21.11: 15 of 16 scale-1 samples matched. One beach cell also differs at scale 4. See `tests/evidence/GEN-02/`. |
| GEN-03 | Structure location | NOT STARTED | The first 29 skipped candidate chunks were generated and checked. No false positive. Newly exposed regions remain unchecked. See `tests/evidence/GEN-03/2026-12-02-unchecked-candidates.md`. |
| GEN-04 | Surface elevation | FAIL | Ground is within one block. Tree canopies are not. See `tests/evidence/GEN-04/2026-12-02-java-26.3-surface.md`. |
| GEN-05 | Water boundaries | NOT STARTED | Density height is not the fluid surface. That observation is not an acceptance result. See `tests/evidence/GEN-02/2026-12-02-biome-cells.md`. |
| GEN-06 | Vegetation | NOT STARTED | The density call does not place canopies. Not an acceptance result. |
| GEN-07 | Dimensions | NOT STARTED | Holdout seed: Nether floors 1453 of 1453 and End surfaces 1146 of 1146 at scale 4. Not a dimension pass. See `tests/evidence/GEN-02/2026-12-02-biome-cells.md`. |
| GEN-08 | Negative coordinates | PASS | Java 26.3 negative samples and chunk edges matched. See `tests/evidence/GEN-02/2026-12-02-java-26.3.md`. |
| GEN-09 | Versions | NOT STARTED | Both priority versions were queried explicitly. Stored cells matched on the holdout seed; scale-1 misses differed. See `tests/evidence/GEN-02/2026-12-02-biome-cells.md`. |
| GEN-10 | Datapacks | NOT STARTED | — |
| GEN-11 | Repeatability | NOT STARTED | — |
| GEN-12 | Unsupported generation | NOT STARTED | — |
| GEN-13 | Discovery inventory | NOT STARTED | — |
| REN-01 | 2D–3D | NOT STARTED | — |
| REN-02 | Detail transition | NOT STARTED | — |
| REN-03 | Appearance | NOT STARTED | — |
| REN-04 | Adaptive performance | NOT STARTED | — |
| REN-05 | Camera | NOT STARTED | — |
| REN-06 | Cinematic | NOT STARTED | — |
| REN-07 | Extended exploration | NOT STARTED | — |
| REN-08 | Resize | NOT STARTED | — |
| REN-09 | Mixed DPI | NOT STARTED | — |
| REN-10 | Cache | NOT STARTED | — |
| REN-11 | Background work | NOT STARTED | — |
| REN-12 | Graphics interruption | NOT STARTED | — |
| PLN-01 | Terrain classification | NOT STARTED | — |
| PLN-02 | Footprint | PASS | Synthetic rectangle: the boundary stays required after a quarter turn. A center cell does not cover the edge. See `tests/evidence/PLN-02/2026-12-02-footprint-boundary.md`. |
| PLN-03 | Candidate ranking | NOT STARTED | — |
| PLN-04 | Mandatory constraints | PASS | Unknown and a miss stay unresolved. Unknown is not a verified match. See `tests/evidence/PLN-02/2026-12-02-footprint-boundary.md`. |
| PLN-05 | Exclusions | NOT STARTED | — |
| PLN-06 | Foundation recommendation | PASS | Synthetic fixture: unique minimum is ground Y 66. Ties keep the lower ground. See `tests/evidence/PLN-07/2026-12-02-manual-elevation.md`. |
| PLN-07 | Manual elevation | PASS | Placement Y converts to supporting ground. Override and restore match the specification counts. See `tests/evidence/PLN-07/2026-12-02-manual-elevation.md`. |
| PLN-08 | Scenic | NOT STARTED | — |
| PLN-09 | Continuous search | NOT STARTED | — |
| PLN-10 | Pause/cancel | NOT STARTED | — |
| PLN-11 | Coverage | NOT STARTED | — |
| PLN-12 | Diversity | NOT STARTED | — |
| PLN-13 | Terrain/source invalidation | NOT STARTED | — |
| PLN-14 | Vegetation/water/structures | NOT STARTED | — |
| PLN-15 | No-result UX | NOT STARTED | — |
| SCH-01 | Formats | NOT STARTED | — |
| SCH-02 | Block states | NOT STARTED | — |
| SCH-03 | Multi-region | NOT STARTED | — |
| SCH-04 | X/Y/Z | NOT STARTED | — |
| SCH-05 | Rotation | NOT STARTED | — |
| SCH-06 | Mirroring | NOT STARTED | — |
| SCH-07 | Reference | PASS | Lowest solid layer, not the empty bottom of the box. See `tests/evidence/SCH-07/2026-12-02-schematic-reference.md`. |
| SCH-08 | Collisions | NOT STARTED | — |
| SCH-09 | Basement | NOT STARTED | — |
| SCH-10 | Intentional gaps | PASS | Bridge air is not required fill. Unknown stays unknown. See `tests/evidence/SCH-07/2026-12-02-schematic-reference.md`. |
| SCH-11 | Automatic placement | NOT STARTED | — |
| SCH-12 | Malformed files | NOT STARTED | — |
| SCH-13 | Large files | NOT STARTED | — |
| SCH-14 | Terraforming | NOT STARTED | — |
| SCH-15 | Persistence | NOT STARTED | — |
| RTE-01 | Manual route | NOT STARTED | — |
| RTE-02 | Editing | NOT STARTED | — |
| RTE-03 | Distance | NOT STARTED | — |
| RTE-04 | Elevation profiles | NOT STARTED | — |
| RTE-05 | Automatic routing | NOT STARTED | — |
| RTE-06 | Railway | NOT STARTED | — |
| RTE-07 | Bridge | NOT STARTED | — |
| RTE-08 | Tunnel | NOT STARTED | — |
| RTE-09 | Alternatives | NOT STARTED | — |
| RTE-10 | Linked projects | NOT STARTED | — |
| RTE-11 | Persistence | NOT STARTED | — |
| INT-01 | Authorization | NOT STARTED | — |
| INT-02 | Rented server | NOT STARTED | — |
| INT-03 | Single-player | NOT STARTED | — |
| INT-04 | Actual construction | NOT STARTED | — |
| INT-05 | Changes | NOT STARTED | — |
| INT-06 | New chunks | NOT STARTED | — |
| INT-07 | Hybrid | NOT STARTED | — |
| INT-08 | History | NOT STARTED | — |
| INT-09 | Restart | NOT STARTED | — |
| INT-10 | Offline | NOT STARTED | — |
| INT-11 | Permissions | NOT STARTED | — |
| INT-12 | Resource budget | NOT STARTED | — |
| INT-13 | Zero generation | NOT STARTED | — |
| INT-14 | Integrity | NOT STARTED | — |
| INT-15 | Modded blocks | NOT STARTED | — |
| INT-16 | No player tracking | NOT STARTED | — |
| SEC-01 | Guest | NOT STARTED | — |
| SEC-02 | Standard auth | NOT STARTED | — |
| SEC-03 | Social auth | NOT STARTED | — |
| SEC-04 | Account isolation | NOT STARTED | — |
| SEC-05 | Workspace isolation | NOT STARTED | — |
| SEC-06 | Roles | NOT STARTED | — |
| SEC-07 | Revocation | NOT STARTED | — |
| SEC-08 | Pair code | NOT STARTED | — |
| SEC-09 | Malicious input | NOT STARTED | — |
| SEC-10 | Deletion | NOT STARTED | — |
| SEC-11 | Export | NOT STARTED | — |
| SEC-12 | Device privacy | NOT STARTED | — |
| SEC-13 | Exclusions | NOT STARTED | — |
| SEC-14 | Tracking | NOT STARTED | — |
| SEC-15 | Younger users | NOT STARTED | — |
| SEC-16 | Persistence | NOT STARTED | — |
| SEC-17 | Conflicts | NOT STARTED | — |
| SEC-18 | Asset licensing | NOT STARTED | — |
| INF-01 | Guest workload | NOT STARTED | — |
| INF-02 | Sync workload | NOT STARTED | — |
| INF-03 | Terrain costs | NOT STARTED | — |
| INF-04 | Quota exhaustion | NOT STARTED | — |
| INF-05 | Abuse | NOT STARTED | — |
| INF-06 | Billing | NOT STARTED | — |
| INF-07 | Recovery | NOT STARTED | — |
| INF-08 | Email | NOT STARTED | — |

## Benchmark register

| Benchmark | Status | Evidence |
|---|---|---|
| BM-01 | NOT STARTED | — |
| BM-02 | NOT STARTED | — |
| BM-03 | NOT STARTED | — |
| BM-04 | NOT STARTED | — |
| BM-05 | NOT STARTED | — |
| BM-06 | NOT STARTED | — |
| BM-07 | NOT STARTED | — |
| BM-08 | NOT STARTED | — |
| BM-09 | NOT STARTED | — |
| BM-10 | NOT STARTED | — |
| BM-11 | NOT STARTED | — |
| BM-12 | NOT STARTED | — |
| BM-13 | NOT STARTED | — |
| BM-14 | NOT STARTED | — |
| BM-15 | NOT STARTED | — |
| BM-16 | NOT STARTED | — |
| BM-17 | NOT STARTED | — |
| BM-18 | NOT STARTED | — |
| BM-19 | NOT STARTED | — |
| BM-20 | NOT STARTED | — |

## Evidence template

- Requirement/test ID; milestone; status; date and reviewer.
- Commit, engine/browser/game/loader version, profile and fixture ID, hardware and environment.
- Reproducible command or manual steps, expected result, observed result and evidence path.
- Failure details, regression risk, blocker/dependency, follow-up, and independent review.
- Applicable acceptance criteria, approved N/A rationale where relevant; no unsupported capability marked PASS.

## Baseline totals

- Acceptance tests: 108; passed 7; failed 2; verified 0.
- Competitor benchmarks: 20; completed 0.
- Milestones: 6; completed 0.
- Open decisions: see DECISION_LOG.md.
