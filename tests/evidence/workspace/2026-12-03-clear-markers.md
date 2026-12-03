# Saved markers can be cleared

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | Saved markers can be removed from this browser. They are not generated locations. |
| Result | Clearing removes the markers and leaves the view. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx src/measure.test.ts
```

Environment: Windows 10, Vitest 5.1.2.

Expected: the marker list is empty and the view stays. The suite passes.

Observed: 2 test files passed, 79 tests passed, exit 0. Duration 6.05s.

Browser check at `http://127.0.0.1:5173/`, Markers: clearing removed Camp and left the view at 12, -4. Camp was written back and was shown again after reload.
