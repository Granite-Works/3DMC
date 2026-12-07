# Free height

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Result | The check was not run again. The trunk height was not changed. |

The birch minimum size names only the two-layer type. The missing fields are limit 1, lower size 0, upper size 1, and no clipped height. Below the limit the checked width is 0, so only the center is tested. At the limit and above the width is 1, so the test is a 3 by 3.

A position is free when it is air, replaceable by trees, or a log. Birch ignores vines, so a vine does not stop the scan. A position that is not free stops it, and the result is two below that height. If the whole scan passes, the result is the trunk height. With no clipped height, a smaller result rejects the tree. GEN-06 stays not started.
