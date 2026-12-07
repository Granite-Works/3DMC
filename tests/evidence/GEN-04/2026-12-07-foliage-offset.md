# Foliage offset sample

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Result | The offset was not sampled again. The trunk height was not changed. |

Each foliage attachment is placed after the trunk. Blob foliage height returns the constant 3 and ignores the trunk height. The radius returns the constant 2 and ignores the trunk height minus the foliage height. The row offset is sampled there. Birch sets it to 0, and a constant sample returns that value without reading the random. GEN-06 stays not started.
