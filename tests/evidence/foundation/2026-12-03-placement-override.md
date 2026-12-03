# An applied elevation stays in this browser

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | An applied elevation stays in this browser. Restoring the recommendation clears it. |
| Result | A stored placement Y 70 opens as a manual override. Applying 80 replaces it. Restoring the recommendation stores no elevation and shows the fixture recommendation. PLN-07 stays passed on the earlier fixture. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/placementOverride.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 104 tests, exit 0, duration 8.10s.
