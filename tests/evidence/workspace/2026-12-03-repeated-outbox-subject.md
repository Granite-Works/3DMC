# A repeated outbox subject is numbered on its remove control

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | Remove controls distinguish local messages that share a subject. The saved subject stays. Nothing is sent. |
| Result | Two messages titled Local verification get Remove Local verification 1 and Remove Local verification 2. Removing the first leaves one message, and its control drops the number. Public registration stays closed. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: the file passes.

Observed: Vitest passed 1 file and 101 tests, exit 0, duration 8.19s.
