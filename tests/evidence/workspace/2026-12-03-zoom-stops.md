# Zoom stops at 1× and 8×

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | Zoom does not continue past the ends of the scale. |
| Result | Zoom out at 1× stays there. Zoom in at 8× stays there. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx src/foundation.test.ts
```

Environment: Windows 10, Vitest 5.1.2.

Expected: the notice names the end of the scale and the zoom does not change. The suite passes.

Observed: 2 test files passed, 99 tests passed, exit 0. Duration 6.67s.

Browser check at `http://127.0.0.1:5173/`: zooming in past 8× showed that notice and left the zoom at 8×. Two zoom-out steps returned the view to 2×.
