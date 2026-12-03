# A hand-written bridge can name a proposed clearance

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | A proposed clearance is stored, the span stays 16, and the proposal is not a measured clearance. |
| Result | Proposed clearance 4 keeps span 16. A negative value is not saved. Clearing the field returns clearance to unknown. RTE-07 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/bridgeClearance.test.ts src/measure.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: all three files pass.

Observed: Vitest passed 3 files and 103 tests, exit 0, duration 7.10s.
