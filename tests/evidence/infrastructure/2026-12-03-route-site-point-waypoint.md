# A saved site point at a waypoint is named

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | A saved site point at a waypoint is named. The site point was not moved. |
| Result | Path keeps its site point and waypoint at 0, 4. A site point on an end and off the waypoint has no waypoint sentence. A route with no waypoint has no sentence. RTE-10 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/routes.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 167 tests, exit 0, duration 12.64s.
