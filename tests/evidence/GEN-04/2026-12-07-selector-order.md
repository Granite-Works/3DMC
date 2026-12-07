# Forest tree selector

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Result | The selector was not drawn again. The trunk height was not sampled again. |

The choices are walked in order. Each one draws one float. A float below the chance places that feature and returns, so the later chances are not drawn. A float that is not below the chance continues. If none hit, the default oak is placed with no extra float.

The order is fallen birch at 0.0025, birch at 0.2, fancy oak at 0.1, and fallen oak at 0.0125. The birch placed feature then tests survival and does not read the random. GEN-06 stays not started.
