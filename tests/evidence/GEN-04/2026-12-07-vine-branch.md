# Vine branch

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Result | The free-height check was not run again. The trunk height was not changed. |

A blocked position returns two below its height. A free position continues when vines are ignored. When vines are not ignored, a free vine also returns two below its height. Birch ignores vines, so that vine check is skipped. GEN-06 stays not started.
