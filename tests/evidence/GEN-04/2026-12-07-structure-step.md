# Structures before features

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Result | The placement was not run. The trunk height was not changed. |

When structure generation is on, a decoration step places the structures for that step before its features. Each structure sets the feature seed from the decoration seed, a counter that starts at zero, and the step. The counter increases after each structure. Its starts are limited to the chunk's 16 columns, from one above the minimum generation Y through the maximum. When structure generation is off, the step places features only. GEN-06 stays not started.
