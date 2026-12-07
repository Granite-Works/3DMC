# Frozen temperature modifier

| Field | Value |
|---|---|
| Date | 2026-12-07 |
| Test | GEN-06 diagnostic. The row stays not started. |
| Result | The frozen modifier was not added to the prototype. |

The none modifier returns the base temperature. The frozen modifier samples frozen-temperature noise at X and Z multiplied by 0.05, then multiplies that sample by 7. It adds biome-info noise at X and Z multiplied by 0.2. When that sum is below 0.3 and a second biome-info sample, at X and Z multiplied by 0.09, is below 0.8, the modifier returns 0.2. Otherwise it returns the base temperature.

This modifier was not added. No chunk was drawn. GEN-04 stays failed.
