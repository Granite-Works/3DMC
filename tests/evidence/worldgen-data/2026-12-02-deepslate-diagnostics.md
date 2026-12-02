# Deepslate stage diagnostics

| Field | Value |
|---|---|
| Date | 2026-12-02 |
| Revision | `ee4a40f` with the aquifer sampling correction |
| Development seed | `7483274039274618531` |
| Validation seed | Holdout `5901847263319052847`, used after the correction |
| Map | Unchanged. GEN-04 stays failed. |

## Aquifer sampling

`computeFluid` added the Z offset to both horizontal samples, so the X offset was ignored. The center cell was also visited in the middle of the neighborhood. The correction samples X with the X offset and visits the center first. This was checked against the sampling order used by other vanilla-format aquifer ports. It is not a copied implementation.

On the development seed, after that correction and after flowers stopped being counted as ground: 40 ocean columns and 40 dry columns matched ground and water exactly. Surface blocks matched 37 and 36. The remaining surface names were sand, clay, or dirt where the other side had the base material. Those are placed-feature differences. Trees, flowers, sand disks, and clay disks are present as official placed-feature JSON and are not executed. `bandlands` still places nothing and was not invoked. Ore veins still place nothing.

## Holdout after the correction

| Sample | Ground equal | Within one | Farthest | Water | Surface |
|---|---:|---:|---:|---:|---:|
| 40 ocean columns | 29 | 33 | 3 | 40 | 39 |
| 40 dry columns | 39 | 39 | 4 | 39 | 35 |

The ocean misses are gravel floors predicted 1 to 3 blocks higher, with the same water Y. That remainder was not tuned further. It is not exact enough to replace the Cubiomes ground display.

## Independent biomes

26.3 biome files do not contain multi-noise parameter points. The parameter list is only a preset name. Deepslate's multi-noise loader would substitute plains for a missing biome id, so it was not used. Cubiomes scale-4 biomes at the predicted ground Y are the independent source. The reference biome is only compared afterward.

On 20 development dry columns, 20 development ocean columns, and 20 holdout dry columns, the Cubiomes biome matched the stored reference biome 20 of 20 times. Ground matched on all 20 development columns. Holdout dry ground matched 20 of 20, water 19 of 20, and surface blocks 18 of 20. Vegetation stays unsupported.

## Throughput

One development batch of 20 dry columns, Node after the registry load: `elapsed_ms=96`, `heap_used=15288032`, `rss=68771840`. A second surface pass on the same columns was `elapsed_ms=113`, `heap_used=14444544`, `rss=69386240`.

## Java 1.21.11

Deepslate `824686762f2591b613a611c594cd5132499d4f82` (2026-08-29, the parent of the 26.3 noise refactor) parses `firstOctave`, `amplitudes`, `surface_rule`, `aquifers_enabled`, and `preliminary_surface_level`. That is the native older format. The pinned revision parses the 26.3 names instead. The loader still rejects 1.21.11 rather than filling those fields from 26.3 rules.

Shell tests: 10 files, 49 passed. The default biome sample line is still `sample_y=64`.
