# Litter placement checks

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Result | The litter tries were not drawn. The trunk height was not changed. |

A try writes only when the block above is air or vine, the drawn block reports solid render, and the motion-blocking-no-leaves height is no higher than that block above. The state is chosen only after those checks. GEN-06 stays not started.
