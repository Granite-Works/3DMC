# Worldgen bit request

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Result | The draw was not run. The trunk height was not changed. |

A worldgen random counts every bit request. When its source is a legacy random, it returns that source's bits. Otherwise it takes one long from its source, shifts it right unsigned by 64 minus the requested width, and returns the low 32 bits. GEN-06 stays not started.
