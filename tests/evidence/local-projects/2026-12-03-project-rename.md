# A local project can be renamed without changing its seed

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | Local workspace. A project name can change without replacing its saved seed. |
| Result | Camp became Lookout. The stored seed stayed 847291630. A blank name left Lookout in place. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/projects.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: renaming keeps the seed and an integer placement. An unknown id is unchanged. A blank name throws and leaves the stored name. The app shows the original seed and the differing-seed sentence after the current seed changes. The suite passes.

Observed: 2 test files passed, 36 tests passed, exit 0. Duration 3.88s.

Browser check at `http://127.0.0.1:5173/`, My Worlds: after Update project the button was Lookout, the line included seed 847291630 and "saved seed differs from the current seed", storage held Lookout with seed 847291630, and the notice was "Updated the local project." A blank name then said "Enter a project name." and Lookout remained.
