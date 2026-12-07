# Heightmap index

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Result | The litter check was not run. The trunk height was not changed. |

The height is stored at local X plus local Z times 16. A read keeps the low four bits of X and of Z. The stored number is that height minus the chunk minimum. GEN-06 stays not started.
