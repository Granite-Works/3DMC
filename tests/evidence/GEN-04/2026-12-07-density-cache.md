# Cached density read

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Result | The sample was not run. The trunk height was not changed. |

A cached density read uses the cell for its sampler id. A missing cell returns a direct sample. A stored value is reused when its packed position matches and the value is not NaN. Otherwise a prepared volume returns its buffered value when the block index is not minus one. Any remaining sample is computed and stored under that packed position. GEN-06 stays not started.
