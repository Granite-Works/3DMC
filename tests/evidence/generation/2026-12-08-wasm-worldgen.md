# Default Java 26.3, browser Cubiomes, and static worldgen

Date: 2026-12-08. Workspace: `F:\3DMCWorld`. Node from the local pnpm script. Windows 10.0.19045. This does not move a ledger row. GEN-02 and GEN-04 stay failed. The engine stays unselected.

Requirement IDs: P0-1, P0-3
Test or benchmark IDs: none assigned in the ledger
Status observed: NOT STARTED
Ledger updated: no

## Commands

`node scripts/fetch-mcmeta-worldgen.mjs`

Expected: worldgen JSON for Java 1.21.11 and 26.3 under `public/worldgen/`.

Observed: `1.21.11: 234 worldgen files` and `26.3: 328 worldgen files`. Exit code 0.

`pnpm typecheck`

Expected: exit code 0.

Observed: exit code 0.

`pnpm exec vitest run src/workspace.test.ts src/browserPipeline.test.ts src/forbiddenAssets.test.ts src/renderTargets.test.ts src/mapStatus.test.tsx`

Expected: default version, wasm fallback, static worldgen paths, asset hygiene, worker cancellation, and status pills pass.

Observed: 5 files passed, 18 tests passed.

The live page at `http://127.0.0.1:5173/` showed the Version menu in order `26.3`, `1.21.11`. The stored workspace still selected `1.21.11`. No wasm binary was produced locally. The GitHub workflow builds it.
