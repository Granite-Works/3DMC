# Aquifer noise binding

| Field | Value |
|---|---|
| Date | 2026-12-02 |
| Revision | `ee4a40f` with the sampling corrections below |
| Development seed | `7483274039274618531` |
| Earlier holdout | `5901847263319052847`, already used before this correction |
| Fresh holdout | `1386917316693739366`, chosen before either engine ran |
| Map | Unchanged. GEN-04 stays failed. |

## What was wrong

Final density already matched the official ocean floor. The aquifer then added 1 to 3 blocks of stone. Its floodedness, spread, barrier, and lava functions had no noise sampler, so every sample was 0. `RandomState` now maps the aquifer config with the same visitor that maps the noise router.

Three other aquifer corrections come from the published 16 by 40 by 16 grid and from Deepslate before the density-volume refactor. The spread cell on Z is 16. The center surface sample returns the global fluid when that sample is within 12 blocks of the surface. The vertical aquifer offset is a draw from 0 through 8.

## Development seed

| Sample | Ground | Water | Surface |
|---|---:|---:|---:|
| 40 ocean columns | 40 | 40 | 37 |
| 40 dry columns | 40 | 40 | 36 |

## Earlier holdout, not a fresh check

| Sample | Ground | Farthest | Water | Surface |
|---|---:|---:|---:|---:|
| 40 ocean columns | 40 | 0 | 40 | 39 |
| 40 dry columns | 39 | 4 | 39 | 35 |

Ocean ground on this seed had been 29 of 40 before the noise binding.

## Fresh holdout

Official Java 26.3. The seed in `world_gen_settings.dat` is `1386917316693739366`. The world stayed in the disposable directory.

| Sample | Ground | Farthest | Water | Surface |
|---|---:|---:|---:|---:|
| 40 ocean columns | 40 | 0 | 33 | 30 |
| 40 dry columns | 38 | 5 | 40 | 1 |

The two dry misses are in the density field. The aquifer ground agrees with that density. Ocean water was one block high on 5 columns and absent on 2.

A later pass with the same sampler names the surface pairs. Thirty-nine dry columns are snowy plains, official snow predicted as grass. The ocean surface misses are snowy-plains ice, frozen-ocean ice, beach or river sand, and one cold-ocean dirt/gravel pair. Ground and water counts did not change. The engine was not changed to fit them.

The 26.3 biome surface list names frozen peaks, grove, ice spikes, and snowy slopes. It does not name snowy plains, so those columns use the default surface. Snow on snowy plains is not a block in that default rule. Snow and ice placement stays unimplemented.

A 40-column fresh ocean batch reported `elapsed_ms=168`, `heap_used=19880696`, `rss=85643264`.

Shell tests: 10 files, 49 passed. The Cubiomes map stayed in place.
