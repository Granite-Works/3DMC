# A repeated route name is numbered on its controls

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | Edit, copy, and delete controls distinguish routes that share a name. The saved name stays. |
| Result | Two routes named Path get controls Path 1 and Path 2. Deleting the first leaves one Path, and its control drops the number. RTE-09 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/routes.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 102 tests, exit 0, duration 7.37s.
