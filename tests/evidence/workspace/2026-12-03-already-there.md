# A move to the current view says so

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | Go to spawn stays put when the view is already at 0, 0. A move to the current view says so. |
| Result | The view stays. The notice does not claim a move. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: spawn at 0, 0 stays there, Go to the current coordinates stays there, and Show on the current marker stays there. The suite passes.

Observed: 1 test file passed, 81 tests passed, exit 0. Duration 7.01s.

Browser check at `http://127.0.0.1:5173/`: Show Camp at 12, -4 said the view was already at the marker. Go to spawn returned to 0, 0, and a second click said it was already there. Go then restored 12, -4.
