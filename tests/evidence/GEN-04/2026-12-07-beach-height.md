# Beach square ground height

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Result | 251 of 256 beach-square floors match. The five misses are local and higher in the prototype. |

The comparison uses the position-seed fix. Each column receives the stored biome at the world floor. The prototype has no carver step.

| X | Z | World floor | Prototype floor | World surface | Prototype surface |
|---:|---:|---:|---:|---|---|
| 10040 | 10040 | 61 | 62 | sand | sand |
| 10060 | 10032 | 62 | 63 | sand | sand |
| 10052 | 10036 | 60 | 63 | sand | sand |
| 10056 | 10036 | 57 | 63 | stone | sand |
| 10060 | 10036 | 56 | 63 | stone | sand |

The three lowest columns sit in one depression a few blocks wide. Adjacent blocks return to Y 63, the same floor the prototype reports. The two sand-count misses that remained after the position-seed fix are the columns at X 10040, Z 10040 and X 10052, Z 10036. Their sand runs are short because the world floor is lower there. The depth formula was not changed.

224 of 256 columns also match the surface name. The same-height name misses are the river and beach border materials already recorded.

On the declared ocean grid, the four height misses are the same kind of gap. The one-block misses sit in neighborhoods already within a block of the prototype floor. The four-block and six-block misses are basins whose rims match that floor. The density function was not scaled. GEN-04 stays failed.
