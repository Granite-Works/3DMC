# Generating chunk light

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Result | The write was not run. The trunk height was not changed. |

A generating chunk updates light only when its status is initialize-light or later. A change in section emptiness updates that section's light status. Different light properties queue a light check. GEN-06 stays not started.
