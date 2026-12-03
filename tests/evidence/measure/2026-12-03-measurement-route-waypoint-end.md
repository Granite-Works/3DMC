# A saved route waypoint at a measured end is named

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | A saved route with a waypoint at a measured end is named. The distance was not recalculated. |
| Result | Path keeps its waypoint at 0, 4. The measurement stays from 0, 4 to 0, 0 and the distance stays 4. A waypoint off both measured ends has no sentence. PLN-08 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/routes.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 173 tests, exit 0, duration 14.04s.
