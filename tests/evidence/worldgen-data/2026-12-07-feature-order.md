# Feature seed index

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Result | The file index is not the seed index. No replacement index was drawn. |

`ChunkGenerator` builds one feature list from every biome the source can generate. For each decoration step it keeps the features whose recorded step is that step, in the order produced by a depth-first search. The search walks features in two keys: the decoration step, then the index assigned the first time that placed feature is seen. A biome adds an edge from each of its features to the next feature in its own flattened list.

`setFeatureSeed` receives the position in that sorted step list, then the decoration step. The beach disk draw still uses file index 26. The forest tree draw still uses file index 2. Those positions were not replaced with a sorted index. GEN-04 stays failed.
