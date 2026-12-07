# Cubic spline sample

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Result | The sample was not run. The trunk height was not changed. |

A constant spline returns its stored float. A multipoint spline samples its coordinate, then finds an interval. The search starts at 0 with a span of the location count. While the span is positive, it tests the middle. A location strictly above the sample, including when the sample is NaN, keeps the lower half. Any other location moves the start to one past that middle. The interval index is that result minus one. An index below zero extends from the first point. An index at the last location extends from that point. An extension with a derivative that compares equal to zero returns the child sample. Any other derivative adds the derivative times the sample minus that location. Between two locations, the fraction is the sample minus the left location, divided by the location span. The result is the blend of the two child samples plus the fraction times one minus the fraction times the blend of the two slope terms. The left slope term is the left derivative times the span, minus the child difference. The right slope term is the negated right derivative times the span, plus the child difference. The left child is sampled before the right child. GEN-06 stays not started.
