# Leaf decay tick

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Result | The decay tick was not run. The trunk height was not changed. |

A leaf receives random ticks when its distance is 7 and it is not persistent. The tick does not read its random. A leaf in that same state drops its resources and is removed. Any other leaf stays. This tick is separate from the scheduled distance tick, and it was not run. GEN-06 stays not started.
