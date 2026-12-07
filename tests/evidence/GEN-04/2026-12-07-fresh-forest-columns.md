# Fresh forest columns

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04. The row stays failed. |
| Edition / version | Java 26.3 |
| Declaration | `tests/evidence/GEN-04/2026-12-07-fresh-seed-declaration.md` |
| World | `tests/fixtures/reference-worlds/disposable/java-26.3-fresh-b-2026-12-07` |
| Sample | The declared 49 columns, X and Z from -32 through 64, step 16. |
| Result | 48 of 49 top solids match. All 49 heights match. |

The seed and the columns were written down before the world was generated. The prototype was given the scale-1 biome. The sampler was not changed after the columns were read. Every column is forest at scale 1.

| Top solid | Columns |
|---|---:|
| grass_block, same height as the prototype | 47 |
| stone at Y 54, same block and height as the prototype | 1 |
| dirt at Y 111 under a log | 1 |

The dirt column is X 48, Z 48. Leaves and a log stand on the dirt. Forest lists `trees_birch_and_oak_leaf_litter` in vegetation step 9, index 2. Its type is `random_selector`. The count is 10 with weight 9 and 11 with weight 1, then `in_square`, a surface water-depth filter of 0, the ocean-floor heightmap, and a biome test. The default feature is `oak_bees_0002_leaf_litter`, a tree feature. It names a trunk provider, a foliage provider, a foliage placer, a trunk placer, a minimum size, decorators, and a below-trunk provider. None of those fields was applied. The prototype reports grass at that same Y. GEN-04 stays failed.
