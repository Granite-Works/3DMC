# One column keeps water and vegetation

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | FR-SITE-08 on a labelled column with more than one class. It is not a world profile. |
| Result | The column is water and vegetation. Both labels stay. Neither becomes ground. PLN-01 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx src/foundation.test.ts src/projects.test.ts
```

Environment: Windows 10, Vitest 5.1.2.

Expected: the foundation panel states both labels. The suite passes.

Observed: 3 test files passed, 73 tests passed, exit 0. Duration 4.88s.

Browser check at `http://127.0.0.1:5173/`, Foundation: the panel included "One column is water and vegetation. Both stay labelled. Neither is ground. Not a world profile."
