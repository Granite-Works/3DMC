# Freeze top layer in the column prototype

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Requirement | GEN-04, GEN-06 |
| Milestone | M0 |
| Result | The placed feature now runs in the prototype. GEN-04 stays failed. GEN-06 stays not started. |
| Seed | `7103849265510283746` |
| Biome origin | Supplied on the command line. Not computed. |
| Official world | Not generated. This is not a reference-world comparison. |

`emcc` is not installed. No WebAssembly module was built. The Java 26.3 overworld multi-noise file is `{ "preset": "minecraft:overworld" }`. Deepslate's JSON loader expects a biome array, so it cannot select that preset. The parameter table is in `OverworldBiomeBuilder.class`.

## Observed surfaces

The same seed and block positions were used for both versions. Only the surface name is recorded.

| Version | X | Supplied biome | Surface | Ground Y |
|---|---:|---|---|---:|
| 26.3 | 400 | snowy_plains | minecraft:snow | 73 |
| 26.3 | 0 | snowy_plains | minecraft:ice | 62 |
| 26.3 | 400 | plains | minecraft:grass_block | 72 |
| 26.3 | 400 | desert | minecraft:sand | 72 |
| 1.21.11 | 400 | snowy_plains | minecraft:snow | 73 |
| 1.21.11 | 0 | snowy_plains | minecraft:ice | 62 |
| 1.21.11 | 400 | plains | minecraft:grass_block | 72 |
| 1.21.11 | 400 | desert | minecraft:grass_block | 72 |

Snow is one block above the dry ground that plains reports at X 400. Ice replaces the top water block. Plains is not given snow. Java 1.21.11 desert did not become sand. Tree placement was not run.
