# A repeated marker name is numbered on its controls

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | Show, copy, and delete controls distinguish markers that share a name. The saved name stays. |
| Result | Two markers named Camp get controls Camp 1 and Camp 2. Deleting the first leaves one Camp, and its control drops the number. SEC-09 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/routes.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: both files pass.

Observed: Vitest passed 2 files and 104 tests, exit 0, duration 8.11s.
