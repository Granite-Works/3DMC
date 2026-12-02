# M0-11 synthetic scene — 2026-12-02

Requirement: one scene that can show the published height fixture from above and from an inspection camera. `REN-01`, `REN-03`, and `REN-05` stay `NOT STARTED`. This page is a labelled prototype, not the product acceptance run.

Command:

```text
pnpm test
```

Run from `F:\3DMCWorld\prototypes\render` with pnpm 10.30.0 and Node. `three` 0.187.0, SPDX MIT, confirmed from `node_modules/three/package.json` after install.

Expected: both scene tests pass. The analytical column heights remain 64, 65, 66, 67, and 68, ten times each.

Observed:

```text
✔ one scene switches between top-down and inspection
✔ column values stay on the published fixture
ℹ pass 2
ℹ fail 0
```

Browser check: `py -3 -m http.server 8765` from `prototypes/render`, then `http://127.0.0.1:8765/`. The page text was "Synthetic height field. Not a generated Minecraft world." The top-down button showed a centered 5 by 10 grid. The inspection button showed the same columns as a stepped solid. Returning to top-down restored the grid. The page has no graphics preset, render-distance, cache, or topographic control. The server was stopped after the check.

The mesh height is a presentation scale. `analyticalHeight` on each column keeps the fixture value.
