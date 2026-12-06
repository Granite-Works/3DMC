# A saved measurement with a waypoint is named

| Field | Value |
|---|---|
| Date | 2026-12-06 |
| Requirement | A saved measurement with a waypoint says so. The distance is not recalculated. |
| Result | The measurement keeps its end at 3, 0 and its waypoint at 1, 0. No waypoint does not add the sentence. An unsaved measurement does not add the sentence. PLN-08 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/measure.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 260 tests, exit 0, duration 17.07s.
