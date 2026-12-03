# The view names its 16-block chunk

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | FR-MAP-05. A coordinate overlay can name the chunk that contains the view. |
| Result | Block 12, -4 is chunk 0, -1. Hiding view coordinates hides the chunk label. The label says it is not a generated chunk. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/measure.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: chunk indexes use floor division, so 15 is chunk 0, 16 is chunk 1, -1 and -16 are chunk -1, and -17 is chunk -2. The default view shows "Chunk 0, 0. Not a generated chunk." Hiding coordinates removes that text. The suite passes.

Observed: 2 test files passed, 37 tests passed, exit 0. Duration 3.78s.

Browser check at `http://127.0.0.1:5173/`: with view coordinates hidden, the page had no chunk sentence. After showing coordinates, the footer showed "Simulated view X: 12 Z: -4" and "Chunk 0, -1. Not a generated chunk."
