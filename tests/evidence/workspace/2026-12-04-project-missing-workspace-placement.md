# A saved project with no placement is named when an elevation is applied

| Field | Value |
|---|---|
| Date | 2026-12-04 |
| Requirement | Saved projects with no placement say so when an elevation is applied. The projects are not changed. |
| Result | Lookout keeps its name and has no saved placement. The applied elevation stays 70. A project that already has a placement, including placement 0, does not add the sentence. No saved project does not add the sentence. No applied elevation does not add the sentence. SEC-09 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/projects.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 221 tests, exit 0, duration 14.80s.
