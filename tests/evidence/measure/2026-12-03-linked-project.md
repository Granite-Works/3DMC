# A saved measurement can name a local project

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | A measurement can name a local project. A later placement change flags the measurement. The saved distance stays. |
| Result | A measurement linked to Lookout at placement Y 70 keeps distance 5 when that placement becomes 80. PLN-08 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/measure.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 113 tests, exit 0, duration 8.06s.
