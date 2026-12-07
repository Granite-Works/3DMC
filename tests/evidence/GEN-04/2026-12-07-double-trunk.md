# Double-trunk row

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Result | The widened row was not used. The corner samples were not drawn again. |

A double trunk extends both loops one past the radius. Before the corner test, each offset becomes the smaller of its absolute value and the absolute value of one less. Birch passes the single-trunk flag, so the row stays within the radius and uses the plain absolute values. GEN-06 stays not started.
