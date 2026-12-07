# Xoroshiro long

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Result | The draw was not run. The trunk height was not changed. |

An xoroshiro long uses its two seeds before changing them. The result is the low seed plus the sum of the two seeds rotated left by 17. The mix is the high seed xored with the low seed. The new low seed is the old low seed rotated left by 49, xored with the mix, then xored with the mix shifted left by 21. The new high seed is the mix rotated left by 28. GEN-06 stays not started.
