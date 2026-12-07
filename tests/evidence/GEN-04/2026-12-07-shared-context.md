# Shared decorator context

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Result | The decorators were not run again. The trunk height was not changed. |

The log, leaf, and root lists are copied and sorted once, before the first decorator. All three decorators share that context. A later decorator does not rebuild the lists. GEN-06 stays not started.
