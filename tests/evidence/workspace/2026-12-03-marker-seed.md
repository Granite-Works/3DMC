# A saved marker names a different seed

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | A saved marker seed compared with the current seed. The coordinates stay. |
| Result | Changing the seed names the difference. The coordinates stay. A marker with no saved seed does not invent a difference. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx src/measure.test.ts src/account.test.ts
```

Environment: Windows 10, Vitest 5.1.2.

Expected: the sentence appears only for a marker that stored a different seed. The suite passes.

Observed: 3 test files passed, 75 tests passed, exit 0. Duration 5.77s.

Browser check at `http://127.0.0.1:5173/`, Markers: Seed mark stayed at 12, -4 and showed the seed note once. Camp, which has no saved seed, did not. The seed was set back to 847291630, and Seed mark was deleted.
