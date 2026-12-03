# Collapsed rail labels

| Field | Value |
|---|---|
| Date | 2026-12-03 |
| Requirement | The shell names a collapsed control as expand. Not an accessibility acceptance pass. |
| Result | The tools control says Expand sidebar when closed. The search control says Expand search when closed. Both report aria-expanded false. |

Command, from `F:\3DMCWorld`:

```text
pnpm exec vitest run src/App.test.tsx
```

Environment: Windows 10, Vitest 5.1.2.

Expected: collapsing each rail renames the control and sets aria-expanded to false. Opening the sidebar restores Collapse sidebar. The suite passes.

Observed: 1 test file passed, 27 tests passed, exit 0. Duration 3.59s.

Browser check at `http://127.0.0.1:5173/`: after Collapse sidebar, the control was "Expand sidebar" with aria-expanded false. After Collapse search, the control was "Expand search" with aria-expanded false.
