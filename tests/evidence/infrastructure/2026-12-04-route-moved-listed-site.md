# A saved route whose site point differs from the listed site is named

| Field | Value |
|---|---|
| Date | 2026-12-04 |
| Requirement | Saved routes whose site point differs from the listed site say so when a site is listed. The routes are not changed. |
| Result | Path keeps its end at 3, 0 and its saved site point at 4, 0 while ground-66 stays listed at 0, 0. A saved point that matches the listed site does not add the sentence. A route with no saved point does not add the sentence. An empty site list does not add the sentence. RTE-10 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/routes.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 229 tests, exit 0, duration 15.12s.
