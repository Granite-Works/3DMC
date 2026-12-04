# A saved waypoint at a measured end is named

| Field | Value |
|---|---|
| Date | 2026-12-04 |
| Requirement | A saved waypoint at a measured end is named. The distance was not recalculated. |
| Result | The measurement keeps its waypoint at 0, 0 and its end at 3, 0. The distance stays 3. A waypoint off both ends has no sentence. A measurement with no waypoint has no sentence. PLN-08 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/measure.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 183 tests, exit 0, duration 13.11s.
