# Density blend math

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Result | The sample was not run. The trunk height was not changed. |

A density blend shifts X and Z right by two bits and divides Y by 8 toward zero. A stored cell value other than the largest finite float is returned directly. Otherwise a visited density is ignored when its distance is above 2. The distance is the square root of the squared quart-X difference, the squared doubled Y-index difference, and the squared quart-Z difference. The weight is one divided by the fourth power of that distance, and the nearest distance is the strict minimum. If no distance was stored, the original sample is returned. Otherwise the result is the weighted average plus the clamped factor times the original sample minus that average. The factor is the nearest distance divided by 3, clamped from 0 through 1. GEN-06 stays not started.
