# A saved project notes a different current seed

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | O-12. Stale local metadata is visible. Expiry and remote erasure stay unimplemented. |
| Result | A project whose seed differs from the current seed says so. Matching the seed again removes that note. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: a project saved at seed 847291630 gains "saved seed differs from the current seed" when the seed field becomes 1, and loses that note when the field returns to 847291630. The suite passes.

Observed: 1 test file passed, 24 tests passed, exit 0. Duration 3.21s.

Browser check at `http://127.0.0.1:5173/`, My Worlds: with the seed field set to 1, the saved projects included "saved seed differs from the current seed." Restoring 847291630 removed that note.
