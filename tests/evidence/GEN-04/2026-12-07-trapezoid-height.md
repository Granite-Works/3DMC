# Trapezoid height

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Result | The placement was not run. The trunk height was not changed. |

A trapezoid height resolves its minimum, then its maximum. When the minimum is above the maximum it returns the minimum without drawing and logs a warning. When its plateau is at least the span from minimum to maximum, it returns one draw from the minimum through the maximum, including both ends. Otherwise the span is the maximum minus the minimum. It takes half of the span minus the plateau, using integer division, then adds two inclusive draws to the minimum. The first runs from zero through the span minus that half. The second runs from zero through that half. GEN-06 stays not started.
