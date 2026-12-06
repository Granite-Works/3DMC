# The map names a saved route waypoint

| Field | Value |
|---|---|
| Date | 2026-12-06 |
| Requirement | The map names a saved route waypoint. Hiding view coordinates still says that a waypoint is saved. The length stays horizontal. |
| Result | A saved road names waypoint 0, 4. With view coordinates hidden, the map says one waypoint and leaves out that point. A measurement with two waypoints says so. RTE-04 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx src/measure.test.ts
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 277 tests, exit 0, duration 23.27s.
