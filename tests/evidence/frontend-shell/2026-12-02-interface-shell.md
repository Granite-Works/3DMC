# Interface shell

| Field | Value |
|---|---|
| Date | 2026-12-02 |
| Requirements | `UX-01`, `EX-02`, `EX-09` |
| Result | Local shell runs. No acceptance row moves. |

The map is labelled simulated. Version labels remain example selections. No graphics preset or cache control was added.

## Commands

```text
pnpm typecheck
pnpm test
pnpm build
```

Environment: Windows 10, Node v24, pnpm 10.30.0, Vitest 5.1.2, Vite 8.4.0.

## Expected

Typecheck, the seven shell tests, and the production build exit 0. The built script does not contain the buried-treasure catalog name. The browser lists six themes, applies Creative Explorer V1, and reports that Generate is not connected.

## Observed

`pnpm typecheck` exited 0. `pnpm test` reported 2 files and 7 tests passed. `pnpm build` exited 0 and wrote `dist/assets/index-CLCwwpLs.js` (315.58 kB). That file contains the deny-list id `buried-treasure` and does not contain the name `Buried Treasure`.

In the browser at `http://127.0.0.1:5173/`, the closed settings dialog was hidden. Opening it showed Living Atlas V1, Light · Living Atlas V2, Worldcraft V1, Worldcraft V2, Dark · Creative Explorer V1, and Creative Explorer V2. Choosing the dark default closed the dialog and changed the shell colors. Searching `buried` showed "No matching catalog entries in this dimension." Generate showed "Generate is not connected."

The approved compass SVG and biome icons stay out of the bundle while publication rights are open. The map uses a letter compass as a temporary stand-in.
