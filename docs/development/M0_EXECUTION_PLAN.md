# M0 execution plan

Status: execution is covered by the 2026-12-02 standing mandate. `M0-03` is complete. `M0-04` is blocked on the Minecraft EULA. Pinned Xpple Cubiomes compiles and is not selected. No acceptance row has moved.

Source of sequence: `DEVELOPMENT_ROADMAP.md` M0 steps 1 through 6. Generation accuracy comes before a production architecture commitment. `D-004` already approves Three.js as the scene direction. That approval is not an engine selection and is not a UI-framework selection.

Open product decisions stay open. A task that would close scope, privacy, cost, compatibility, or release policy stops and asks.

## Dependency order

```text
M0-01 version record ──┐
                       ├─► M0-05 first Java adapter comparison ─► M0-06 second priority version
M0-02 license inventory ─► M0-03 tool approval ─► M0-04 fixture authorization ─┘
                                                          │
                                                          ├─► M0-07 structure spot check
                                                          └─► M0-08 resource measurement
M0-02 also identifies the Bedrock candidate ─► M0-09 Bedrock record (after M0-06 has a Java result)
M0-06 + M0-07 + M0-08 + M0-09 ─► M0-10 generation gate
M0-10 ─► M0-11 render slice ─► M0-12 render resources
roadmap order continues ─► M0-13 synthetic earthworks ─► M0-14 planning and schematic semantics
                      ─► M0-15 server transport ─► M0-16 single-player consent
                      ─► M0-17 cost and legal notes ─► M0-18 gate review
```

`M0-17` does not depend on generation results. It still runs after transport in the roadmap order, and it must finish before `M0-18`. It may run during a fixture or toolchain wait. It must not create cloud resources, and it must not start ahead of `M0-05` in a way that consumes the only authorized work slot if the user has said to do one task at a time.

`M0-13` does not technically need the renderer. The roadmap places planning after rendering. Keep that order unless the user approves moving it.

## Shared boundaries

- Code, if a task is later authorized, goes under `prototypes/` only.
- No production feature in `src/`.
- No Cloudflare project, database, tunnel, email account, or billing change.
- No Minecraft install detection and no read of an unnamed world path.
- No ore, chest, buried treasure, loot, or player-location output.
- No ledger `PASS`, and no compatibility cell moved off `UNTESTED`, without an evidence file.
- Pin any new dependency and write a dependency evaluation before compiling it.
- A library claim is not a measured result.

## M0-01 — Priority version record

| | |
|---|---|
| Objective | Write an evidence note that maps Java 1.21.11 and Java 26.3 to official builds, data versions, pack formats, and minimum Java versions, using primary sources. Separate Bedrock identifiers instead of assuming they match. |
| Requirements | `FR-WORLD-01`, `FR-WORLD-03`, `D-002`, `CORE-12` |
| Acceptance tests | Prepares `GEN-01` and `GEN-09`. Does not complete them. |
| Dependencies | Public version documentation. No game install and no compiler. |
| Boundaries | Documentation only. Do not edit the specification if a source disagrees with it. Report the disagreement. |
| Expected evidence | `tests/evidence/GEN-09/` note with URLs, retrieval date, and quoted official identifiers. Ledger stays `NOT STARTED`. |
| Success | Each priority string is tied to a published Java release, or an explicit mismatch is recorded. Bedrock is recorded as unmapped. |
| Failure | Treating a wiki data version as a generation pass. Treating 26.3 as a Bedrock version string. |
| Blockers | None for confirming the Java release names. Wiki data-version numbers still need a game or server observation before they are used as fixture metadata. |

Initialization already found public Minecraft.net articles for both Java strings and wiki-reported data versions. That search is not the `M0-01` evidence file and is not `GEN-09`.

## M0-02 — Candidate identity and license inventory

| | |
|---|---|
| Objective | Identify the current source repository, revision, SPDX license, claimed version range, and build system for Cubiomes, any distinct Xpple fork, Chunker-worldgen, Deepslate, and Helix. |
| Requirements | `O-01` investigation input. Supports later `SEC-18`. |
| Acceptance tests | None. |
| Dependencies | Read access to the public repositories. No install. |
| Boundaries | Write `docs/development/dependency-evaluations/`. Do not vendor source, add a submodule, or select a winner. |
| Expected evidence | One evaluation file per candidate with revision and license, or a file that says the project identity was not found. |
| Success | Every architecture candidate is either pinned to a revision and license or marked unidentified. |
| Failure | Selecting an engine from a README. Assuming a structure-start API proves generated structures. |
| Blockers | Chunker-worldgen and Helix are names the architecture document says must be verified. If several projects match, stop and report the candidates. |

## M0-03 — Tool approval for the first build

| | |
|---|---|
| Objective | From the `M0-02` build system, list the missing compilers and request approval to install only those. |
| Requirements | Roadmap M0 generation proof. |
| Acceptance tests | None. |
| Dependencies | `M0-02`. |
| Boundaries | Do not install a toolchain during a research-only task. Do not install Rust if the first experiment is C, or a C compiler if the first experiment is pure JavaScript. Do not change global configuration beyond the approved installer. |
| Expected evidence | A short note of what was installed, the version, and the command used to observe it. |
| Success | The first chosen experiment's compiler is available and version-pinned in the note, or the user declines and the experiment stops. |
| Failure | Installing a full language ecosystem "so that all candidates can be tried" before one candidate is identified. |
| Blockers | Missing tools observed at initialization: Rust, Cargo, `wasm-pack`, Emscripten, C/C++ compiler, CMake, Gradle. JDK 25 is present. JDK 21 is not, and 1.21.11's published minimum is Java 21. |

## M0-04 — Reference fixture authorization

| | |
|---|---|
| Objective | Obtain user approval for one dedicated fixture procedure and produce the first tuning manifest and the first holdout manifest for one priority Java version. |
| Requirements | Acceptance criteria section 1, `CORE-06`, `EX-06`, `EX-01`, `EX-02`, `EX-13` |
| Acceptance tests | Enables `GEN-01`, `GEN-02`, `GEN-04`, `GEN-08`, `GEN-09`, `GEN-11`. Does not pass them. |
| Dependencies | User approval. A disposable world or official server jar the user supplies. Possibly JDK 21 for the 1.21.11 server, which is not installed. |
| Boundaries | Read only a path the user names for this task. Do not search for `.minecraft`. Do not commit region files. Committed manifests keep `Restricted data: none`. Do not use Chunkbase as ground truth. |
| Expected evidence | Manifests under `tests/fixtures/reference-worlds/manifests/` plus an observation log under `tests/evidence/local/` if it quotes world data. |
| Success | At least one tuning and one holdout manifest exist for one official Java version, with seed, coordinates, biome or height samples, and the method of observation. |
| Failure | Sampling a personal world without explicit authorization. Publishing excluded underground or loot data. |
| Blockers | This task is a hard stop. Generation accuracy cannot be proven without it. JDK 25 has not been shown to launch the 1.21.11 server. |

## M0-05 — Smallest Java adapter comparison

| | |
|---|---|
| Objective | Compile the smallest adapter that emits biome or surface height for a handful of fixture coordinates, then compare it with `M0-04`. |
| Requirements | `FR-WORLD-04`, `FR-WORLD-05`, `O-01` |
| Acceptance tests | First measurements toward `GEN-02`, `GEN-04`, `GEN-08`, `GEN-11`, `GEN-12`. |
| Dependencies | `M0-01`, `M0-02`, `M0-03`, `M0-04`. |
| Boundaries | `prototypes/generation/` only. One edition, one version, one dimension, a tiny coordinate list. No UI. No network generation API. Fail closed when the profile is unsupported. Preserve the seed as a decimal string. |
| Expected evidence | Build command, pinned revision, comparison table, and mismatch list under `tests/evidence/GEN-02/` or `GEN-04/`. |
| Success | The comparison is reproducible and each cell is labelled exact, approximate, unsupported, or mismatch. Identical inputs repeat. |
| Failure | A JavaScript number rounding a 64-bit seed. Unsupported output presented as terrain. A pass recorded from a library demo seed that is not the fixture. |
| Blockers | No fixture approval. License forbids the experiment. Compiler absent. Adapter cannot represent the requested version. |

## M0-06 — Second priority version

| | |
|---|---|
| Objective | Repeat the same coordinate comparison for the other priority Java version, or record that the adapter cannot target it. |
| Requirements | `FR-WORLD-03`, `D-002`, `CORE-12` |
| Acceptance tests | `GEN-09`. `GEN-10` only if a named datapack fixture exists. Unknown profiles must not be reported as vanilla. |
| Dependencies | `M0-05` and a fixture for the second version. |
| Boundaries | Do not stretch one version's result across the other. Do not add datapack code execution. |
| Expected evidence | Side-by-side note for 1.21.11 and 26.3 with adapter revision and fixture IDs. |
| Success | Both versions have measured agreement or a specific incompatibility. |
| Failure | Reporting "Java supported" from a single version. |
| Blockers | The 2026 generator may be absent from current libraries. New 26.3 biomes and structures are outside the named discovery catalogue. Either fact is a release-scope question, not a cue to edit the catalogue. |

## M0-07 — Structure spot check

| | |
|---|---|
| Objective | On the same fixtures, compare permitted structures the adapter claims to locate. Separate potential starts from confirmed placement. |
| Requirements | `FR-WORLD-05`, `FR-DISC-10`, `FR-DISC-11`, `DISC-01` through `DISC-09` only for features present in the fixture |
| Acceptance tests | `GEN-03`. A narrow slice of `GEN-13`. `SEC-13` for excluded categories. |
| Dependencies | `M0-05` and fixtures that actually contain the structures under test. |
| Boundaries | Do not emit ore, ancient debris, buried treasure, hidden chests, or loot. Do not implement the full discovery UI. Do not test caves, geodes, or raw underground blocks before `O-02`. |
| Expected evidence | Per-structure table: fixture observation, adapter output, potential versus confirmed, false positives, false negatives. |
| Success | Every claimed structure in the sample is labelled, and excluded categories have no output channel. |
| Failure | A potential start labelled as a generated structure. A biome match treated as a structure match. |
| Blockers | Adapter is biome-only. Fixture does not contain the structure. `GEN-13` cannot be completed from a spot check; say so. |

## M0-08 — Adapter resource measurement

| | |
|---|---|
| Objective | Measure startup, throughput, memory, and output artifact size for the adapter used in `M0-05`. |
| Requirements | `FR-WORLD-04`, `O-07` input |
| Acceptance tests | Informs `BM-09` and engine size concerns. Does not pass `BM-01` through `BM-20`. |
| Dependencies | `M0-05`. |
| Boundaries | Record the machine description at measurement time. Do not adopt the provisional 60 FPS or 5 second targets as pass lines. |
| Expected evidence | Command, sample count, observed values, hardware, and adapter revision in `tests/benchmarks/results/`. |
| Success | A third party can re-run the command and see how the number was produced. |
| Failure | A number with no command, no sample size, or no hardware description. |
| Blockers | None beyond the adapter build. |

## M0-09 — Bedrock candidate record

| | |
|---|---|
| Objective | After the Java priority path has a result, either run one small Bedrock comparison or document why no Bedrock candidate can be built. |
| Requirements | `D-002`, `O-01`, `O-11` |
| Acceptance tests | Prepares the Bedrock row of the compatibility matrix. Passes nothing by default. |
| Dependencies | `M0-02` for identity. A Bedrock fixture if a comparison is attempted. `M0-06` so Java evidence exists first. |
| Boundaries | Do not claim a Java engine covers Bedrock. Do not start a Bedrock companion. |
| Expected evidence | Evaluation update plus either a tiny comparison or a written build impossibility. |
| Success | Bedrock is explicitly evidenced or explicitly unproven. |
| Failure | Leaving Bedrock implied by silence. |
| Blockers | Helix's identity is unverified. No Bedrock fixture procedure exists. |

## M0-10 — Generation gate

| | |
|---|---|
| Objective | Recommend whether a generation approach is credible for the priority Java versions, and whether v1.0 broad parity is credible. |
| Requirements | `CORE-12`, `D-003`, roadmap M0 step 1 exit |
| Acceptance tests | None are marked passed by the recommendation. |
| Dependencies | `M0-06`, `M0-07`, `M0-08`, `M0-09`. |
| Boundaries | Do not select the production architecture, the UI framework, or the cloud schema. Do not edit approved scope. If parity is not credible, stop and ask for a release decision. |
| Expected evidence | A gate note listing candidates rejected, candidates still viable, limitations, and unresolved blockers, each with evidence paths. |
| Success | A reader can see what was measured and what remains unproven. `O-01` remains open until the user accepts a selection. |
| Failure | Marking M0, `GEN-*`, or the compatibility matrix as passed from the recommendation alone. |
| Blockers | Any missing fixture, license ban, or single-version result. |

## M0-11 — Continuous scene slice

| | |
|---|---|
| Objective | One Three.js scene that shows a height field and can move between map and 3D inspection without loading a second scene. |
| Requirements | `D-004`, `FR-MAP-01`, `FR-MAP-03`, `EX-08`, `EX-09` |
| Acceptance tests | First observations for `REN-01` and `REN-05`. `REN-03` only for the absence of a topographic mode. |
| Dependencies | `M0-10`, unless the user approves an earlier overlap. Node and pnpm are present. Chrome and Firefox are present. A height source from `M0-05`, or a grid labelled synthetic and not Minecraft-accurate. |
| Boundaries | `prototypes/render/` only. No React, Vue, Svelte, or other UI framework. No quality presets, render-distance controls, or cache-admin UI. No Minecraft textures or models (`O-04`). Solid colors are enough. |
| Expected evidence | Command, Three.js version, browser versions, and screenshots that do not show excluded data. |
| Success | The same scene supports a top-down view and a 3D inspection view, and the tree contains no topographic mode and no graphics-preset controls. |
| Failure | A separate preview page. A claim that colored blocks are Minecraft-accurate. Redistributed game assets. |
| Blockers | Edge is not installed. Safari cannot run on this host. Full `REN-08` and `REN-09` matrix coverage is impossible here. Appearance-mode manual selection versus automatic-only is unresolved; this slice uses one automatic presentation and does not invent a style picker. |

## M0-12 — Render resource behavior

| | |
|---|---|
| Objective | Check detail replacement, bounded memory across a defined session, context-loss behavior, and that visual degradation does not change analytical values. |
| Requirements | `FR-MAP-01`, `FR-MAP-06`, `D-006`, `D-007` |
| Acceptance tests | `REN-02`, `REN-04`, `REN-07`, `REN-12`. Cache eviction of projects (`REN-10`) only if a local project record exists in the prototype. |
| Dependencies | `M0-11`. `O-07` before any FPS number is treated as a release threshold. |
| Boundaries | Adaptive changes affect presentation only. Do not add user graphics settings. Define the session length in the evidence file; the specification does not define it yet. |
| Expected evidence | Frame-time sample method, memory before and after, and the analytical value that stayed constant. |
| Success | Previous geometry stays until replacement, and a recorded analytical sample is unchanged when the visual detail drops. |
| Failure | Deleting valid terrain before the next mesh arrives. Lowering reported elevation to hold a frame rate. |
| Blockers | Provisional 60 FPS / 30 FPS / 100 ms / 5 s targets cannot pass or fail a release until `O-07` names hardware, percentiles, and sample size. |

## M0-13 — Synthetic earthworks

| | |
|---|---|
| Objective | Compute cut and fill for the published 5 by 10 solid fixture at Y 64 through 68. |
| Requirements | `FR-SITE-09`, `D-013`. `O-08` must be stated, not closed. |
| Acceptance tests | `PLN-07` for the synthetic counts. `PLN-06` only if the recommendation rule is the unconstrained minimum the acceptance text already states. |
| Dependencies | Roadmap order: after `M0-12`. No engine dependency. |
| Boundaries | `prototypes/planning/` pure function. Report cut and fill separately. Do not net them. Do not apply the formula to caves, water, or trees. Document whether Y means top ground, which is the fixture's stated convention. |
| Expected evidence | Input heights, outputs for each Y, and a comparison with cut/fill 100/0, 60/10, 30/30, 10/60, 0/100. |
| Success | All five rows match, and the Y label says top-ground reference. |
| Failure | Using a first-building-block Y without the conversion the acceptance criteria requires. Closing `O-08` by code comment. |
| Blockers | If the task is asked to choose the product convention rather than label the fixture convention, stop and ask. |

## M0-14 — Planning and schematic semantics

| | |
|---|---|
| Objective | Show three narrow properties: a footprint is scored across its full area, unknown mandatory evidence is not a match, and a lowest occupied schematic layer is not the empty bounding box. Show that bridge or floating gaps are not counted as required fill. |
| Requirements | `FR-SITE-04`, `FR-SITE-05`, `FR-SCH-02`, `FR-SCH-03`, `FR-SCH-04`, `D-010`, `D-014` |
| Acceptance tests | Partial `PLN-02`, `PLN-04`, `SCH-07`, `SCH-10`. Not `SCH-11` or `SCH-14`. |
| Dependencies | `M0-13`. Hand-written synthetic data, not a world import. |
| Boundaries | No site-finder UI, no ranking percentage, no automatic placement, no terraforming preview. Do not freeze proximity or diversity radii (`O-09`). |
| Expected evidence | Fixture tables and outputs for each property. |
| Success | Each property holds on the synthetic case and unsupported inputs fail closed. |
| Failure | A center-column check reported as a full footprint. Empty schematic air counted as soil to fill. An opaque suitability percent. |
| Blockers | `O-08` if basement clearance requires a product rule beyond "flag unknown". `O-09` if the task starts tuning a ranker. |

## M0-15 — Rented-server transport proof

| | |
|---|---|
| Objective | Demonstrate a minimal authenticated exchange on a server the user already controls, or document the hosting constraint that blocks a direct connection. |
| Requirements | `FR-INT-02`, `D-017`, `D-018`, `D-026`, `EX-03`, `EX-04`, `EX-05`, `EX-11`, `O-03` |
| Acceptance tests | Preparatory observations for `INT-01`, `INT-02`, `INT-13`, `INT-16`, `SEC-08`. |
| Dependencies | Roadmap order after planning. A host the user names, or a written refusal to provide one. No new paid service. |
| Boundaries | No production companion. No central terrain relay. No chunk generation, world write, player field, or performance dashboard. Payload policy tested on the bytes, not only on a hidden button. |
| Expected evidence | Host constraint note, or a local capture of the handshake with secrets redacted, plus a payload inventory. |
| Success | Either a direct authenticated exchange that carries no excluded data, or a specific reason this hosting mode cannot do that without an unapproved relay. |
| Failure | Sending a region file through a project Cloudflare account. Logging a player position. A tunnel account created as a convenience. |
| Blockers | No authorized server. Any cost. `O-03` if the only working path is a relay. |

## M0-16 — Single-player consent sketch

| | |
|---|---|
| Objective | Document a separate consent and pairing path for single-player that does not reuse the multiplayer console assumption without a test. |
| Requirements | `FR-INT-01`, `FR-INT-02`, `O-11` |
| Acceptance tests | Preparatory for `INT-03`. |
| Dependencies | `M0-15` in roadmap order. Loader choice is a prototype note, not an approved product standard. |
| Boundaries | No Fabric, Forge, or NeoForge dependency unless the user approves that prototype and its toolchain. No device scan. No claim that a Java mod serves Bedrock. |
| Expected evidence | A short options note with license and version constraints, and no compiled mod unless separately approved. |
| Success | The single-player path is specified as optional, scoped, and unread from the disk except through the running game. |
| Failure | Building a production mod. Reading a local save as the substitute for consent. |
| Blockers | Gradle and a mod toolchain are not installed. JDK 25 may be wrong for a 1.21.11 mod toolchain that expects Java 21. |

## M0-17 — Cost, mail, and legal notes

| | |
|---|---|
| Objective | Record current official Cloudflare free-tier limits, a zero-cost mail option or its absence, and the legal questions that engineering cannot close. |
| Requirements | `D-026`, `CORE-11`, `O-04`, `O-05`, `O-06`, `O-16` |
| Acceptance tests | Preparatory for `INF-06`, `INF-08`, `SEC-15`, `SEC-18`. None can pass from notes alone. |
| Dependencies | Public terms. No account creation required for reading public docs. May run during a fixture wait. Required before `M0-18`. |
| Boundaries | Do not deploy Workers or D1. Do not send mail. Do not claim GDPR, COPPA, or EULA compliance. Historical quota figures in the architecture document are not evidence. |
| Expected evidence | Dated quotations or page references for quotas and mail pricing, plus an open question list for a qualified reviewer. |
| Success | The €0 target is either still plausible on cited current terms, or a specific cost conflict is reported for a user decision. |
| Failure | Creating the cloud project to "see the quota". Marking `SEC-15` or `SEC-18` passed. |
| Blockers | A qualified legal review is outside this engineering plan. Asset redistribution (`O-04`) blocks Minecraft-style textures, not the colored render slice. |

## M0-18 — M0 gate review

| | |
|---|---|
| Objective | Index every evidence file, list viable and rejected candidates, and state which release questions remain. |
| Requirements | Roadmap M0 exit gate. `D-028`. |
| Acceptance tests | Review only. M0 stays short of `PASS` unless every mandatory feasibility result has evidence, which this plan does not assume. |
| Dependencies | `M0-10` through `M0-17`, with gaps recorded rather than skipped silently. |
| Boundaries | Update the ledger only for tests that were run. Leave the others `NOT STARTED`. Do not overwrite the compatibility matrix with a draft wish list. A proposed launch matrix belongs in `docs/development/` until measured cells exist. |
| Expected evidence | Gate index with paths, statuses, and the decisions requested from the user. |
| Success | Unproven items are visible. No acceptance row moved without evidence. |
| Failure | M0 marked complete because the prototypes exist. A post-release item silently dropped. |
| Blockers | Any task above that stopped on approval, cost, license, or missing hardware. |

The product policies in `docs/coordination/USER_DECISIONS.md` were resolved on 2026-12-02. Items 5 and 6 below are that historical approval list, not a new request. Release gates remain in `docs/coordination/RELEASE_BLOCKERS.md`.

## Approval required before implementation

1. Authorize M0 implementation as a phase, then authorize `M0-04` specifically before any world is read.
2. Approve system installs named by `M0-03` before they happen.
3. Approve any host, tunnel, mail, or Cloudflare use before `M0-15` or `M0-17` creates one.
4. Decide release scope if `M0-06` or `M0-10` shows that priority-version parity or broad catalogue parity is not credible.
5. Decide `O-08` before any planning task treats a Y convention as the product rule rather than the fixture label.
6. Decide `O-02` before any cave, geode, or underground geometry experiment.

## Explicitly out of this plan

Production accounts, sharing, companions, automatic routing, automatic schematic placement, terraforming preview, generation history, and any feature in `SCOPE_EXCLUSIONS.md`.
