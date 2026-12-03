# A repeated route name is numbered in the length comparison

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | A length comparison numbers a repeated route name the same way as its controls. The saved name stays. |
| Result | Two routes named Path say Path 2 and Path 1 have the same horizontal length. Direct 2 is 6 blocks longer than Direct 1. A unique name stays as written. RTE-09 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/routes.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 118 tests, exit 0, duration 9.52s.
