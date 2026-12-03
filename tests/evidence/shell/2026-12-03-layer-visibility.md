# Interface layer visibility

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | O-15 and FR-MAP-05. Layer visibility and overlay opacity. Not a graphics preset. |
| Result | View coordinates and saved marker names can be hidden. The marker stays stored. Overlay opacity accepts 100, 75, and 50. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/layers.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: hiding marker names leaves the stored marker, hiding coordinates says they are hidden, and 50% opacity is 0.5. An opacity of 40 is ignored. The suite passes.

Observed: 2 test files passed, 27 tests passed, exit 0. Duration 3.44s.

Browser check at `http://127.0.0.1:5173/`, Layers: the panel said it is not a graphics preset. Hiding saved markers removed "Saved markers: Camp. Simulated." and left the marker in local storage. Hiding coordinates showed "View coordinates hidden." Overlay opacity 50 set the description opacity to 0.5.
