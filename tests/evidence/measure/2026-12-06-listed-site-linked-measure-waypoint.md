# A listed site that a measured waypoint uses is named

| Field | Value |
|---|---|
| Date | 2026-12-06 |
| Requirement | A listed site that a measured waypoint uses says so when a measurement is saved. The distance is not recalculated. |
| Result | The measurement keeps its end at 15, -4 and its waypoint at 0, 0 while ground-66 stays listed at 0, 0. A waypoint at 4, 0 does not add the sentence. No waypoint does not add the sentence. An empty site list does not add the sentence. PLN-08 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/measure.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 258 tests, exit 0, duration 16.24s.
