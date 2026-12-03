# A linked project saved for another edition is named

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | A linked project saved for another edition is named. The saved route, measurement, and marker stay. |
| Result | A route saved as Bedrock names a Java project. The ends stay. RTE-10 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/projects.test.ts src/routes.test.ts src/measure.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: all four files pass.

Observed: Vitest passed 4 files and 145 tests, exit 0, duration 9.45s.
