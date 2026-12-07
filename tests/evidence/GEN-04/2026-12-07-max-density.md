# Maximum density

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Result | The sample was not run. The trunk height was not changed. |

A maximum density sample returns its left sample when that sample is at least the stored right maximum, and the right input stays unsampled. A smaller left sample, including a NaN, returns the greater of the left sample and the right sample. A constant maximum returns the greater of the left sample and the stored float. GEN-06 stays not started.
