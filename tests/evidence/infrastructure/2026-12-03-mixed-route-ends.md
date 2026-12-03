# Saved routes that do not all use the same ends say so

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | Saved routes that do not all use the same ends say so. The lengths stay horizontal. |
| Result | Path stays from 0, 0 to 3, 0. Also stays from 1, 0 to 4, 0. Both lengths stay 3. RTE-04 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/routes.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 158 tests, exit 0, duration 11.95s.
