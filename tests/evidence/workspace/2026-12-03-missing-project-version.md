# A saved project with no version says so

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | A saved project with no version says so when another saved project has one. The project was not changed. |
| Result | Lookout keeps its seed and gains no version. Also is saved for 1.21.11. One project has no sentence. SEC-09 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/projects.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 136 tests, exit 0, duration 13.39s.
