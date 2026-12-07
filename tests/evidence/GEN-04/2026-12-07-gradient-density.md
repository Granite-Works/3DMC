# Gradient density

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Result | The sample was not run. The trunk height was not changed. |

A gradient density reads the block coordinate for its axis: X, Y, or Z. A clamped gradient raises that coordinate to the stored minimum and then lowers it to the stored maximum, subtracts the origin, and returns the origin value plus that difference times the factor. A repeating gradient subtracts the origin, takes the floor remainder with the range, and uses that remainder the same way. A mirrored gradient subtracts the origin and splits it into a period and an offset by floor division. An even period uses the offset. An odd period uses the range minus the offset. Both are multiplied by the factor and added to the origin value. GEN-06 stays not started.
