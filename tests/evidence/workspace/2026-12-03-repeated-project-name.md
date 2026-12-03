# A repeated project name is numbered on its controls

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | Open, rename, copy, and delete controls distinguish projects that share a name. The saved name stays. |
| Result | Two projects named Local project get controls Local project 1 and Local project 2. Deleting the first leaves one project, and its control drops the number. SEC-09 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: the file passes.

Observed: Vitest passed 1 file and 99 tests, exit 0, duration 8.07s.
