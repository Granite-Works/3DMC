# A marker whose linked project is also linked from the measurement is named

| Field | Value |
|---|---|
| Date | 2026-12-04 |
| Requirement | A saved marker whose linked project is also linked from the measurement says so. The marker is not moved. |
| Result | Camp stays at 12, -4 and keeps its link to project p. The measurement keeps the same project link and its end at 3, 0. A marker with no linked project does not add the sentence. SEC-09 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/measure.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 197 tests, exit 0, duration 14.34s.
