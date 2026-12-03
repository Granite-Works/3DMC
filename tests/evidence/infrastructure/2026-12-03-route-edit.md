# A saved route can be edited

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | FR-ROUTE-01. Manual route editing keeps the saved route. |
| Result | Changing an endpoint updates that route's horizontal length. An invalid coordinate leaves the saved route in place. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/routes.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: Path changes from length 3 to length 6, one Path remains, and "nope" does not replace the saved length. The suite passes.

Observed: 2 test files passed, 28 tests passed, exit 0. Duration 3.33s.

Browser check at `http://127.0.0.1:5173/`, Infrastructure: Update route showed "Path: length 6. Elevation unknown." once, and the notice was "Updated the simulated route." Entering "nope" showed "Enter integer route coordinates." and the length stayed 6.
