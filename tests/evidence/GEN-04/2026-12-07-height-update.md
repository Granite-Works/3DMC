# Heightmap update

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Result | The update was not run. The trunk height was not changed. |

A block more than one below the first free spot does not change the height. A blocking block at or above that spot stores one above itself. Removing the top block scans downward for the next accepted block and stores one above it, or the chunk minimum when none remains. GEN-06 stays not started.
