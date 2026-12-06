# A saved measurement with no waypoint is named

| Field | Value |
|---|---|
| Date | 2026-12-06 |
| Requirement | A saved measurement with no waypoint says so. The distance is not recalculated. |
| Result | The measurement keeps its end at 3, 0 and has no waypoint. A waypoint at 0, 0 does not add the sentence. An unsaved measurement does not add the sentence. PLN-08 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/measure.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 259 tests, exit 0, duration 16.67s.
