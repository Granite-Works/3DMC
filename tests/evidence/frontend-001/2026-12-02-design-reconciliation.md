# FRONTEND-001 design reconciliation

```text
Requirement IDs: UX-01, UX-03, FR-MAP-02, D-005, EX-09
Test or benchmark IDs: none executed
Milestone: FRONTEND-001 outline only
Status observed: NOT STARTED
Date: 2026-12-02
Executor: FRONTEND-001 session in F:\3DMCWorld-frontend
Commit: 9e6480c at the start of the session. This evidence is an uncommitted documentation result.
Engine or adapter revision: none
Browser and version: no application server. Reference HTML and the two Phase 3A PNGs were read from the main checkout. They were not copied.
Game edition, version, build, data version: not applicable
Profile and fixture ID: none
Hardware and OS: Windows 10.0.19045, PowerShell
Command or manual steps: see below
Expected result: 67 biome, 27 structure, and 22 variant SVG files match their JSON registries; 30 Lucide names; one compass; six theme stylesheets equal the V3 embedded CSS; buried-treasure remains in the historical registry and is omitted from the production list in the outline.
Observed result: those counts and the stylesheet equality held. No acceptance criterion was exercised.
Evidence files: this file; prototypes/render/FRONTEND-001-outline.md
Failure detail: none for the inventory. Acceptance was not attempted.
Regression risk: none. No application code changed.
Blocker: framework selection, dependency installation, and M0-11 are not authorized. Terrain payload is unresolved in contract 0.1. O-04 blocks copying the reference rasters.
Follow-up: the outline's sequence steps 1 through 7.
Independent review: none
Ledger updated: no
```

## Commands

Asset parity, from `assets-approved`:

```text
biomes json 67, missing files 0, SVG ids match JSON ids
structures json 27, missing files 0
variants json 22, missing files 0
icons 30, lucide-static 0.456.0, status "upstream import required", strokeWidth 2
compass.svg present
```

Ocean biome ids present: `ocean`, `deep-ocean`, `warm-ocean`, `lukewarm-ocean`, `deep-lukewarm-ocean`, `cold-ocean`, `deep-cold-ocean`, `frozen-ocean`, `deep-frozen-ocean`.

Theme CSS embedded in `3DMC-phase-3A-V3.html` compared with the committed files:

```text
living-atlas-v1 equal=True length=8590
living-atlas-v2 equal=True length=10240
worldcraft-v1 equal=True length=8533
worldcraft-v2 equal=True length=10297
creative-explorer-v1 equal=True length=8501
creative-explorer-v2 equal=True length=10297
```

`buried-treasure` is present in `structures.json` and in the V3 registry (`kind` structure, keywords `hidden buried chest beach treasure`). The outline's production id list omits it. That omission is a documentation rule, not a deleted historical file.

Reference behavior observed from the HTML, not from a running app:

- `3DMC-master-V14.html` title is `3DMC | Master V10`. It shows `Generated structure` and `World loaded`. It has no settings dialog.
- `3DMC-phase-3A-V3.html` has the dialog, shows `Example structure` and `Demo terrain · no live seed`, and sets the initial theme to `living-atlas-v2`.
- The six theme shells have no `showModal` call.

No `PASS` is claimed. `COMPLETION_LEDGER.md` was not edited.
