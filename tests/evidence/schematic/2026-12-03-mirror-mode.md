# A saved mirror of the hand-written layer

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | FR-SCH-02. Mirroring is part of the hand-written transform. Reset turns it off. |
| Result | Mirror on, with one saved quarter turn, shows air/air over unknown/solid. Reload keeps that mirror. Reset turns it off and leaves the explicit unknown-air choice. A stored transform without a mirror field stays unmirrored. SCH-06 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/schematicTransform.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: at zero turns the mirrored layer is air/solid over air/unknown. Reopening the panel keeps the mirror. Reset restores the written layer and does not clear the unknown-air choice. The suite passes.

Observed: 2 test files passed, 41 tests passed, exit 0. Duration 5.03s.

Browser check at `http://127.0.0.1:5173/`, Build planning: with the saved one quarter turn, turning the mirror on showed "Mirror is on. The layer is mirrored, then turned." and "Layer after 1 quarter turn: air air / unknown solid. Not a schematic file." Reload kept both. Reset showed "Mirror is off." and the written layer, and left explicit clearance 3.
