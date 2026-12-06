# A frozen ocean cell names the frozen modifier

| Field | Value |
|---|---|
| Date | 2026-12-06 |
| Requirement | A snowy plains cell names the missing temperature modifier. A frozen ocean or deep frozen ocean cell names the frozen modifier and that the density sample does not return ice. Another biome does not get that sentence. Leaving the cell removes it. |
| Result | A plains sample leaves both sentences off. A snowy plains sample names the missing temperature modifier and the unrun placements. Frozen ocean and deep frozen ocean name the frozen modifier. Go to 80, 0 removes the frozen-ocean sentence. GEN-02 and GEN-04 stay failed. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx src/measure.test.ts
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 298 tests, exit 0, duration 36.78s.

This is not a generation pass. The sampler was not changed.
