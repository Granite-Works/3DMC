# Spline coordinate cache

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Result | The sample was not run. The trunk height was not changed. |

A spline density applies its function to a new coordinate cache for that block. The cache starts filled with NaN. A stored value that is not NaN is reused. A NaN entry samples the coordinate at the stored block position, stores that result, and returns it. GEN-06 stays not started.
