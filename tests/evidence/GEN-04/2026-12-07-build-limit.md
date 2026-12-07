# Build limit before the free scan

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Result | The check was not run. The trunk height was not sampled again. |

Placement samples the trunk height, then the foliage height, then the foliage radius. The blob height returns its constant and ignores the trunk height. The radius sample ignores the trunk height minus the foliage height. Birch has no root placer, so the position stays put and that step consumes no random.

The low point is the origin. The high point is the origin plus the trunk height plus one. If the low point is below one more than the level minimum, or the high point is above one more than the level maximum, placement returns before the free scan. GEN-06 stays not started.
