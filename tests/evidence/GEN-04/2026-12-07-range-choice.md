# Range choice

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Result | The sample was not run. The trunk height was not changed. |

A range choice samples its input. The input is inside when it is at least the stored minimum and strictly below the stored maximum. A NaN is outside. Only the inside branch is sampled when the input is inside, and only the outside branch is sampled otherwise. A constant choice returns the stored inside or outside float. GEN-06 stays not started.
