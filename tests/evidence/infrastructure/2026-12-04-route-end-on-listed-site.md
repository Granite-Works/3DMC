# A saved route with an end at a listed site is named

| Field | Value |
|---|---|
| Date | 2026-12-04 |
| Requirement | Saved routes with an end at a listed site say so when a site is listed. The routes are not changed. |
| Result | Path keeps its start at 0, 0 and its end at 3, 0 while ground-66 stays listed at 0, 0. An end at 12, -4 does not add the sentence. An empty site list does not add the sentence. No saved route does not add the sentence. RTE-10 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/routes.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 236 tests, exit 0, duration 16.16s.
