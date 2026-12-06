# The pin being placed names a cell sample that is not that marker

| Field | Value |
|---|---|
| Date | 2026-12-06 |
| Requirement | The pin being placed inside a sampled cell but not on the sampled column is named with that cell sample. The sentence says it is not that marker. Hiding marker names hides it. The pin is not saved until the marker is. |
| Result | A sample at 0, 0 names the unsaved Camp pin at 1, 0. The dialog keeps Y unknown. Marker storage stays empty. Opening Layers removes the placing sentence. SEC-09 stays not started. GEN-02 and GEN-04 stay failed. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx src/measure.test.ts
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 295 tests, exit 0, duration 31.03s.

This is not a generation pass.
