# Bottom-biased height

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Result | The placement was not run. The trunk height was not changed. |

A bottom-biased height resolves its minimum, then its maximum. When the count of values from the minimum through the maximum is no greater than its inner value, it returns the minimum without drawing and logs a warning. Otherwise the first draw runs from zero up to, but not including, that count minus the inner value. The second draw runs from zero up to, but not including, the first draw plus the inner value. It returns the minimum plus the second draw. GEN-06 stays not started.
