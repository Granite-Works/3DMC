# Beach disk_sand with the chunk-generator random

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Chunk | 625, 627 |
| Result | All three attempts are outside the maximum radius. The index stays 26. |

The 26.3 chunk generator builds its random around an xoroshiro source. This draw uses that source. The feature seed is still step 6, index 26, the beach and river file index. The count is still 3, then `in_square`. The radius was not rolled. The maximum radius is 6, so the maximum squared distance is 36.

The sand-over-dirt column is X 10008, Z 10040. The three attempts are 6 by 6, 7 by 1, and 6 by 7 blocks away. Their squared distances are 72, 50, and 85. None can reach that column. Their own surfaces are gravel, sand, and sand. The index was not changed. GEN-04 stays failed.
