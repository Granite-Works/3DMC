# The status names a cell sample that is not this column

| Field | Value |
|---|---|
| Date | 2026-12-06 |
| Requirement | When the view sits inside a sampled cell but not on the sampled column, the status names that cell sample and says it is not this column. Hiding view coordinates hides those numbers. |
| Result | A sample at 0, 0 names ground Y 64 at that view. Moving the view to 1, 0 leaves that column unknown and names the cell sample at 0, 0 as not this column. Hiding view coordinates hides the cell numbers. GEN-02 and GEN-04 stay failed. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx src/measure.test.ts
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 292 tests, exit 0, duration 29.52s.

This is not a generation pass.
