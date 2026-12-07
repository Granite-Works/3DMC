# Slime-chunk seed

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Result | The mix was not run. The trunk height was not changed. |

A slime-chunk seed starts from its first long. It adds the 32-bit square of the first integer times 4987142, then the first integer times 5947611. Those products stay in 32 bits. It adds the 32-bit square of the second integer after promoting it and multiplying by 4392871, then the second integer times 389711 as a 32-bit product. It xors the second long and creates a single-threaded random from that value. GEN-06 stays not started.
