# A snowy plains cell names the placements that are not run

| Field | Value |
|---|---|
| Date | 2026-12-06 |
| Requirement | When the view cell is snowy plains, the map names freeze_top_layer and trees_snowy as placements that are not run. A plains cell does not get that sentence. Leaving that cell removes it. |
| Result | A plains sample at 0, 0 leaves the sentence off. A snowy plains sample at 0, 0 names both placements. Go to 80, 0 leaves the cell and removes the sentence. GEN-02 and GEN-04 stay failed. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx src/measure.test.ts
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 296 tests, exit 0, duration 33.15s.

This is not a generation pass.
