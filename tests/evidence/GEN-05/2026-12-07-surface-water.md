# Surface water on the declared columns

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-05 diagnostic. The row stays not started. |
| Result | The ocean sea surface matches. The forest columns have no water above the floor. |

The 1.21.11 ocean grid is the box declared before generation. All 49 columns have their highest water block at Y 62. The column prototype, given ocean, reports that same Y on all 49. Sea level is 63, so Y 62 is the top water block. The floor mismatches on that grid stay below this surface.

The 26.3 forest grid is the other box declared before generation. The prototype, given forest, reports no water above the ground on all 49 columns. The world also has no water above the floor. Six columns have water below that floor. The column report does not name water under the floor.

This is not a shore, a river, or a water-boundary pass. GEN-05 stays not started. GEN-02 and GEN-04 stay failed.

The older 26.3 beach and river square, X and Z from 10000 through 10060 at a step of 4, was compared the same way. The stored biome at the floor was supplied. 252 of 256 columns match: 166 have surface water at Y 62 in both, and 86 have none in both. The other four have world water at Y 62 and no reported prototype water. Their prototype floor is sand at Y 62 or Y 63, above the world floor. The sampler was not changed.

| X | Z | World floor | Prototype |
|---:|---:|---:|---|
| 10040 | 10040 | 61 | sand at 62 |
| 10052 | 10036 | 60 | sand at 63 |
| 10056 | 10036 | 57 | sand at 63 |
| 10060 | 10036 | 56 | sand at 63 |
