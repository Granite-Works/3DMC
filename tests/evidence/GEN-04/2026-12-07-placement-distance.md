# Placement leaf distance

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Result | The distance write was not run. The trunk height was not changed. |

Birch leaves are placed at distance 7, not persistent, and not waterlogged. After the decorators, placement builds seven distance buckets. Decoration and root cells inside the box are marked filled first. The birch feature does not name a root placer. Every log goes into bucket 0.

One position is removed at a time, in hash-set order. A log is not rewritten. Any later bucket writes that distance onto the block with flag 19. The cell is then marked filled. Each of the six neighbors, in order down, up, north, south, west, and east, is considered when it is inside the box and not yet filled. A neighbor with no distance is skipped. Otherwise it is filed at the smaller of its current distance and one more than the block just visited. A result of 7 or more is skipped. If the filed value is lower than the bucket being walked, the walk moves back to it. The write does not call the random. GEN-06 stays not started.
