# Shell layout, pan, and status bar

Date: 2026-12-08. Workspace: `F:\3DMCWorld`. Node from the local pnpm script. Windows 10.0.19045. This does not move a ledger row. GEN-02 and GEN-04 stay failed. The engine stays unselected.

Requirement IDs: REN-08
Test or benchmark IDs: REN-08
Status observed: NOT STARTED
Ledger updated: no

## Commands

`pnpm typecheck`

Expected: exit code 0.

Observed: exit code 0.

`pnpm exec vitest run src/renderTargets.test.ts src/experimentalTerrain.test.ts src/mapStatus.test.tsx`

Expected: frustum coverage, wider-canvas columns, pan direction, sidebar icons, worker cancellation, experimental terrain, and status pills pass.

Observed: 3 files passed, 15 tests passed.

`pnpm exec vitest run src/App.test.tsx -t "says the picture stopped"`

Expected: the context-loss notice stays in place.

Observed: 1 passed. The rest of `App.test.tsx` was filtered out.

## Browser

`http://127.0.0.1:5173/` in the Cursor browser at 1920×1080. The footer bottom sat on the window bottom (gap 0). Collapsing search changed the canvas from 1547×955 to 1794×955. The tools button used `lucide-panel-left-open` while collapsed, and search switched to `lucide-panel-right-open`.

After Generate, corner pixels were biome colors. A drag of 50px right and 90px down changed the status from `X 0 Z -32 · Ground Y 49` to `X -416 Z -736 · Ground Y 50`.
