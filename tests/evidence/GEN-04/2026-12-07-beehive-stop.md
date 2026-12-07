# Beehive early return

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Result | The hive position was not drawn. |

An empty log list returns before the float roll. A roll that is not below the probability returns before any later hive random. The later position draw, including a bounded draw of 3, is reached only after a successful roll. The accepted trunk already rolled above 0.002, so that position was not drawn. The trunk height was not changed. GEN-06 stays not started.
