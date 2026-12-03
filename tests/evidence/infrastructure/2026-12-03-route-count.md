# More than two saved routes name how many were compared

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | More than two saved routes name the count. When every length matches, all of them are counted. |
| Result | Three equal routes say all 3 match. A fourth route 9 blocks longer says 4 routes were compared. Construction effort stays unknown. RTE-09 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/routes.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 103 tests, exit 0, duration 7.32s.
