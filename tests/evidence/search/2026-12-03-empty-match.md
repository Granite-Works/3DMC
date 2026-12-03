# Enter with no catalog match leaves the selection

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | Enter chooses the first catalog match. No match leaves the selection unchanged. |
| Result | An unmatched query does not change the selection. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: Enter on a query with no match shows that notice and leaves the catalog selection. The suite passes.

Observed: 1 test file passed, 81 tests passed, exit 0. Duration 7.01s.

Browser check at `http://127.0.0.1:5173/`: Enter on zzzz-no-such showed that notice and left Village. The query was then cleared.
