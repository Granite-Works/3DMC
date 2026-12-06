# A saved plan point in a snowy plains cell is named

| Field | Value |
|---|---|
| Date | 2026-12-06 |
| Requirement | A saved measurement or route point in a snowy plains, frozen ocean, beach, or river cell is named with that cell note. The line being placed uses the same note. The distance and the length stay horizontal. |
| Result | A snowy plains cell at 0, 0 names the measurement start and Path's start at 1, 0. The ends at 80, 0 stay off the sentence. The route form names its start at 0, 0 and its end at 3, 0. The saved measurement stays 1, 0 to 80, 0. The saved route stays Path to 80, 0. Opening Layers removes the placing sentence. PLN-08 and RTE-04 stay not started. GEN-02 and GEN-04 stay failed. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx src/measure.test.ts
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 301 tests, exit 0, duration 38.02s.

This is not a generation pass. The sampler was not changed.
