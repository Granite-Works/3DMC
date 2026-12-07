# Birch ground litter

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Result | The litter tries were not drawn. |

The birch bees feature with leaf litter has three decorators, in this order. The beehive roll is probability 0.002. The first ground decorator uses 96 tries, radius 4, and height 2, with 12 equally weighted states. The second ground decorator uses 150 tries and height 2. It omits the radius, and the codec default is 2. It has 16 equally weighted states. A missing tries field would default to 128, and a missing height would default to 1. This feature sets both.

An empty trunk list returns before any of those tries. The tries were not drawn, and the trunk height was not changed. GEN-06 stays not started.

## Try position

The box is the lowest trunk logs. It is expanded by the radius on X and Z and by the height on Y, in both directions. Each try draws an inclusive X, then Y, then Z inside that box before the block attempt. Those draws were not taken.

## Block attempt

The weighted state is sampled only when the block above is air or a vine, the drawn block renders solid, and the no-leaves motion height is at or below that air block. The sample is one bounded draw of the stored total weight. The two lists are twelve weights of 1 and sixteen weights of 1. A failed check consumes none of that draw. The tries were not drawn.
