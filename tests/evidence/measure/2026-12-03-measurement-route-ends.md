# A saved route that uses the measured ends is named

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | A saved route that uses the measured ends is named. The distance was not recalculated. |
| Result | Path stays from 0, 0 to 3, 0. The measurement stays on those ends and the distance stays 3. Reversed ends do not match. PLN-08 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/routes.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 159 tests, exit 0, duration 12.19s.
