# Status, contract, and asset hygiene

Date: 2026-12-08. Workspace: `F:\3DMCWorld`. Node from the local pnpm script. This does not move a ledger row.

## Commands

`pnpm exec vitest run src/forbiddenAssets.test.ts src/mapStatus.test.tsx src/App.test.tsx -t "requests approximate biomes for a Java seed|keeps startup status|uses one status pill|keeps jars"`

Expected: the asset check, the two status checks, and the Java biome request check pass.

Observed: 4 passed. The rest of `App.test.tsx` was filtered out.

`pnpm exec vitest run src/experimentalTerrain.test.ts`

Expected: the existing experimental column checks pass.

Observed: 6 passed.

`pnpm typecheck`

Expected: the new status test imports a named `App` export.

Observed: exit code 1. The new test file is not in the error list. The report still includes the existing `App.tsx` version-state error and the existing terrain and measure errors.

## Browser

`http://127.0.0.1:5173/` on the running Vite server.

Startup shows `Demo terrain · Simulated` in the bottom bar. The map has no diagnostic paragraph. Search lists Plains Village and Savanna Village with `Location unknown. Catalog entries have no coordinates.`

After Generate on Java 1.21.11 the bar reads `Java 1.21.11 · Biomes Approximate · Water Unsupported` and `Biomes use 4-block resolution. 1-block borders may vary by 1–3 blocks.`

After selecting Java 26.3 the bar reads `Java 26.3 · Predicted (Experimental)` and the same biome-resolution note. The map shows the experimental surface without a text overlay.
