# Surface material follows the supplied biome

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Edition / version | Java 26.3 |
| World | `tests/fixtures/reference-worlds/disposable/java-26.3-fresh-2026-12-07` |
| Seed | `6291048573361902745` |
| Result | The one material miss follows the block biome. The other border follows the stored cell. The sampler was not changed. |

The earlier six-column note compared the prototype with the stored quart biome. One river column was sand in the world and dirt in the prototype.

| X | Z | Solid Y | Stored cell | Scale 1 | Game solid | Prototype with stored cell | Prototype with scale 1 |
|---:|---:|---:|---|---|---|---|---|
| 10008 | 10016 | 57 | river | beach | sand | dirt | sand |
| 10024 | 10044 | 55 | beach | river | sand | sand | dirt |

Scale 4 matches the stored cell at both columns. Supplying beach produces sand. Supplying river produces dirt. The world is sand at both, so one column agrees with the block sample and the other agrees with the stored cell.

The same square has 20 columns where scale 4 and scale 1 differ. The solid under the surface is:

| Stored cell | Scale 1 | Solid | Columns |
|---|---|---|---:|
| river | beach | sand | 7 |
| river | beach | gravel | 4 |
| beach | river | dirt | 4 |
| beach | river | gravel | 2 |
| beach | river | sand | 2 |
| beach | river | seagrass | 1 |

The column prototype was then given the scale-1 biome for those 20 columns. It matched the solid material on 14 and the solid Y on 19. The misses are sand against gravel at two beach columns, sand or gravel against dirt at three columns whose block sample is river, and seagrass one block above the prototype's dirt. The beach surface sequence places sand, or sandstone on a ceiling. It does not place gravel, so those two gravel results did not come from that sequence. The sampler was not changed. GEN-04 stays failed.
