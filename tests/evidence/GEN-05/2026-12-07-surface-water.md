# Surface water on the declared columns

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-05 diagnostic. The row stays not started. |
| Result | The ocean sea surface matches. The forest columns have no water above the floor. |

The 1.21.11 ocean grid is the box declared before generation. All 49 columns have their highest water block at Y 62. The column prototype, given ocean, reports that same Y on all 49. Sea level is 63, so Y 62 is the top water block. The floor mismatches on that grid stay below this surface.

The 26.3 forest grid is the other box declared before generation. The prototype, given forest, reports no water above the ground on all 49 columns. The world also has no water above the floor. Six columns have water below that floor. The column report does not name water under the floor.

This is not a shore, a river, or a water-boundary pass. GEN-05 stays not started. GEN-02 and GEN-04 stay failed.
