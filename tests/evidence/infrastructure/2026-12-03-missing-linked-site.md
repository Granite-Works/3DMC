# A route with no linked site says so

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | A saved route with no linked site says so when another saved route has one. The ends stay. |
| Result | Also has no site beside Path linked to ground-66, and the panel says no linked site is saved. A list where every route has no site stays silent. RTE-04 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/routes.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 120 tests, exit 0, duration 9.11s.
