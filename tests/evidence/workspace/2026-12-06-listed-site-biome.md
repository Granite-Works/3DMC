# A listed site inside a snowy plains cell is named

| Field | Value |
|---|---|
| Date | 2026-12-06 |
| Requirement | A listed site inside a snowy plains, frozen ocean, beach, or river cell is named with that cell note. A site outside the cell stays off the sentence. The site is not moved. |
| Result | A snowy plains cell at 0, 0 names ground-66 and leaves ground-64 off the sentence. The saved site moves stay empty. O-09 stays open. GEN-02 and GEN-04 stay failed. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx src/measure.test.ts
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 302 tests, exit 0, duration 38.37s.

This is not a generation pass. The sampler was not changed.
