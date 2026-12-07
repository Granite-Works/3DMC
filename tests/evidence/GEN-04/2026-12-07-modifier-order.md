# Placement modifier order

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-04 diagnostic. The row stays failed. |
| Result | The placement was not run. The trunk height was not changed. |

A feature with no placement modifiers is placed once at its origin. With modifiers, each modifier consumes one position and emits the next positions. Those positions are handled starting with the first emitted. After the last modifier, the feature is placed at every emitted position. An empty emission does not place the feature. The call succeeds if any placement succeeds. GEN-06 stays not started.
