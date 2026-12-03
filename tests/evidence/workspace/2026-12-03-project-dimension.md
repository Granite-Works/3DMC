# A local project names a different dimension

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | A saved project dimension compared with the current dimension. The record stays. |
| Result | Switching to Nether names the difference. The saved project stays Overworld. Switching back removes the sentence. O-12 stays open. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx src/projects.test.ts src/account.test.ts
```

Environment: Windows 10, Vitest 5.1.2.

Expected: the sentence appears only while the current dimension differs, and the stored dimension stays. The suite passes.

Observed: 3 test files passed, 62 tests passed, exit 0. Duration 5.11s.

Browser check at `http://127.0.0.1:5173/`: with the dimension set to Nether, My Worlds showed "Saved dimension differs from the current dimension. The project was not changed." The stored project stayed Overworld. The dimension was set back to Overworld.
