# A saved point outside the horizontal world is not kept

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | A saved marker, route, measurement, or moved site past the horizontal world is not kept. |
| Result | The inside records stay. The outside point is omitted. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx src/measure.test.ts src/routes.test.ts src/workspace.test.ts
```

Environment: Windows 10, Vitest 5.1.2.

Expected: Camp stays and a marker at X 30000001 does not. A route end, a measurement end, and a moved site past that edge are omitted. The suite passes.

Observed: 4 test files passed, 91 tests passed, exit 0. Duration 6.58s.

Browser check at `http://127.0.0.1:5173/`: after reload, Camp stayed and the far marker was not listed. The previous marker record was written back.
