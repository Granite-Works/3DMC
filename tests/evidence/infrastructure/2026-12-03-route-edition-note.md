# A saved route names a different edition

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | A saved route names when the edition differs. The length is not recalculated. |
| Result | Two routes saved as Java say so after the edition becomes Bedrock. Their lengths stay 3 and 9. A route with no edition has no sentence. RTE-04 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/routes.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 135 tests, exit 0, duration 10.85s.
