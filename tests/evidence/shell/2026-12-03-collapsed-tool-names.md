# A collapsed sidebar keeps each tool name

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | A collapsed tools sidebar still names each tool. |
| Result | Explore, Markers, and Build planning stay named when the sidebar is collapsed. PLN-10 stays not started. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: the file passes.

Observed: Vitest passed 1 file and 90 tests, exit 0, duration 7.13s.
