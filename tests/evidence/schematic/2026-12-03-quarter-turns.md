# Quarter turns follow the hand-written layer

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | FR-SCH-02. A quarter-turn control turns the hand-written layer. Zero leaves it as written. |
| Result | Zero turns show solid/air over unknown/air. One turn shows unknown/solid over air/air. Basement counts stay explicit 2 and unknown 1. SCH-09 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/foundation.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: the layer sentence follows the quarter-turn field. One turn uses the singular label. Clearance counts do not change. The suite passes.

Observed: 2 test files passed, 51 tests passed, exit 0. Duration 4.48s.

Browser check at `http://127.0.0.1:5173/`, Build planning: at 0 the panel showed "Layer after 0 quarter turns: solid air / unknown air. Not a schematic file." After setting quarter turns to 1 it showed "Layer after 1 quarter turn: unknown solid / air air. Not a schematic file." Help showed "The quarter-turn control turns the hand-written layer. Zero leaves that layer as written."
