# Uniform height

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Result | The placement was not run. The trunk height was not changed. |

A uniform height resolves its minimum, then its maximum. When the minimum is above the maximum it returns the minimum without drawing, and logs a warning the first time that pair is seen. Otherwise it returns one draw from the minimum through the maximum, including both ends. GEN-06 stays not started.
