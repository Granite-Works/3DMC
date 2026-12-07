# Squeezed density

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Result | The sample was not run. The trunk height was not changed. |

A squeezed density sample clamps its input from -1 through 1. A sample below -1, including a NaN, becomes -1, and any other sample becomes the lower of itself and 1. It then returns half of that value minus its cube divided by 24. GEN-06 stays not started.
