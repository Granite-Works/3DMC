# Manual foundation elevation

| Field | Value |
|---|---|
| Date | 2026-12-02 |
| Tests | PLN-06 and PLN-07 |
| Fixture | Synthetic solid columns: 64, 65, 66, 67, 68, each repeated ten times |
| Result | Passed for this fixture. Not a Minecraft world. |

The recommendation objective is the smallest cut plus fill. Cut and fill are shown separately. The unique minimum is supporting ground Y 66, so the shown elevation is first placement block Y 67. A tie keeps the lower ground. The fixture has no tie. Heights 0 and 2 tie, and the function reports ground Y 0.

Command, from `F:\3DMCWorld`:

```text
pnpm test
```

Environment: Windows 10, Vitest 5.1.2.

Expected: recommendation cut 30 and fill 30. Placement Y 65 converts to ground Y 64, cut 100 and fill 0. A non-integer does not replace that result. Restore returns cut 30 and fill 30.

Observed: 3 test files passed, 16 tests passed, exit 0. Duration 1.05s.

Browser check at `http://127.0.0.1:5173/`: Foundation opened on placement 67, ground 66, cut 30, fill 30, labelled synthetic. Applying 65 showed ground 64, cut 100, fill 0, and “Manual override.” Restore returned 67, 66, 30, and 30. Submitting “high” left those restored counts and said “Enter an integer first-placement Y.” Explore hid the fixture. The map remained a simulated picture.
