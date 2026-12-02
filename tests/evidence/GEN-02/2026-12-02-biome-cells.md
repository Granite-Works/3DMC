# Stored biome cells, after the preliminary comparison

| Field | Value |
|---|---|
| Date | 2026-12-02 |
| Tests | GEN-02, with observations for GEN-03, GEN-04, GEN-05, GEN-06, and GEN-07 |
| Library | Xpple Cubiomes `c4d818d` |
| Result | The preliminary block comparison stays failed. A separate quart-cell measurement is recorded here and does not replace it. |

The preliminary 16-column comparison used `getBiomeAt` at scale 1. That call applies 3D voronoi and can select a neighboring quart. The official chunk stores one biome per 4×4×4 cell, and the game's block biome is that cell. The matching library call for the stored cell is scale 4 at `(x >> 2, y >> 2, z >> 2)`.

This file does not change the preliminary result. Seed `7483274039274618531` remains the seed on which the scale-4 convention was diagnosed. Seed `5901847263319052847` was written down before the library ran on it.

## Preliminary seed, stored cells

Java 26.3 and Java 1.21.11, same seed, 279 full chunks, one column per quart at the scanned surface.

| Version | Columns | Scale 4 | Scale 1 |
|---|---:|---:|---:|
| 26.3 | 4464 | 4463 | 4280 |
| 1.21.11 | 4464 | 4463 | 4273 |

The scale-4 miss is the same cell in both versions: block (248, 62, 16), game `beach`, library `ocean`. The adjacent cell (252, 62, 16) is `beach` in the game and in the library. The original (0, 0) miss is not a scale-4 miss. In that chunk the stored cell at (0, 69, 0) is `windswept_hills`, and scale 4 returns `windswept_hills`. Scale 1 returns `flower_forest` because voronoi selects quart `(0, 17, -1)`.

GEN-02 stays failed. One labelled cell still differs, and the preliminary scale-1 comparison remains the recorded failure.

## Fresh holdout seed

Official Java 26.3, data version 5023. The seed in `world_gen_settings.dat` is `5901847263319052847`. The server jar SHA-1 is `33680f5f2ac32864d6d7cf5e56a705fdb3e05f4c`. JDK is Temurin 25.0.5. The world stayed in the disposable directory.

Fixed overworld columns, chosen before the library ran: 27 of 27 scale-4 matches. They are mostly ocean. Block (2048, 76, -64) is `old_growth_birch_forest`. Block (511, 62, -511) is `frozen_ocean`. Block (4095, 62, 1) is `deep_ocean`.

Twelve boundary columns were then taken from the official chunks in increasing Z, then X, before the library ran. All twelve are ocean-to-ocean changes. Scale 4 matched 12 of 12. Scale 1 matched 5 of 12.

Every generated overworld quart column on this seed: 4016 of 4016 scale 4, 3982 of 4016 scale 1.

| Dimension | What was compared | Columns | Scale 4 | Scale 1 |
|---|---|---:|---:|---:|
| Overworld | Surface quart column | 4016 | 4016 | 3982 |
| Nether | Highest non-bedrock floor with air above | 1453 | 1453 | 1436 |
| End | Surface quart column where a solid block exists | 1146 | 1146 | 1146 |

End block (200, -200) has no solid surface in the generated chunk. No biome was invented for it.

Nether roof bedrock at Y=127 was not used as the floor. The five fixed Nether columns were also compared at the floor, and the origin was compared again at the lava surface Y=31. Those six cells matched at scale 4.

## Structures, water, and vegetation

On the preliminary seed, the placed plains village, cold ocean ruin, and ruined portal each occupied the library's candidate chunk. `isViableStructurePos` returned 1. The same three matches occurred for Java 1.21.11. Buried treasure was not queried.

On the holdout seed, the placed cold ocean ruin at chunk (0, 3), shipwreck at chunk (-5, 12), and two mineshafts at chunks (-5, 20) and (-4, 10) each occupied the library's candidate chunk. Viable returned 1. These are placed starts, not a search of regions that contain no structure. GEN-03 stays open.

Five holdout overworld columns have a fluid or ice top at Y=62. The library density height for those columns is 35, 35, 53, 17, and 48. That height is not the water surface. It also does not place tree canopies. GEN-04 stays failed. GEN-05 and GEN-06 stay open; these observations are not acceptance passes.

## Engine combination

Biome cells, density height, and structure candidates are three different library operations. Scale-4 biomes can match a chunk while the density height misses the water surface and no call places vegetation. Structure candidates matched the placed chunks that were checked, which is not piece placement and not a false-positive survey. One library result does not cover accurate terrain, water, vegetation, and structures together. A combination would be required for those claims. No production engine is selected. O-01 stays open.

## Same holdout seed on Java 1.21.11

Official Java 1.21.11, data version 4671, Temurin 21.0.13.1+2. The level seed is the same decimal string. The server jar SHA-1 is `64bb6d763bed0a9f1d632ec347938594144943ed`.

| Dimension | Columns | Scale 4 | Scale 1 |
|---|---:|---:|---:|
| Overworld | 4016 | 4016 | 3979 |
| Nether floors | 1453 | 1453 | 1436 |
| End surfaces | 1146 | 1146 | 1146 |

Stored cells match on both versions. The scale-1 miss list is not the same list: 34 columns on 26.3 and 37 on 1.21.11, around the birch and pale-garden border near X=2064, Z=-96. GEN-09 stays open. Explicit version selection was used, and this seed does not show a stored-biome difference between the two versions.

The original 16-column failure text is unchanged in `2026-12-02-java-26.3.md` and `2026-12-02-java-1.21.11.md`.
