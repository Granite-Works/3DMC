# Saved routes with different site points say so

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | Saved routes with different saved site points say so. The lengths stay horizontal. |
| Result | Path at 0, 0 and Also at 1, 0 keep ground-66 and the same ends. A missing point does not add the comparison clause. RTE-04 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/routes.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 151 tests, exit 0, duration 13.32s.
