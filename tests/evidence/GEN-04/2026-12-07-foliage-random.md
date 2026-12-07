# Foliage random after the accepted birch trunk

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Chunk | 8, -16 |
| Index | Sorted vegetation step 9, position 28. The index stays 28. |
| Result | Attempts after the accepted trunk were not drawn. |

`TreeFeature.doPlace` samples trunk height, then foliage height, then foliage radius. For this birch the foliage height is the constant 3 and the radius is the constant 2, so those two calls consume no random. The free-height check can then reject the tree before any leaf random. When the tree is accepted, blob foliage calls `nextInt(2)` only for a corner of a leaf row. `tryPlaceLeaf` uses a fixed birch-leaf state and consumes no random.

The beehive decorator then takes one `nextFloat`. Extra hive random runs only if a hive is placed. Each leaf-litter try always takes three inclusive position samples. The weighted litter state calls `WeightedList.getRandomOrThrow` only after the block check passes. That check reads the world, so the random count is not fixed. The trunk height was not changed, and attempts after it were not drawn. GEN-04 stays failed.
