# Position seed integer width

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Result | The X product in the position seed is now a 32-bit integer. The beach sand count moved from 48 of 55 to 53 of 55. |

The official position seed multiplies the block X by 3129871 as a 32-bit integer, sign-extends that product, and then mixes Z and Y as 64-bit values. The 26.3 method was checked in `Mth.getSeed`: the X product is `imul` followed by `i2l`. Both prototypes had been multiplying the full X value. The 1.21.11 prototype also left the later 64-bit products unbounded. Those wraps now match the 64-bit method. The surface-depth formula was not otherwise changed.

On the declared forest grid the wrapped and unwrapped X products are the same, because those coordinates fit in the 32-bit product. A rerun still matches 48 of 49 top solids and all 49 heights. The remaining column is the dirt under a log.

On the beach and river square, underwater sand-then-sandstone stacks below Y 62 now match on 53 of 55 columns. The five stacks that sat near an integer now match. Two do not:

| X | Z | Floor Y | Sand count | Surface depth | Unfloored depth |
|---:|---:|---:|---:|---:|---:|
| 10040 | 10040 | 61 | 3 | 3 | 3.62160 |
| 10052 | 10036 | 60 | 1 | 3 | 3.27202 |

The added random term is still at most 0.25. It cannot turn 3.62160 into another integer, and it cannot turn a depth of 3 into one sand block. Sandstone under the 53 matching sand stacks matches the floored secondary depth on 52 columns. The remaining column is X 10032, Z 10056: four sand, two sandstone, secondary depth 3.0. The mapping was not changed. Surface water on the same square stays 252 of 256, with the same four prototype columns above the sea surface.

On the declared 1.21.11 ocean grid the same wrap matches 42 of 49 top solids by name and 45 of 49 heights. One same-height column that was gravel in the world and dirt in the prototype now matches. The other mismatches are unchanged. GEN-04 stays failed.
