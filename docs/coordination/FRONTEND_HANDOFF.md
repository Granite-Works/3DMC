# Thread B handoff

| Field | Value |
|---|---|
| Working directory | `F:\3DMCWorld-frontend` |
| Branch | `frontend` |
| Open in Cursor | File → Open Folder → `F:\3DMCWorld-frontend` |
| Contract | 0.1 |
| Phase | Coordination baseline. The task below is not authorized. |
| Handoff owner | Thread B appends notes under Progress. |

## Ownership

Application shell, components, visual assets, themes, map presentation, camera interactions, adaptive rendering, planning interfaces, desktop layout, accessibility, and frontend evidence. Paths are listed in `OWNERSHIP.md`.

Do not edit generators, ranking, the integration contract, root manifests, the specification, or the ledger. Do not install shared dependencies and do not add a root `package.json`.

## Approved design references

Use `CONFLICT_RESOLUTIONS.md` as the inventory. Layout and interaction HTML, plus the Phase 3A screenshots, are local-only:

`F:\3DMCWorld\3DMC-Cursor-Handover\3DMC-Cursor-Handover\reference\`

Read that directory. Do not copy it into this worktree. Theme tokens, SVG icons, the compass, and `icons.json` are in the committed `assets-approved` tree. Do not redraw them. Do not put `buried-treasure.svg` into a production registry.

Living Atlas V2 is the default light theme. Creative Explorer V1 is the default dark theme. Themes are not graphics presets.

## Restrictions

No production feature is authorized. Simulated samples must be labeled `simulated` and must not be described as generated Minecraft locations. Planning controls may be demonstrated only with that label, and only after this task is authorized. No analytics, player tracking, world-file access, remote, deployment, or paid service.

## Pending dependencies

React, TypeScript, and Vite are candidates. They are not approved. pnpm is the preferred manager when integration approves a manifest. Lucide SVG files are not vendored. The untracked scaffold on `F:\3DMCWorld` is not part of this branch and is not an approval of that stack.

## Proposed first task

Do not execute until the user authorizes it.

1. Reconcile the committed theme tokens and icon inventory against the local V14 and Phase 3A V3 references. Write discrepancies in Progress. Do not modify the reference files.
2. Prepare an application-shell outline in `prototypes/render/` as notes or static structure that names the V14 regions and the V3 modal behavior. Do not choose or install a framework. Do not add a package manifest.

Requirements informed: `UX-01`, `UX-03`, `FR-MAP-02`, `D-005`, `EX-09`. No acceptance row can pass from this outline.

## Progress

None.
