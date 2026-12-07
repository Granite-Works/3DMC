# One-long xoroshiro seed

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Result | The mix was not run. The trunk height was not changed. |

A one-long xoroshiro seed xors the input with 7640891576956012809 to make the low seed, then adds -7046029254386353131 to make the high seed. Each half is mixed: xor with itself shifted right unsigned by 30, multiply by -4658895280553007687, xor with itself shifted right unsigned by 27, multiply by -7723592293110705685, then xor with itself shifted right unsigned by 31. GEN-06 stays not started.
