# Saved markers with different dimensions say so

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | Saved markers that were not all saved for the same dimension say so. The markers were not moved. |
| Result | One marker saved in the Overworld and one saved in the Nether stay at 0, 0. One marker has no sentence. SEC-09 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/measure.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 128 tests, exit 0, duration 9.12s.
