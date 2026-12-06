# A beach or river cell names the surface rule that is not applied

| Field | Value |
|---|---|
| Date | 2026-12-06 |
| Requirement | When the view cell is beach or river, the map names whether that version's surface rule covers the cell. The sampler stays unchanged. Another biome does not get that sentence. Leaving the cell removes it. |
| Result | A 1.21.11 beach cell names sand and sandstone and says that rule is not applied. 26.3 says the material rule does not name beach. A 1.21.11 river cell says the surface rule does not name river. Go to 80, 0 removes that sentence. GEN-02 and GEN-04 stay failed. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx src/measure.test.ts
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 297 tests, exit 0, duration 33.64s.

This is not a generation pass. The sampler was not changed.
