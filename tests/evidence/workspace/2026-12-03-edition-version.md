# A saved workspace keeps the edition and version

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | Local workspace edition and version. No engine is selected. |
| Result | Bedrock and 26.3 return after reload. Generate still says Bedrock generation is unsupported. An unknown stored edition or version falls back to Java and 1.21.11. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx src/workspace.test.ts
```

Environment: Windows 10, Vitest 5.1.2.

Expected: the saved choice returns, and Bedrock does not start a sample. The suite passes.

Observed: 2 test files passed, 64 tests passed, exit 0. Duration 5.85s.

Browser check at `http://127.0.0.1:5173/`: after saving Bedrock and 26.3, a reload showed those choices. Generate said "Bedrock generation is unsupported." The workspace was then saved back to Java and 1.21.11.
