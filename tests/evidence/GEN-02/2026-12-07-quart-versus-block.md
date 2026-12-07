# Stored quart biome and block biome

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-02 diagnostic. The row stays failed. |
| Edition / version | Java 26.3 |
| World | `tests/fixtures/reference-worlds/disposable/java-26.3-fresh-2026-12-07` |
| Seed | `6291048573361902745` |
| Library | Xpple Cubiomes `c4d818d`, `quartscan.exe` |
| Result | Scale 4 matched 256 of 256 stored cells. Scale 1 matched 236 of 256. |

The spawn square from X -32 to 64 and Z -32 to 64 was deep ocean at the surface. Scale 4 and scale 1 both matched those 49 columns. That square has no border.

The distant square from X 10000 to 10060 and Z 10000 to 10060 was sampled every 4 blocks, at the `WORLD_SURFACE` height decoded as stored value minus 65. The stored name is the 4×4×4 section cell. It is not a separate resolved block biome.

| Sample | Columns | Scale 4 | Scale 1 |
|---|---:|---:|---:|
| Spawn square, step 16 | 49 | 49 | 49 |
| Distant square, step 4 | 256 | 256 | 236 |

All 20 scale-1 differences are beach against river. Scale 4 names the same biome the chunk stores. The map adapter samples scale 4. GEN-02's recorded failure compared scale 1 with an older world and stays failed. This world was not used to change the library.
