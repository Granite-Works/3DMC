# A measurement with no linked project is named when a local project exists

| Field | Value |
|---|---|
| Date | 2026-12-04 |
| Requirement | A saved measurement with no linked project says so when a local project exists. The distance is not recalculated. |
| Result | The measurement keeps its end at 3, 0 and has no linked project. Lookout keeps id p. A measurement that already names a project does not add the sentence. No saved measurement does not add the sentence. No local project does not add the sentence. PLN-08 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/measure.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 211 tests, exit 0, duration 12.93s.
