# A marker keeps its chunk when the view moves

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | FR-MAP-05. A marker names the chunk that contains its own coordinates. |
| Result | A marker at 12, -4 stays in chunk 0, -1 after the view returns to 0, 0, which is chunk 0, 0. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: a marker saved at 0, 0 shows chunk 0, 0. Moving the view to 20, 0 shows chunk 1, 0 for the view and leaves the marker on chunk 0, 0 and at coordinates 0, 0. The suite passes.

Observed: 1 test file passed, 33 tests passed, exit 0. Duration 4.04s.

Browser check at `http://127.0.0.1:5173/`, Markers: saving at the current view produced "Camp 12, -4". After Go to spawn, the view read "Simulated view X: 0 Z: 0" and "Chunk 0, 0. Not a generated chunk." The marker button and "Chunk 0, -1. Not a generated chunk." remained.
