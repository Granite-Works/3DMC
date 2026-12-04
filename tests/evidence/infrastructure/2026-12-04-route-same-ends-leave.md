# A same-point route whose waypoint leaves that point is named

| Field | Value |
|---|---|
| Date | 2026-12-04 |
| Requirement | A saved route whose ends are the same point and whose waypoint leaves that point says so. The length was not recalculated. |
| Result | Path stays from 0, 0 to 0, 0 with its waypoint at 1, 0. The length stays 2 and the route stays open. A same-point route with no distinct waypoint stays the infeasible label. RTE-04 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/routes.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 178 tests, exit 0, duration 13.65s.
