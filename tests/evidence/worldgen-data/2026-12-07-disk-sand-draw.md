# disk_sand position draw

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Edition / version | Java 26.3 |
| Seed | `6291048573361902745` |
| Chunk | 625, 627 |
| Result | Three attempt positions. Not an official match. |

Beach and river both list `disk_sand` at feature step 6, index 26, after `underwater_magma`. The placed feature has a constant count of 3, then `in_square`, the ocean-floor heightmap, a water test, and a biome test. The configured feature targets dirt and grass, with a radius from 2 to 6. Ore features in that step were not run.

The draw uses the same legacy decoration seed as the trees_snowy draw, then `seed + 26 + 10000 * 6`. The index was taken from the biome file before the draw and was not changed afterward.

| Attempt | X | Z |
|---:|---:|---:|
| 1 | 10009 | 10033 |
| 2 | 10013 | 10044 |
| 3 | 10005 | 10038 |

The sand-over-dirt column at X 10008, Z 10040 is 3 blocks in X and 2 in Z from the third attempt. That offset is inside a radius of 6 and outside a radius of 3. The radius roll was not taken.

The first attempt, X 10009 Z 10033, is dirt under water. A disk centered there would replace that dirt. The column is still dirt, so this draw did not place `disk_sand` there. The index was not changed. GEN-04 stays failed.
