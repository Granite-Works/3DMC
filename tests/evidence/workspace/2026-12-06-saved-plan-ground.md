# The map names approximate ground at a saved plan column

| Field | Value |
|---|---|
| Date | 2026-12-06 |
| Requirement | The map names approximate ground Y at a saved measurement or a saved route when the sample covers that column. A column outside the sample stays unnamed. Hiding view coordinates hides the number. The distance and the length stay horizontal. |
| Result | A sample at 0, 0 names the measurement start and Path's start while Explore stays open. Far, the measurement end, and Path's waypoint stay unnamed. The saved measurement stays 0, 0 to 3, 4. The saved routes stay Path to 8, 0 and Far to 8, 8. PLN-08 and RTE-04 stay not started. GEN-02 and GEN-04 stay failed. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx src/measure.test.ts
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 290 tests, exit 0, duration 28.45s.

This is not a generation pass.
