# A saved marker with a project and no placement says so

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | A saved marker linked to a project with no placement says so when another saved marker has one. The marker was not moved. |
| Result | Camp stays at 0, 0 with no placement. Also stays at 0, 0 with placement Y 70. One marker has no sentence. SEC-09 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/measure.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 160 tests, exit 0, duration 12.31s.
