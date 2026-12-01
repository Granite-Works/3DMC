# Architecture
## Approved
React + TypeScript + Vite frontend; Three.js rendering; Node.js + TypeScript backend; PostgreSQL persistence. Hybrid browser/server processing. Java first; Bedrock remains required. Git source control, Cursor local development. Use Web Workers and WebAssembly where appropriate; IndexedDB/service worker for cached offline access; object storage for schematics; Vitest and Playwright for continuous testing. WebGL 2 initial rendering baseline; WebGPU evaluation later. Hosting, auth providers, object storage provider and exact terrain engines remain open.

## Implementation recommendation (not a locked decision)
Start with one npm workspace repository: `apps/web`, `apps/api` when needed, `packages/world`, `packages/registry`, `packages/ui` when reuse warrants it. Keep complexity proportional; no microservices or database requirement for the initial local UI. Use stable supported dependency versions and commit lockfile. Source assets copied selectively into application asset directories. Preserve `reference/` and `assets-approved/` unchanged. Use semantic CSS custom properties derived from approved snapshots, not arbitrary redesign. Official Lucide icons through maintained package; preserve licensing and approved icon mapping.

## World-generation boundary
Define typed adapters keyed by edition, exact version, dimension, seed and generation settings. Seed represented as string/BigInt, never JS Number for 64-bit values. Verify edition/version-specific seed parsing and string hashing. Cache key includes generator implementation revision, data kind, region, LOD and generation settings. Distinguish unavailable, approximate, verified and error results with provenance. Return cancellable region requests; bounded worker concurrency and cache budgets; reject stale requests after world changes. No full-world generation or synchronous heavy work on UI thread.

Separate biome/structure catalog, location prediction, surface heights and exact block data. Cubiomes is a candidate Java biome/structure accelerator, not full terrain engine. Official Minecraft-generated reference worlds are candidates for validation; production use of server software requires rights and operational review. Bedrock engine not selected. No assumption one algorithm supports every version. Define adapter contracts before choosing implementations, but integrate and test in the actual application, not a separate pre-development project. Validate on representative legacy and modern versions then expand verified patch coverage. Use project-owned reference worlds; never inspect a user's world directory. No approximation for precise foundation/earthworks. No fabricated search locations or false 'world loaded' status.

## Data and security
Frontend state separates selected world, camera, tool state, catalog search, map query and user edits. Backend enforces authorization for saves/shares/uploads; use safe auth provider/library, secure sessions and rate limits. Validate uploaded schematic type, compressed/uncompressed sizes and dimensions; avoid zip bombs, path traversal and resource exhaustion. Cache only permitted data; private world access and logout cache handling require explicit design. No external service accounts or paid infrastructure until needed and approved.

## Technical sources to consult during implementation
- https://github.com/Cubitect/cubiomes
- https://www.minecraft.net/en-us/usage-guidelines
- https://www.minecraft.net/en-us/eula
- https://github.com/lucide-icons/lucide
- https://threejs.org/docs/
- https://cursor.com/docs
These are starting points, not proof of engine accuracy or legal clearance.
