# A saved measurement can be cleared

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | A saved horizontal measurement can be removed from this browser. |
| Result | Clearing removes the distance and the stored record. The form coordinates stay. PLN-08 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx src/measure.test.ts src/account.test.ts
```

Environment: Windows 10, Vitest 5.1.2.

Expected: the distance returns to not measured, and the coordinate fields stay. The suite passes.

Observed: 3 test files passed, 79 tests passed, exit 0. Duration 5.90s.

Browser check at `http://127.0.0.1:5173/`, Measure: clearing showed "Distance not measured" and the form stayed at 0 and 3. The same coordinates were measured again so the saved measurement returned.
