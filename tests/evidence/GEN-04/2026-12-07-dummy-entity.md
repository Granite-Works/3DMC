# Pending block entity

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Result | The write was not run. The trunk height was not changed. |

When the new block has a block entity and the chunk is not a level chunk, the region stores a pending tag with the block position and the id DUMMY. It does not replace a block entity that is already present. GEN-06 stays not started.
