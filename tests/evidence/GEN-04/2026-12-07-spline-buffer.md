# Buffered spline coordinate

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Result | The sample was not run. The trunk height was not changed. |

A buffered spline coordinate fills the buffer for its sampler index on the first read. That fill acquires a buffer for the stored volume and samples the sampler over that volume. A later read reuses the buffer. The returned value is the buffer entry at the stored block index. Closing the input closes every filled buffer. GEN-06 stays not started.
