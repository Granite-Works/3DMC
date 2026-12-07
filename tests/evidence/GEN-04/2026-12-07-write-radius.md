# Generation write radius

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Result | The write was not run. The trunk height was not changed. |

A generating region refuses a block write whose chunk is farther from the center than the step's write radius on either horizontal axis. Terrain uses radius zero. Features uses radius one. Every other step stores radius -1. When the center chunk is upgrading, a Y outside the build height is also refused. GEN-06 stays not started.
