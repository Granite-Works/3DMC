# A route keeps its length when the seed changes

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | A saved horizontal route records the decimal seed. A different seed does not silently recalculate the length. |
| Result | Saving a route stores the current seed. Changing the seed leaves the length and says the route was saved for a different seed. A route with no saved seed does not invent a difference. RTE-04 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx src/routes.test.ts
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both saved routes keep their lengths after the seed changes, and each seeded route shows the difference sentence. Restoring the seed removes it. The suite passes.

Observed: 2 test files passed, 51 tests passed, exit 0. Duration 5.49s.

Browser check at `http://127.0.0.1:5173/`, Infrastructure: a new route "Seed check" stayed at length 3 after the seed changed. One difference sentence appeared. The saved marker stayed. Older routes with no saved seed were not flagged.
