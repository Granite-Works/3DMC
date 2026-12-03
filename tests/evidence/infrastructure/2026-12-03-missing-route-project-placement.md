# A saved route with a project and no placement says so

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | A saved route linked to a project with no placement says so when another saved route has one. The ends stay. |
| Result | Path stays at its saved ends with no placement. Also stays at its saved ends with placement Y 70. RTE-10 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/routes.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 155 tests, exit 0, duration 11.98s.
