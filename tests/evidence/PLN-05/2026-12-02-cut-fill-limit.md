# Synthetic cut plus fill limit

| Field | Value |
|---|---|
| Date | 2026-12-02 |
| Fixture | Synthetic solid columns: 64, 65, 66, 67, 68, each repeated ten times |
| Result | The fixture hides its recommendation when the total exceeds a set limit. PLN-05 and PLN-15 stay not started. Not a Minecraft world. |

A blank limit leaves the recommendation. A limit of 0 is below the fixture minimum of 60, so the panel says there is no valid match and shows no applied placement. A manual elevation still applies. Clearing the limit does not remove that manual elevation.

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/foundation.test.ts src/App.test.tsx src/measure.test.ts
```

Environment: Windows 10, Vitest 5.1.2.

Expected: the unit check rejects a total of 60 against a limit of 59 and accepts it against 60 or no limit. The shell test shows no applied placement at limit 0, then keeps placement Y 65 after a manual apply and after the limit is cleared.

Observed: 3 test files passed, 34 tests passed, exit 0. Duration 2.90s.

Browser check at `http://127.0.0.1:5173/`: Foundation opened on the synthetic fixture. Applying maximum cut plus fill 0 showed "No valid match on this fixture." and applied placement none. Applying first placement Y 65 showed manual override, placement 65, ground 64, cut 100, fill 0, while the no-match line stayed. Clearing the limit kept the manual override and removed the no-match line. Build planning listed both synthetic grounds, then a site total of 0 replaced that list with "No valid match on this fixture." The map stayed a simulated picture.
