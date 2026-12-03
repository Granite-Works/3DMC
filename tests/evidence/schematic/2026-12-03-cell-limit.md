# A hand-written layer states a cell limit

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | FR-SCH-01 on a hand-written cell limit. No schematic file is parsed. |
| Result | The written layer has 4 cells. The limit is 8, so it stays. A 9-cell layer is not loaded. SCH-13 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx src/foundation.test.ts src/projects.test.ts src/routes.test.ts
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both sentences appear, and the 9-cell layer is refused. The suite passes.

Observed: 4 test files passed, 81 tests passed, exit 0. Duration 4.82s.

Browser check at `http://127.0.0.1:5173/`, Build planning: both the 4-cell sentence and the refused 9-cell sentence were visible.
