# Noise-based count

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Result | The placement was not run. The trunk height was not changed. |

A noise-based count ignores the random. It samples the biome-info noise at X and Z each divided by its factor, adds its offset, multiplies by its ratio, and returns the ceiling as an int. GEN-06 stays not started.
