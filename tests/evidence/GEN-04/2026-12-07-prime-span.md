# Heightmap fill span

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Result | The litter check was not run. The trunk height was not changed. |

The fill starts at the top of the highest section whose non-empty block count is not zero. When every section's count is zero, it starts 15 above the chunk minimum. It covers X and Z from 0 through 15 and continues down through the chunk minimum. GEN-06 stays not started.
