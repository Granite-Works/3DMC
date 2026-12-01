# 3DMC | UX and UI requirements

Product behavior is binding where explicitly approved. Layout below is conceptual, not final visual design. No new visual identity is approved.

## UX-01 | Primary experience

The map is the main workspace. Use collapsible/contextual panels for discovery, site search, project and route controls, with a persistent world context (edition/version/dimension/profile), search status and data provenance when relevant. Do not obscure the map with excessive controls. One map scene for all modes; no modal candidate preview. Desktop browser, resizing, ultrawide and mixed DPI; keyboard accessible controls, clear focus, text labels/units and readable contrast. Do not rely on color alone for uncertainty or collision states. Accessibility implementation details need validation.

## UX-02 | First visit

Guest can enter seed, select edition/version/dimension/profile and explore without login. Clearly explain support limitations before presenting results. Do not request device access, location, Minecraft account credentials or permission to scan files. Optional sign-in unobtrusive; no monetization prompts. World archive import absent. Companion connection separate explicit flow.

## UX-03 | Navigation and appearance

| Mode | User action/behavior |
|---|---|
| Map | Pan and zoom top-down; locked 2D available |
| Orbit | Rotate around target; zoom and adjust angle |
| Free flight | Navigate freely in same scene; controls documented and keyboard accessibility validated |
| Ground inspection | Click-drag to look, wheel moves forward/back; allow exit without losing site |
| Cinematic | Approach selected site, slow orbit; any map click interrupts immediately |

Automatic appearance transitions biome colors -> natural surface -> Minecraft-style detail. Locked 3D option; adjustable zoom/tilt transition thresholds separate from automatic visual LOD. Restore camera when leaving temporary overlays. Earlier suggestions 2–5 seconds approach, ~45 seconds orbit revolution are provisional UX tuning, not binding. Reduced-motion alternative recommended, preserve target and controls. No dedicated topographic map/contours, no graphics presets, no manual rendering settings, no cache controls. Layer toggles and opacity for discovery/overlays are map content controls, not graphics settings. Elevation values, measurements and route profiles remain useful.

## UX-04 | Discovery

Search/filter by relevant feature name and category; individual layer toggles, icons/legend, coordinates and details. Disable unavailable dimension/version options with reason. Distinguish exact, approximate, unsupported and actual/cached/predicted status; not a single misleading overall support badge. Show uncertainty for potential structure positions. Restricted features never appear, not merely disabled toggles; connected server caps available choices. No ore/loot/buried treasure/hidden chest search.

## UX-05 | Site search

1. User chooses a desired terrain or optional filters; simple request needs minimal controls. Advanced options progressively disclosed, not mandatory questionnaire.
2. Biome selector combines searchable dropdown and expanded multi-select/group panel with icons/colors and natural aliases (e.g. snowy Christmas trees -> appropriate snowy biomes). Geography/structure lists grouped and dimension-aware. Mark preferences must-have, nice-to-have, avoid. Proximity control combines blocks-based numeric entry with slider/presets or descriptive labels; show exact range meaning and feedback.
3. Set footprint (e.g. 22 × 18), optional orientation, viewport/fixed-radius/boundary search. Clarify units and selection boundaries. Start search; show partial matches, coverage and pause/cancel. Panning in viewport mode extends coverage; fixed modes remain fixed. Parameter changes visibly refresh relevant results.
4. Display geographically distinct candidates with concise reasons and meaningful measures, no unexplained percentage. If no match, state criteria were not satisfied and let user change filters. Unknown data not silently interpreted as match. Keep results visible during selection/cinematic approach; clicking map interrupts.
5. Candidate inspection shows dimensions, coordinate, ground variation, recommended Y, excavation/filling, water, tree/structure interference, distances/scenic evidence and source/precision where supported. Save as project. Enter exact desired foundation Y, recalculate counts, restore recommendation; retain override across visits. Invalid/out-of-world Y rejected with clear explanation. Never imply estimate is exact.

## UX-06 | Schematic placement

Explicitly select supported schematic file; explain local processing and size/format limits. Show loading progress and parse failures. Place in same scene, overlay identifiable from actual world. Exact integer X/Y/Z inputs plus drag, rotate 90 degrees, mirror, reset. Clearly state reference is lowest occupied layer, show origin/placement convention; show ground-floor alignment when inferable/explicitly known, not guessed. Moving/rotating updates collision and preparation counts. Separate overlapping terrain, vegetation, water, potential unsupported areas and unknown clearance by color and labels. Do not require all empty space to be filled; basement case must not flatten entire site. Optional later automatic suggestions retain manual control. Optional later before/after virtual terrain preview must be reversible and clearly labelled simulation. Missing local schematic bytes on another device: show saved transform, prompt explicit reselect, no fictitious preview.

## UX-07 | Infrastructure

Separate route tool but same map/workspace. Choose endpoints (coordinates or linked projects), intermediate points, edit path, inspect distance and natural/planned elevation profile, save. Moving linked site flags route update, does not discard manually edited path without confirmation. Later offer automatic type-aware routes and meaningful alternatives; preserve manual edits, report infeasible constraints. Construction estimates separate excavation/support/fluid and uncertainty. No game controls or build execution.

## UX-08 | Companion and actual data

Optional explicit install/pair flow; multiplayer one-time console code, no hosting credentials; single-player consent flow pending prototype. Show connected/disconnected/sync delayed status, not game performance dashboard. Offline shows authorized cached terrain, timestamp/staleness and gaps, subject to private access policy. Source overlay optional; same landscape continuity where possible, boundary discrepancies identified. Unknown/hidden areas not replaced with predictions. Generation-history overlay opt-in with temporary top-down selection and restore camera; metadata assignment only. No player tracking or presence indicators. No world files, archives or automatic local scan.

## UX-09 | Workspaces and identity

Guest local projects, optional account for sync/share. Email/password/username registration and recovery plus Google/Microsoft/Discord; age-appropriate consent flow subject to legal review. Private by default, invitations or explicit public link. Owner/editor/viewer rights explained. Personal markers private, shared objects clearly indicated. Confirmation for public sharing, destructive workspace actions and disconnect; server policy cannot be bypassed. Save/sync indicators, offline pending state and explicit conflict resolution; preserve user changes. Cloud unavailable message does not block independent exploration. Export/delete account and applicable project data. No social feed, public profiles, chat, tracking or paid tier.

## UX-10 | Validation scenarios

Observe representative users completing: first seed map; finding jungle riverbank 22×18; inspecting distinct alternatives; overriding saved Y after visiting in Minecraft; placing basement schematic at precise coordinates; planning/editing route; resuming local project after refresh; later joining invited world, seeing offline cache and revoked access. Test inexperienced users and accessibility without collecting behavioral analytics in production. No confusing graphics/cache engineering tasks. Record task completion, errors and time in controlled consented testing. Proposed thresholds in ACCEPTANCE_CRITERIA.md, not measured outcomes.
