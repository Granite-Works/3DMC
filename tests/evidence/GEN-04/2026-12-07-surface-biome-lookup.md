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

Scale 4 matches the stored cell at both columns. Supplying beach produces sand. Supplying river produces dirt. The world is sand at both, so one column agrees with the block sample and the other agrees with the stored cell. Neither lookup explains both. GEN-04 stays failed.
