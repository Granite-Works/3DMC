# Rounded density

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Result | The sample was not run. The trunk height was not changed. |

A rounded density sample with a sampled multiple returns the input when that multiple compares equal to zero. Otherwise it divides the input by the multiple, rounds that quotient to an integer, and multiplies by the multiple. An integer multiple rounds the input itself. Floor takes the floor through a double. Round takes the nearest integer, and a tie goes toward positive infinity. Ceiling takes the ceiling through a double. Truncate takes the floor when the value is above zero and the ceiling otherwise. GEN-06 stays not started.
