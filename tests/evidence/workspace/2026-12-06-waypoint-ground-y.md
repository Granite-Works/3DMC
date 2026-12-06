# A density sample can name ground Y at a waypoint

| Field | Value |
|---|---|
| Date | 2026-12-06 |
| Requirement | A density sample can name ground Y at a waypoint. A column outside the sample stays unnamed. Hiding view coordinates hides the number. The distance and the length stay horizontal. |
| Result | A sample at 0, 0 names the measurement waypoint and the route waypoint in the form. The saved measurement stays from 0, 4 to 3, 0 with the waypoint at 0, 0. Distance stays 7. PLN-08 and RTE-04 stay not started. GEN-02 and GEN-04 stay failed. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx src/measure.test.ts
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 289 tests, exit 0, duration 26.61s.

This is not a generation pass.
