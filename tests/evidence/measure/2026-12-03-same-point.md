# A measurement with the same ends says so

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | A measurement whose ends are the same point says so. The distance stays. |
| Result | Distance 0 is kept and named. PLN-08 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx src/measure.test.ts src/projects.test.ts src/routes.test.ts
```

Environment: Windows 10, Vitest 5.1.2.

Expected: the ends stay and the distance is 0. A waypoint that leaves that point is not the same-point sentence. The suite passes.

Observed: 4 test files passed, 96 tests passed, exit 0. Duration 6.77s.

Browser check at `http://127.0.0.1:5173/`, Measure: ends at 0, 0 showed Distance 0 and the same-point sentence. The measurement was then saved again from 0, 0 to 3, 4.
