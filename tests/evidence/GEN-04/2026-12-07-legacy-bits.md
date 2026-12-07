# Legacy bit request

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Result | The draw was not run. The trunk height was not changed. |

A legacy bit request multiplies the stored seed by 25214903917, adds 11, and keeps the low 48 bits. If that store loses a race it throws. Otherwise it returns those bits shifted right by 48 minus the requested width. GEN-06 stays not started.
