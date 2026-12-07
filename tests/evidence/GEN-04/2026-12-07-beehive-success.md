# Beehive success path

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Result | The success path was not drawn. The accepted trunk returned at the float compare. |

When the float is below 0.002 and the log list is not empty, the target height depends on the leaf list. If leaves exist, the height is the greater of the first leaf one block below and the first log one block above. That choice consumes no random. If the leaf list is empty, one draw of 3 is added to the first log one block above, and the last log's height caps the result.

Logs at that height expand to the east, south, and west sides, in that order. North is omitted because the nest faces south. An empty side list returns before the shuffle. A shuffle of more than one side draws one bounded integer per side after the first, swapping that draw with the last remaining side and then shrinking the count. One side consumes no draw.

The first shuffled side that is air, and whose south neighbor is also air, receives a bee nest facing south. If a hive block entity is present, the bee count is 2 plus a draw of 2. Each bee stores a hive time from a draw of 599 and a minimum hive time of 600. The trunk height was not changed. GEN-06 stays not started.
