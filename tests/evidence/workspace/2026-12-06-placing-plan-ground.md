# The map names approximate ground on the line being placed

| Field | Value |
|---|---|
| Date | 2026-12-06 |
| Requirement | The map names approximate ground Y on the measurement or route being placed when the sample covers that column. A column outside the sample stays unnamed. The line stays horizontal. |
| Result | A sample at 0, 0 names the measurement start and the route start while each tool is open. The other end stays unnamed. Switching tools removes the other line's placing sentence. PLN-08 and RTE-04 stay not started. GEN-02 and GEN-04 stay failed. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx src/measure.test.ts
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 291 tests, exit 0, duration 27.42s.

This is not a generation pass.
