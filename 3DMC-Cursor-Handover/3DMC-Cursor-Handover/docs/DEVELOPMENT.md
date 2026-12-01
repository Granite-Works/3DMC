# Development sequence and acceptance checks
Work in the actual application. Build, run, test, correct and commit each increment. No standalone prototype or separate feasibility phase. Report only tests actually executed.

## 1. Bootstrap and approved interface (first Agent task)
Initialize Git if absent and scaffold React/TS/Vite in the chosen workspace without deleting handover files. Use local dev server, typecheck, lint where configured, unit/browser test setup. Port V14/V3 into reusable components and semantic theme tokens. Integrate actual SVG assets and official Lucide icons. Preserve default light/dark theme behavior, sidebar collapse and modal regression fixes. Keep static terrain only as clearly labeled demonstration/empty viewport reference; avoid fake coordinates. Test at desktop reference sizes (including 1721×864), and check keyboard interaction. No unapproved redesign, no backend or world engine required for this step.
Acceptance: local app runs, build succeeds, no console errors in tested flows; settings closed means no visible modal, open means centered and theme-matched; Escape and close work; sidebar controls work; compare rendered layout against V14/V3. Record commands and any visual discrepancies.

## 2. Search and version registry (Phase 3B)
Port approved 67 biome, 27 structure, 22 variant assets; add names, aliases, descriptions and versioned IDs/availability backed by reliable sources. Separate design inventory from game data. Implement deterministic scoring with exact-name priority, tokens, synonym/description match and bounded typo tolerance; test examples in requirements, dimension filtering, zero results and keyboard navigation. Historical entries needed for supported versions, artwork deferred. Unknown availability not presented as supported. Catalog matches are not world locations.

## 3. Terrain and camera (3C/3D)
Implement Three.js viewport, progressive camera, real controls and worker/adapter contract. Integrate Java candidate generators incrementally, benchmark against official project-owned reference worlds. Test earliest Java 1.7.x, major changes including 1.18, current supported stable and other patch families; Bedrock 1.14 onward after Java integration. Measure coordinates, biome IDs, surface and block heights, structure false positives/negatives, deterministic seed handling, boundaries, time and memory. Version/feature claims only after evidence. Precision tools blocked on unverified data, not entire development. Introduce server workers/cache only when justified; assess rights before distributing or hosting Minecraft binaries/assets. Expand version support and Bedrock before claiming full scope achieved.

## 4. Features
3E markers/measurements; 3F schematic upload/rendering/placement; 3G foundations and infrastructure; 3H terraforming; 3I accounts, saves, sharing and cached offline access; 3J performance, accessibility, security, compatibility and licensing hardening. Test each increment as built, not only at 3J. No feature falsely labeled functional. Future theme customization, floating panels, logo, world-space scale at appropriate milestones; logo stays deferred.

## 5. Reporting
Maintain `docs/IMPLEMENTATION-STATUS.md` in the repository: changed files, actual commands/results, blockers, decisions, supported versions/capabilities and next task. Continue with the next small task when approved; do not ask for decisions already made. Ask only for genuine scope changes, destructive actions, credentials, cost or decisions blocking progress.
