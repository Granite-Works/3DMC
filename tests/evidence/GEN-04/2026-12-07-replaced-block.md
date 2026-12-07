# Replaced block write

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Result | The write was not run. The trunk height was not changed. |

If a callback replaces the new block before the saved chunk finishes, the method returns without marking the chunk unsaved. GEN-06 stays not started.
