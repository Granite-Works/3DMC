# A measurement with no dimension is named when the workspace has a dimension

| Field | Value |
|---|---|
| Date | 2026-12-04 |
| Requirement | A saved measurement with no dimension says so when the workspace has a dimension. The distance is not recalculated. |
| Result | The measurement keeps its end at 3, 0 and has no saved dimension. The workspace dimension stays Overworld. A measurement that already has a dimension does not add the sentence. No saved measurement does not add the sentence. An empty workspace dimension does not add the sentence. PLN-08 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/measure.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 222 tests, exit 0, duration 14.84s.
