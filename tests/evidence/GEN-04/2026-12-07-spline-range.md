# Multipoint spline range

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Result | The sample was not run. The trunk height was not changed. |

A multipoint spline range returns the coordinate range unchanged when that range is the non-number interval. The tracked minimum starts at positive infinity and the tracked maximum at negative infinity. A coordinate minimum strictly below the first location, including a NaN, extends the first child's minimum and maximum from that coordinate minimum. A coordinate maximum strictly above the last location extends the last child's minimum and maximum from that coordinate maximum. Each extension includes the lower and the upper of its two results. Every child minimum and maximum is included. On an interior span, two derivatives that both compare equal to zero add nothing further. Any other pair includes the lower of the two child minimums plus a quarter of the lesser slope term, and the higher of the two child maximums plus a quarter of the greater slope term. The lesser slope term is the minimum of the left derivative times the span minus the right maximum plus the left minimum, and the negated right derivative times the span plus the right minimum minus the left maximum. The greater slope term is the maximum of the left derivative times the span minus the right minimum plus the left maximum, and the negated right derivative times the span plus the right maximum minus the left minimum. GEN-06 stays not started.
