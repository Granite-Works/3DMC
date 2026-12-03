# A measurement names the chunks it crosses

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | Geographical analysis. A horizontal measurement names the chunks at its ends and waypoint. |
| Result | The default 3-4-5 measurement says both ends are chunk 0, 0. A waypoint adds its chunk. A half-filled waypoint leaves that sentence in place. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: Distance 5 is followed by "From chunk 0, 0 to chunk 0, 0. Not a generated chunk." Waypoint 0, 4 changes the distance to 7 and adds "Through chunk 0, 0." Clearing one waypoint coordinate reports the blank-pair notice and leaves Distance 7 and the through sentence. The suite passes.

Observed: 1 test file passed, 33 tests passed, exit 0. Duration 4.20s.

Browser check at `http://127.0.0.1:5173/`, Measure: the same three results appeared, including the notice "Enter both waypoint coordinates or leave both blank."
