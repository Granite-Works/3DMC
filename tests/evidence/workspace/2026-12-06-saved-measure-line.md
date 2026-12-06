# A saved measurement keeps a solid line

| Field | Value |
|---|---|
| Date | 2026-12-06 |
| Requirement | A saved measurement keeps a solid line. The line being placed stays dashed. The distance stays horizontal. |
| Result | A stored measurement from 0, 0 to 3, 4 is a solid line. Changing the form to X 8 adds a dashed line and leaves the solid line and the distance 5. PLN-08 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx src/measure.test.ts
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 272 tests, exit 0, duration 23.39s.
