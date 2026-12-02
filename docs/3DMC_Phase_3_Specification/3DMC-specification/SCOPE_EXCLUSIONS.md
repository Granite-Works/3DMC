# 3DMC | Scope exclusions

These boundaries supersede earlier conflicting proposals. Do not implement them behind hidden flags or alternate endpoints unless the user explicitly changes scope.

| ID | Exclusion | Consequence |
|---|---|---|
| EX-01 | Ore and ancient debris locators | No generic block finder, downloadable raw underground representation or API that serves same purpose. |
| EX-02 | Hidden chests, buried treasure, loot prediction incl enchanted golden apples | No direct/indirect coordinates, contents, loot tables as finder output. Dungeon/spawner discovery remains allowed without loot. |
| EX-03 | Player tracking | No live locations, movement histories, player presence/online indicators or collection of location telemetry. |
| EX-04 | Minecraft server administration | No start/stop, remote console, bans, mod installs, backups management, chunk deletion, game configuration control or performance dashboard. Internal load throttling allowed. |
| EX-05 | Actual game-world writes | No block placement/removal, teleport commands, automatic route/build construction, or website-induced server chunk generation. Virtual previews only. |
| EX-06 | Device/world file access | No world folder imports, ZIP/mcworld/world archive imports, automatic installation detection, arbitrary filesystem access. Explicitly selected schematic files allowed, not unrestricted folder access. |
| EX-07 | Paid and tracking features | No premium tiers, ads, feature-usage analytics, device fingerprinting or automatic paid infrastructure upgrades. Minimal security/operational records only. |
| EX-08 | Separate topographic mode and contours | No dedicated topographic map/contour visualization; retain analytical elevations, slope, counts, profiles. |
| EX-09 | Manual graphics/cache administration | No render quality presets, manual render settings or individual world cache limits/cleanup controls. Camera and content-layer controls allowed. |
| EX-10 | Game/social replacement | No game client, social feed, chat, friend network, public profiles or unrelated gameplay systems. |
| EX-11 | Central bulk storage/processing | No routine central terrain generation/relay or complete world storage. No cloud schematic bytes by default; change requires approval. |
| EX-12 | Mobile initial release | Desktop only at v1.0. Mobile future scope not approved or promised. |
| EX-13 | Unauthorized data disclosure | Server seed/hidden terrain not transmitted to unauthorized browser; no client-only hiding as security. No unauthorized Minecraft assets redistributed. |

Deferred, not permanently excluded: automatic schematic placement and schematic-aware search, advanced clearance, virtual terraforming preview, automatic route optimization and detailed route earthworks, connected actual worlds, generation history and broader collaboration/modded compatibility, advanced geographic analysis where consistent with approved pillars. Detailed cave/underground visualization remains constrained and requires explicit policy resolution. Third-party mapping interoperability is a feasibility proposal, not mandatory initial feature. No new features simply because a competitor has them.

Amendment 2026-12-02: O-02 permits survival-conscious cave, ravine, geode, dungeon, spawner, ancient-city, mineshaft, stronghold, and trial-chamber discovery. EX-01 and EX-02 are unchanged. Unrestricted underground block inspection remains excluded. Until a representation is shown not to reveal excluded materials, that visualization stays unavailable. O-18 confirms schematic bytes are not hosted centrally. O-13 does not make a third-party application mandatory.
