# A marker whose linked project is not the measurement project is named

| Field | Value |
|---|---|
| Date | 2026-12-04 |
| Requirement | A saved marker whose linked project is not the measurement project says so. The marker is not moved. |
| Result | Camp stays at 12, -4 and keeps its link to project p. The measurement keeps its link to project q and its end at 3, 0. A matching project does not add the sentence. A marker with no linked project does not add the sentence. SEC-09 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/measure.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 209 tests, exit 0, duration 12.60s.
