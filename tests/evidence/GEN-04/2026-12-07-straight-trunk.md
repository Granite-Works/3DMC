# Straight birch trunk

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Result | The trunk was not placed again, and the height was not changed. |

The placer first looks one block below the origin. The below-trunk rule writes dirt when that block is outside the cannot-replace tag. That tag names dirt, mud, moss blocks, and podzol. A block in the tag is left as it is. There is no fallback.

It then tries a log at the origin and at each block above it through height minus one. A log is written only when the block is air or replaceable by trees. A rejected position does not stop the loop. The foliage anchor is one above the top of that span, with radius offset 0, foliage-height offset 0, and trunk size 1. The birch log and the dirt state are fixed, so neither call consumes random. GEN-06 stays not started.
