# Saved projects with different dimensions say so

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | Saved projects that were not all saved for the same dimension say so. The projects were not changed. |
| Result | Lookout stays Overworld and Also is saved for the Nether. One project has no sentence. SEC-09 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/projects.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 124 tests, exit 0, duration 9.27s.
