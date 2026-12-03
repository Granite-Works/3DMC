# A saved marker with no seed says so

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | A saved marker with no seed says so when another saved marker has one. The marker was not moved. |
| Result | The first Camp stays at 0, 0 with no seed. The second Camp keeps the current decimal seed and stays at 0, 0. One marker has no sentence. SEC-09 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/measure.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 150 tests, exit 0, duration 12.86s.
