# Leaky density

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Result | The sample was not run. The trunk height was not changed. |

A leaky density sample returns its input when that input is above zero. Any other input, including a NaN, is multiplied by the stored negative factor. GEN-06 stays not started.
