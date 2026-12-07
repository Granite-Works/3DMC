# Minimum density

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Result | The sample was not run. The trunk height was not changed. |

A minimum density sample returns its left sample when that sample is not strictly above the stored right minimum, including when it is NaN, and the right input stays unsampled. Otherwise it returns the lesser of the left sample and the right sample. A constant minimum returns the lesser of the left sample and the stored float. GEN-06 stays not started.
