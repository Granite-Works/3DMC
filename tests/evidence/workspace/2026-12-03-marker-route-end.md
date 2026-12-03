# A saved marker at a route end is named

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | A saved marker at a saved route end is named. The marker was not moved. |
| Result | Camp stays at 0, 0. Path stays from 0, 0 to 3, 0. A marker off both ends has no sentence. SEC-09 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/routes.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 160 tests, exit 0, duration 12.30s.
