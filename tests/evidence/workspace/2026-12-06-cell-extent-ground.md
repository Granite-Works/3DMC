# The picture uses the sampled column for the whole cell

| Field | Value |
|---|---|
| Date | 2026-12-06 |
| Requirement | When the view is the sampled column, the picture still uses that sample for the whole cell. Other columns in the cell stay unnamed. Moving the view off that column names the cell sample instead and says it is not this column. |
| Result | A sample at 0, 0 with the view at 0, 0 names the whole cell and keeps ground Y 64 for this column. Go to 1, 0 removes the whole-cell sentence and names the cell sample at 0, 0. GEN-02 and GEN-04 stay failed. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx src/measure.test.ts
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 295 tests, exit 0, duration 32.39s.

This is not a generation pass.
