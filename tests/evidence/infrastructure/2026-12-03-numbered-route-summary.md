# A repeated route name is numbered on its length summary

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | A repeated route name is numbered on its length summary the same way as its controls. The saved name stays. |
| Result | Two routes named Path show Path 1 and Path 2. Deleting the first leaves one Path, and the summary drops the number. RTE-09 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/routes.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 117 tests, exit 0, duration 9.44s.
