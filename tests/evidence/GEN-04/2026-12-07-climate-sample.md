# Climate sample

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Result | The sample was not run. The trunk height was not changed. |

A climate sample shifts each of its three quart coordinates left by two bits. It samples temperature, humidity, continentalness, erosion, depth, and weirdness at that block position. Each result is multiplied by 10000 and converted to a long by dropping the fraction toward zero. GEN-06 stays not started.
