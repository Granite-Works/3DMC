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

The local adapter added the same day draws only the stored-cell biome sample. It does not call the density function, because that call still lacks water and vegetation and GEN-04 stays failed. Chunker-worldgen was not run: it still needs Rust and region writes. Deepslate was not run. Helix remains Bedrock evidence only. No complementary program is available in the current toolchain for an accurate surface column, so the map marks elevation, water, and vegetation unsupported.
