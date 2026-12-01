# 3DMC | Technical architecture

Status: proposed implementation architecture, not validated. Three.js, Cloudflare and D1 are approved direction; specific engines, frameworks, transports and schemas require M0 evidence. Do not select a dependency on documentation alone.

## 1. System boundaries

```text
Desktop browser
  UI + Three.js renderer + camera + planning interaction
  worker pool: generation / discovery / search / schematic parsing / routing
  local project store | disposable terrain cache
       | HTTPS: auth, workspace metadata, invitations, connection authorization
Cloudflare static assets + Workers + D1
       | connection control, no routine terrain relay or permanent terrain store
Authorized companion (optional)
  scoped world read -> permitted terrain processing -> bounded encrypted delivery
  game-thread capture -> worker processing -> incremental updates
```

Browser must remain the primary generation/analysis/rendering execution environment. Central services must not become required for guest seed exploration once necessary application assets are loaded. Companion connection is optional; server data transport is distinct from control plane. No mandatory third-party mapping dependency. No full world import, no filesystem scanning, no server management interface.

## 2. Component contracts

| Module | Responsibility | Must not do |
|---|---|---|
| World registry | Edition/version/profile/dimension/engine capabilities | Assume universal support |
| Generation adapter | Biome, structures, terrain, block/vegetation prediction as available | Fabricate unsupported data |
| World data broker | Resolve actual/cache/predicted/unknown, authorization and provenance | Replace restricted areas with predictions |
| Terrain scheduler | Prioritize visible tiles, LOD transitions, workers, cancellation, bounded memory | Tie calculation accuracy to frame-rate settings |
| Renderer | Geometry, textures, overlays, camera and virtual project display | Mutate world or control permissions |
| Discovery engine | Eligible locators and user/server filters | Expose forbidden locations |
| Planning engine | Terrain classification, ranked search, cut/fill, placement and routing | Claim exact counts on insufficient data |
| Local persistence | Projects, local assets, disposable cache, migrations | Evict user projects during cache cleanup |
| Cloud API | Accounts, metadata, membership, invitations, scoped connections | Store world files or routine terrain |
| Companion | Read authorized generated game data and process incremental tiles | Generate chunks, collect player locations, mutate world |

Use versioned, typed contracts. Proposed contracts below are conceptual, not final API names. All world reads require world identity, dimension, profile fingerprint and source policy context. Seed integer values must survive JSON/JS precision constraints (e.g. decimal string; exact signed integer within edition rules). Block coordinates are signed integers; chunk conversions use floor division, including negatives. Define coordinate origin, surface-height convention and inclusive/exclusive bounds in M0 tests.

```text
WorldRef: id, edition, version, dimension, generationProfileFingerprint
Capability: feature, status(exact|approximate|unsupported|untested), reason, evidenceId
TerrainRequest: world, bounds, requestedDetail, revision, authorizationScope
TerrainResult: data, source(actual|cachedActual|prediction|unknown), precision,
               revision, generatedAt, policyVersion, completeness, reason
SearchRequest: world, filters, footprint, scope, requestRevision
Candidate: coordinates, orientation, evidence, measurements, rankReasons, coverage
Placement: schematicFingerprint, origin, referenceY, transform, worldId, revision
WorkspaceRecord: id, owner, role, visibility, revision, updatedAt, metadata
```

## 3. Generation architecture and feasibility

Use interchangeable adapters rather than a single monolithic engine. Evaluate the following candidates from prior research; repository availability, licenses, buildability, version support and claims must be checked against current source at M0. Candidate inclusion is not a dependency commitment.

| Candidate | Intended role to investigate |
|---|---|
| Cubiomes or relevant Xpple fork | Fast Java biome/structure mapping, possible WebAssembly compilation |
| Chunker-worldgen (Rust candidate from Phase 2A) | Detailed Java generation; verify identity, scope, browser viability |
| Deepslate | JavaScript generation or rendering support/fallback where validated |
| Helix (Bedrock candidate from Phase 2A) | Bedrock generation; verify exact project, accuracy and license |
| Datapack/profile parser | Declarative supported generation configuration; no arbitrary code execution |
| Native optional companion | Existing actual modded terrain, not arbitrary future terrain prediction |

M0 select the smallest viable combination after independent reference-world comparison, throughput, memory, Wasm/JS interop, startup/download size, licensing and maintenance review. A library that locates potential structure starts does not automatically validate actual placement. Engine output must support provenance and feature-level limitations. Unsupported profiles fail closed; do not generate plausible but false geometry under an exact label. Validate version mapping and dimensions before publishing. No external API dependency for routine generation unless explicitly reconsidered.

## 4. Rendering and resource management

Three.js with WebGL 2 baseline; WebGPU evaluation only, no mandatory dependence. Verify native Safari and representative GPUs. Use one scene and camera-state machine. Terrain quadtree/tile hierarchy or chunk-region LOD is a proposed approach: coarse biome map, relief, surface color, increasing geometry, close block detail. Six levels were originally suggested; actual count/thresholds are engineering parameters. Cross-level seams need tests; retain previous valid geometry until replacement, cancel obsolete requests and release GPU resources. Consider instancing, merged/greedy meshes, texture atlases and frustum culling only when measured. Camera thresholds independent from LOD; analytics query at required precision irrespective of render fidelity.

Use workers for heavy generation, decoding, search and file parsing where feasible. Batch messaging/transfer buffers; cap concurrency and cache memory, avoid main-thread stalls, stale result races and unbounded queues. Adaptive quality only visual; use frame timing and workload, hysteresis to avoid oscillations, graceful degradation. No user preset/control system. Handle WebGL context loss, DPI changes, resizing, long sessions and low storage. Cache keys include world/profile/engine revision, detail, source and permissions; protect private cache isolation. Cache automatically expires/evicts older terrain, repairs corrupt entries, and respects available storage; never evict project data as routine cache cleanup. Browser persistence is not guaranteed after user/browser clearing.

## 5. Planning methods (proposed)

- Terrain descriptors: multi-scale elevation differences, slope, curvature/relative relief, water connectedness and neighborhood context; tune from labelled fixtures, not arbitrary universal cutoffs.
- Site search: coarse filter region, evaluate full footprint, detailed refinement, strict constraints then ranking; spatial diversity/dedup; record coverage and unknown conditions. Use spatial indices, integral/rolling window statistics and worker scheduling if measured useful. Candidate results invalidated on affected profile/terrain revisions. Partial results distinguish best found so far.
- Earthworks: for a solid height column with top occupied surface H and desired top-ground reference Y, cut=max(0,H−Y), fill=max(0,Y−H); sum over footprint. For a first-building-block reference use ground Y−1. Decide and document UI convention before shipping. Actual volumetric analysis counts relevant cells and avoids double-counting; fluid, vegetation, voids and unknowns reported separately. An unconstrained median minimizes unweighted total cut+fill in the idealized solid model; constraints/weights may change recommendation. Do not treat unsupported underground data as air.
- Scenic checks: terrain-based sampled sightlines to representative targets, finite bounds, explicit approximate status and vegetation limitations. No general advanced viewshed system in v1.0.
- Schematic parsing: format-specific NBT/region/palette decoders, exact transforms including directional state remapping, bounded decompression and dimensions; lowest occupied reference; use explicit air/clearance semantics or uncertainty. Schematic parsing only after explicit user selection. Local bytes remain local; metadata can sync.
- Routing: manual polyline with explicit Minecraft block geometry conventions; later graph/A*/least-cost path over terrain with type-specific allowed transitions, constraints and bounded search. Separate planned surface from natural elevation. Test railway steps and turns. Pathfinding cost units and tradeoffs transparent, no arbitrary route quality percentage.

## 6. Companion and transport

Prototype server-side loader integrations separately from optional single-player integration. Initial loader/version selection is not approved; Fabric is a reasonable prototype candidate but must be verified against target versions. Do not conflate Java mod support with Bedrock companion support. Native Bedrock actual-world integration needs separate feasibility assessment; seed-only compatibility remains separate.

Capture only data required for permitted map functionality. Main game thread accesses game state safely according to actual APIs; worker tasks handle CPU-intensive meshing/compression; avoid unsafe concurrent world reads. Use saved region data for unloaded chunks where safe, consistent snapshots, versioned updates and bounded queues; never invoke APIs that load/generate chunks as a side effect of viewing. Detect block/chunk changes and batch, include neighbor invalidation where geometry crosses borders, recover missing updates using revisions, maintain reconnect/backoff. TPS/MSPT-aware automatic throttling and priority to gameplay; no monitoring dashboard or player tracking.

Secure transport is an M0 blocker. Compare direct HTTPS endpoint (host port, TLS, DNS and CORS), supported outbound tunnel (host permissions, production configuration and service terms), and peer-to-peer or bounded relay only if cost and compatibility can be demonstrated. Do not use temporary tunnels as guaranteed production infrastructure. Authenticate both sides, scoped short-lived grants, one-time console challenge, replay protection, rotation/revocation, server-side area/feature authorization before extraction/delivery. Single-player uses explicit in-game consent and equivalent pairing; exact method open. No user credentials or arbitrary remote command execution. A server may be unsupported if secure access cannot be established; do not silently relay bulk terrain through our Cloudflare account.

Privacy threat: raw blocks, hidden seed, unfiltered meshes, search results and cached payloads can defeat disabled UI layers. Send only authorized safe representations; do not deliver ore/chest/loot or sensitive unrestricted underground voxels. Seed-hidden client cannot independently predict using the hidden seed; server-side permitted prediction is conditional and must not trigger gameplay chunk generation. Surface geometry or derived permitted analytics can be transferred instead of raw blocks. If a capability cannot be delivered without violating policy, disable it. Exact private underground/basement analysis may be constrained by this. Cached data cannot be remotely erased once downloaded; expiry is best effort, future access revoked server-side.

## 7. Cloud infrastructure

Cloudflare Workers Static Assets, Workers and D1 are the approved direction. Proposed: established auth library (Better Auth candidate) + standard OAuth/OIDC flows, email/password with secure password hashing in runtime, verified email and recovery, Turnstile/rate limits. Confirm library/runtime crypto compatibility, OAuth provider terms, mail delivery cost and child registration requirements. No password plaintext, secrets in repository, access tokens in query strings or broadly scoped sessions. Use secure session cookies, CSRF defenses, PKCE/state where applicable, backend role checks, input bounds and migration discipline.

Proposed D1 entities: users, linked identities, sessions, verification/recovery records, workspaces, world references, membership/invites, markers/notes, projects, schematic placement metadata, routes, preferences, server connections, policy versions, change revisions and minimal security records. Never store bulk terrain or world/schematic bytes by default. Per-user workspace metadata and permission policy, indexed queries, bounded batches, optimistic concurrency/explicit conflicts, idempotency, local offline outbox, export/deletion and retention. Keep credentials and server pairing secret separate from world metadata. Data minimization; no feature analytics or advertising/fingerprinting.

Prior Phase 2E planning figures: 100k Worker requests/day/account, 5M D1 rows read/day, 100k rows written/day, 5 GB aggregate free storage, 500 MB/database, 7-day recovery; static asset requests described as unlimited. These are historical discussion figures, not freshly verified entitlements. Recheck current official quotas and terms before deployment; account-wide contention with other projects and provider mail/transport costs are material. Model backend load including invites/auth/abuse, enforce application caps, avoid automatic paid plan changes, degrade cloud gracefully. Do not promise zero cost until proven; domain registration optional. Guest project persistence is local; cached assets/offline behavior needs separate browser verification.

## 8. Licenses, security and operations

Maintain dependency inventory/SPDX identifiers, notices, provenance and reproducible builds. Verify Minecraft usage guidelines/EULA, rights for asset redistribution, texture/model acquisition and libraries before shipping any game-derived assets. Do not distribute unauthorized game files or depend on scanning installations. Use independently created substitutes if legally necessary, clearly label visual differences. Working name 3DMC subject to change and branding clearance. Assess GDPR, COPPA and applicable jurisdiction/age rules with qualified review before accounts/public sharing; do not assume parental consent rules are uniform. No public release with unresolved legal blockers.

Use CI, typechecking, lint, unit/integration/browser tests, reproducible fixture manifests, dependency/security scans, backups/recovery drills and deployment rollback. Operational diagnostics for faults/security/quota control only, not behavioral analytics. Separate development/staging/production credentials and databases; no production writes during local tests. Exact stack beyond approved direction (UI framework, language, package tooling, repo layout, loader) is proposed at M0 with rationale. Document ADRs and preserve approved product scope.
