# A route whose linked project is not the measurement project is named

| Field | Value |
|---|---|
| Date | 2026-12-04 |
| Requirement | A saved route whose linked project is not the measurement project says so. The route is not changed. |
| Result | Path keeps its link to project p and its end at 3, 0. The measurement keeps its link to project q and its end at 4, 0. A matching project does not add the sentence. A route with no linked project does not add the sentence. RTE-10 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/routes.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 204 tests, exit 0, duration 12.80s.
