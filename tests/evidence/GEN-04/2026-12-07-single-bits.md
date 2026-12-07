# Single-threaded bit request

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Result | The draw was not run. The trunk height was not changed. |

A single-threaded bit request multiplies the stored seed by 25214903917, adds 11, and keeps the low 48 bits. It stores that value directly and returns it shifted right by 48 minus the requested width. GEN-06 stays not started.
