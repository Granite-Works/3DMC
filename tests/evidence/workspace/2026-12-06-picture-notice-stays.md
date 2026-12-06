# Stopped-picture notice stays

| Field | Value |
|---|---|
| Date | 2026-12-06 |
| Requirement | After the drawing context stops, the status keeps that notice until reload. REN-12 stays not started. |
| Command | `pnpm exec vitest run src/App.test.tsx -t "says the picture stopped|explains what can be tested locally"` |
| Environment | Windows 10.0.19045, Node v24.13.1, Vitest 5.1.2 |

Expected: losing the drawing context shows "The map picture stopped. Saved work stays in this browser." Zooming out afterward leaves that notice in place. Help says the status keeps it until reload.

Observed: 2 passed, 288 skipped, duration 1.87 s. The live map's drawing context was not lost, and its saved zoom was not changed.

On http://127.0.0.1:5173/ after a reload, Help was open and contained "The status keeps that notice until the reload." After the dialog closed, the page still showed simulated zoom 2×, Camp, and Distance 5. The stopped-picture status was absent because the live context was not lost.

The full suite was `pnpm test`. Observed: 26 files, 369 tests passed, duration 45.46 s, exit 0.
