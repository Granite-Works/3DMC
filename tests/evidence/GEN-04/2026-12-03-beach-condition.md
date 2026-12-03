# The 1.21.11 beach rule is a biome condition

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | Name the beach surface condition before changing a sampler. Do not fit a holdout. |
| Result | The condition type is biome. Its results are sand and sandstone. It was not applied. GEN-02 and GEN-04 stay failed. No engine is selected. |

Command, from `F:\3DMCWorld`:

```text
py -3 prototypes/generation/deepslate-probe/beach_river_names.py
```

Environment: Windows 10, Python 3. Local disposable jars. No seed was printed.

Expected: the 1.21.11 rule names the beach condition type and result blocks. 26.3 does not name beach in the overworld material rule.

Observed: 1.21.11 reports condition biome and results sand and sandstone. 26.3 reports no beach name in the material rule. The sampler was not changed. The beach block names do not explain the density height gaps.
