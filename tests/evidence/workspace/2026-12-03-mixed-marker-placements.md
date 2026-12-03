# Saved markers with different project placements say so

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | Saved markers whose linked projects were saved with different placements say so. The markers were not moved. |
| Result | Camp keeps placement Y 70 at 0, 0. Also keeps no placement override at 0, 0. One marker has no sentence. SEC-09 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/measure.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 159 tests, exit 0, duration 14.98s.
