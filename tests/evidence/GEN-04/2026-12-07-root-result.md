# Root placement result

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Result | The trunk was not placed again. The root call was not made. |

When a root placer is present, a failed root placement returns false before the trunk and before foliage. Birch has no root placer, so that call is skipped. GEN-06 stays not started.
