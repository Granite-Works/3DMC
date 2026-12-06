# The marker dialog adds the cell note to the pin biome

| Field | Value |
|---|---|
| Date | 2026-12-06 |
| Requirement | The marker dialog adds a snowy plains, frozen ocean, beach, or river note to that pin's biome when the pin's cell is one of those. A plains pin stays predicted and approximate. The pin is not saved until the marker is. |
| Result | A plains pin reads "Biome plains. Predicted, approximate." A snowy plains pin adds the missing temperature modifier and the unrun placements. Marker storage stays empty. GEN-02 and GEN-04 stay failed. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx src/measure.test.ts
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 299 tests, exit 0, duration 37.18s.

This is not a generation pass. The sampler was not changed.
