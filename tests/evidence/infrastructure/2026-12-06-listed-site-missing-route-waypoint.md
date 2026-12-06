# A listed site that no saved waypoint uses is named

| Field | Value |
|---|---|
| Date | 2026-12-06 |
| Requirement | A listed site that no saved waypoint uses says so when a route is saved. The routes are not changed. |
| Result | Path keeps its end at 3, 0 and has no waypoint while ground-66 stays listed at 0, 0. A waypoint at that listed point does not add the sentence. No saved route does not add the sentence. An empty site list does not add the sentence. RTE-10 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/routes.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 249 tests, exit 0, duration 16.45s.
