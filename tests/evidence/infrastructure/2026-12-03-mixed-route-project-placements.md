# Saved routes with different project placements say so

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | Saved routes whose linked projects were saved with different placements say so. The projects are not changed. |
| Result | Path keeps placement Y 70. Also keeps no placement override. The ends stay. RTE-10 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/routes.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 152 tests, exit 0, duration 13.35s.
