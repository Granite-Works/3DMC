# A measurement with no seed is named when the workspace has a seed

| Field | Value |
|---|---|
| Date | 2026-12-04 |
| Requirement | A saved measurement with no seed says so when the workspace has a seed. The distance is not recalculated. |
| Result | The measurement keeps its end at 3, 0 and has no saved seed. The workspace seed field is the decimal string 1, and the workspace is not saved from that field. A measurement that already has a seed does not add the sentence. No saved measurement does not add the sentence. An empty workspace seed does not add the sentence. PLN-08 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/measure.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 221 tests, exit 0, duration 14.23s.
