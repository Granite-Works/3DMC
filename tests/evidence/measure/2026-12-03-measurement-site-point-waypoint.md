# A saved site point at the measured waypoint is named

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | A saved site point at the measured waypoint is named. The site point was not moved. |
| Result | Path keeps its site point at 0, 4. The measurement keeps its waypoint at 0, 4 and the distance stays 9. A site point off the waypoint has no sentence. A measurement with no waypoint has no sentence. RTE-10 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/routes.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 171 tests, exit 0, duration 14.31s.
