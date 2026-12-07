# Trapezoid integer

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Result | The placement was not run. The trunk height was not changed. |

A trapezoid integer with a zero plateau and a maximum equal to the negation of its minimum draws twice from a bound of one more than the maximum and returns the first draw minus the second. Otherwise, when the plateau equals the span from minimum to maximum, it returns one inclusive draw across that span. Otherwise it adds two inclusive draws to the minimum: one through the span minus half of the span minus the plateau, and one through that half. The half uses integer division. GEN-06 stays not started.
