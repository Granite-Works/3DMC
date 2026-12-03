# Saved routes linked to different sites say so

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | A horizontal length comparison names when the saved routes are not all linked to the same site. The lengths stay horizontal. |
| Result | Path linked to ground-66 and Also with no site say the saved linked sites differ. Construction effort stays unknown. RTE-09 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/routes.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 119 tests, exit 0, duration 9.06s.
