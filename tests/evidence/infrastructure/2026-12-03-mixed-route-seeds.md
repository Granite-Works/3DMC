# Saved routes with different seeds say so

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | A horizontal length comparison names when the saved routes were not all saved for the same seed. The lengths stay horizontal. |
| Result | Path at one seed and Also at another say the lengths match and the saved seeds differ. Construction effort stays unknown. RTE-09 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/routes.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 113 tests, exit 0, duration 9.03s.
