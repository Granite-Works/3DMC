# Leaf row continuation

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Result | The row was not visited again. The trunk height was not changed. |

A skipped corner continues to the next position in the row. A position that fails the leaf test does the same: the result is discarded and both loops continue. One rejected leaf does not end the row. GEN-06 stays not started.
