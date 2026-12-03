# The spruce feature names its config fields

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | Name the official spruce config fields before placing a tree. Do not fit a holdout. |
| Result | The fields are named and were not applied. GEN-06 stays not started. No engine is selected. |

Command, from `F:\3DMCWorld`:

```text
py -3 prototypes/generation/deepslate-probe/trees_snowy.py
```

Environment: Windows 10, Python 3. Local disposable jars. No seed was printed.

Expected: both versions name the spruce config fields. No tree is placed.

Observed: 1.21.11 spruce keys are decorators, dirt_provider, foliage_placer, foliage_provider, force_dirt, ignore_vines, minimum_size, trunk_placer, and trunk_provider. 26.3 spruce keys are below_trunk_provider, decorators, foliage_placer, foliage_provider, ignore_vines, minimum_size, trunk_placer, and trunk_provider. fallen_tree has no separate JSON file. The fields were not applied.
