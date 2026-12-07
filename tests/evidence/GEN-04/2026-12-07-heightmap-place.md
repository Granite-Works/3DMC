# Heightmap placement

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Result | The placement was not run. The trunk height was not changed. |

Heightmap placement emits one position at the same X and Z and the heightmap Y when that Y is above the minimum generation Y. Otherwise it emits nothing. GEN-06 stays not started.
