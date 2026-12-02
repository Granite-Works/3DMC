# 3DMC | Decision log

Baseline reconstructed from available project conversation. Explicit user approvals and later corrections take precedence. No dates invented for decisions where exact timing is unavailable. Proposed details are not user approval. Future changes require ID, date, old/new decision, rationale, impacted requirements/tests/milestones and approver.

## Approved decisions

| ID | Topic | Decision / rationale |
|---|---|---|
| D-001 | Product | Free browser exploration/discovery/analysis/planning/collaboration; survival-conscious, not game or admin tool. |
| D-002 | Compatibility | Broad Java and Bedrock/version support; 1.21.11 and 26.3 validation priorities from qualitative survey, not exclusive scope. |
| D-003 | Delivery | M0–M5 phased release; full agreed scope tracked even if not yet released; no silent deferral. |
| D-004 | Rendering | Three.js continuous scene, progressive terrain detail, independent camera thresholds, locked 2D/3D, same-map cinematic inspection, click interrupt. |
| D-005 | Appearance | Automatic biome/surface/Minecraft appearance; remove dedicated topographic map and contour visualization; retain analytical elevation. |
| D-006 | Graphics | One balanced adaptive configuration; remove manual settings and presets. Camera preferences retained. |
| D-007 | Cache | Fully automatic terrain cache management; protect saved projects. |
| D-008 | Device | Desktop launch, responsive desktop and mixed DPI; mobile not initial scope. |
| D-009 | Discovery | Broad permitted catalogue (FR-DISC), configurable per user within server policy; permanent ore/ancient debris, buried treasure, hidden chest and loot exclusions; dungeon/spawner allowed. |
| D-010 | Site search | Best-fit terrain, optional hard/soft/avoid criteria, measurable ranking, continuous viewport search with fixed-area options; same-map candidate inspection. |
| D-011 | Filter UX | Hybrid biome selector, aliases/groups/multi-select, hybrid proximity control, version/dimension dynamic categories. |
| D-012 | Scenic | Basic automatic terrain obstruction checks; no advanced dedicated visibility system at launch. |
| D-013 | Foundation | Automatic elevation recommendation and exact manual override, recalculate cut/fill and save. |
| D-014 | Schematic | Lowest occupied layer reference, manual XYZ, rotation/mirroring, automatic suggestions too; basement positioning supported; do not treat all air as required fill. |
| D-015 | Routing | Both manual and automatic planning; separate linked tool, manual first, auto later. |
| D-016 | Preview | Optional before/after virtual terraforming visualization; provisionally post-release. |
| D-017 | Actual integration | Optional server and single-player companions, read-only, no website-induced generation, incremental synchronization, actual overrides predicted. |
| D-018 | Authorization | Multiplayer short-lived single-use console pairing; no hosting credentials; server controls geographic access; automatic game-load-aware throttling. |
| D-019 | Generation history | Optional top-down chunk selection/history overlay, manually assign version/profile metadata, preserve unknowns, restore camera. |
| D-020 | Offline | Authorized cached server terrain with offline indicator; revocation/expiry constraints. |
| D-021 | Sharing | Private default, invitation-only or public; permissions website-only. |
| D-022 | Player tracking | Explicitly excluded; no player positions, movement, presence. |
| D-023 | Files | No direct device/world folder access, auto-detection or manual world archive imports; optional companion retained. Explicit schematic imports retained. |
| D-024 | Authentication | Both email/username/password with verification/recovery and Google/Microsoft/Discord; guest core access; younger users must be accommodated lawfully. |
| D-025 | Analytics | No feature usage analytics, ad tracking or fingerprinting. |
| D-026 | Infrastructure | Cloudflare direction, D1 metadata, local/browser or connected-server terrain, no routine central bulk storage/processing, €0/month target and no automatic paid upgrades. |
| D-027 | Identity | Working name 3DMC, subject to change; independent branding. |
| D-028 | Validation | Phase 2F defines criteria and evidence ledger; numerical targets provisional; no code or tests yet; no new functionality. |

## Superseded proposals

| Earlier proposal | Final rule |
|---|---|
| Topographic appearance / contours | Removed (D-005). |
| Manual graphics presets and settings | Removed (D-006). |
| User cache limits and individual clear controls | Removed (D-007). |
| Limited mobile exploration at launch | Desktop-only (D-008). |
| Local world folder or ZIP/mcworld imports | Removed (D-023). |
| Live player markers as opt-in | Excluded (D-022). |
| Defer single-player companion entirely | Optional single-player companion retained (D-017), exact timing not earlier than live expansion unless approved. |
| Social-only registration | Both methods (D-024). |
| Analytics as optional choice | None (D-025). |

## Open decisions and feasibility gates

These are not requests for immediate user decisions unless blocking the current work. Validate first where possible; bring genuine product tradeoffs to user. Owners are roles, not assigned individuals.

| ID | Open issue | Resolution evidence / gate |
|---|---|---|
| O-01 | Generation engine selection and broad release support | M0 engine compilation, reference-world accuracy, license and resource results; explicit approved launch compatibility matrix. |
| O-02 | Detailed cave/underground visualization vs permanent survival exclusions | Before implementing affected tools: threat model and explicit policy; no raw sensitive underground blocks. Clarify exact cave/geode/spawner coverage. |
| O-03 | Secure terrain transport on ordinary rented servers | M0 working proof, TLS/auth, hosting permissions, cost and bandwidth; no bulk central relay by default. |
| O-04 | Minecraft textures/models and generation assets | Before distribution: licensing review and valid acquisition/substitute strategy without device scan. |
| O-05 | Younger-user registration and legal compliance | Before account launch: qualified GDPR/COPPA/applicable jurisdiction review, consent/age handling, minimal data. No claim that all children may register without consent. |
| O-06 | Email verification/recovery and provider quotas | M0 current terms, actual mail delivery, usage/cost and abuse model; maintain €0 target or request revised decision. |
| O-07 | Test hardware/workload and performance thresholds | M0 measured baseline; finalize frame timing, initial map and tick/sync targets, sample sizes and tolerances. |
| O-08 | Exact foundation Y convention, schematic pivot and air semantics | M0 fixtures and explicit UX labels; top-ground vs first placement block, unknown interior clearance handling. |
| O-09 | Ranking/terrain classification/proximity metrics | M0/M2 calibration with labelled fixtures and user tasks; meaningful metrics not opaque scores. |
| O-10 | Backend/workspace collaboration release timing | Initial personal metadata sync v1.0; full collaboration/live M4 proposed. Confirm whether any share/invite functionality required earlier. |
| O-11 | Companion loader/version and Bedrock actual support | M0 prototype selection; no claim Java mod works for Bedrock. Single-player consent/pairing specifics. |
| O-12 | Offline authorization and local storage limitations | Threat model, grant duration/revocation, stale indicators, browser eviction; no remote deletion guarantee. |
| O-13 | Third-party mapping interoperability | Post-core candidate investigation; verify formats, licenses and data/permission constraints; not approved mandatory launch features. |
| O-14 | Final name, logo, domain and branding | Before public launch; 3DMC working name only. |
| O-15 | Earlier appearance extras (fog, lighting, shadows, water transparency, day/night) | Do not implement as manual graphics settings; assess only if meaningful content controls and obtain approval. |
| O-16 | Quotas, project export formats, retention and conflict UX | M0/M2 cost and recovery tests, legal review, no silent work deletion. |
| O-17 | Exact rollout of generation history, auto preview, secondary schematic formats, advanced geographical analysis | M4/M5 proposed; user-approved scope remains, final milestone placement after feasibility. |
| O-18 | Explicitly selected local schematic persistence and shared bytes | Default local only, metadata sync, missing-file handling. No cloud storage without approval. |
| O-19 | Seed secrecy vs seed-only public tool | Cannot prevent independent external seed tools or inference; promise only no unauthorized transmission through 3DMC; test policy enforcement. |

## Amendment 2026-12-02 — user resolutions

The open-decision table above is the baseline. This amendment does not delete it. The user resolved the product policies below on 2026-12-02. A resolved policy is not a closed technical, legal, or validation gate. `O-01` through `O-19` are not closed as a group.

| ID | Product policy | Gate that stays open |
|---|---|---|
| O-01 | Use one or more engines only where measured accuracy, browser suitability, maintenance, and licensing support the claim. Broad Java and Bedrock compatibility remains the objective. | No engine is selected. Quart-cell biomes, density height, water, vegetation, and structure placement are separate operations. GEN-02 and GEN-04 remain failed. Feature support stays unpublished except where the ledger has evidence. |
| O-02 | Survival-conscious discovery and visualization is permitted for caves, ravines, geodes, dungeons, spawners, ancient cities, mineshafts, strongholds, and trial chambers. | Unrestricted underground block inspection stays prohibited. EX-01 and EX-02 stay in force. No safe visualization is implemented, so the unsafe view stays unavailable. |
| O-03 | Ordinary rented servers need encrypted, authenticated, server-controlled, read-only terrain access, without routine centralized bulk processing. | No transport has been validated. |
| O-04 | Released software uses assets with established distribution rights. Restricted assets and derivatives that retain restricted content stay out. Personal Minecraft installations are not an asset source. | Rights to the current SVG inventory are not established. That blocks distribution of those files, not unrelated development. |
| O-05 | Guests keep the approved core. Registration may later use email and the approved federated options, with minimal data, deletion, and export. | Registration stays unavailable until a qualified legal review. Children are not assumed to be eligible. |
| O-06 | The operating target remains €0 per month. Quota exhaustion degrades the paid-capable path. Guest use continues. No automatic paid upgrade. | No mail provider is selected and no service agreement is accepted. |
| O-07 | Analytical accuracy stays independent of adaptive graphics quality. | Hardware profiles, browser coverage, workloads, thresholds, and budgets are not yet measured. |
| O-08 | The user-facing foundation elevation is the first placement block. Supporting ground is one block below and is labelled separately. The default schematic reference is the lowest occupied layer. Manual XYZ, rotation, mirroring, and basement placement stay available. Air is not automatic excavation or fill. Unknown clearance stays unknown. | The arithmetic fixture is separate from an interface that offers manual placement. PLN-07 stays open until that interface is tested. |
| O-09 | Ranking uses measurable terrain, suitability, proximity, and scenic values. Hard requirements and exclusions are not softened. Results stay interpretable, without a fabricated confidence percentage. | The metrics are not calibrated against construction tasks. |
| O-10 | M2 is local projects. M3 may add optional accounts and private metadata sync. M4 adds invitation sharing, public sharing, collaborative editing, and companion integration. Private is the default. Roles are owner, editor, and viewer. | Sharing is not built. |
| O-11 | Java and Bedrock companions are chosen separately by feasibility tests. Single-player consent, multiplayer authorization, and read-only operation stay required. | No loader or pairing mechanism is selected. |
| O-12 | Authorization expires conservatively. Stale data, reconnect validation, and cache invalidation are required. Previously downloaded information is not described as remotely erasable. Restricted data is not replaced by a prediction. | No expiry duration has been validated. |
| O-13 | Third-party mapping, waypoint, and placement exchange may be evaluated after the core works. No external application is mandatory. Installed applications are not opened automatically. | No format is approved. |
| O-14 | The working name remains 3DMC. A provisional original mark may follow the approved visual direction. No domain purchase or public branding commitment is authorized. | Final name and trademark suitability wait for a public release check. |
| O-15 | All six approved themes stay available without an account. Living Atlas V2 is the default light theme. Creative Explorer V1 is the default dark theme. Map appearance, camera preferences, layer visibility, and layer opacity stay in scope. Day and night controls wait. Manual graphics quality, lighting, fog, shadows, render distance, and cache controls stay excluded. Rendering adapts automatically. | Layer opacity is not yet in the shell. |
| O-16 | Saved projects are protected from disposable terrain caches. Exports are versioned and must omit restricted connected-world data, credentials, unauthorized seeds, world archives, and schematic bytes unless a specification clause permits them. Autosave, recovery, and conflict handling must not silently discard work. Retention stores as little as the legal rule allows. | Quotas, the export format, and the retention period are not measured or legally reviewed. |
| O-17 | The approved scope stays. M2–M3 covers manual schematic placement, basic collision, manual infrastructure, and the approved exploration and planning tools. M4 covers companion integration, generation history, hybrid worlds, and sharing. M5 covers automatic routing and placement, geometry-aware siting, terraforming preview, advanced geography, secondary schematic formats, and further version expansion. | Later milestones are not started. Nothing in this allocation is cancelled. |
| O-18 | Selected schematic files stay on the device. Sync may carry placement metadata and an identity, not the bytes. A missing file is a missing-file state and can be reselected and checked. There is no central schematic host. | The identity check is not implemented. |
| O-19 | The server controls seed and terrain disclosure. A hidden seed is not sent to an unauthorized client, including through an API, cache, export, diagnostic, or substitute. Independent external inference is not promised against. | Enforcement tests are not complete. |

Approver: the user, 2026-12-02. Evidence for the generation rows remains `tests/evidence/GEN-02/`. No acceptance row changes because of this amendment.

## Change record template

Decision ID / date / status (proposed, approved, rejected, superseded) / original requirement / revised requirement / reason / impacted test IDs / scope and cost impact / approver / evidence. Preserve prior entry and link replacement. No retroactive deletion of contrary evidence.
