# A route whose linked project is also linked from the measurement is named

| Field | Value |
|---|---|
| Date | 2026-12-04 |
| Requirement | A saved route whose linked project is also linked from the measurement says so. The route is not changed. |
| Result | Path keeps its link to project p and its end at 3, 0. The measurement keeps the same project link and its end at 4, 0. A route with no linked project does not add the sentence. RTE-10 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/routes.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 192 tests, exit 0, duration 16.68s.
