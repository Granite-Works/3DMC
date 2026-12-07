# Sapling filter on the sorted forest draw

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Chunk | 8, -16 |
| Index | Sorted vegetation step 9, position 28. The index stays 28. |
| Result | Three attempts are rejected. The fourth samples a birch trunk of 6 and does not meet a birch log. |

`FeaturePlacer` runs the feature between attempts. A rejected sapling filter consumes no trunk random. Birch and oak use straight trunks. The draw stops when a trunk height is sampled, before foliage random.

| Attempt | X | Z | Y | Choice | Filter | Trunk |
|---|---|---|---|---|---|---|
| 0 | 137 | -249 | 73 | birch | birch leaves, rejected | not sampled |
| 1 | 132 | -249 | 69 | birch | oak leaves, rejected | not sampled |
| 2 | 138 | -248 | 72 | oak | birch leaves, rejected | not sampled |
| 3 | 143 | -244 | 68 | birch | grass block, accepted | 6 |

Attempt 3's column has no birch log. The height comes from base 5 plus `nextInt(3)` plus `nextInt(1)`. It was not changed. GEN-04 stays failed.
