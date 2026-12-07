# Region write result

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Result | The write was not run. The trunk height was not changed. |

A generating region returns false and does not write when the position is outside the write zone. A permitted write returns true. The extra integer argument is not read. GEN-06 stays not started.
