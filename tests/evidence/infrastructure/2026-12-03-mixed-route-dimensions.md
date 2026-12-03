# Saved routes with different dimensions say so

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | A horizontal length comparison names when the saved routes were not all saved for the same dimension. The lengths stay horizontal. |
| Result | Path in the Overworld and Also in the Nether say the lengths match and the saved dimensions differ. Construction effort stays unknown. RTE-09 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/routes.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 114 tests, exit 0, duration 8.60s.
