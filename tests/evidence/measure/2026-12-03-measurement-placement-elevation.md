# A measured elevation that differs from the linked placement is named

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | A saved measurement whose proposed elevation differs from its linked project placement says so. The distance was not recalculated. |
| Result | The measurement keeps proposed elevation 80 and linked placement 70. The distance stays 3. Equal values have no sentence. A missing placement has no sentence. PLN-08 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/measure.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 175 tests, exit 0, duration 12.77s.
