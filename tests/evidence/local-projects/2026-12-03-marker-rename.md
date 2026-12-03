# A marker keeps its coordinates when renamed

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | Local workspace. A simulated marker name can change without moving the marker. |
| Result | Renaming Camp to Lookout kept X 12 and Z -4. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/measure.test.ts src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: replacing a marker name leaves the stored coordinates in place. An unknown id does not change the list. The app renames Camp at 0, 0 to Lookout at 0, 0 and shows "Saved markers: Lookout. Simulated." The suite passes.

Observed: 2 test files passed, 35 tests passed, exit 0. Duration 3.73s.

Browser check at `http://127.0.0.1:5173/`, Markers: the saved control read "Camp 12, -4". After Update marker it read as a Lookout control, Delete Lookout was present, and stored JSON was one marker named Lookout at x 12, z -4.
