# A saved route that uses the measured waypoint is named

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | A saved route that uses the measured waypoint is named. The distance was not recalculated. |
| Result | Path keeps its waypoint at 0, 4. The measurement keeps that waypoint and the distance stays 9. A route end is not a waypoint. A measurement with no waypoint has no sentence. PLN-08 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/routes.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 170 tests, exit 0, duration 14.44s.
