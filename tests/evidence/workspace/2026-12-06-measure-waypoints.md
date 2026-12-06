# A measurement can keep more than one waypoint

| Field | Value |
|---|---|
| Date | 2026-12-06 |
| Requirement | A right-click while Measure is selected sets the start and the next right-click sets the end. Shift-right-click adds another waypoint. The distance stays horizontal. |
| Result | The saved measurement stores the first waypoint in the existing fields and a second waypoint in the waypoint list. The distance is 48. Elevation stays unknown. PLN-08 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx src/measure.test.ts
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 268 tests, exit 0, duration 21.78s.
