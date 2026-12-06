# The map names the line being placed

| Field | Value |
|---|---|
| Date | 2026-12-06 |
| Requirement | The map names the measurement or route being placed. That name stays in its tool. The line stays horizontal. |
| Result | Measure names a placement from 0, 0 to 3, 4, and that name is gone in Infrastructure. Infrastructure names a placement from 0, 0 to 3, 0, and a tunnel kind. PLN-08 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx src/measure.test.ts
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 279 tests, exit 0, duration 25.31s.
