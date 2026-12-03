# Go and placement stay inside the horizontal world

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | A coordinate past the horizontal world edge is not used. |
| Result | Go and a hand-written placement stay in place. SCH-04 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx src/workspace.test.ts src/biomeGrid.test.ts src/worldBounds.test.ts
```

Environment: Windows 10, Vitest 5.1.2.

Expected: an X of 30000001 does not move the view or the placement. A stored view past the edge is kept on the edge. The suite passes.

Observed: 4 test files passed, 78 tests passed, exit 0. Duration 6.37s.

Browser check at `http://127.0.0.1:5173/`: Go with X 30000001 left the view at 12, -4. Apply placement with X 30000001 left the placement at 0, 0, 0 and the view at 12, -4. The coordinate fields were cleared afterward.
