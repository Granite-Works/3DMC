# Legacy seed store

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Result | The store was not run. The trunk height was not changed. |

A legacy seed store xors the input with 25214903917 and keeps the low 48 bits. If that store loses a race it throws. It then clears a waiting Gaussian spare. GEN-06 stays not started.
