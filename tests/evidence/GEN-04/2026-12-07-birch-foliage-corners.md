# Foliage corners on the accepted birch trunk

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Chunk | 8, -16 |
| Index | Sorted vegetation step 9, position 28. The index stays 28. |
| Result | The saved footprint is free. Sixteen corner samples are taken. The beehive roll does not place a hive. Leaf litter was not drawn. |

The birch minimum size defaults to limit 1, lower size 0, and upper size 1. For a trunk of 6, the check covers the trunk cell and a 3 by 3 block through seven blocks above it. Every cell in the saved chunk is air, replaceable by trees, or a log, so the check accepts the tree. A blocked cell would have stopped the draw before these samples.

Blob foliage uses radius 2 and height 3. The straight trunk attaches the foliage one block above the trunk with no extra offset. Each corner of the four leaf rows takes one `nextInt(2)`, sixteen samples in row order: 0, 0, 1, 1, 1, 0, 1, 1, 1, 0, 1, 0, 1, 0, 0, 1.

The beehive decorator then takes one `nextFloat`. The sample is above 0.002, so the hive is not placed and no further hive random is taken. Leaf litter still depends on which of its tries pass the block check, so those tries were not drawn. The trunk height was not changed. GEN-04 stays failed.
