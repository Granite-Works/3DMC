# A route names the chunks at its ends

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | FR-MAP-05 and FR-ROUTE-01. A saved route names the chunks that contain its ends and its waypoint. |
| Result | A route from 0, 0 through 0, 4 to 20, 0 reads "From chunk 0, 0 to chunk 1, 0. Through chunk 0, 0. Not a generated chunk." |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/measure.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: a direct route from 0, 0 to 3, 0 says both ends are chunk 0, 0. A route to 20, 0 through 0, 4 names chunk 1, 0 at the end and chunk 0, 0 through the waypoint. The suite passes.

Observed: 2 test files passed, 40 tests passed, exit 0. Duration 3.97s.

Browser check at `http://127.0.0.1:5173/`, Infrastructure: saving waypoint 0, 4 and To X 20 showed that chunk sentence and kept the elevation-unknown length line.
