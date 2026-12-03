# Deleting a local account leaves the outbox

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | A local account deletion. The outbox stays on this browser. Nothing is sent. |
| Result | The account record is removed. The outbox message remains. O-12 stays open. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx src/measure.test.ts src/account.test.ts
```

Environment: Windows 10, Vitest 5.1.2.

Expected: after delete, the fictional identity is gone and the verification message remains. The suite passes.

Observed: 3 test files passed, 75 tests passed, exit 0. Duration 5.77s.

Browser check at `http://127.0.0.1:5173/`: the account dialog showed "The outbox stays in this browser after the account is deleted. Nothing is sent." beside the existing verification message. The existing account was left in place. The delete itself is covered by the automated test above.
