# Weighted height list

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Result | The placement was not run. The trunk height was not changed. |

A weighted height list draws one index from zero through one less than the total weight, then samples the chosen provider with the same random and context. A total weight of zero throws before the draw. A total below 64 stores each provider once per unit of weight, in list order. A total of 64 or more walks the list, subtracting each weight, and chooses the entry that makes the index negative. GEN-06 stays not started.
