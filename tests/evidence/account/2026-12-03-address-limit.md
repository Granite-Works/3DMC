# A long fictional address does not create an account

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | SEC-09 on a fictional address. Public registration stays closed. |
| Result | An @example.com address of 81 characters is refused. No account is created. SEC-09 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx src/routes.test.ts src/account.test.ts
```

Environment: Windows 10, Vitest 5.1.2.

Expected: the notice says an address can be at most 80 characters, and the account form stays. The suite passes.

Observed: 3 test files passed, 62 tests passed, exit 0. Duration 4.84s.

Browser check at `http://127.0.0.1:5173/`: an existing fictional account was already stored, so the create form was not shown. That account was left in place. The refusal is covered by the automated test above.
