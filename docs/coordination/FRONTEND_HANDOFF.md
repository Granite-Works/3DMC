# Thread B handoff

| Field | Value |
|---|---|
| Working directory | `F:\3DMCWorld-frontend` |
| Branch | `frontend` |
| Open in Cursor | File → Open Folder → `F:\3DMCWorld-frontend` |
| Contract | 0.1 |
| Phase | `FRONTEND-001` authorized. No other frontend task is authorized. |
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

React, TypeScript, and Vite are candidates. They are not approved. pnpm is the preferred manager when integration approves a manifest. Lucide SVG files are not vendored. The recovered scaffold at `F:\3DMCWorld-scaffold-recovery` is not part of this branch and is not an approval of that stack.

## FRONTEND-001 — Design reference reconciliation

Authorized on 2026-12-02. Do not scaffold an application, install a dependency, select a framework, or edit the integration contract.

1. Review Master V14 and Phase 3A V3 at the local reference path. Do not modify those files and do not copy them into this worktree.
2. Reconcile the committed theme tokens with those references. Verify the biome, structure, variant, compass, and 30 Lucide name inventories. Omit buried treasure from any production registry.
3. Identify approved interface components, shell regions, and V3 modal behavior.
4. Record frontend integration requirements, accessibility issues, and licensing issues in Progress.
5. Write the outline under `prototypes/render/`.

Requirements informed: `UX-01`, `UX-03`, `FR-MAP-02`, `D-005`, `EX-09`. No acceptance row can pass from this outline.

## Progress

None.
