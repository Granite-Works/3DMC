# Height term and snow support

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-06 diagnostic. The row stays not started. |
| Result | The height term and the snow-support blocks were not added to the prototype. |

`getHeightAdjustedTemperature` starts from the temperature modifier. The none modifier returns the base temperature unchanged. When Y is at or below sea level plus 17, that value is the result. Above that Y, the method subtracts `((temperatureNoise(x / 8, z / 8) * 8 + Y - (seaLevel + 17)) * 0.05) / 40`. The 0.15 comparison was not changed, and this term was not added.

A snow layer is rejected when the block below is ice, packed ice, or barrier. It is accepted on honey block, soul sand, or mud. Otherwise it is accepted when that block has a full upward face, or when it is a snow layer of 8. Those blocks were not added. No chunk was drawn. GEN-04 stays failed.
