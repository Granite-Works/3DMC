# The hand-written search names its coverage

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | PLN-11 on the fixture. The defined area is distinguished from an incomplete check. There is no world-search claim. |
| Result | Fixed scope checks only the saved cell and says the defined area is incomplete. Viewport mode adds cell-c and says the defined area is covered. PLN-11 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx src/searchScope.test.ts src/measure.test.ts
```

Environment: Windows 10, Vitest 5.1.2.

Expected: fixed scope says "Checked saved. The defined area is incomplete. This is not a world search." Viewport mode says the defined area is covered. The suite passes.

Observed: 3 test files passed, 57 tests passed, exit 0. Duration 5.49s.

Browser check at `http://127.0.0.1:5173/`, Build planning: fixed scope showed the incomplete sentence. Switching to viewport mode showed "Checked saved, cell-c. The defined area is covered. This is not a world search."
