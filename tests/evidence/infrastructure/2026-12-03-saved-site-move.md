# A moved planning site stays in this browser

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | A session move of a fixture site is kept locally. Restore returns the fixture positions without changing a saved route. |
| Result | Moving ground-66 stores x 16, z 0. Reload keeps chunk 1, 0, and a linked route still says the site moved while its length stays 3. Restore returns chunk 0, 0 and clears that flag. RTE-10 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx src/siteChoices.test.ts src/measure.test.ts
```

Environment: Windows 10, Vitest 5.1.2.

Expected: the move survives a remount. The saved route length stays 3 and the moved-site sentence stays until restore. An id other than the two fixture sites is dropped. The suite passes.

Observed: 3 test files passed, 56 tests passed, exit 0. Duration 5.53s.

Browser check at `http://127.0.0.1:5173/`, Build planning: Move ground-66 showed chunk 1, 0 and stored `{"ground-66":{"x":16,"z":0}}`. Reload kept that chunk sentence. Restore fixture positions showed chunk 0, 0 and stored `{}`.
