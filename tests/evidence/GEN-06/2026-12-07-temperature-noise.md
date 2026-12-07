# Temperature noise sources

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-06 diagnostic. The row stays not started. |
| Result | The three noise sources were not sampled, and the prototype was not changed. |

Temperature noise is one simplex sample. Its random is a legacy source with seed 1234, wrapped for world generation. The simplex flag is true, which selects origin offset 0 rather than 256.

Biome-info noise is the same kind of simplex sample from legacy seed 2345.

Frozen noise is a stack of three simplex samples from one legacy source with seed 3456, drawn in that order. Each uses origin offset 0. The layers are frequency 1 and amplitude 0.14285715, frequency 0.5 and amplitude 0.2857143, then frequency 0.25 and amplitude 0.5714286.

These are not the decoration feature source. No sample was taken. GEN-04 stays failed.
