# Thread B handoff

Historical record. Parallel work stopped on 2026-12-02. Continue from [ACTIVE_TASKS.md](ACTIVE_TASKS.md) on `main`.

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

2026-12-02. `FRONTEND-001` is complete as a reconciliation outline. No application was scaffolded, no dependency was installed, no framework was selected, and contract 0.1 was not edited. The core and integration worktrees were not modified.

Outline: `prototypes/render/FRONTEND-001-outline.md`. Inventory evidence: `tests/evidence/frontend-001/2026-12-02-design-reconciliation.md`. No acceptance row passes. The ledger was not updated.

### Integration requirements

- The shell consumes contract 0.1 as published. `WorldConfig.seed` stays a decimal string. `versionLabel` is not a support claim. A `CatalogHit` has no coordinate. Example village rows, if shown later, use origin `simulated` and the V3 wording ("Example structure", "Demo terrain · no live seed", "Scale: illustrative"). They are not `LocationHit` values.
- `TerrainResult.payload` and `bounds` are still unresolved. The V14 picture is illustrative reference media and is not a terrain result. No contract field is proposed.
- Production search and markers omit `buried-treasure` (`EX-02`). The historical SVG and `structures.json` entry stay in `assets-approved`. `bastion-remnant-treasure-room` stays.
- Save, share, account, and the planning tools stay visibly unconnected until a later contract and a later authorization. Workspace settings opens appearance only (`EX-09`).
- Six theme CSS files match the stylesheets embedded in Phase 3A V3. Numbered `--color-NN` indexes are not shared semantic roles. Semantic aliases, when built, copy each theme's winning declaration.

### Accessibility issues

- Account button and the settings dialog have no accessible name. Theme CSS has no focus rule and no reduced-motion rule.
- Living Atlas V2 sets `html, body` text and background to the same `#152F29`. Header and panel rules supply the readable pairs the screenshot shows. The inherited page pair was not changed.
- Result rows are keyboard buttons only after the V3 script runs. Catalog images are inserted with empty alt beside visible names.
- The reference `min-width` is 1050px. Desktop resize and mixed DPI remain untested (`REN-08`, `REN-09`).

### Licensing issues

- Reference HTML and the Phase 3A PNGs embed illustrative terrain. They were read in place and not copied (`O-04`).
- Approved SVGs are transcribed design inventory. Publication rights are still outstanding. The package has no SPDX file.
- Lucide Static 0.456.0 is named, not vendored. `icons.json` says `upstream import required`. The license file was not re-audited and `DEPENDENCIES.md` was not changed, because no package was introduced.

### Unresolved, not closed

The handover says the four non-default themes are future signed-in choices. The specification requires six themes and does not require an account to select one. The V3 dialog lists only the two defaults. On 2026-12-02 the user closed that conflict: all six approved themes are available without an account.
