# A saved marker at a site point is named

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | A saved marker at a saved site point is named. The marker was not moved. |
| Result | Camp stays at 1, 2. Path keeps its site point at 1, 2. A marker on a route end and off the site point has no site-point sentence. SEC-09 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/routes.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 163 tests, exit 0, duration 12.27s.
