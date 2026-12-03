# A hand-written tunnel can name a proposed excavation

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | A proposed excavation is stored, the length stays 8, and the proposal is not a measured excavation. |
| Result | Proposed excavation 3 keeps length 8. A negative value is not saved. Clearing the field returns excavation to unknown. RTE-08 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/tunnelExcavation.test.ts src/measure.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: all three files pass.

Observed: Vitest passed 3 files and 105 tests, exit 0, duration 7.33s.
