# Heightmap miss

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Result | The litter check was not run. The trunk height was not changed. |

A column stops before the chunk minimum only after its heightmap has accepted a block. With no accepted block, the scan continues down through the chunk minimum. GEN-06 stays not started.
