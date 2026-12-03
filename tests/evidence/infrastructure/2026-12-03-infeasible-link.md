# A same-point route stays saved

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | FR-ROUTE-03. Flag an infeasible link and keep the user-edited route. |
| Result | A route from 0, 0 to 0, 0 is kept and labelled infeasible. A waypoint that leaves that point is not infeasible. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/routes.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: the same-point route reports length 0 and "Infeasible link. The ends are the same point." The delete control remains. A waypoint at 1, 0 is an open link. The suite passes.

Observed: 2 test files passed, 32 tests passed, exit 0. Duration 3.56s.

Browser check at `http://127.0.0.1:5173/`, Infrastructure: setting To X to 0 and saving showed "Path: length 0. Elevation unknown. Infeasible link. The ends are the same point." Delete Path was still present.
