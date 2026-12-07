# Decorator position sets

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Result | The litter tries were not drawn. The trunk height was not changed. |

Logs, leaves, and roots are stored in hash sets. Equal heights therefore do not keep the order the blocks were placed. The decorator lists are those sets sorted by ascending height.

Decorators run on the same random the tree used. They run only after placement succeeds and the log set or the leaf set is not empty. GEN-06 stays not started.
