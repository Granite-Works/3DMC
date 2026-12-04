# A saved route that names an unlisted site is named when a site is listed

| Field | Value |
|---|---|
| Date | 2026-12-04 |
| Requirement | Saved routes that name an unlisted site say so when a site is listed. The routes are not changed. |
| Result | Path keeps its end at 3, 0 and its link to ground-66 while ground-66 is avoided and ground-64 stays listed. A listed site does not add the sentence. A route with no linked site does not add the sentence. An empty site list does not add the sentence. RTE-10 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/routes.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 228 tests, exit 0, duration 15.11s.
