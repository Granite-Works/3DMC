# Packed block position

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Result | The sample was not run. The trunk height was not changed. |

A packed block position sign-extends each coordinate, then masks it. X and Z use the horizontal bit count. Y uses the vertical bit count. The horizontal count is one more than the base-2 log of the smallest power of two that covers 30000000. The vertical count is 64 minus twice the horizontal count. Y stays in the low bits. Z shifts by the vertical count. X shifts by the vertical count plus the horizontal count. GEN-06 stays not started.
