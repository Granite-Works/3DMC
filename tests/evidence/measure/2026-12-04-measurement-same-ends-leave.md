# A same-point measurement whose waypoint leaves that point is named

| Field | Value |
|---|---|
| Date | 2026-12-04 |
| Requirement | A saved measurement whose ends are the same point and whose waypoint leaves that point says so. The distance was not recalculated. |
| Result | The measurement stays from 0, 0 to 0, 0 with its waypoint at 1, 0. The distance stays 2. The same-point path sentence stays off. A waypoint on the shared point has no leave sentence. PLN-08 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/measure.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 185 tests, exit 0, duration 13.50s.
