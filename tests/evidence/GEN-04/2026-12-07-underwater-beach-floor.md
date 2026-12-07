# Underwater beach floor

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Edition / version | Java 26.3 |
| World | `tests/fixtures/reference-worlds/disposable/java-26.3-fresh-2026-12-07` |
| Seed | `6291048573361902745` |
| Result | One beach column matches the deep-water sand stack. Two columns with the same supplied biome do not. |

The water condition reads `add_stone_depth`. With beach supplied, surface depth 3, and water height 63, the deep-water rule places four sand blocks and then sandstone.

| X | Z | Stored cell | Scale 1 | World stack from Y 53 | Prototype with beach |
|---:|---:|---|---|---|---|
| 10008 | 10044 | river | beach | sand, sand, sand, sand, sandstone | the same through sandstone |
| 10008 | 10040 | river | beach | sand, dirt, dirt, dirt | four sand, then sandstone |
| 10028 | 10004 | river | beach | gravel, then stone | four sand, then sandstone |

The same three columns with river supplied are dirt at Y 53. `disk_sand` and `disk_gravel` target dirt and grass, so they do not turn sand into gravel. The thresholds were not fitted to these columns. GEN-04 stays failed.
