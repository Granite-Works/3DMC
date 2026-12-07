# Forest tree draw, declared before generation

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. This declaration is not a pass. |
| Edition / version | Java 26.3 |
| Seed | 5362825307541348407 |
| Box | X and Z from -32 through 64. |
| Feature | Forest vegetation step 9, index 2. Count 10 weight 9, 11 weight 1, then in_square. |
| Method | Generate the box. Score a chunk only when its center surface biome is forest. Compare those attempt columns with oak and birch logs. Do not change the index after seeing the logs. |

The world directory is tests/fixtures/reference-worlds/disposable/java-26.3-fresh-c-2026-12-07.
