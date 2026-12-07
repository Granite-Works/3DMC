# First forest tree attempt

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Chunk | 8, -16 |
| Index | Sorted vegetation step 9, position 28. The index stays 28. |
| Result | The first attempt selects the birch tree on a birch-log column. Later attempts were not drawn. |

`FeaturePlacer` runs the feature after each attempt's placement modifiers. The earlier ten `in_square` positions omitted that random. This draw keeps the same sorted index and stops after the first attempt.

The weighted count is 10. The first position is X 137, Z -249. `WORLD_SURFACE` and `OCEAN_FLOOR` are equal there, so the water filter passes. The biome at the ocean floor is forest, and that biome contains `trees_birch_and_oak_leaf_litter`. The selector then chooses `birch_bees_0002_leaf_litter`. The column contains a birch log.

The birch sapling filter was not evaluated, so the trunk height was not sampled. The trunk placer was not applied. Attempts after the first were not drawn. GEN-04 stays failed.
