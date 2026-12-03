# Saved routes with different waypoints say so

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | A horizontal length comparison names when the saved routes do not all include a waypoint, and when the saved waypoints are not the same. The lengths stay horizontal. |
| Result | Bent includes a waypoint and Direct does not, so the comparison says so. Two routes through different points on the same line say the waypoints differ. Construction effort stays unknown. RTE-09 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/routes.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 115 tests, exit 0, duration 8.46s.
