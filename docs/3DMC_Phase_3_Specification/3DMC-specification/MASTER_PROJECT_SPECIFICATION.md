# 3DMC | Master project specification

Revision 0.1 · Phase 3 baseline · 1 December 2026 · Working name: 3DMC

## 1. Purpose and authority

3DMC is a free, desktop-browser Minecraft world exploration, discovery, geographical analysis and construction planning platform. It combines seed-based maps, continuous 2D-to-3D visualization, intelligent construction-site discovery, schematic placement, infrastructure planning and optional shared workspaces and actual-world companion connections. The objective is to help players make informed survival-conscious planning decisions before traveling or building in Minecraft. It is not a game client, server management panel, player tracker or comprehensive cheat tool.

This package consolidates the Phase 1 and Phase 2 conversation requirements available at the time of writing. Explicit user decisions take precedence over earlier proposals; later decisions supersede earlier conflicting text. No implementation or feasibility test has passed merely because it appears here. This is a draft baseline for review, not a claim that every earlier conversation or external source has been independently audited. Numerical targets, architecture choices and rollout details not expressly approved are marked proposed. Unresolved decisions remain open in DECISION_LOG.md. Do not silently turn a proposal into a binding requirement or change approved release scope.

## 2. Product principles

| ID | Binding principle |
|---|---|
| CORE-01 | Free core use; no premium tier, ads or feature-usage tracking. |
| CORE-02 | Guest access to core seed exploration and planning without registration; optional accounts for cloud features. |
| CORE-03 | Accuracy before visual fidelity; represent uncertainty and unavailable information honestly. |
| CORE-04 | One continuous interactive map, with optional planning panels; no separate candidate-preview scene or modal. |
| CORE-05 | Automate graphics performance and terrain-cache management; expose user goals, not engineering controls. |
| CORE-06 | Never access arbitrary device files or detect Minecraft installations. Explicit schematic selection is allowed; world archive and folder imports are excluded. |
| CORE-07 | Actual-world integration is optional, authorized and read-only; never generate live-server chunks through website exploration. |
| CORE-08 | Do not expose permanently excluded discovery information through any alternate interface or data delivery path. |
| CORE-09 | Private by default; server policies cap member-visible information. |
| CORE-10 | Desktop browsers only for initial release; support variable window sizes, ultrawide and mixed DPI. |
| CORE-11 | No unapproved paid infrastructure upgrades; cloud degradation must not disable independent local exploration. |
| CORE-12 | Feature-level compatibility and staged delivery; do not claim broad support without evidence. |

## 3. Audience and product pillars

Players across age groups, solo and multiplayer, vanilla and modified worlds, builders and explorers. User research was qualitative, not a statistically representative study. It indicated frequent use of Java 1.21.11 and 26.3, reliance on Chunkbase, manual exploration, unsuitable build sites, route planning after construction, schematic/creative-world preparation, seed inaccuracies and datapack interest. Construction planning, 3D mapping and modded structure locations were especially requested. The user considers the discovery research stage complete; competitor benchmarks are not yet executed.

Five pillars: Explore (world visualization); Discover (biomes, structures and geography); Analyze (terrain and site suitability); Plan (buildings and infrastructure); Collaborate (shared geographic information and projects). Any new feature must explicitly serve one of these pillars and receive scope approval. Public sharing is not a social network.

## 4. Approved functional baseline

- Select seed, edition, version, dimension and generation profile. Support broad Java and Bedrock compatibility over time; popular versions are validation priorities rather than permanent boundaries. Expose feature-level exact/approximate/unsupported states. Signed seeds and version-specific semantics must not lose precision.
- Smooth continuous map with terrain detail varying by zoom, viewport and hardware. Automatic appearance from biome colors through natural surface to detailed Minecraft view. Map, orbit, free flight, ground inspection and cinematic inspection; locked 2D/3D modes and configurable camera transition thresholds/angles. Visual and analytical detail are distinct.
- Discovery targets are listed in FUNCTIONAL_REQUIREMENTS.md, including the permanent survival-conscious exclusions. Version/dimension filters and per-user toggles within server policy limits. A prediction must not be presented as a verified actual object.
- Construction site search: optional terrain, biome, geography, structure, scenic and footprint preferences; strict must/avoid requirements; explainable best-fit rankings and distinct alternative sites; continuous viewport search with fixed-area alternatives, cancellation, progress and coverage. Results remain accessible during camera inspection.
- Terrain analysis: elevation, slope, elevation variation, footprint feasibility, basic scenic obstruction, excavation/fill, water, vegetation and structures where supported. No dedicated topographic map or contour visualization. Automatically recommend foundation Y and allow explicit override with recalculated counts; save selected location and height.
- Schematic planning: explicit file selection, supported formats, actual block geometry, precise integer X/Y/Z, 90-degree rotation, mirroring, lowest occupied layer as default Y reference, manual positioning and eventual automatic placement. Do not assume all empty space needs filling. Basement clearance and other intent-dependent calculations must communicate uncertainty. Optional before/after virtual terraforming preview eventually.
- Infrastructure: linked endpoints and saved routes, manual editing, waypoints, distance and elevation profiles; eventual automatic terrain-aware alternatives and construction estimates. No automatic construction or changes to Minecraft.
- Accounts: guest and email/password plus Google, Microsoft and Discord; username, verification, recovery; age-appropriate legal compliance; cloud metadata sync and collaboration. Private/invitation/public world sharing; owner/editor/viewer permissions are website-only.
- Actual worlds: optional single-player and multiplayer companion integrations, existing terrain and modifications, incremental sync, authorized cached offline access, hybrid actual/predicted map, generation-history overlay, modded data/fallbacks. No imports of world folders or archives. No player tracking.

## 5. Delivery scope and milestones

Full product scope is the union of approved requirements, not a promise to ship everything in v1.0. Stage capabilities behind release gates; an experimental flag is not an excuse to ship an insecure or unfinished feature. Companion feasibility is assessed early even though public companion integration is post-release. See DEVELOPMENT_ROADMAP.md for sequencing and dependency gates.

| Milestone | Outcome |
|---|---|
| M0 | Feasibility prototypes; resolve engine accuracy, rendering, companion transport, licensing and free-service constraints. |
| M1 | Seed generation, discovery foundation and continuous map/navigation alpha. |
| M2 | Discovery, construction, manual planning and workspace beta. |
| M3 | v1.0 validated public launch: approved discovery, site finder, schematic manual placement/basic collisions, manual routes, accounts and metadata, validated profiles. |
| M4 | Live world/companion integration, hybrid terrain, sharing/collaboration expansion. |
| M5 | Advanced optimization, routing, schematic-aware discovery, terraforming preview, generation history and broader compatibility. |

Latest decisions override earlier launch plans: no local Minecraft world imports, no manual graphics presets, no topographic mode, no player tracking. Exact allocation of sharing capabilities and historical chunk overlays within M4/M5 remains a proposed schedule. Broad discovery parity is a release objective subject to explicitly approved per-feature support; unsupported accuracy cannot be hidden behind a green status.

## 6. Document hierarchy and working rules

This file provides scope; FUNCTIONAL_REQUIREMENTS.md defines behaviour; UX_UI_REQUIREMENTS.md defines interactions; TECHNICAL_ARCHITECTURE.md proposes implementation; ACCEPTANCE_CRITERIA.md defines evidence; DEVELOPMENT_ROADMAP.md defines sequence; COMPATIBILITY_MATRIX.md records feature coverage; COMPLETION_LEDGER.md tracks actual results; SCOPE_EXCLUSIONS.md is a hard boundary; DECISION_LOG.md records approvals, supersessions and open decisions. If binding documents conflict, stop the affected work and document the discrepancy. Do not assume a technical choice overrides product intent.

## 7. Release gates

M0 is not complete. No code, benchmark or prototype is evidenced in this package. Major open risks: reproducible seed terrain and structures across editions/versions; legal asset and engine redistribution; secure companion transport on rented servers without routine central terrain relay; protection against indirect disclosure of excluded underground information; local guest persistence and permission expiry; age-appropriate accounts and zero-cost verification/recovery; measured performance and cloud limits. No public launch before applicable legal, security, accuracy and cost gates pass. Release-blocking defects cannot be silently deferred.
