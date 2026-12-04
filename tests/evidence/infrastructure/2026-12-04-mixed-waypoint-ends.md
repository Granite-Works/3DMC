# Saved waypoints that are not all on an end are named

| Field | Value |
|---|---|
| Date | 2026-12-04 |
| Requirement | Saved routes whose waypoints are not all on an end say so. The lengths stay horizontal. |
| Result | Path keeps its waypoint at 0, 0. Also keeps its waypoint at 1, 0. Both lengths stay 3. Two waypoints that are both off an end do not add the sentence. RTE-04 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/routes.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 180 tests, exit 0, duration 14.16s.
