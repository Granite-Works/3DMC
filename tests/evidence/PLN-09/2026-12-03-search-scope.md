# Fixed scope and viewport search

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | PLN-09. Newly visible area evaluated only in viewport mode, fixed scope respected. |
| Result | Fixed scope adds nothing. Viewport mode adds only the cell that was not already evaluated. PLN-09 stays NOT STARTED because this is not a world search. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/searchScope.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: the saved cell stays, the already visible saved cell is not added again, and cell-c is added only in viewport mode. The suite passes.

Observed: 2 test files passed, 26 tests passed, exit 0. Duration 3.21s.

Browser check at `http://127.0.0.1:5173/`, Build planning: the panel read "Fixed scope kept the saved cells. Added none." Choosing Search mode fixed changed it to "Viewport mode added the newly visible cell. Added cell-c."
