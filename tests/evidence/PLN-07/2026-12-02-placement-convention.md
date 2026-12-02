# Foundation elevation convention

| Field | Value |
|---|---|
| Date | 2026-12-02 |
| Test | PLN-07, not accepted |
| Fixture | Specification footprint: heights 64, 65, 66, 67, 68, each repeated ten times |
| Result | The arithmetic matches. The placement interface is not built. |

Command, from `F:\3DMCWorld`:

```text
pnpm test
```

Environment: Windows 10, Vitest 5.1.2.

Expected: cut and fill of 100/0, 60/10, 30/30, 10/60, and 0/100 at supporting-ground Y 64 through 68. The user-facing placement Y is one block higher. Air and unknown schematic cells do not become excavation.

Observed: 3 test files passed, 15 tests passed, exit 0. Duration 1.03s.

PLN-07 stays not started because the shell does not yet accept a manual elevation, save it, or restore a recommendation. The map note only states the convention and says the site is not validated.

Browser check at `http://127.0.0.1:5173/`: choosing Foundation showed that sentence and the status “Foundation is not connected.” Returning to Explore removed the sentence. The simulated-picture label remained.
