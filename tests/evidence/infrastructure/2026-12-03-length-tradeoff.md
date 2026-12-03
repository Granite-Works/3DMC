# Two saved routes compare horizontal length

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | FR-ROUTE-03 on a labelled length comparison. Construction effort is not known. |
| Result | Bent at length 9 is 6 blocks longer than Path at length 3. Equal lengths say so. A single route has no comparison. RTE-09 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx src/measure.test.ts src/routes.test.ts
```

Environment: Windows 10, Vitest 5.1.2.

Expected: the comparison names the longest against the shortest and does not call that difference a construction cost. The suite passes.

Observed: 3 test files passed, 62 tests passed, exit 0. Duration 4.58s.

Browser check at `http://127.0.0.1:5173/`, Infrastructure: stored routes of equal length said "Seed check and Path have the same horizontal length. Construction effort is unknown." Saving Bent then showed "Bent is 6 blocks longer than Path. That difference is horizontal length only. Construction effort is unknown." Bent was deleted after the check.
