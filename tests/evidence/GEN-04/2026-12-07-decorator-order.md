# Decorator list order

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Result | The hive path was not drawn again. The trunk height was not changed. |

Before a decorator runs, the log, leaf, and root lists are sorted by ascending height. The first entry is one of the lowest blocks. The last entry is one of the highest. Equal heights keep the order they had in the set.

For the hive formula that means the first log is a lowest log and the last log is a highest log. The first leaf is a lowest leaf. The success path still was not drawn. GEN-06 stays not started.
