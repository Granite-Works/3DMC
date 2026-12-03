# Snowy plains declares freeze_top_layer

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | Use the official feature name before adding snow. Do not fit a holdout. |
| Result | The feature is declared and was not run. GEN-04 stays failed. No engine is selected. |

Command, from `F:\3DMCWorld`:

```text
py -3 prototypes/generation/deepslate-probe/freeze_top_layer.py
pnpm exec vitest run src/App.test.tsx
```

Environment: Windows 10, Python 3, Vitest 5.1.2. Local disposable jars and biome files. No seed was printed.

Expected: both versions name the feature and the biome placement. The app test passes.

Observed: 1.21.11 and 26.3 each report snowy plains yes, type freeze_top_layer, placement biome. Vitest passed 1 file and 81 tests, exit 0, duration 6.91s. The operation was not added to the density sample.
