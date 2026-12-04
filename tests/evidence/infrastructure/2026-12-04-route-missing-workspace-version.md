# A saved route with no version is named when the workspace has a version

| Field | Value |
|---|---|
| Date | 2026-12-04 |
| Requirement | Saved routes with no version say so when the workspace has a version. The routes are not changed. |
| Result | Path keeps its end at 3, 0 and has no saved version. The workspace version stays 1.21.11. A route that already has a version does not add the sentence. No saved route does not add the sentence. An empty workspace version does not add the sentence. RTE-10 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/routes.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 210 tests, exit 0, duration 14.18s.
