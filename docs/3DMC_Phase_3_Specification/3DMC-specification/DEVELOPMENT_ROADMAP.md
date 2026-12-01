# 3DMC | Development roadmap

Status: proposed milestone work breakdown based on prior approved M0–M5 direction. No calendar estimates or implementation progress claimed. Resolve all blocking uncertainties before promising release dates. Full approved scope remains tracked; order may change only with recorded approval. Use gates, not a feature pile.

| Milestone | Work | Exit gate |
|---|---|---|
| M0 Feasibility | Generation adapters and reference fixtures; render prototype; site/earthworks proof; auth/mail/cloud cost; secure rented-server transport and legal review | Evidence-based engine and stack selection; supported launch matrix draft; documented blockers and approved decisions |
| M1 Alpha | World registry, seed generation, map, camera, adaptive performance/cache, initial discovery, feature provenance | GEN/REN applicable tests; one reliable supported edition/version profile first, expansion controlled |
| M2 Beta | Discovery expansion, construction finder, elevation override, schematic placement/basic collision, manual routes, local metadata, accounts/workspace foundation | PLN/SCH/RTE/SEC relevant tests; usable integrated workflows; guest and registered persistence |
| M3 v1.0 | Validated broad discovery/profile coverage, desktop compatibility, project sync, hardened accounts, documentation, release review | Applicable acceptance rows VERIFIED; no critical/high defects; legal/cost gates passed |
| M4 Live expansion | Optional companions, authorization, secure transport, actual/predicted, incremental sync, offline cache, sharing/collaboration expansion | INT/SEC/INF gates; private/public server policy; no generation, writes or tracking |
| M5 Advanced/full scope | Automatic schematic positioning/site optimization, auto routing and type-aware estimates, optional terraforming preview, generation history and broader compatibility, approved advanced geography | Relevant SCH/RTE/PLN/INT tests and full-scope review; no silent exclusions drift |

## M0 — execution order

0. Baseline review: approve package and open decisions; initialize repository, docs, CI/test harness and ledger only after user authorizes coding. Use current verified dependency/license references; pin versions. No production cloud resources or billing changes by default.
1. GEN proof: identify actual engine repositories and licenses, compile tiny adapters, generate reference fixtures, compare Java priority versions, then Bedrock candidate. Measure accuracy, throughput, memory, startup/asset size. Establish exact/approx/unsupported policy per feature. Determine if v1.0 broad parity is credible; if not, report conflict and request release scope decision.
2. REN proof: one continuous scene, progressive terrain, camera modes, workers, adaptive frame timing, long-session and cache tests. Define representative hardware and benchmark protocol. Verify native browser support.
3. PLN proof: known solid height fixture, site footprint, ranking constraints, schematic transforms/air semantics, source uncertainty and search coverage. Confirm data needed for construction estimates is available from engine or label estimates. Define Y and distance conventions.
4. INT transport proof: test ordinary rented hosting constraints, HTTPS/CORS, authentication and private payload minimization, zero generation/zero writes, internal throttling. Single-player connection separate consent prototype. No full production companion yet.
5. INF/SEC/legal proof: current Cloudflare limits, email verification/recovery cost, supported auth, quota exhaustion, secure authorization, data minimization, children/privacy and asset redistribution review. No paid upgrade.
6. Gate review: document measured results, candidates selected/rejected, limitations, unresolved blockers, release matrix and benchmark thresholds. Do not mark M0 PASS if a mandatory feasibility result lacks evidence; if a post-release-only issue remains, explicitly scope its gate and obtain approval before proceeding.

## M1–M3 initial release details

M1 implementation order: world identity/capability registry -> generator contract/adapter -> worker scheduler/cache -> renderer/camera -> discovery layers/provenance -> regression and performance. Prioritize correctness over aesthetic detail. Never build direct world imports, topo, player tracking or graphics preset UI.

M2: site filter UX -> coarse/refined search -> foundation metrics/manual override -> candidate cinematic -> local workspace persistence -> selected schematic parsing/placement/basic collisions -> manual route editing/measurement/elevation -> account/auth and sync foundation. Independent feature flags are allowed for development; do not treat hidden unfinished features as released. Validate end-to-end user workflows, not isolated functions only.

M3: agreed v1.0 scope includes seed/edition/version/dimension/profile, continuous map, camera modes, expanded permitted discovery, construction site finder, elevation/slope and basic suitability, cinematic inspection, schematic import/manual transforms/basic collision, manual routes/profiles, local/registered saved workspaces and metadata sync, validated datapacks, diagnostics/visibility. World archive imports removed. Full collaboration and live worlds post-release. Exact breadth of Java/Bedrock version/feature support must be approved from M0 matrix; no silent downgrade. Final security, legal, performance and cost gate; desktop browser testing and documented limitations. Public launch only after user approval.

## M4–M5 expansion

Companion server and optional single-player, secure connection, actual/predicted composition, modded terrain, incremental revisions, permission enforcement and offline cached data; public/invite/private policies and collaborative roles. Prioritize zero game mutation and no raw restricted data. Generation history may be delivered during M4 or M5; exact allocation proposed. Evaluate third-party marker/placement interoperability separately; no required dependency. Expand edition/version/profile support from evidence. Advanced route planning (roads, footpaths, rail, bridges, tunnels, canals, Nether/ice highways where feasible), automatic schematic suggestions and site optimization, geometry-aware basement/clearance, optional before/after preview. No advanced cave detail until policy resolved.

## Cursor operating rules

Read MASTER_PROJECT_SPECIFICATION, SCOPE_EXCLUSIONS, DECISION_LOG and affected functional/UX/architecture/test docs before work. Work on one authorized milestone/task at a time; list requirement/test IDs and expected evidence, inspect existing code before editing, avoid unrelated refactors, run targeted and regression tests, update ledger honestly, report blockers and remaining work. No invented PASS or claim of running tests not executed. No changing scope, production deployment, paid service, secrets exposure, unauthorized assets or destructive operations without explicit approval. Prefer reproducible commands and commit-sized changes. If requirements conflict, document the conflict and request decision rather than guessing. Maintain compatibility matrix and decision log as evidence changes. No hidden unrelated functionality.
