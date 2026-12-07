# Saved-chunk block flags

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Result | The write was not run. The trunk height was not changed. |

Flag bit 1 requests neighbor updates. Bit 64 is a piston move and is passed into the callbacks. Bit 256 skips the old block entity's removal effects. Bit 512 skips the new block's place callback. Neighbors are notified on a server when the block type changes or the old block is a rail, and bit 1 or bit 64 is set. GEN-06 stays not started.
