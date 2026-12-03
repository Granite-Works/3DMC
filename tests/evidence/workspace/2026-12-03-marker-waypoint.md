# A saved marker at a waypoint is named

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | A saved marker at a saved waypoint is named. The marker was not moved. |
| Result | Camp stays at 0, 4. Path keeps its waypoint at 0, 4. A marker on a route end and off the waypoint has no waypoint sentence. SEC-09 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/routes.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 162 tests, exit 0, duration 12.44s.
