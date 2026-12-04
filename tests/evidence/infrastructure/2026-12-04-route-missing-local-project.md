# A saved route with no linked project is named when a local project exists

| Field | Value |
|---|---|
| Date | 2026-12-04 |
| Requirement | Saved routes with no linked project say so when a local project exists. The routes are not changed. |
| Result | Path keeps its end at 3, 0 and has no linked project. Lookout keeps id p. A route that already names a project does not add the sentence. No saved route does not add the sentence. No local project does not add the sentence. RTE-10 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/routes.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 206 tests, exit 0, duration 13.03s.
