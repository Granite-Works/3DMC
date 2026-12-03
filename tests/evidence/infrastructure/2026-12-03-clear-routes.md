# Saved routes can be cleared

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | Saved routes can be removed from this browser. They are not built routes. |
| Result | Clearing removes the list and leaves the form. RTE-04 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx src/routes.test.ts
```

Environment: Windows 10, Vitest 5.1.2.

Expected: the saved routes are gone and the route name field stays. The suite passes.

Observed: 2 test files passed, 73 tests passed, exit 0. Duration 5.96s.

Browser check at `http://127.0.0.1:5173/`, Infrastructure: clearing removed the listed routes and left the name Path. The previous routes were written back and were listed again after reload.
