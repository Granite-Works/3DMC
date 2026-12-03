# A route kind does not change the length

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | FR-ROUTE-02 on a labelled route kind. It is not a built route. |
| Result | A saved route can be a road, a bridge, or a tunnel. The horizontal length stays. An unknown kind is dropped. RTE-06, RTE-07, and RTE-08 stay not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx src/routes.test.ts src/account.test.ts
```

Environment: Windows 10, Vitest 5.1.2.

Expected: a bridge label sits beside length 3. The suite passes.

Observed: 3 test files passed, 62 tests passed, exit 0. Duration 4.84s.

Browser check at `http://127.0.0.1:5173/`, Infrastructure: saving Kind check as a bridge showed "Kind check: length 3. Elevation unknown." and "Kind: bridge. The length stays horizontal. Not a built route." Kind check was deleted afterward.
