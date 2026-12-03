# A saved route end at the measured waypoint is named

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | A saved route with an end at the measured waypoint is named. The distance was not recalculated. |
| Result | Path stays from 0, 0 to 3, 0. The measurement stays from 1, 0 to 4, 0 with its waypoint at 0, 0, and the distance stays 5. A point off both ends has no sentence. PLN-08 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/routes.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 172 tests, exit 0, duration 14.46s.
