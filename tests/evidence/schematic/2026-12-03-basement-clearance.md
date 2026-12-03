# Hand-written basement clearance

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | FR-SCH-04. Count explicit interior air and flag unknown air. Do not flatten the footprint. |
| Result | The hand-written layer reports explicit clearance 2 and unknown air 1. An explicit choice makes that 3 and 0. SCH-09 stays not started. No schematic file was parsed. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/foundation.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: two air cells and one unknown cell. A quarter turn keeps those counts. The button that counts unknown air changes the sentence and can be reversed. The suite passes.

Observed: 2 test files passed, 51 tests passed, exit 0. Duration 4.52s.

Browser check at `http://127.0.0.1:5173/`, Build planning: the panel showed "Explicit clearance 2. Unknown air 1. A quarter turn does not change that. The footprint was not flattened. Not a schematic file." After "Count unknown air as clearance" it showed "Explicit clearance 3. Unknown air 0. Counted by an explicit choice. The footprint was not flattened. Not a schematic file."
