# Xoroshiro float

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Result | The draw was not run. The trunk height was not changed. |

The xoroshiro source's own float takes the top 24 bits of one xoroshiro long, converts them to float, and multiplies by 5.9604645E-8. GEN-06 stays not started.
