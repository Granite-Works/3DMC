# A route stays when its linked site leaves the list

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | FR-ROUTE-01. An endpoint may reference a planned site. Removing that site keeps the user-edited route. |
| Result | A route linked to ground-66 stays saved when the site limit is 0, and the panel says the site is not in the current list. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/routes.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: saving a route with linked site ground-66 shows "Linked to ground-66." Applying site total 0, then returning to Infrastructure, still shows "Path: length 3. Elevation unknown." and "Linked site ground-66 is not in the current list." Delete Path remains. An unknown stored site id is dropped and the route is kept. The suite passes.

Observed: 2 test files passed, 34 tests passed, exit 0. Duration 3.91s.

Browser check at `http://127.0.0.1:5173/`, Infrastructure then Build planning: the saved route showed "Linked to ground-66." After site total 0, Infrastructure showed the length line, "Linked site ground-66 is not in the current list.", and Delete Path. "Linked to ground-66." was no longer shown.
