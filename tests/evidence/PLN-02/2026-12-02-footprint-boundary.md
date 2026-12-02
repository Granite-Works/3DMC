# Footprint boundary and unknown constraints

| Field | Value |
|---|---|
| Date | 2026-12-02 |
| Tests | PLN-02 and PLN-04 |
| Fixture | Hand-written boolean cells and constraint labels. Not a world search. |
| Result | Passed for this fixture. |

A 3 by 2 rectangle of evaluated cells stays covered at zero turns and after one quarter turn. A grid whose only true cell is the center is not covered, at zero turns or after one quarter turn. One false boundary cell remains uncovered after three quarter turns.

Unknown evidence and a miss both stay unresolved. A match is the only resolved label. Unknown is not a verified match.

Command, from `F:\3DMCWorld`:

```text
pnpm test
```

Environment: Windows 10, Vitest 5.1.2.

Expected: the full rectangle is covered in both orientations, the center-only grid is not, and the unresolved ids are the unknown and the miss.

Observed: 3 test files passed, 20 tests passed, exit 0. Duration 1.30s.
