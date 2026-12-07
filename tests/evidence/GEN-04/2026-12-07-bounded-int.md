# Bounded integer draw

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Result | The draw was not run. The trunk height was not changed. |

A bounded integer draw rejects a bound that is not positive. When the bound shares no bits with one less than itself, it multiplies the bound by 31 bits and returns that product shifted right unsigned by 31. Otherwise it takes 31 bits, keeps the remainder from the bound, and draws again when the bits minus that remainder plus one less than the bound is negative. GEN-06 stays not started.
