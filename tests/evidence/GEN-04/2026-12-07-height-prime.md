# Missing heightmap

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Result | The litter check was not run. The trunk height was not changed. |

When the requested heightmap is missing, the chunk fills it by scanning down from the top. Air is skipped. The first accepted block stores one above itself, and that column then stops. GEN-06 stays not started.
