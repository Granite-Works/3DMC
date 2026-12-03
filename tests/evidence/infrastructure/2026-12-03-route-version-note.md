# A saved route names a different version

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | A saved route names when the version differs. The length is not recalculated. |
| Result | Two routes saved for 1.21.11 say so after the version becomes 26.3. Their lengths stay 3 and 9. A route with no version has no sentence. RTE-04 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/routes.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 135 tests, exit 0, duration 10.84s.
