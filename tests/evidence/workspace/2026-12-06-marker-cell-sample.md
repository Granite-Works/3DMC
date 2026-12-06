# A saved marker names a cell sample that is not that marker

| Field | Value |
|---|---|
| Date | 2026-12-06 |
| Requirement | A saved marker inside a sampled cell but not on the sampled column is named with that cell sample. The sentence says it is not that marker. Hiding marker names hides it. Hiding view coordinates hides the numbers. The marker stays. |
| Result | A sample at 0, 0 names Camp at 1, 0 and leaves Far at 80, 0 unnamed. Hiding view coordinates hides the cell numbers. Hiding marker names hides the sentence. The saved coordinates stay 1, 0 and 80, 0. SEC-09 stays not started. GEN-02 and GEN-04 stay failed. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx src/measure.test.ts
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 293 tests, exit 0, duration 28.68s.

This is not a generation pass.
