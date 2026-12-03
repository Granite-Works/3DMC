# A long outbox message is not kept

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | SEC-09 on a local outbox message. Nothing is sent. |
| Result | A subject or body of 81 characters is not kept. The short verification message still loads. SEC-09 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx src/projects.test.ts src/account.test.ts
```

Environment: Windows 10, Vitest 5.1.2.

Expected: a stored body of 81 characters is dropped, and a long subject is not queued. The suite passes.

Observed: 3 test files passed, 62 tests passed, exit 0. Duration 5.11s.

Browser check at `http://127.0.0.1:5173/`: a stored body of 81 characters was absent after reload. The previous verification message was restored and shown again. Nothing was sent.
