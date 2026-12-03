# Hand-written collision categories

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | FR-SCH-03. Count a solid meeting separately from vegetation, liquid, structure, intentional air, and unknown. |
| Result | The labelled fixture reports one of each. SCH-08 stays not started. No schematic file was parsed. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/foundation.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: one solid on ground, vegetation, water, and structure, plus one air cell and one unknown surface, produce the six counts of 1. The foundation panel shows that sentence and says it is not a schematic file. The suite passes.

Observed: 2 test files passed, 48 tests passed, exit 0. Duration 4.48s.

Browser check at `http://127.0.0.1:5173/`, Foundation: the panel showed "Hand-written collision. Terrain 1. Vegetation 1. Liquid 1. Structure 1. Intentional air 1. Unknown 1. Not a schematic file."
