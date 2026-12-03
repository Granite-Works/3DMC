# A saved route with one waypoint says so

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | A saved route that includes one waypoint says so on its length summary. The length stays horizontal. |
| Result | Bent at length 9 says it includes one waypoint. A route with no waypoint keeps the previous summary. RTE-04 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/routes.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 118 tests, exit 0, duration 10.11s.
