# The open tool stays pressed

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | The open tool stays pressed, including when the sidebar is collapsed. |
| Result | Foundation reports pressed. The tools Explore control reports not pressed. PLN-10 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: the file passes.

Observed: Vitest passed 1 file and 93 tests, exit 0, duration 7.14s.
