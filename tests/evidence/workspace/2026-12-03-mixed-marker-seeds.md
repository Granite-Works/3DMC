# Saved markers with different seeds say so

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | Saved markers that were not all saved for the same seed say so. The markers were not moved. |
| Result | One marker saved for the workspace seed and one saved for seed 1 stay at 0, 0. One marker has no sentence. SEC-09 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/measure.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 129 tests, exit 0, duration 9.23s.
