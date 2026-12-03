# Snowy plains declares trees_snowy

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | Name the official snowy-tree feature before placing vegetation. Do not fit a holdout. |
| Result | The feature is declared and was not run. GEN-06 stays not started. No engine is selected. |

Command, from `F:\3DMCWorld`:

```text
py -3 prototypes/generation/deepslate-probe/trees_snowy.py
```

Environment: Windows 10, Python 3. Local disposable jars. No seed was printed.

Expected: both versions name the feature type and the placement types.

Observed: 1.21.11 and 26.3 each report type random_selector and placement count, in_square, surface_water_depth_filter, heightmap, biome, block_predicate_filter. The feature was not added to the density sample.
