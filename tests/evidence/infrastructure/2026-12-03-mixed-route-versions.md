# Saved routes with different versions say so

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | Saved routes with different versions say so. The lengths stay horizontal. |
| Result | Path stays on 1.21.11 and Also is saved for 26.3. Both lengths stay 3. RTE-04 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/routes.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 131 tests, exit 0, duration 9.80s.
