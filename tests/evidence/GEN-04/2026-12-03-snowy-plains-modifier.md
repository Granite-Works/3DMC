# Snowy plains has no temperature modifier

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | Find where snow is declared before adding it. Do not fit a holdout. |
| Result | Snow was not added. GEN-04 stays failed. No engine is selected. |

Command, from `F:\3DMCWorld`:

```text
py -3 prototypes/generation/deepslate-probe/biome_temp_keys.py
py -3 prototypes/generation/deepslate-probe/snow_file_counts.py
```

Environment: Windows 10, Python 3. Local disposable datapack caches. No seed was printed.

Expected: the report names modifiers and file counts only.

Observed: both 1.21.11 and 26.3 list the modifier `frozen` on `deep_frozen_ocean` and `frozen_ocean` only. `snowy_plains` is `no-modifier` in both. 1.21.11 mentions snow blocks in 1 noise-settings file. 26.3 mentions them in 12 material-rule files. The material-rule names include frozen peaks, grove, ice spikes, jagged peaks, snowy slopes, and the shared surface rules. `snowy_plains` is not one of those names.
