# Clamped normal float

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Result | The placement was not run. The trunk height was not changed. |

A clamped normal float returns its mean plus a Gaussian draw, converted to float and multiplied by its deviation. The result is replaced by its minimum when the sample is below that minimum. Otherwise it is lowered to its maximum when the sample is above that maximum. GEN-06 stays not started.
