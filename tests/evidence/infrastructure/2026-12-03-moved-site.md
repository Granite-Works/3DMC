# A moved linked site flags the route

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | FR-ROUTE-01. Moving a linked site flags the route and does not discard the saved ends. |
| Result | ground-66 moved from chunk 0, 0 to chunk 1, 0. The saved route stayed length 3 and said the ends were not changed. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/routes.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: saving a route linked to ground-66 stores that site's coordinates. Moving the site by 16 blocks flags the route, names the new chunk, and leaves the length at 3. A stored coordinate that is not an integer is dropped. The suite passes.

Observed: 2 test files passed, 41 tests passed, exit 0. Duration 4.46s.

Browser check at `http://127.0.0.1:5173/`: a newly saved Path linked to ground-66 showed "Linked site moved. The saved ends were not changed." after Move ground-66, and still showed "Path: length 3. Elevation unknown." The site chunk became "ground-66. Chunk 1, 0. Not a generated chunk." A route saved earlier, without stored site coordinates, kept length 3 and the new chunk label and did not add the moved sentence.
