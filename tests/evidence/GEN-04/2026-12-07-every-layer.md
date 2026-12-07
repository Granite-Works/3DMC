# Count on every layer

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Result | The placement was not run. The trunk height was not changed. |

Count on every layer starts at layer zero. Each layer samples one count. Each try offsets X and Z by a draw from zero through fifteen, reads the motion-blocking height, and walks downward. It emits one above the surface numbered by that layer, counting from the top. A surface is a non-bedrock block that is not air, water, or lava, with air, water, or lava directly above it. A layer that emits nothing ends the search. GEN-06 stays not started.
