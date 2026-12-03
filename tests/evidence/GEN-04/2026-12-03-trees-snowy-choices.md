# trees_snowy names a fallen tree and a spruce

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | Name the official snowy-tree choices before placing vegetation. Do not fit a holdout. |
| Result | The choices are named and were not run. GEN-06 stays not started. No engine is selected. |

Command, from `F:\3DMCWorld`:

```text
py -3 prototypes/generation/deepslate-probe/trees_snowy.py
pnpm exec vitest run src/App.test.tsx
```

Environment: Windows 10, Python 3, Vitest 5.1.2. Local disposable jars. No seed was printed.

Expected: both versions name one choice and the default feature. The app test passes.

Observed: 1.21.11 and 26.3 each report one choice, fallen_spruce_tree of type fallen_tree, and default spruce_checked naming spruce of type tree. Vitest passed 1 file and 81 tests, exit 0, duration 6.81s.
