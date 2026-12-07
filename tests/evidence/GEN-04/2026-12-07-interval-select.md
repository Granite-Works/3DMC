# Interval select

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Result | The sample was not run. The trunk height was not changed. |

An interval select samples its input, then the one chosen sampler. The chosen index is the first stored threshold that the input is strictly below, and a NaN chooses the first. When the input is at least every threshold, the last sampler is chosen. A single threshold samples the below branch when the input is strictly below it, including a NaN, and the above branch otherwise. The other branch stays unsampled. GEN-06 stays not started.
