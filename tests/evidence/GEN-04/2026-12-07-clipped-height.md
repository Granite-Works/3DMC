# Clipped-height acceptance

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Result | The free-height check was not run again. The trunk height was not changed. |

A free result at least the sampled height continues. A shorter result is rejected when no clipped height is stored. When one is stored, the shorter result continues only if it is at least that clipped height. Birch stores none, so that shorter acceptance was not used. GEN-06 stays not started.
