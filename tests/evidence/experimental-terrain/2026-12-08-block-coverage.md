# Camera-sized Java 26.3 terrain

| Field | Value |
|---|---|
| Date | 2026-12-08 |
| Command | `pnpm exec vitest run src/App.test.tsx src/map/syntheticScene.test.ts src/experimentalTerrain.test.ts` |
| Environment | Windows, Vitest 5.1.2, Vite at http://127.0.0.1:5173/ |
| Expected | The experimental view uses block units, covers the camera plus a buffer, reaches 1-block spacing at the closest zoom, and keeps the sample count bounded. Pan and resize load a new bounded set. Labels stay unvalidated. |
| Observed | Vitest reported 299 passed. The page showed the sentences below. GEN-02 and GEN-04 were not changed. |

Seed 1, Java 26.3 Overworld, zoom 2×. Sample spacing 32 blocks. The view filled with terrain past the map edges. The finished sentence was: Experimental visible columns 336 of 336. Sampler 448 columns per second. Longest batch 76 ms. Last yield 9 ms. Unvalidated. The view column was ground Y 35, water Y 62, surface minecraft:gravel.

The closest zoom, 64×, used sample spacing of 1 block. It finished as: Experimental visible columns 320 of 320. Sampler 580 columns per second. Longest batch 20 ms. Last yield 6 ms. Unvalidated. The view column was ground Y 38, water Y 62, surface minecraft:gravel.

Moving the view from X 12 Z -4 to X 80 Z -4 kept 1-block spacing and loaded the new area from 8 columns through 320. The finished rate was 566 columns per second, with a longest batch of 22 ms.

Collapsing the sidebar changed the canvas from 1364×889 to 1547×889. Coverage changed from 320 columns to 352. The terrain still filled the map. The result is not a validated surface.
