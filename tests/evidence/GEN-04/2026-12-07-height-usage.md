# Heightmap usage

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Result | The write was not run. The trunk height was not changed. |

A worldgen heightmap is not kept after worldgen and is not sent to the client. A client heightmap is kept and sent. The ocean floor map is kept and is not sent. GEN-06 stays not started.
