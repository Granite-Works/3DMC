# Complementary terrain operations

Date: 2026-12-02. This note does not select a production engine and it does not close O-01.

The measurements already on disk separate three operations. None of them replaces the others.

| Operation | What the pinned Xpple revision did | What it did not do |
|---|---|---|
| Stored biome cell | Scale 4 matched the generated cells except one beach quart on the preliminary seed. | Scale 1 can select a neighboring quart. GEN-02 stays failed. |
| Density height | Ground on the recorded columns stayed within one block. | Water and tree canopies were not returned. GEN-04 stays failed. |
| Structure candidate | Generated candidate chunks for five allowlisted kinds had no false positive, including 29 chunks loaded for that check. | Ungenerated candidate regions remain. A candidate is not an inventory. GEN-03 stays not started. |

Chunker-worldgen still claims block-level Java 26.3 output and was not run. It needs a Rust toolchain and region writes, which this note does not authorize. Deepslate remains a later browser candidate and was not run. Helix remains a Bedrock record under a noncommercial license and is not evidence for Java.

A surface map needs the block column that the density call does not provide. A planning map needs the structure result that the biome call does not provide. Those are complementary gaps, not a reason to treat one library sample as the world. O-01 stays open.

A later split compared the density air Y with the highest block that is not water or vegetation. On the preliminary seed, dry columns stayed within one block on 40 of 40 Java 26.3 columns and 39 of 40 Java 1.21.11 columns. Water surfaces matched 0 of 40, and leaf tops rarely matched. See `tests/evidence/GEN-04/2026-12-02-ground-components.md`. The map may show that ground component as approximate. Water and vegetation stay unsupported. GEN-04 stays failed.

The official 1.21.11 and 26.3 jars were inventoried in memory. Both use sea level 63, but 26.3 replaces the inline surface rule with material-rule references and replaces the aquifer flag with a density-function object. A sea-level fill matched ocean columns and flooded dry holdout columns, so it was not connected to the map. See `tests/evidence/worldgen-data/2026-12-02-official-generation-data.md`.

A Deepslate 26.3 column prototype then read those resources locally. On the holdout seed, water matched 40 of 40 ocean columns and was absent on 39 of 40 dry columns. Ground was not exact. The map was not changed. See `tests/evidence/worldgen-data/2026-12-02-deepslate-26.3.md`.

A later correction samples both aquifer offsets and takes biomes from Cubiomes at the predicted ground Y. Development columns then matched ground and water. Holdout ocean floors remained up to 3 blocks high. Placed features are not executed. The Cubiomes map stayed in place. See `tests/evidence/worldgen-data/2026-12-02-deepslate-diagnostics.md`.

The aquifer noises were then bound to samplers. On a fresh Java 26.3 seed, ocean ground matched and some dry columns and ocean water columns did not. See `tests/evidence/worldgen-data/2026-12-02-deepslate-aquifer-noise.md`.

A Java 1.21.11 column from revision `8246867` matched raw dry density on the development seed. The aquifer then raised that ground. See `tests/evidence/worldgen-data/2026-12-02-deepslate-1.21.11-columns.md`. Clamping the third similarity at zero made an unused holdout match dry ground and ocean water. Ocean ground still missed 2 of 40. See `tests/evidence/worldgen-data/2026-12-02-deepslate-1.21.11-holdout.md`.

Deepslate is not installed. Its public settings type matches the 26.3 field names and still needs the caller to supply noise settings.
