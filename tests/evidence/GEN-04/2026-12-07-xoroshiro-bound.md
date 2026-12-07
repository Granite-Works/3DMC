# Xoroshiro bounded integer

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Result | The draw was not run. The trunk height was not changed. |

The xoroshiro source's bounded int rejects a bound that is not positive. It takes the low 32 bits of one xoroshiro long, reads them as unsigned, and multiplies by the bound. When the low 32 bits of that product are at least the bound, it returns the high 32 bits. Otherwise the threshold is the unsigned remainder of the negated bound divided by the bound. While the low 32 bits are below that threshold, it draws again. It returns the high 32 bits of the accepted product. GEN-06 stays not started.
