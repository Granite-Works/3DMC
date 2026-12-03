# A saved marker can name a local project

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | A marker can name a local project. A later placement change flags the marker. The coordinates stay. |
| Result | A marker linked to Lookout at placement Y 70 stays at its saved coordinates when that placement becomes 80. SEC-09 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/measure.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 116 tests, exit 0, duration 8.18s.
