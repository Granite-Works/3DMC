# Level-chunk block entity

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Result | The write was not run. The trunk height was not changed. |

When the chunk is a level chunk and the new block has a block entity, the region creates that entity from the new block. If creation returns nothing, it removes the existing one. GEN-06 stays not started.
