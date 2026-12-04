# A measurement whose linked project is not linked from a saved route is named

| Field | Value |
|---|---|
| Date | 2026-12-04 |
| Requirement | A saved measurement whose linked project is not linked from a saved route says so. The distance is not recalculated. |
| Result | The measurement keeps its link to project p and its end at 3, 0. Path keeps its link to project q and its end at 4, 0. A measurement with no linked project does not add the sentence. No saved route does not add the sentence. PLN-08 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/measure.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 205 tests, exit 0, duration 13.16s.
