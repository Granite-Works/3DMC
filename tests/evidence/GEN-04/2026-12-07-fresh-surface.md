# Fresh surface columns

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Edition / version | Java 26.3 |
| World | `tests/fixtures/reference-worlds/disposable/java-26.3-fresh-2026-12-07` |
| Seed | `6291048573361902745` |
| Biome origin | Supplied from the stored quart cell. Not computed. |
| Result | Five of six solid surfaces match. One river column does not. |

The solid block is the first block at or below `WORLD_SURFACE` that is not water or air. The prototype result is the column runner after the material rule and freeze-top placement.

| X | Z | Stored biome | Game solid | Game Y | Prototype surface | Prototype Y | Water |
|---:|---:|---|---|---:|---|---:|---|
| 10000 | 10000 | beach | sand | 63 | minecraft:sand | 63 | none |
| 10016 | 10000 | river | dirt | 54 | minecraft:dirt | 54 | 62 |
| 10032 | 10000 | beach | sand | 55 | minecraft:sand | 55 | 62 |
| 10048 | 10000 | beach | gravel | 52 | minecraft:gravel | 52 | 62 |
| 10008 | 10016 | river | sand | 57 | minecraft:dirt | 57 | 62 |
| 10024 | 10044 | beach | sand | 55 | minecraft:sand | 55 | 62 |

The river column at X 10008 Z 10016 has the same solid Y and a different material. The library was not changed to fit that column. GEN-04 stays failed.
