# Disk radius on the sorted beach draw

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Chunk | 625, 627 |
| Index | Sorted underground-ores step 6, position 30. The index stays 30. |
| Result | Two attempts roll radii 2 and 4. Both recorded columns stay outside. One attempt is dry and rolls nothing. |

`DiskFeature.place` samples one uniform radius, inclusive 2 through 6, after the water filter and the biome filter. A rejected filter consumes no radius sample. The saved chunk does not store `OCEAN_FLOOR_WG`. The floor used here is the highest `blocks_motion` block in the saved column, and the tested cell is the block above it. The three floors are sand, sand, and gravel, so the draw was not stopped for a later log, leaf, snow, or ice column.

| Attempt | X | Z | Y | Floor | Radius | Squared to 10008, 10040 | Squared to 10009, 10033 |
|---|---|---|---|---|---|---|---|
| 0 | 10006 | 10047 | 54 | sand, water above | 2 | 53, outside | 205, outside |
| 1 | 10003 | 10033 | 64 | sand, air above | not sampled | not compared | not compared |
| 2 | 10014 | 10043 | 52 | gravel, water above | 4 | 45, outside | 125, outside |

The radius range was not changed. GEN-04 stays failed.
