# A density sample can name ground Y at a marker

| Field | Value |
|---|---|
| Date | 2026-12-06 |
| Requirement | A density sample can name ground Y at a saved marker and at the pin being placed. A column outside the sample stays unknown. Hiding view coordinates hides the number. Hiding marker names hides that sentence. The marker is not moved. |
| Result | A sample at 0, 0 names Camp and leaves Far unnamed. The placing pin uses the same column. The saved coordinates stay 0, 0 and 3, 4. SEC-09 stays not started. GEN-02 and GEN-04 stay failed. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx src/measure.test.ts
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 288 tests, exit 0, duration 25.34s.

This is not a generation pass.
