# A saved route can name a local project

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | A route can name a local project. A later placement change flags the route. The saved ends stay. |
| Result | A route linked to Lookout at placement Y 70 keeps its ends when that placement becomes 80. Deleting the project leaves the route and says the project is not in the current list. RTE-10 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/routes.test.ts src/projects.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: all three files pass.

Observed: Vitest passed 3 files and 111 tests, exit 0, duration 8.17s.
