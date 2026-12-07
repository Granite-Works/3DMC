# 1.21.11 octave sample

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-06 diagnostic. The row stays not started. |
| Result | The sample was not taken, and the prototype was not changed. |

The octave sample starts its frequency at 2 raised to the highest octave and its amplitude at 1 divided by 2 raised to the octave count, minus 1. Each present unit adds its two-dimensional sample, multiplied by the amplitude. The arguments are the coordinates times the frequency. The boolean adds that unit's first offset to X and its second offset to Z when true, and adds 0 when false. Frequency is then halved and amplitude doubled, including for an empty slot. The third offset is not used. For these temperature lists the highest octave is 0, so the frequency starts at 1. One octave starts at amplitude 1. Three octaves start at 1/7.

The unit sample is three corners. The skew factor is 0.5 times (square root of 3, minus 1). The unskew factor is (3 minus the square root of 3) divided by 6. Corner indices use a floor that goes toward negative infinity. Each corner contribution is zero when 0.5 minus the sum of the squared offsets is negative, and otherwise that value to the fourth times the stored gradient dotted with the offsets. The Z offset is 0. The three contributions are summed and multiplied by 70. The gradient index is the permutation lookup modulo 12. Sixteen gradients are stored.

The height-adjusted temperature calls the seed 1234 noise at block X and Z divided by 8, with the offset flag false, then multiplies by 8. At or below sea level plus 17 it returns the modifier result. No coordinate was sampled. GEN-04 stays failed.
