# Beach and river in the official surface rules

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | Name whether beach and river appear in the official surface rules before changing a sampler. Do not fit a holdout. |
| Result | 1.21.11 names beach and does not name river. 26.3 names neither. The sampler was not changed. GEN-02 and GEN-04 stay failed. No engine is selected. |

Command, from `F:\3DMCWorld`:

```text
py -3 prototypes/generation/deepslate-probe/beach_river_names.py
```

Environment: Windows 10, Python 3. Local disposable jars. No seed was printed.

Expected: both versions say whether the overworld rule names beach or river.

Observed: 1.21.11 rule names beach. It does not name river. 26.3 rule names neither. Both versions have biome/beach.json and biome/river.json. No material-rule file is named beach or river. The sampler was not changed.
