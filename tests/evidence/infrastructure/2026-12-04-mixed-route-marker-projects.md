# Saved route projects that are not all linked from a marker are named

| Field | Value |
|---|---|
| Date | 2026-12-04 |
| Requirement | Saved routes whose linked projects are not all linked from a marker say so. The lengths stay horizontal. |
| Result | Path keeps its link to project p. Also keeps its link to project q. Camp keeps its link to project p and stays at 12, -4. Both lengths stay 3. A route without a linked project does not add the sentence. RTE-10 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/routes.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 196 tests, exit 0, duration 15.00s.
