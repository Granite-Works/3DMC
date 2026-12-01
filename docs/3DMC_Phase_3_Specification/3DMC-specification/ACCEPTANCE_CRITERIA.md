# 3DMC | Acceptance criteria

All tests below are unexecuted. IDs from Phase 2F are retained; earlier overlapping prototype IDs are superseded by this registry. Targets marked provisional require M0 hardware, workload and statistical definitions before becoming release thresholds. Evidence must record version, seed/profile, commit, configuration, expected vs actual, reproducible command/steps, logs/screenshots or machine-readable outputs, and reviewer. A test passing does not prove all seeds or devices correct.

## 1. Reference fixtures and methodology

Use actual Minecraft-generated reference worlds for supported editions/versions; do not treat competitors as ground truth. Prioritize user-research versions Java 1.21.11 and 26.3, independently verify release identifiers, support both editions over time. Record seed (including text/negative/boundary where supported), exact build, dimension, profile/datapack hash, world generation settings and coordinate samples. Include ordinary/extreme terrains, oceans, mountains, forests, caves where permitted, settlements, chunk boundaries, negative coordinates, custom height/dimensions, mixed generation history, player edits. Use hand-labelled synthetic fixtures for geometry and planning. Separate holdout fixtures from tuning fixtures. Avoid exposing restricted data via publicly shipped fixtures or test endpoints. Establish representative reference hardware, browsers and network conditions, sample counts, tolerances, performance percentiles, test suite coverage and workload budgets at M0; exact values are not yet approved. Record false positives, false negatives, coordinate errors, unsupported cases and coverage. Exact means agreement at the advertised detail level in validated samples; never blanket claim certainty for every seed.

## 2. Generation / discovery

| ID | Test | Pass condition |
|---|---|---|
| GEN-01 | Seed interpretation | Matches reference edition/version, preserves precision. |
| GEN-02 | Biome identification | Matches labelled samples at advertised resolution. |
| GEN-03 | Structure location | Compare actual generated structures, distinguish potential starts; no unlabelled false claims. |
| GEN-04 | Surface elevation | Block-accurate on advertised exact fixtures; correct height convention. |
| GEN-05 | Water boundaries | Match reference at supported detail; report unknown/approximate. |
| GEN-06 | Vegetation | Accurate where claimed, otherwise visibly approximate. |
| GEN-07 | Dimensions | Dimension-specific data and eligible discovery types. |
| GEN-08 | Negative coordinates | Correct chunk boundaries and floor division. |
| GEN-09 | Versions | Matches selected version, not latest by default. |
| GEN-10 | Datapacks | Match validated profile fixtures; unknown profile not silently vanilla. |
| GEN-11 | Repeatability | Identical versioned inputs give identical analytical output. |
| GEN-12 | Unsupported generation | Explicit reason, no fabricated results. |
| GEN-13 | Discovery inventory | Each supported DISC-01–09 item independently tested; exclusion and per-user visibility verified. |

## 3. Rendering / navigation

Provisional targets: typical desktop 60 FPS, lower-spec 30 FPS, ordinary control response ≤100 ms, initial usable map ≤5 s. Define usable map, cold/warm cache, frame-time percentiles, hardware, resolution, tile range, workload and sample duration at M0. Test real Chrome/Edge/Firefox and native Safari on representative Windows/macOS/Linux combinations; not every browser runs on every OS. Playwright candidate for automated coverage, real GPU/browser runs needed. No mobile launch requirement.

| ID | Test | Pass condition |
|---|---|---|
| REN-01 | 2D–3D | Continuous same scene; no camera/target loss. |
| REN-02 | Detail transition | No gaps caused by replacing valid terrain; seams checked. |
| REN-03 | Appearance | Automatic biome/surface/Minecraft appearance coherent; no topo. |
| REN-04 | Adaptive performance | Adjusts automatically; no manual graphics; analytical precision not silently reduced. |
| REN-05 | Camera | Map/orbit/flight/ground/cinematic, locks and thresholds operate as specified. |
| REN-06 | Cinematic | Click interrupts promptly; results panel retained; reduced-motion behavior tested. |
| REN-07 | Extended exploration | Bounded memory/GPU growth and queue limits; test defined long session. |
| REN-08 | Resize | Interface/render targets correct on desktop/ultrawide. |
| REN-09 | Mixed DPI | Correct monitor transitions and input hit testing. |
| REN-10 | Cache | Automatic creation/eviction/repair; saved projects unaffected. |
| REN-11 | Background work | Ordinary controls remain within agreed response target under search workload. |
| REN-12 | Graphics interruption | Recover supported context loss or provide safe failure. |

## 4. Site finding and earthworks

Controlled solid terrain fixture: five consecutive columns repeated across width 10 (5 × 10 footprint), top-ground heights 64,65,66,67,68. Here Y is desired top-ground reference; first placement block is Y+1. If UX uses first-building-block reference, convert explicitly and adjust fixture labels, not expected counts. Exact synthetic count = sum(max(0,H−Y)) and sum(max(0,Y−H)) across columns. Real terrain voids, fluids and missing data require separate evidence and uncertainty.

| Y | Cut | Fill |
|---:|---:|---:|
| 64 | 100 | 0 |
| 65 | 60 | 10 |
| 66 | 30 | 30 |
| 67 | 10 | 60 |
| 68 | 0 | 100 |

| ID | Test | Pass condition |
|---|---|---|
| PLN-01 | Terrain classification | Match agreed labelled terrain fixtures; multiple categories allowed. |
| PLN-02 | Footprint | Full requested footprint, boundary and orientation included. |
| PLN-03 | Candidate ranking | Explain measurable reasons, match controlled preference ordering, no arbitrary percent. |
| PLN-04 | Mandatory constraints | Never silently ignore; unknown is not verified match. |
| PLN-05 | Exclusions | No prohibited candidates. |
| PLN-06 | Foundation recommendation | Matches known minimum under stated objective/constraints; document ties. |
| PLN-07 | Manual elevation | Exact synthetic counts above; preserve override and restore recommendation. |
| PLN-08 | Scenic | Clear/obstructed fixture correct, approximate obstacles labelled. |
| PLN-09 | Continuous search | Newly visible area evaluated only in viewport mode, fixed scope respected. |
| PLN-10 | Pause/cancel | Stops obsolete work, valid existing results preserved. |
| PLN-11 | Coverage | Distinguishes incomplete/full defined area; no unbounded global claim. |
| PLN-12 | Diversity | Meaningfully different candidate areas; dedup policy tested. |
| PLN-13 | Terrain/source invalidation | Affected results refresh after new data; unrelated results preserved. |
| PLN-14 | Vegetation/water/structures | Distinguish from ground, report estimates and unknowns. |
| PLN-15 | No-result UX | Explicit no valid match; changes only user-authorized. |

## 5. Schematics and terraforming

Fixtures: normal house, basement with explicit vs unspecified air, bridge, irregular mountain building, floating build, multi-region/negative offsets, directional blocks, large file and malformed/compressed bomb. Explicit expected transforms/collision counts and reference pivot. No actual world writes.

| ID | Test | Pass condition |
|---|---|---|
| SCH-01 | Formats | Supported versions parse exact dimensions/blocks. |
| SCH-02 | Block states | Supported directional and other state properties preserved. |
| SCH-03 | Multi-region | Correct relative region positions. |
| SCH-04 | X/Y/Z | Exact integer placement, negative coordinates, valid world bounds. |
| SCH-05 | Rotation | Correct coordinates and directional states for 90° turns. |
| SCH-06 | Mirroring | Correct reflected geometry and states. |
| SCH-07 | Reference | Lowest occupied layer, not empty file bounds. |
| SCH-08 | Collisions | Occupied block intersections counted correctly; distinct categories. |
| SCH-09 | Basement | Explicit interior clearance counted; unknown air semantics flagged. |
| SCH-10 | Intentional gaps | Bridges/floating structures not automatically filled. |
| SCH-11 | Automatic placement | Later: valid suggestions, user can override. |
| SCH-12 | Malformed files | Bounded safe failure, no hang/security violation. |
| SCH-13 | Large files | Tested limits and cancellation; responsive UI. |
| SCH-14 | Terraforming | Later: before/after matches calculated changes, reversible and virtual. |
| SCH-15 | Persistence | Transform restored; missing bytes handled, no cloud upload by default. |

## 6. Infrastructure

| ID | Test | Pass condition |
|---|---|---|
| RTE-01 | Manual route | Connects selected points and defined geometry. |
| RTE-02 | Editing | Preserves explicit adjustments and waypoints. |
| RTE-03 | Distance | Matches documented metric and fixture. |
| RTE-04 | Elevation profiles | Correct sampling; distinguish proposed and ground elevations. |
| RTE-05 | Automatic routing | Later: satisfies strict type/terrain constraints, reports infeasible. |
| RTE-06 | Railway | Later: valid Minecraft transitions and turns. |
| RTE-07 | Bridge | Later: correct span/clearance where known. |
| RTE-08 | Tunnel | Later: correct excavation where known; restricted/unknown data protected. |
| RTE-09 | Alternatives | Later: distinct feasible options, explain cost tradeoffs. |
| RTE-10 | Linked projects | Moved endpoints flag/recalculate without silent edit loss. |
| RTE-11 | Persistence | Saved path and edits restored. |

## 7. Companion integration (M4/M5, M0 transport proof)

Provisional targets: additional average tick time ≤1 ms, additional p95 tick time ≤2 ms, normal sync within 5 seconds. Compare equivalent workloads with/without mod, define baseline server hardware, generated terrain, players simulated without tracking, edit bursts, visitor concurrency and bandwidth. Hard invariants: zero website-induced chunk generation, zero unauthorized world changes, zero player tracking. Test rented server restrictions and single-player pairing; no universal claims.

| ID | Test | Pass condition |
|---|---|---|
| INT-01 | Authorization | Console code limited, expiring, single-use; only authorized connection. |
| INT-02 | Rented server | Secure supported documented connection without unapproved routine relay/cost. |
| INT-03 | Single-player | Explicit optional scoped sync, no arbitrary device reads. |
| INT-04 | Actual construction | Correct permitted blocks/geometry vs game fixture. |
| INT-05 | Changes | Affected sections update, includes boundary dependencies. |
| INT-06 | New chunks | Observe existing game generation; no generation from website. |
| INT-07 | Hybrid | Actual precedence, boundary discrepancy, unknown/restricted states. |
| INT-08 | History | Prospective profile recorded, unknown preserved, manual metadata only. |
| INT-09 | Restart | Reconnect/reconcile missing revisions without data loss. |
| INT-10 | Offline | Authorized cached terrain with staleness/expiry; no new private download. |
| INT-11 | Permissions | Verify actual network payload, caches, mesh and API, not only UI. |
| INT-12 | Resource budget | Stress throttles automatically; agreed tick budget. |
| INT-13 | Zero generation | Instrument generated chunk count across website exploration. |
| INT-14 | Integrity | No unauthorized game-state or world-file writes; compare checksums/state where practical. |
| INT-15 | Modded blocks | Correct available models/textures or identifiable fallback. |
| INT-16 | No player tracking | No location/presence collection, fields, endpoints, logs. |

## 8. Security, accounts, persistence, cost

Use relevant OWASP ASVS controls as a review baseline; version/level to be selected and validated. Threat-model OAuth, password flows, CSRF, XSS, injection, session fixation/replay, access control/IDOR, invitations/public links, server pairing, malicious schematic parsing, hidden seed and underground disclosure. Inspect network and storage, not UI only. Legal review is required for minors, privacy and asset licenses; passing functional tests is not a legal determination.

| ID | Test | Pass condition |
|---|---|---|
| SEC-01 | Guest | Core exploration/planning without account. |
| SEC-02 | Standard auth | Signup, verify, recover, revoke sessions; no plaintext password. |
| SEC-03 | Social auth | Google/Microsoft/Discord verified with minimal scopes. |
| SEC-04 | Account isolation | Unauthorized read/write denied. |
| SEC-05 | Workspace isolation | Private default; invitations/public policies enforced. |
| SEC-06 | Roles | Backend owner/editor/viewer checks; no game privileges. |
| SEC-07 | Revocation | Future access denied, cached bytes limitation disclosed, expiry behavior tested. |
| SEC-08 | Pair code | Expiry, single-use, replay protection. |
| SEC-09 | Malicious input | Safe failure, bounded resource use, no compromise. |
| SEC-10 | Deletion | Applicable personal data deleted per reviewed retention policy. |
| SEC-11 | Export | User retrieves their permitted metadata; no restricted raw terrain. |
| SEC-12 | Device privacy | No scans/world-file imports; explicit schematic-only input. |
| SEC-13 | Exclusions | No ore, chest, buried treasure or loot exposure via generic search/API/geometry/export. |
| SEC-14 | Tracking | No analytics/ads/fingerprinting/player tracking. |
| SEC-15 | Younger users | Reviewed lawful age/consent process before public accounts. |
| SEC-16 | Persistence | Refresh, close, offline/reconnect, cache cleanup and migration preserve saved work under documented browser conditions. |
| SEC-17 | Conflicts | Simultaneous edits detected; no silent lost updates. |
| SEC-18 | Asset licensing | Inventory, approved legal rights, notices and no unauthorized game asset redistribution. |
| INF-01 | Guest workload | Routine calculations do not require backend. |
| INF-02 | Sync workload | Bounded batches, indexes, quota model includes auth/invites/abuse. |
| INF-03 | Terrain costs | No routine central terrain processing/storage/relay. |
| INF-04 | Quota exhaustion | Cloud pauses appropriately; local exploration continues. |
| INF-05 | Abuse | Rate limits, payload limits and recovery tested. |
| INF-06 | Billing | No automatic paid upgrade; current provider limits verified. |
| INF-07 | Recovery | Restore test metadata backup, rollback and migration test. |
| INF-08 | Email | Verification/recovery delivery and cost fit approved target. |

## 9. Competitor benchmarking protocol

Prior qualitative research complete; measured benchmarks pending. Use same seed/version/dimension/profile, equivalent viewport/resolution, cache conditions and hardware where applicable; record unavailable features as N/A, not failures, and distinguish coverage/accuracy from speed. Competitors include Chunkbase and WKD World Explorer as primary references; other previously investigated tools (Seed Lantern, EZSeed, MCSeedMap.dev, MC Planner, BlueMap) only where applicable and current verified. BM-01–20 below are consolidated proposed metric IDs, not previously measured results.

| ID | Metric | ID | Metric |
|---|---|---|---|
| BM-01 | First usable map | BM-11 | Scene transition continuity |
| BM-02 | Cold startup | BM-12 | Site search completion time |
| BM-03 | Warm startup | BM-13 | Site candidate validity |
| BM-04 | Biome accuracy | BM-14 | Candidate diversity |
| BM-05 | Structure precision/recall | BM-15 | Earthwork accuracy |
| BM-06 | Terrain elevation accuracy | BM-16 | Schematic placement steps |
| BM-07 | Pan/zoom frame timing | BM-17 | Manual route task steps |
| BM-08 | Input latency | BM-18 | Version/profile coverage |
| BM-09 | RAM/CPU use | BM-19 | Modified-world capability |
| BM-10 | GPU/VRAM use where measurable | BM-20 | End-to-end planning time/errors |

3DMC need not win all metrics; core correctness and reliable integrated planning required. Do not compare unimplemented features or unsupported profiles as if equivalent.

## 10. Completion and release

NOT STARTED → IN PROGRESS → IMPLEMENTED → TESTING → PASS → VERIFIED; FAILED/BLOCKED can occur at any stage. PASS means all applicable acceptance criteria pass with evidence; VERIFIED means evidence independently reviewed (human or separate review process with evidence, not merely same implementation agent assertion). A feature needs specification match, automated and manual end-to-end coverage, accuracy/performance/security, recovery/regression tests, evidence and no release blockers. Document waived N/A with rationale and approval; do not mark unsupported requirements PASS. Critical (security disclosure, corruption) and high (core incorrectness, data loss, broken primary workflow) block release. Medium/low only with documented risk and explicit approval. Current milestone features cannot be silently deferred. Post-release requirements remain tracked. No claim of completion without ledger evidence.
