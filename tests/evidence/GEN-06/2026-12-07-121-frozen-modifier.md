# 1.21.11 frozen modifier

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-06 diagnostic. The row stays not started. |
| Result | The modifier was not added, and no coordinate was sampled. |

The other modifier returns its input temperature. The frozen modifier samples the seed 3456 octave at X and Z times 0.05 and multiplies by 7, then adds the seed 2345 octave at X and Z times 0.2. All three samples pass the offset flag false. If that sum is at or above 0.3, or a second seed 2345 sample at scale 0.09 is at or above 0.8, it returns the biome temperature. Otherwise it returns 0.2. GEN-04 stays failed.
