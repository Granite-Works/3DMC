# Saved markers that are not all at a route end are named

| Field | Value |
|---|---|
| Date | 2026-12-04 |
| Requirement | Saved markers that are not all at a route end say so. The markers stay. |
| Result | Camp stays at 12, -4. Also stays at 0, 0, which is an end of the saved route from 0, 0 to 3, 0. One marker does not add the sentence. SEC-09 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/measure.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 190 tests, exit 0, duration 13.55s.
