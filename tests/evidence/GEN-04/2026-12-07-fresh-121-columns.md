# Fresh 1.21.11 ocean columns

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04. The row stays failed. |
| Edition / version | Java 1.21.11 |
| Declaration | `tests/evidence/GEN-04/2026-12-07-fresh-121-declaration.md` |
| World | `tests/fixtures/reference-worlds/disposable/java-1.21.11-fresh-2026-12-07` |
| Sample | The declared 49 columns, X and Z from -32 through 64, step 16. |
| Result | 41 of 49 top solids match by name. 45 of 49 heights match. |

The seed and the columns were written down before the world was generated. The 1.21.11 column prototype was given the scale-1 biome. The sampler was not changed after the columns were read. Scale 1 is deep ocean on 4 columns and ocean on 45.

The top solid skips air, water, and plants. An earlier count also skipped stone variants, so it reported a lower stone. This count keeps those variants.

| X | Z | World | Prototype | Scale 1 | Surface depth |
|---:|---:|---|---|---|---:|
| -32 | 64 | stone variant at 45 | stone at 45 | deep_ocean | 2 |
| -16 | 48 | stone at 46 | gravel at 47 | ocean | 1 |
| 0 | 16 | gravel at 54 | dirt at 54 | ocean | 2 |
| 0 | 32 | sand at 56 | dirt at 56 | ocean | 1 |
| 16 | 64 | stone variant at 43 | gravel at 47 | ocean | 2 |
| 32 | 0 | gravel at 53 | dirt at 53 | ocean | 3 |
| 32 | 32 | stone at 43 | gravel at 49 | ocean | 3 |
| 48 | 48 | stone at 47 | gravel at 48 | ocean | 3 |

On every mismatch the prototype floor is the density ground, not a later surface-rule move. Three columns share that height and differ as gravel or sand against dirt. Two columns are one block apart. Two columns leave the prototype floor inside water, four and six blocks above the world's first solid.

At X 16, Z 64 the density is 0.0367 at the prototype floor and still positive eight blocks lower. At X 32, Z 32 it is 0.0089 at the prototype floor and still positive eight blocks lower. The one-block misses follow the same sign. At X -16, Z 48 the density is 0.0353 at Y 47 and 0.0707 at the world floor Y 46. At X 48, Z 48 it is 0.0061 at Y 48 and 0.0438 at the world floor Y 47. The aquifer does not turn a positive density into water. Those values were not scaled. The find-top cell height on this run was 8. GEN-04 stays failed.
