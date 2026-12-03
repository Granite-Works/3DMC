# Hand-written layer mirror

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | FR-SCH-02. Show a horizontal mirror of the hand-written layer. |
| Result | The panel shows "Mirrored layer: air solid / air unknown. Not a schematic file." Mirroring does not change the basement air counts. SCH-09 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/foundation.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: the layer solid/air over unknown/air mirrors to air/solid over air/unknown. Basement counts stay explicit 2 and unknown 1. The suite passes.

Observed: 2 test files passed, 51 tests passed, exit 0. Duration 4.49s.

Browser check at `http://127.0.0.1:5173/`, Build planning: the panel showed "Mirrored layer: air solid / air unknown. Not a schematic file."
