# A saved marker in a snowy plains cell is named on the map

| Field | Value |
|---|---|
| Date | 2026-12-06 |
| Requirement | A saved marker in a snowy plains, frozen ocean, beach, or river cell is named on the map with that note. The pin being placed is named the same way. Hiding saved markers hides both. The saved marker stays. |
| Result | A snowy plains cell at 0, 0 names Camp at 1, 0 and leaves Far at 80, 0 off the sentence. The pin being placed is named the same way and is not saved. Hiding saved markers removes the saved sentence. Camp stays at 1, 0 and Far stays at 80, 0. GEN-02 and GEN-04 stay failed. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx src/measure.test.ts
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 300 tests, exit 0, duration 38.79s.

This is not a generation pass. The sampler was not changed.
