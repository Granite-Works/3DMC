# Secondary depth against sandstone

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Edition / version | Java 26.3 |
| World | `tests/fixtures/reference-worlds/disposable/java-26.3-fresh-2026-12-07` |
| Seed | `6291048573361902745` |
| Sample | X and Z from 10000 through 10060, step 4. Floors below Y 62. |
| Result | 47 of 48 matching sand stacks have the predicted sandstone count. |

`column.js` prints `surface_secondary` when the fifth argument is `stage`. The value is the floored map of the secondary surface noise from -1..1 onto 0..6. That is the deep-under-floor range.

The 48 columns are the underwater columns whose sand count already equals the surface depth plus one. Sandstone is the run of sandstone directly under that sand.

| | Count |
|---|---:|
| Sand count matches surface depth | 48 |
| Sandstone count matches the floored secondary depth | 47 |

The one miss is X 10032, Z 10056, floor Y 55, four sand, two sandstone. The unfloored secondary depth is 3.04723. The mapping was not changed. GEN-04 stays failed.
