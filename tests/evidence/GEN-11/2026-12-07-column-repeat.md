# Column repeat

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-11 diagnostic. The row stays not started. |
| Result | Each column prototype printed the same 49 lines on a second run. |

The inputs were the two grids declared before generation, X and Z from -32 through 64, step 16. The 1.21.11 run was given ocean. The 26.3 run was given forest. Both seeds are wider than a JavaScript number and still fit a signed 64-bit integer. They were passed as decimal strings. The loader keeps that integer.

| Version | Lines | Second run |
|---|---:|---|
| 1.21.11 | 49 | Same stdout |
| 26.3 | 49 | Same stdout |

The 1.21.11 cache matches the version jar: 60 noise-parameter files and the overworld noise settings. The repeated output comes from that data. This does not cover the map, and it does not make the columns block-accurate. GEN-11 stays not started. GEN-02 and GEN-04 stay failed.
