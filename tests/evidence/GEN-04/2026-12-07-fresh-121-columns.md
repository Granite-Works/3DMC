# Fresh 1.21.11 ocean columns

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04. The row stays failed. |
| Edition / version | Java 1.21.11 |
| Declaration | `tests/evidence/GEN-04/2026-12-07-fresh-121-declaration.md` |
| World | `tests/fixtures/reference-worlds/disposable/java-1.21.11-fresh-2026-12-07` |
| Sample | The declared 49 columns, X and Z from -32 through 64, step 16. |
| Result | 42 of 49 top solids match. 44 of 49 heights match. |

The seed and the columns were written down before the world was generated. The 1.21.11 column prototype was given the scale-1 biome. The sampler was not changed after the columns were read. Scale 1 is deep ocean on 4 columns and ocean on 45.

| X | Z | World | Prototype | Scale 1 |
|---:|---:|---|---|---|
| -32 | 64 | stone at 37 | stone at 45 | deep_ocean |
| -16 | 48 | stone at 46 | gravel at 47 | ocean |
| 0 | 16 | gravel at 54 | dirt at 54 | ocean |
| 0 | 32 | sand at 56 | dirt at 56 | ocean |
| 16 | 64 | stone at 28 | gravel at 47 | ocean |
| 32 | 0 | gravel at 53 | dirt at 53 | ocean |
| 32 | 32 | stone at 43 | gravel at 49 | ocean |
| 48 | 48 | stone at 47 | gravel at 48 | ocean |

GEN-04 stays failed.
