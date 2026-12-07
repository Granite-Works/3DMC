# Tree place result

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Result | The tree was not placed again. The edge update was not run. |

A failed placement returns false before the decorators. A placement with no logs and no leaves does the same. When a box can be built from the roots, logs, leaves, and decorations, the edge update runs and the place call returns true. No box returns false. GEN-06 stays not started.
