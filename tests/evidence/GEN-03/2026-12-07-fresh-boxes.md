# Fresh generated boxes

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-03 diagnostic. The row stays not started. |
| Worlds | The two boxes declared before generation on 2026-12-07. |
| Result | No false positive and no missed allowlisted start in the generated chunks. Unchecked candidate regions remain. |

Allowlisted kinds are village, ocean ruin, shipwreck, mineshaft, and ruined portal. Buried treasure, chests, and ore were not queried.

| Version | Generated chunks | False positives | Missed starts | Unchecked regions |
|---|---:|---:|---:|---|
| Java 26.3 | 1089 | 0 | 0 | village 3, ocean ruin 2, shipwreck 4, ruined portal 3 |
| Java 1.21.11 | 1618 | 0 | 0 | village 3, ocean ruin 5, shipwreck 4, ruined portal 3 |

Mineshaft had no unchecked chunk because each generated chunk is its own region. The other unchecked rows are candidate regions whose chunk was not in the generated box. They were not loaded. GEN-03 stays not started.
