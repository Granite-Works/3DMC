# A planning site names its chunk

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | Construction-site identification. A visible fixture site names the chunk that contains it. |
| Result | ground-66 at 0, 0 is chunk 0, 0. ground-64 at 80, 0 is chunk 5, 0. A site total of 0 removes both labels. The nearby duplicate is not listed. PLN-12 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: the planning list includes "ground-66. Chunk 0, 0. Not a generated chunk. ground-64. Chunk 5, 0. Not a generated chunk." Site total 0 removes that sentence and the cut-fill line. The suite passes.

Observed: 1 test file passed, 33 tests passed, exit 0. Duration 4.27s.

Browser check at `http://127.0.0.1:5173/`, Build planning: the chunk sentence and "1 nearby duplicate on this fixture was removed." were present. After site total 0, the page said "No valid match on this fixture." and no longer included "ground-64. Chunk 5, 0".
