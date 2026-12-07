# Structure pieces in a chunk

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Result | The placement was not run. The trunk height was not changed. |

A structure start with no pieces returns without placing. Otherwise each piece whose box meets the chunk box is placed. The reference position is the center of the first piece's box in X and Z, and that box's minimum Y. The center of an axis is the minimum plus half of one more than the distance to the maximum. GEN-06 stays not started.
