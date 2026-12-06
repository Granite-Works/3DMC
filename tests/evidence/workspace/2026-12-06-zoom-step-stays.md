# Zoom step after the map picture stops

| Field | Value |
|---|---|
| Date | 2026-12-06 |
| Requirement | After the drawing context stops, the zoom step stays until reload. REN-12 stays not started. |
| Command | `pnpm exec vitest run src/App.test.tsx -t "says the picture stopped|explains what can be tested locally"` |
| Environment | Windows 10.0.19045, Node v24.13.1, Vitest 5.1.2 |

Expected: after the drawing context is lost, Zoom in leaves the step at 1× and the stopped-picture notice stays. Help says the zoom step stays until reload.

Observed: 2 passed, 288 skipped, duration 1.81 s. The live map was not zoomed and its drawing context was not lost.

On http://127.0.0.1:5173/ after a reload, Help was open and contained "The zoom step stays until that reload." After the dialog closed, the page still showed simulated zoom 2×, Camp, and Distance 5.

The full suite was `pnpm test`. Observed: 26 files, 369 tests passed, duration 45.04 s, exit 0.
