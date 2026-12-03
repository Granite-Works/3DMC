# A suggested placement can be used or replaced

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | FR-SCH-05 on a hand-written placement suggestion. No schematic file is parsed. |
| Result | The suggestion is X 0, Y 67, Z 0. Using it makes the current placement match. Another integer placement overrides it. Reset returns to 0, 0, 0. SCH-11 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx src/foundation.test.ts
```

Environment: Windows 10, Vitest 5.1.2.

Expected: the suggestion is not applied until the user uses it, and a later placement replaces it. The suite passes.

Observed: 2 test files passed, 67 tests passed, exit 0. Duration 4.81s.

Browser check at `http://127.0.0.1:5173/`, Build planning: using the suggestion showed placement X 0, Y 67, Z 0 and "The current placement matches that suggestion." Reset then restored placement 0, 0, 0. The unknown-air choice stayed counted.
