# One local outbox message can be removed

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | A local outbox message can be removed from this browser. Nothing is sent. |
| Result | Removing one message leaves the account and any other message. O-12 stays open. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx src/measure.test.ts src/account.test.ts
```

Environment: Windows 10, Vitest 5.1.2.

Expected: the removed message is gone, the account stays, and nothing is sent. The suite passes.

Observed: 3 test files passed, 79 tests passed, exit 0. Duration 5.90s.

Browser check at `http://127.0.0.1:5173/`: removing a temporary message left the existing verification message and the local account. Nothing was sent.
