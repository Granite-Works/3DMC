# A local project names a different edition

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | A saved project edition compared with the current edition. Opening does not generate. |
| Result | Bedrock names the difference. Opening the project restores Java and does not generate. A project with no saved edition does not invent a difference. No engine is selected. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx src/projects.test.ts
```

Environment: Windows 10, Vitest 5.1.2.

Expected: the sentence appears only while the current edition differs, and opening restores the saved edition. The suite passes.

Observed: 2 test files passed, 69 tests passed, exit 0. Duration 5.68s.

Browser check at `http://127.0.0.1:5173/`: Edition check showed the edition note once while Bedrock was selected. Lookout, which has no saved edition, did not. Opening Edition check restored Java and did not start generation. Edition check was deleted.
