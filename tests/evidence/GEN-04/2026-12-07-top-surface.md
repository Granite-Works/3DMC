# Top-surface density

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Result | The sample was not run. The trunk height was not changed. |

A top-surface density samples its upper bound at the block. It floors that sample divided by the cell height, through a double, and multiplies back by the cell height. A start at or below the stored lower bound returns that bound. Otherwise it samples the density at that Y, using the block X and Z, and steps down by the cell height. A sample strictly above zero returns that Y. Zero, a negative sample, and a NaN continue downward. The search includes the lower bound. Below it, the lower bound is returned. GEN-06 stays not started.
