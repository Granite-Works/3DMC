# Generating chunk height update

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Result | The update was not run. The trunk height was not changed. |

A block write updates each existing heightmap named by the chunk status. A named map that is missing is filled for the whole chunk instead. The write passes the low four bits of X, the block Y, and the low four bits of Z. GEN-06 stays not started.
