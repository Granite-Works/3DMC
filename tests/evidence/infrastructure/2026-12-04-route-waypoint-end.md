# A saved waypoint at a route end is named

| Field | Value |
|---|---|
| Date | 2026-12-04 |
| Requirement | A saved waypoint at a route end is named. The length was not recalculated. |
| Result | Path keeps its waypoint at 3, 0, which is its end. A waypoint off both ends has no sentence. A route with no waypoint has no sentence. RTE-04 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/routes.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 176 tests, exit 0, duration 13.36s.
