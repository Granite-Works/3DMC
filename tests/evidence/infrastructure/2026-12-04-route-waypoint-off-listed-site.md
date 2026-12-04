# A saved route with a waypoint off a listed site is named

| Field | Value |
|---|---|
| Date | 2026-12-04 |
| Requirement | Saved routes with a waypoint off a listed site say so when a site is listed. The routes are not changed. |
| Result | Path keeps its end at 3, 0 and its waypoint at 4, 0 while ground-66 stays listed at 0, 0. A waypoint at 0, 0 does not add the sentence. A route with no waypoint does not add the sentence. An empty site list does not add the sentence. RTE-10 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/routes.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 237 tests, exit 0, duration 16.21s.
