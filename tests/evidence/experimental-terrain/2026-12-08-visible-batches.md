# Visible Java 26.3 batches

| Field | Value |
|---|---|
| Date | 2026-12-08 |
| Command | `pnpm exec vitest run src/experimentalTerrain.test.ts` |
| Environment | Windows, Vitest 5.1.2, existing Vite at http://127.0.0.1:5173/ |
| Expected | Visible columns are ordered from the view, sampled in batches of 8, reused from cache, and cancelled before a later batch. The page keeps Cubiomes until a column is ready and labels the sample unvalidated. |
| Observed | Vitest reported 5 passed. The page showed the sentences below. GEN-02 and GEN-04 were not changed. |

The batch size is 8. A separate Node run of the existing column executable, including process startup, took 243 ms for 1 column, 259 ms for 8, and 283 ms for 16.

Seed 1 at view X 12 Z -4, step 32, finished as: Experimental visible columns 384 of 384. Sampler 452 columns per second. Longest batch 78 ms. Last yield 8 ms. Unvalidated. The view column was ground Y 35, water Y 62, surface minecraft:gravel.

The same seed at view X 10000 Z 0, step 32, finished as: Experimental visible columns 384 of 384. Sampler 222 columns per second. Longest batch 46 ms. Last yield 8 ms. Unvalidated. The view column was ground Y 110, water Y none, surface minecraft:grass_block.

Returning to X 12 Z -4 replaced that sentence with: Experimental visible columns 384 of 384. Unvalidated. This run did not report a sampler rate. The view column returned to ground Y 35, water Y 62, surface minecraft:gravel.

Zooming to step 16 kept 104 columns already sampled, then the caption advanced through 120, 136, 152, 168, 184, 200, 216, 232, 248, 264, 280, 296, 312, 328, 344, 360, and 376 before 384. The finished sentence was: Experimental visible columns 384 of 384. Sampler 571 columns per second. Longest batch 20 ms. Last yield 7 ms. Unvalidated. The view column was ground Y 34, water Y 62, surface minecraft:gravel.

The Cubiomes ground sentence stayed visible during these runs. This is not a validated surface.
