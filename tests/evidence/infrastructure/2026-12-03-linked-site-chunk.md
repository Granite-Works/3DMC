# A linked route names a site chunk only while that site is listed

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | FR-ROUTE-01. A route linked to a planned site names that site's chunk while the site remains in the list. |
| Result | A route linked to ground-66 shows chunk 0, 0. Site total 0 keeps the route, says the site is not in the current list, and removes the chunk sentence. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: saving a route linked to ground-66 shows "Linked to ground-66." and "ground-66. Chunk 0, 0. Not a generated chunk." After site total 0, the length line and "Linked site ground-66 is not in the current list." remain, and the chunk sentence is gone. Delete Path remains. The suite passes.

Observed: 1 test file passed, 34 tests passed, exit 0. Duration 4.19s.

Browser check at `http://127.0.0.1:5173/`, Infrastructure then Build planning: the linked chunk sentence was present. After site total 0, Infrastructure showed the length line, the missing-site sentence, and Delete Path. The ground-66 chunk sentence was gone.
