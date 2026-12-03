# A workspace save keeps a decimal seed

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | A saved seed is a decimal string. |
| Result | A seed of 12.5 is refused. The previous decimal seed stays. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx src/routes.test.ts
```

Environment: Windows 10, Vitest 5.1.2.

Expected: the notice says a seed is a decimal string, and the stored seed is unchanged. The suite passes.

Observed: 2 test files passed, 73 tests passed, exit 0. Duration 5.96s.

Browser check at `http://127.0.0.1:5173/`: saving 12.5 showed that notice and left the stored seed as 847291630. The seed field was set back to 847291630.
