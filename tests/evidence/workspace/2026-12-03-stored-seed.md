# A saved seed that is not decimal is not used

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | A stored seed that is not a decimal string is not used. The rest of the workspace stays. |
| Result | The seed field uses the default decimal seed. The view, edition, and version stay. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx src/measure.test.ts src/routes.test.ts src/workspace.test.ts
```

Environment: Windows 10, Vitest 5.1.2.

Expected: a stored seed of 12.5 shows the default decimal seed and keeps view 12, -4. The suite passes.

Observed: 4 test files passed, 91 tests passed, exit 0. Duration 6.58s.

Browser check at `http://127.0.0.1:5173/`: a stored seed of 12.5 reloaded as 847291630 and left the view at 12, -4 with Java and 1.21.11. The previous workspace record was written back.
