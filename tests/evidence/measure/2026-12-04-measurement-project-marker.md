# A measurement whose linked project is also linked from a marker is named

| Field | Value |
|---|---|
| Date | 2026-12-04 |
| Requirement | A saved measurement whose linked project is also linked from a marker says so. The distance is not recalculated. |
| Result | The saved measurement keeps its link to project p and its end at 3, 0. Camp keeps the same project link and stays at 12, -4. A measurement with no linked project does not add the sentence. PLN-08 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/measure.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 195 tests, exit 0, duration 14.14s.
