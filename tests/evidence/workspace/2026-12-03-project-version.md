# A local project names a different version

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | A saved project version compared with the current version. Opening does not generate. |
| Result | 26.3 names the difference. Opening the project restores 1.21.11 and does not generate. A project with no saved version does not invent a difference. No engine is selected. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx src/projects.test.ts
```

Environment: Windows 10, Vitest 5.1.2.

Expected: the sentence appears only while the current version differs, and opening restores the saved version. The suite passes.

Observed: 2 test files passed, 69 tests passed, exit 0. Duration 5.68s.

Browser check at `http://127.0.0.1:5173/`: with the version set to 26.3, Edition check showed the version note. Opening it restored 1.21.11 and did not start a sample. The selectors were left on Java and 1.21.11.
