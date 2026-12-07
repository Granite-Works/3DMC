# Outside build height

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Result | The write was not run. The trunk height was not changed. |

A generating chunk returns void air when the block Y is below the minimum or above the maximum. It does not write. GEN-06 stays not started.
