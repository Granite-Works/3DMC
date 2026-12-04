# Saved site points that are not all on an end are named

| Field | Value |
|---|---|
| Date | 2026-12-04 |
| Requirement | Saved routes whose site points are not all on an end say so. The lengths stay horizontal. |
| Result | Path keeps its site point at 0, 0. Also keeps its site point at 1, 0. Both lengths stay 3. A route with a site and no saved point does not add the sentence. RTE-10 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/routes.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 181 tests, exit 0, duration 13.37s.
