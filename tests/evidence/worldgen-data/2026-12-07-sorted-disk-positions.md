# Sorted positions of the overworld disks

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Order | The same 56-biome 26.3 preset stream. |
| Result | disk_sand stays at step 6 position 30. disk_clay is 31 and disk_gravel is 32. None of these positions was drawn. |

The positions come from the feature sort already used for disk_sand: step, then first-seen index, then the reversed depth-first finish order. disk_sand remains position 30. The following two positions are disk_clay and disk_gravel.

The ocean and deep ocean draws stay at file indices 26, 27, and 28. Those indices were not replaced, and no chunk was drawn at 31 or 32. GEN-04 stays failed.
