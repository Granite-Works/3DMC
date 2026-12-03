# Saved routes with different kinds say so

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | A horizontal length comparison names when the saved routes were not all saved with the same kind. A kind is not a built route. The lengths stay horizontal. |
| Result | A road and a bridge of the same length say the saved kinds differ. Construction effort stays unknown. RTE-09 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/routes.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 115 tests, exit 0, duration 9.18s.
