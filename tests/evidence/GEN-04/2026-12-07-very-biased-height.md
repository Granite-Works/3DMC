# Strongly bottom-biased height

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Result | The placement was not run. The trunk height was not changed. |

A strongly bottom-biased height uses the same empty test as the bottom-biased height. When the inclusive count is no greater than its inner value, it returns the minimum without drawing and logs a warning. Otherwise it makes three inclusive draws. The first runs from the minimum plus the inner value through the maximum. The second runs from the minimum through one below the first. The third runs from the minimum through the inner value plus one below the second. A draw returns its lower bound without sampling when that bound is not below its upper bound. GEN-06 stays not started.
