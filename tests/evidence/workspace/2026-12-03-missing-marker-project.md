# A marker with no linked project says so

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | A saved marker with no linked project says so when another saved marker has one. The marker was not moved. |
| Result | A second Camp has no project beside a Camp linked to Lookout. Both stay at 0, 0. A list where every marker has no project stays silent. SEC-09 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/measure.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 127 tests, exit 0, duration 9.10s.
