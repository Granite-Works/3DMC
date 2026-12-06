# The map names a saved measurement waypoint

| Field | Value |
|---|---|
| Date | 2026-12-06 |
| Requirement | The map names a saved measurement waypoint. Hiding view coordinates still says how many waypoints are saved. The distance stays horizontal. |
| Result | A saved measurement names waypoints 1, 0 and 2, 0. With view coordinates hidden, the map says 2 waypoints and leaves out those points. PLN-08 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx src/measure.test.ts
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 278 tests, exit 0, duration 26.37s.
