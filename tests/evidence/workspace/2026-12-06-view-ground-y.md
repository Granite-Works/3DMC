# The status names approximate ground Y at the view

| Field | Value |
|---|---|
| Date | 2026-12-06 |
| Requirement | The status names approximate ground Y when a density sample covers the view column. A column outside the sample stays unknown. Hiding view coordinates hides the number. It is not a validated surface. |
| Result | A sample at 0, 0 names ground Y 64. A sample elsewhere says the view column is unknown. The Nether says ground elevation is unsupported. Hidden coordinates keep the approximate label and omit the number. GEN-02 and GEN-04 stay failed. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx src/measure.test.ts
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 287 tests, exit 0, duration 25.66s.

Localhost check: the illustrative map showed no ground sentence. After Generate, the status said the density sample does not cover the current view column. Reload restored the illustrative map. Measure stayed pressed. This is not a generation pass.
