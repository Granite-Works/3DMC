# Ocean disk attempts

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| World | The 1.21.11 box declared before generation. |
| Result | The attempts cannot cover the three same-height material columns. The indices were not changed. |

Ocean and deep ocean list disk_sand, disk_clay, and disk_gravel at underground-ores step 6, indices 26, 27, and 28. disk_sand has a constant count of 3. disk_clay and disk_gravel have no count modifier, so each draw is one in_square. The maximum radii are 6, 3, and 5. The radius was not rolled. The random is the same legacy decoration seed used for the beach disk_sand draw.

The three columns are the same-height misses: gravel where the prototype has dirt, sand where the prototype has dirt, and gravel where the prototype has dirt. Squared distance is measured from each attempt to that column.

| Chunk | Feature | Attempts outside the maximum radius |
|---|---|---|
| 0, 1 | disk_sand, disk_clay, disk_gravel | 5 of 5. Closest clay is 12 by 3, squared distance 153, maximum 9. |
| 0, 2 | disk_sand, disk_clay, disk_gravel | 5 of 5. Closest sand is 6 by 4, squared distance 52, maximum 36. |
| 2, 0 | disk_sand, disk_clay, disk_gravel | 5 of 5. Closest gravel is 9 by 5, squared distance 106, maximum 25. |

This draw did not place those disks on the mismatched columns. Neighboring chunks were not drawn. GEN-04 stays failed.
