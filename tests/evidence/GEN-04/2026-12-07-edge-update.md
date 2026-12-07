# Edge shape update

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Result | The edge update was not run. The trunk height was not changed. |

After the leaf distance update, the tree passes flag 3 and the box origin to the edge walk. Along each axis, a change from an empty cell to a filled cell emits the negative face, and a change from a filled cell to an empty cell emits the positive face.

The inside block and the neighbor one step along that face are both asked to update. The level random is passed in. A leaf does not read it. A leaf measures the neighbor as 0 when that neighbor prevents leaf decay, as the neighbor's own distance when it has one, and as 7 otherwise. It adds 1. If that sum is not 1, or the leaf's distance differs from it, the leaf schedules a tick of 1 and returns the same state, so the edge write does not replace it. A state that is a different object is written with the lowest bit of the flag cleared. GEN-06 stays not started.
