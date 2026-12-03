# A virtual earthwork leaves the map unchanged

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | FR-SITE-10 on a labelled before and after. The map is not written. |
| Result | The original fixture is ground from 64 to 68. The virtual change at ground Y 66 is cut 30 and fill 30. Showing the original again restores that sentence. SCH-14 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx src/foundation.test.ts
```

Environment: Windows 10, Vitest 5.1.2.

Expected: the toggle changes the readout and the map label stays. The suite passes.

Observed: 2 test files passed, 67 tests passed, exit 0. Duration 4.81s.

Browser check at `http://127.0.0.1:5173/`, Terraforming: the panel showed the original span, then "Virtual change at ground Y 66. Cut 30. Fill 30. The map was not changed." The map still said "Simulated picture. This is not a generated Minecraft world." The readout was returned to the original fixture.
