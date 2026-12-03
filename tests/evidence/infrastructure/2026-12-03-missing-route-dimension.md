# A saved route with no dimension says so

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | A saved route with no dimension says so when another saved route has one. The ends stay. |
| Result | Path stays at its saved ends with no dimension. Also is saved for the Overworld with the same ends. RTE-04 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/routes.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 143 tests, exit 0, duration 12.60s.
