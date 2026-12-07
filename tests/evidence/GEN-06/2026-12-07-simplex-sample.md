# 26.3 simplex sample

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-06 diagnostic. The row stays not started. |
| Result | No coordinate was sampled, and the prototype was not changed. |

The two-dimensional simplex sample adds the stored X and Z offsets, then uses the same three-corner formula as the 1.21.11 unit. The skew is 0.5 times (square root of 3, minus 1). The unskew is (3 minus the square root of 3) divided by 6. The result is the sum of the three corners multiplied by 70, returned as a float.

The origin value 0, selected by the true constructor flag, still consumes three double draws and stores zero offsets. The permutation is 256 signed bytes, shuffled by a bounded draw of 256 minus the index, and a lookup masks the byte with 255.

A noise stack samples each layer at the coordinates times that layer's frequency and adds the layer amplitude times the sample. The frozen stack therefore uses frequencies 1, 0.5, and 0.25 with amplitudes 0.14285715, 0.2857143, and 0.5714286. It does not walk a shared octave table. GEN-04 stays failed.
