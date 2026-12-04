# A saved measurement with no project placement is named when an elevation is applied

| Field | Value |
|---|---|
| Date | 2026-12-04 |
| Requirement | A saved measurement with no project placement says so when an elevation is applied. The distance is not recalculated. |
| Result | The measurement keeps its end at 3, 0, its link to project p, and a null placement. The applied elevation stays 70. A placement of 0 does not add the sentence. A measurement with no linked project does not add the sentence. No applied elevation does not add the sentence. PLN-08 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/measure.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 231 tests, exit 0, duration 14.92s.
