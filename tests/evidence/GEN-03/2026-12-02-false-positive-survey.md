# Structure candidate survey

| Field | Value |
|---|---|
| Date | 2026-12-02 |
| Test | GEN-03 |
| Seeds | Preliminary `7483274039274618531`; holdout `5901847263319052847` |
| Versions | Official Java 26.3 and Java 1.21.11 |
| Result | No false positive in a generated candidate chunk. Not an inventory pass. GEN-03 stays not started. |

A false positive here means the library returned a non-zero viable result for a candidate chunk that was generated and contained no allowlisted start of that kind. A candidate whose chunk was not generated is unchecked. It is not counted as a false positive. A rejected candidate was generated, returned viable 0, and had no matching start. `isViableStructurePos` is a raw return value, not a count of structures.

The scanner kept only village, ocean ruin, shipwreck, mineshaft, and ruined portal starts. Ids containing buried, treasure, chest, or ore were skipped and not printed. No loot call was made.

## Preliminary seed

Both versions, 704 generated overworld chunks:

| Kind | Starts | Regions queried | Confirmed | Rejected | False positive | Unchecked | Missed start |
|---|---:|---:|---:|---:|---:|---:|---:|
| village | 1 | 8 | 1 | 0 | 0 | 7 | 0 |
| ocean ruin | 1 | 9 | 1 | 1 | 0 | 7 | 0 |
| shipwreck | 0 | 9 | 0 | 1 | 0 | 8 | 0 |
| mineshaft | 0 | 704 | 0 | 0 | 0 | 0 | 0 |
| ruined portal | 1 | 8 | 1 | 0 | 0 | 7 | 0 |

The generated preliminary chunks contained no shipwreck or mineshaft start. The mineshaft call returned no attempt in those 704 chunks. The library attempt chance is 0.004 per chunk, so this is an observation about the generated set, not a claim that mineshafts never generate.

## Holdout seed

Both versions, 754 generated overworld chunks:

| Kind | Starts | Regions queried | Confirmed | Rejected | False positive | Unchecked | Missed start |
|---|---:|---:|---:|---:|---:|---:|---:|
| village | 0 | 8 | 0 | 1 | 0 | 7 | 0 |
| ocean ruin | 1 | 12 | 1 | 1 | 0 | 10 | 0 |
| shipwreck | 1 | 10 | 1 | 0 | 0 | 9 | 0 |
| mineshaft | 2 | 754 | 2 | 0 | 0 | 0 | 0 |
| ruined portal | 0 | 8 | 0 | 0 | 0 | 8 | 0 |

The two mineshaft starts and the shipwreck start matched the library candidate chunks. No generated candidate of these five kinds was viable without a matching start.

## Command

From `prototypes/generation/reference-sample`, list starts, then from `prototypes/generation/xpple-biome-probe` run `falsepos.exe` with the version and seed. Region input for 26.3 is `dimensions/minecraft/overworld/region`. Region input for 1.21.11 is `world/region`.

Environment: Windows 10, UCRT64 GCC 16.2.0, pinned Xpple Cubiomes `c4d818d`. The disposable worlds were already generated. The engine is not selected.
