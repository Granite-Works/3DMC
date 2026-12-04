# A route whose linked project is not linked from a saved marker is named

| Field | Value |
|---|---|
| Date | 2026-12-04 |
| Requirement | A saved route whose linked project is not linked from a saved marker says so. The route is not changed. |
| Result | Path keeps its link to project p and its end at 3, 0. Camp keeps its link to project q and stays at 12, -4. A route with no linked project does not add the sentence. No saved marker does not add the sentence. RTE-10 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/routes.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 201 tests, exit 0, duration 13.12s.
