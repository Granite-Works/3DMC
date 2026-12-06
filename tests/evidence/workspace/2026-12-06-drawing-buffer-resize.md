# Drawing buffer follows the canvas

| Field | Value |
|---|---|
| Date | 2026-12-06 |
| Requirement | REN-08 informed. The row stays not started. |
| Result | A size change sets the drawing buffer from the canvas. Fixture heights stay constant. |

A 640 by 360 canvas sets the buffer to 640 by 360 and frames the orthographic camera to that aspect. A zero canvas uses 1 by 1. The style size is not rewritten. No graphics preset was added.

Command, from the workspace root:

```text
pnpm exec vitest run src/map/syntheticScene.test.ts src/App.test.tsx -t "fits the drawing buffer|says the picture stopped"
```

Observed: 2 passed, 290 skipped, exit 0.

The full suite was then run from the same directory:

```text
pnpm exec vitest run
```

Observed: 26 files passed, 368 tests passed, duration 39.86 s, exit 0.

On the reloaded localhost page, narrowing the canvas to a client width of 420 changed the drawing buffer from 1364 to 420. Restoring the canvas style returned the buffer to 1364. The page still showed Demo terrain, Distance 5, and Camp.
