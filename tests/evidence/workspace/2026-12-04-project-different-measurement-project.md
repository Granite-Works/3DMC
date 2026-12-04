# A project that is not the measurement project is named

| Field | Value |
|---|---|
| Date | 2026-12-04 |
| Requirement | A saved project that is not the measurement project says so. The project is not changed. |
| Result | Lookout keeps id a. Also keeps id b. The measurement keeps its link to a and its end at 3, 0. A matching project does not add the sentence. A measurement with no linked project does not add the sentence. SEC-09 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/projects.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 203 tests, exit 0, duration 12.79s.
