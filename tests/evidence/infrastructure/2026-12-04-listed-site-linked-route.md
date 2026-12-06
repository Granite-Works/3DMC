# A listed site that a saved route names is named

| Field | Value |
|---|---|
| Date | 2026-12-04 |
| Requirement | A listed site that a saved route names says so when a route is saved. The routes are not changed. |
| Result | Path keeps its end at 3, 0 and its link to ground-66 while ground-66 stays listed. A route with no linked site does not add the sentence. No saved route does not add the sentence. An empty site list does not add the sentence. RTE-10 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/routes.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 242 tests, exit 0, duration 16.29s.
