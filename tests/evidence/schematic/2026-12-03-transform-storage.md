# Hand-written transform storage

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | FR-SCH-02 and SCH-15 behavior on hand-written cells. Restore the transform. A missing file is not a preview. |
| Result | Placement 16, 5, -1, one quarter turn, and the explicit unknown-air choice return after the panel closes and after reload. A malformed record falls back to the default. SCH-15 stays not started. No schematic file was parsed. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/schematicTransform.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: the saved transform is read back. Turns outside 0–3, a non-integer coordinate, or invalid JSON become the default. Reopening Build planning shows the saved placement, turn, and clearance choice, and says the schematic file is missing. The suite passes.

Observed: 2 test files passed, 39 tests passed, exit 0. Duration 4.78s.

Browser check at `http://127.0.0.1:5173/`: after saving turns 1, placement 16, 5, -1, and the unknown-air choice, reload and Build planning showed "Schematic file missing. The saved transform is not a preview.", the placement sentence for 16, 5, -1, "Layer after 1 quarter turn: unknown solid / air air. Not a schematic file.", and explicit clearance 3.
