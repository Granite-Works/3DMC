# Copying a route includes a saved waypoint

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | Copying a route includes a waypoint when one is saved. It does not copy terrain. |
| Result | The copied metadata for Bent records waypoint X 0 and Z 4 and has no terrain field. RTE-04 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/routes.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 118 tests, exit 0, duration 9.19s.
