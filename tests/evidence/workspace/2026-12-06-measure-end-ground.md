# A density sample can name ground Y at a measured end

| Field | Value |
|---|---|
| Date | 2026-12-06 |
| Requirement | A density sample can name ground Y at a measured end. A column outside the sample stays unknown. Hiding view coordinates hides the number. The distance stays horizontal. |
| Result | A sample at 0, 0 names start ground Y 64 and leaves the end unknown. Hidden coordinates omit 64. The existing elevation sentence stays. PLN-08 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx src/measure.test.ts
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 287 tests, exit 0, duration 25.07s.

Localhost check: before Generate, the measurement still said elevation is unknown and distance 5. After Generate, the start column was covered by an approximate sample and the end was not. The distance stayed 5. Reload restored the illustrative map. This is not a generation pass.
