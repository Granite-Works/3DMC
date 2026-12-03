# Saved markers at different coordinates say so

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | Saved markers that are not all at the same coordinates say so. The markers were not moved. |
| Result | Camp stays at 0, 0. Also stays at 1, 0. One marker has no sentence. SEC-09 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/measure.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 163 tests, exit 0, duration 11.95s.
