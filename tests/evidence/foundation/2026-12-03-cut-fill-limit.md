# A cut plus fill limit stays in this browser

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | A cut plus fill limit that hides the synthetic recommendation is kept in this browser. Clearing it shows the recommendation again. |
| Result | A stored limit of 0 hides the recommendation on the next render. An empty limit is stored as no limit. PLN-06 stays passed on the earlier fixture. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/foundationLimit.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 86 tests, exit 0, duration 6.85s.
