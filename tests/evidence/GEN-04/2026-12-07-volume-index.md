# Density volume index

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Result | The sample was not run. The trunk height was not changed. |

A density volume index subtracts the stored minimum from each block coordinate. When every step is one, a relative coordinate below zero or at least the axis size returns minus one. Otherwise the index is the relative Y plus the Y size times the sum of the relative X and the relative Z times the X size. When a step is not one, the block is included only when every relative coordinate is at least zero, stays below the axis size times its step, and has a floor remainder of zero with that step. Those relatives are then floor-divided by their steps before the same index formula. A miss returns minus one. GEN-06 stays not started.
