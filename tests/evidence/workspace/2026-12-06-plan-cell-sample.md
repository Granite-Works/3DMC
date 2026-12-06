# A saved plan point names a cell sample that is not that column

| Field | Value |
|---|---|
| Date | 2026-12-06 |
| Requirement | A saved measurement or route point inside a sampled cell but not on the sampled column is named with that cell sample. The line being placed uses the same rule. Hiding view coordinates hides the numbers. The distance and the length stay horizontal. |
| Result | A sample at 0, 0 names the measurement start and Path's start at 1, 0. The ends at 80, 0 stay unnamed. The route form names its end at 3, 0 as a cell sample and its start at 0, 0 as the covered column. The saved measurement stays 1, 0 to 80, 0. The saved route stays Path to 80, 0. PLN-08 and RTE-04 stay not started. GEN-02 and GEN-04 stay failed. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx src/measure.test.ts
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 294 tests, exit 0, duration 30.39s.

This is not a generation pass.
