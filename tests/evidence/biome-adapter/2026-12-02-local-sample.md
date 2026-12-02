# Local biome adapter smoke sample

| Field | Value |
|---|---|
| Date | 2026-12-02 |
| Command | `biomegrid.exe`, from `prototypes/generation/xpple-biome-probe` |
| Library | Xpple Cubiomes static library already built in this workspace |
| Result | Both library profiles returned cells. This is not a GEN-02 or GEN-04 pass. |

The adapter prints a stored-cell biome at Y=64. The status line marks elevation, water, and vegetation unsupported. The same four cells changed between seed `1` and seed `2`. On this small window the two profiles returned the same names. That is not a version-wide comparison.

Seed `1`, Java profile `1.21.11`, origin `0,0`, 2 by 2, step 64:

```text
x=0 z=0 biome=deep_ocean
x=64 z=0 biome=deep_ocean
x=0 z=64 biome=ocean
x=64 z=64 biome=ocean
```

Seed `2` on the same window returned `forest` for all four cells, on both `1.21.11` and `26.3`.

Seed `-7`, profile `1.21.11`, one cell at `-64,-64`, returned `deep_frozen_ocean`.

In the browser, Generate on seed `847291630` at view X 12 Z -4 replaced the fixture with a coloured cell grid. The overlay read Java 26.3, step 16, and `frozen-ocean`, and it stated that elevation, water, and vegetation are unsupported. Zoom changed the step from 32 to 16 and loaded again.

Shell checks after that session: `pnpm test` and `pnpm typecheck`. GEN-02 and GEN-04 were not remeasured and stay failed.
