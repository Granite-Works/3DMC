# Fresh interior biome cells

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-02 diagnostic. The row stays failed. |
| Sample | The 49 columns already declared for each fresh world, X and Z from -32 through 64, step 16. The biome is read at the top solid. |

| World | Version | Stored cells matching scale 4 | Stored cells matching scale 1 |
|---|---|---:|---:|
| `java-26.3-fresh-b-2026-12-07` | Java 26.3 | 49 | 49 |
| `java-1.21.11-fresh-2026-12-07` | Java 1.21.11 | 49 | 49 |

The 26.3 columns are forest. The 1.21.11 columns are ocean or deep ocean. Scale 4 and scale 1 agree with the stored cell on both interiors. The beach and river border sample remains the scale-1 disagreement. The sampler was not changed. GEN-02 stays failed.
