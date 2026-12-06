# The map names a saved plan

| Field | Value |
|---|---|
| Date | 2026-12-06 |
| Requirement | The map names a saved measurement and a saved route. Hiding view coordinates hides those numbers. The lines stay horizontal. |
| Result | The map names a measurement from 0, 0 to 3, 4 and a road from 0, 0 to 3, 0. With view coordinates hidden, those numbers are omitted and the lines stay. PLN-08 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx src/measure.test.ts
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 275 tests, exit 0, duration 22.96s.
