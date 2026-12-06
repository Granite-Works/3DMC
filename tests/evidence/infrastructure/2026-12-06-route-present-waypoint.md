# A saved route with a waypoint is named

| Field | Value |
|---|---|
| Date | 2026-12-06 |
| Requirement | A saved route with a waypoint says so when a route is saved. The routes are not changed. |
| Result | Path keeps its end at 3, 0 and its waypoint at 1, 0. A route with no waypoint does not add the sentence. No saved route does not add the sentence. RTE-10 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/routes.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 256 tests, exit 0, duration 17.58s.
