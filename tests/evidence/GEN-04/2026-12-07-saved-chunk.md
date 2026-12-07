# Saved chunk height update

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Result | The write was not run. The trunk height was not changed. |

A saved chunk leaves an empty section unchanged when the new block's air flag is set. It also skips the heightmaps when the stored block is the same object as the new one. Otherwise it updates motion blocking, motion blocking without leaves, ocean floor, and world surface, using the low four bits of X, the block Y, and the low four bits of Z. The worldgen surface and ocean-floor maps are not in that list. GEN-06 stays not started.
