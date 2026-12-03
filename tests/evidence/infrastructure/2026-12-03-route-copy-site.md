# Copying a route includes a linked site

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | Copying a route includes a linked site when one is saved, including the saved site point. It does not copy terrain. |
| Result | The copied metadata records ground-66 at X 0, Z 0 and has no terrain field. RTE-04 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/routes.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 118 tests, exit 0, duration 8.56s.
