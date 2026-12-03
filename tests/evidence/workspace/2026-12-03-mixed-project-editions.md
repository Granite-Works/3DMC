# Saved projects with different editions say so

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | Saved projects that were not all saved for the same edition say so. The projects were not changed. |
| Result | Lookout stays Java and Also is saved as Bedrock. One project has no sentence. SEC-09 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/projects.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 125 tests, exit 0, duration 9.50s.
