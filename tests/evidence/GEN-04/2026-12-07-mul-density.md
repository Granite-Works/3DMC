# Multiplied density

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Result | The sample was not run. The trunk height was not changed. |

A multiplied density sample returns zero when its left sample compares equal to zero, and the right input is left unsampled. Any other left sample, including a NaN, is multiplied by the right sample. A constant multiply multiplies the left sample by the stored float. GEN-06 stays not started.
