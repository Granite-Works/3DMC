# Saved marker projects that are not all linked from a route are named

| Field | Value |
|---|---|
| Date | 2026-12-04 |
| Requirement | Saved markers whose linked projects are not all linked from a route say so. The markers stay. |
| Result | Camp stays at 12, -4 and keeps its link to project p. Also stays at 1, 0 and keeps its link to project q. Path keeps its link to project p and its end at 3, 0. One marker does not add the sentence. SEC-09 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/measure.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 203 tests, exit 0, duration 14.37s.
