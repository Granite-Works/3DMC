# A route can name a proposed elevation

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | A saved route can name a proposed elevation without treating it as ground or changing the horizontal length. |
| Result | Proposed Y 200 keeps length 3. A height of 400 is not saved. A Nether view keeps the stored height and says it is outside that dimension. RTE-04 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/routes.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 89 tests, exit 0, duration 6.78s.
