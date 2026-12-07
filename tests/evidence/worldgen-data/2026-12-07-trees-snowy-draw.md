# trees_snowy decoration draw

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Requirement | GEN-06 |
| Milestone | M0 |
| Result | The draw is deterministic. It was not compared. GEN-06 stays not started. |
| Seed | `6291048573361902745` |
| Chunk | 256, 1, block origin 4096, 16 |
| Formula | Legacy decoration seed, then feature seed `decoration + 1 + 10000 * 9` |
| Count | 0 |

The Java 26.3 placed feature uses a weighted count of 0 with weight 9 and 1 with weight 1. The placement also names `in_square`, a water-depth limit of 0, the ocean-floor heightmap, a biome check, and a spruce-sapling survival check. Those later checks were not applied because the count was 0.

The official chunk at that position contains `plains` and `deep_dark`. It does not contain snowy plains, and its block palette has no log or leaves. A count of 0 does not test `trees_snowy`.
