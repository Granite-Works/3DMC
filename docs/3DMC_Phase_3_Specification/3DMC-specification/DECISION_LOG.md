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

## Change record template

Decision ID / date / status (proposed, approved, rejected, superseded) / original requirement / revised requirement / reason / impacted test IDs / scope and cost impact / approver / evidence. Preserve prior entry and link replacement. No retroactive deletion of contrary evidence.
