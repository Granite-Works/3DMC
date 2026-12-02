# Shell map fixture

| Field | Value |
|---|---|
| Date | 2026-12-02 |
| Decision | ADR 0005 |
| Result | Observed. Not a REN pass and not a generated world. |

The shell map draws the published 5 by 10 height fixture with Three.js 0.187.0. The overlay says the picture is simulated and is not terrain at the simulated coordinate. Zoom moved the readout from 2× to 4× and the columns drew larger. Foundation still showed placement Y 67, ground Y 66, cut 30, and fill 30.

Command: `pnpm test` and `pnpm typecheck`, both exit 0. Tests: 5 files, 28 tests. The dev server was left up only for the following check and is stopped with that later check.
