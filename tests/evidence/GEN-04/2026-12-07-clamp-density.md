# Clamped density

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Result | The sample was not run. The trunk height was not changed. |

A clamped density sample clamps its input between the stored minimum and maximum. A sample below the minimum, including a NaN, becomes the minimum. Any other sample becomes the lower of itself and the maximum. GEN-06 stays not started.
