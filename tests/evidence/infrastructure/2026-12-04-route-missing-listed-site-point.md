# A saved route with no site point is named when a site is listed

| Field | Value |
|---|---|
| Date | 2026-12-04 |
| Requirement | Saved routes with no site point say so when a site is listed. The routes are not changed. |
| Result | Path keeps its end at 3, 0 and its link to ground-66, and has no saved point. A point at 0, 0 does not add the sentence. A route with no linked site does not add the sentence. An empty site list does not add the sentence. RTE-10 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/routes.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 227 tests, exit 0, duration 14.89s.
