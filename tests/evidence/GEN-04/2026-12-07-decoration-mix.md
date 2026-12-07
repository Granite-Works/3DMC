# Decoration seed mix

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Result | The mix was not run. The trunk height was not changed. |

The decoration seed reseeds from the world seed, draws two longs, and sets the low bit of each. It is the origin X times the first, plus the origin Z times the second, then exclusive-or the world seed. GEN-06 stays not started.
