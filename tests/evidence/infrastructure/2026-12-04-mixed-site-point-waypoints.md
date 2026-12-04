# Saved site points that are not all at the waypoint are named

| Field | Value |
|---|---|
| Date | 2026-12-04 |
| Requirement | Saved routes whose site points are not all at the waypoint say so. The lengths stay horizontal. |
| Result | Path keeps its site point at the waypoint 1, 0. Also keeps its site point at 2, 0 with the same waypoint. Both lengths stay 3. A route without both a site point and a waypoint does not add the sentence. RTE-10 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/routes.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 183 tests, exit 0, duration 13.37s.
