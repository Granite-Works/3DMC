# Hand-written footprint coverage

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | PLN-11. Distinguishes incomplete/full defined area; no unbounded global claim. |
| Result | The hand-written grid says when its boundary is open and when every cell is included. The same panel says the check is that fixture only. PLN-11 stays NOT STARTED because the row covers a defined search area, not only this grid. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: the open grid says the boundary is not covered, filling the open cell says the full footprint is covered, and both states say the check is the hand-written fixture only. The suite passes.

Observed: 1 test file passed, 20 tests passed, exit 0. Duration 3.04s.

Browser check at `http://127.0.0.1:5173/`, Build planning: the open grid showed "Boundary is not covered." and "This check is the hand-written fixture only. It is not a world search." Filling the open cell changed the first line to "Full footprint is covered." The fixture sentence stayed.
