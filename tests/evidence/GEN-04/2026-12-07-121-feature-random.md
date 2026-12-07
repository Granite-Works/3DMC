# 1.21.11 feature random source

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Version | Java 1.21.11, obfuscated server jar. |
| Result | The decoration loop's feature random is the two-long rotate source. The ocean disk script was not switched. |

The decoration method builds its feature random with the two-long state. That state is created through the mixer that holds the three Stafford constants, and its step uses `Long.rotateLeft` and `lxor`. `setFeatureSeed` adds the index and `10000` times the following integer, then forwards `setSeed` to that delegate. `next(bits)` for this delegate is `nextLong` shifted by `64 - bits`.

A different constructor in the same class wraps the legacy linear source. That constructor is not the one that receives the feature seed. The ocean disk script still uses the legacy source at its frozen file indices. Those indices were not recounted. GEN-04 stays failed.
