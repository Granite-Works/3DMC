# Saved routes linked to different projects say so

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | A horizontal length comparison names when the saved routes are not all linked to the same project. The projects are not changed. The lengths stay horizontal. |
| Result | Path linked to Lookout and Also with no project say the saved linked projects differ. Construction effort stays unknown. RTE-09 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/routes.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 120 tests, exit 0, duration 8.99s.
