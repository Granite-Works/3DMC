# A saved project with no edition is named when the workspace has an edition

| Field | Value |
|---|---|
| Date | 2026-12-04 |
| Requirement | Saved projects with no edition say so when the workspace has an edition. The projects are not changed. |
| Result | Lookout keeps its name and has no saved edition. The workspace edition stays Java. A project that already has an edition does not add the sentence. No saved project does not add the sentence. An empty workspace edition does not add the sentence. SEC-09 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/projects.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 219 tests, exit 0, duration 15.03s.
