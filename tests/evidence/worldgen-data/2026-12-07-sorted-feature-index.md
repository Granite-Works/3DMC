# Sorted feature-seed index

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Biomes | 56. First-seen order from `OverworldBiomeBuilder.addBiomes`. |
| disk_sand | Decoration step 6, sorted position 30. |
| trees_birch_and_oak_leaf_litter | Vegetation step 9, sorted position 28. |
| Result | One draw at each position. No second index was tried. |

The biome stream is the builder's emission order with duplicates removed. It starts with mushroom fields, then deep frozen ocean through warm ocean, then stony shore, swamp, and mangrove swamp. Every biome named by the builder appears in that stream. The sort is the feature sorter: decoration step, then the first-seen feature index, then the reversed depth-first finish order. A biome adds an edge from each of its features to the next feature in its own flattened list. This run did not call `FeatureSorter` inside the JVM.

The beach draw is chunk 625, 627, count 3, then `in_square`. The attempts are X 10006 Z 10047, X 10006 Z 10035, and X 10001 Z 10046. Their surfaces are sand. Squared distance to the sand-over-dirt column X 10008 Z 10040 is 53, 29, and 85. Squared distance to the recorded dirt column X 10009 Z 10033 is 205, 13, and 233. The middle center is inside the maximum radius of 6 for both columns. The radius was not rolled, and the dirt column is not a center.

The forest draw is chunk 8, -16. It produced 10 attempts. That chunk has four log columns. One attempt shares a log column, so the nearest distance is 0. The trunk placer was not applied. GEN-04 stays failed.
