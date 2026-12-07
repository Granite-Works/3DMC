# Point of interest

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Result | The write was not run. The trunk height was not changed. |

After a permitted write that replaced a block, the region looks up the point-of-interest type of the old and new blocks. It does nothing when those types are equal. GEN-06 stays not started.
