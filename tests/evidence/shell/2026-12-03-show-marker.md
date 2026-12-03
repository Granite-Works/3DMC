# The view can move to a marker

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | Exploration. The simulated view can move to a saved marker without moving the marker. |
| Result | Showing Camp returned the view from 0, 0 to 12, -4. The stored marker stayed at 12, -4. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: after Go to 20, 0, Show Camp returns the view to 0, 0, leaves the marker at 0, 0, and says "Simulated view moved to the marker. Not a generated location." The suite passes.

Observed: 1 test file passed, 34 tests passed, exit 0. Duration 4.04s.

Browser check at `http://127.0.0.1:5173/`, Markers: saving at the current view, then Go to spawn, showed "Simulated view X: 0 Z: 0". Show Camp restored "Simulated view X: 12 Z: -4", left the button "Camp 12, -4", stored Camp at x 12, z -4, and showed the simulated-view notice.
