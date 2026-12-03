# A linked project saved for another version is named

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | A linked project saved for another version is named. The saved route, measurement, and marker stay. |
| Result | A route saved for 26.3 names a project saved for 1.21.11. The ends stay. RTE-10 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/projects.test.ts src/routes.test.ts src/measure.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: all four files pass.

Observed: Vitest passed 4 files and 146 tests, exit 0, duration 9.66s.
