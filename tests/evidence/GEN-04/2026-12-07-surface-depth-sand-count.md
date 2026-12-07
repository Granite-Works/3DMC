# Surface depth against sand stacks

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Edition / version | Java 26.3 |
| World | `tests/fixtures/reference-worlds/disposable/java-26.3-fresh-2026-12-07` |
| Seed | `6291048573361902745` |
| Sample | X and Z from 10000 through 10060, step 4. 256 columns. |
| Result | 48 of 55 underwater sand stacks match the prototype surface depth. |

`column.js` prints `surface_depth` when the fifth argument is `stage`. The depth is the floored surface-noise value the material rule already uses.

A column counts when the supporting ground is sand and the first other ground block under that run is sandstone. 136 columns have that shape. 120 of them have a sand count equal to the surface depth plus one.

Floors at Y 62 or 63 are the waterline, where the dry floor rule also runs. Below that line, 55 columns remain and 48 match. The seven misses are beach at both biome scales:

| X | Z | Floor Y | Sand count | Surface depth |
|---:|---:|---:|---:|---:|
| 10004 | 10040 | 58 | 4 | 2 |
| 10032 | 10000 | 55 | 4 | 2 |
| 10036 | 10016 | 55 | 3 | 3 |
| 10036 | 10040 | 61 | 4 | 4 |
| 10036 | 10048 | 61 | 5 | 3 |
| 10040 | 10040 | 61 | 3 | 3 |
| 10052 | 10036 | 60 | 1 | 3 |

The depth formula was not changed. GEN-04 stays failed.
