# Lerp density

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Result | The sample was not run. The trunk height was not changed. |

A lerp samples its blend factor first. A factor that compares equal to zero returns the first value and leaves the second unsampled. A factor that compares equal to one returns the second value and leaves the first unsampled. Any other factor, including a NaN, returns the first value plus the factor times the difference of the second and the first. A constant first or second uses the stored float on that side. GEN-06 stays not started.
