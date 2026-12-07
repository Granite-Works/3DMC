# Trunk height argument

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Result | The trunk was not placed again. The height was not sampled again. |

The trunk placer receives the free-height result. It does not sample the height a second time. Birch has no clipped height, so a free result below the sampled height rejects the tree before the trunk is placed. An accepted trunk therefore uses the sampled height. GEN-06 stays not started.
