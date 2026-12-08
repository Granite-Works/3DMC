# Viewport coverage and column worker

Date: 2026-12-08. Workspace: `F:\3DMCWorld`. Node v24.13.1 from the local pnpm script. Windows 10.0.19045. This does not move a ledger row. GEN-02 and GEN-04 stay failed. The engine stays unselected.

Requirement IDs: REN-08, REN-11, REN-12
Test or benchmark IDs: REN-08, REN-11, REN-12
Milestone: not recorded
Status observed: NOT STARTED
Date: 2026-12-08
Executor: implementation session
Commit: not recorded
Engine or adapter revision: not selected
Browser and version: Cursor browser, viewport 1920x1080, app at http://127.0.0.1:5173/
Game edition, version, build, data version: Java 1.21.11 and Java 26.3, Overworld and Nether
Profile and fixture ID: local workspace view, zoom 1 and zoom 2
Hardware and OS: Windows 10.0.19045
Command or manual steps: recorded below
Expected result: recorded below
Observed result: recorded below
Evidence files: this report
Failure detail: none in the recorded commands
Regression risk: full `src/App.test.tsx` still expects older overlay sentences and was not run as a whole
Blocker: none for this check
Follow-up: acceptance rows stay NOT STARTED; these checks do not satisfy the full REN wording
Independent review: none
Ledger updated: no

## Commands

`pnpm typecheck`

Expected: exit code 0.

Observed: exit code 0. `tsc --noEmit` printed no errors.

`pnpm exec vitest run src/renderTargets.test.ts src/experimentalTerrain.test.ts src/mapStatus.test.tsx src/forbiddenAssets.test.ts`

Expected: frustum coverage, resize refit, worker cancellation, experimental terrain, status pills, and the forbidden-asset check pass.

Observed: 4 files passed, 13 tests passed.

`pnpm exec vitest run src/App.test.tsx -t "says the picture stopped|requests approximate biomes for a Java seed"`

Expected: the context-loss notice stays in place, and a Java seed still requests the biome grid.

Observed: 2 passed. The rest of `App.test.tsx` was filtered out.

## Browser

The running Vite server at `http://127.0.0.1:5173/` was reloaded. Generate was not followed by Save.

Java 1.21.11 at zoom 2 filled the map canvas. The status pill read `X 0 Z -32 · Ground Y 49`, the tile that contains the saved view. Zoom out requested step 64 and the pill read `X 0 Z -64 · Ground Y 49`. Corner pixels of that 1× screenshot were biome colors, not the page background.

Java 26.3 Overworld loaded `src/terrainWorker.ts` as a module worker. The pill read `Java 26.3 · Predicted (Experimental)` and `X 0 Z -64 · Ground Y 62`. Corner pixels were surface colors.

Nether kept the same framing. The pill read `Java 26.3 · Biomes Approximate · Water Unsupported` and `X 0 Z -64 · Ground Y unknown`. The map canvas was filled with Nether biome colors. No Nether height was invented.
