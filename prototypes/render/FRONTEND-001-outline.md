# FRONTEND-001 implementation outline

| Field | Value |
|---|---|
| Task | `FRONTEND-001` design reference reconciliation |
| Date | 2026-12-02 |
| Worktree | `F:\3DMCWorld-frontend`, branch `frontend` |
| Contract | 0.1. This outline does not change it. |
| Requirements informed | `UX-01`, `UX-03`, `FR-MAP-02`, `D-005`, `EX-09` |
| Acceptance | No acceptance row can pass from this document. Ledger status stays `NOT STARTED`. |

The outline is the implementation map for a later shell. It does not select a UI framework, install a dependency, scaffold an application, or adopt the recovered scaffold. React, TypeScript, and Vite remain candidates. Three.js remains the approved scene direction (`D-004`) for a later authorized render slice. `M0-11` is not authorized.

Layout authority is Master V14. Interaction authority is Phase 3A V3. Both files were read from `F:\3DMCWorld\3DMC-Cursor-Handover\3DMC-Cursor-Handover\reference\` and were not copied. Theme tokens, icons, and the compass were read from the committed `assets-approved` tree and were not redrawn.

## 1. Sources reviewed

| Source | Role in this outline |
|---|---|
| `reference/3DMC-master-V14.html` | Shell regions, columns, controls, and the absences the layout already made (no minimap, no home control, no Filters button). |
| `reference/3DMC-phase-3A-V3.html` | Modal, theme switching, search, notices, and the wording that keeps sample coordinates from being presented as a generated world. |
| `reference/3DMC-phase-3A-light.png` and `reference/3DMC-phase-3A-dark.png` | Confirmation that the settings dialog is centered over the same shell and picks up the active panel colors. The terrain raster and its painted labels stay in those files. |
| `reference/3DMC-Living-Atlas.html`, `3DMC-Living-Atlas-V2.html`, `3DMC-Worldcraft.html`, `3DMC-Worldcraft-V2.html`, `3DMC-Creative-Explorer.html`, `3DMC-Creative-Explorer-V2.html` | Palette shells. They repeat the V14 layout. They do not contain the V3 modal script. |
| `assets-approved/themes/*.css` and `themes.json` | The six approved themes. Each stylesheet embedded in V3 is character-for-character equal to the committed CSS file of the same id. |
| `assets-approved/biomes/`, `structures/`, `variants/`, `map/compass.svg`, `interface/icons.json` | Approved inventories. |

`assets-approved/VALIDATION.md` records an earlier SVG parse and a preview smoke test. It also records that visual acceptance, contrast, and the official Lucide import were not completed. This task did not repeat a browser preview and does not treat that smoke test as acceptance.

## 2. Conflicts between historical frontend instructions and current authority

Governing order is `docs/coordination/CONFLICT_RESOLUTIONS.md`: user decisions, then the Phase 3 specification, then the approved Thread B references, then provisional architecture. The historical handover is evidence of an earlier instruction, not a requirement.

| Historical instruction | Where it still appears | Governing rule for implementation |
|---|---|---|
| Scaffold React, TypeScript, and Vite immediately and skip a feasibility phase. | `3DMC-Cursor-Handover/.../docs/DEVELOPMENT.md`, `docs/DECISIONS.md`, `docs/ARCHITECTURE.md` | `FRONTEND-001` stops at this outline. The UI stack is unapproved. M0 remains the feasibility phase and is not authorized. |
| PostgreSQL is the approved store, with a Node backend and object storage for schematics. | Handover `ARCHITECTURE.md` | PostgreSQL is not an approved production dependency. Cloudflare Workers, Static Assets, and D1 remain the infrastructure direction. No project is provisioned. Accounts, sync, and schematic bytes are outside contract 0.1. |
| Promise Java from 1.7 and Bedrock from 1.14 as supported floors. | Handover `REQUIREMENTS.md` and `DECISIONS.md` | Broad Java and Bedrock coverage is the objective. No floor is promised before validation. Initial priorities are Java 1.21.11 and 26.3. |
| Port all 27 structure icons into search. | Handover `DEVELOPMENT.md` step 2. `structures.json` and the V3 registry include `buried-treasure` with keywords `hidden buried chest beach treasure`. | `EX-02`. A production registry omits that id, name, and file. The historical SVG stays in `assets-approved` and is not registered for search or markers. |
| Map controls are compass, zoom, spawn, and fullscreen. | Handover `REQUIREMENTS.md` | The V14 and V3 chrome buttons are zoom in, zoom out, go to spawn, and fullscreen. The compass is a rose painted in the terrain raster, top-right of the map. `map/compass.svg` is the approved vector approximation of that crop. A later shell may place that SVG where the crop sits. It does not add a fifth chrome button, and it does not copy the raster. |
| Sample copy reads "Generated structure", "World loaded", and "Scale: 100 blocks". | V14 and all six theme shells | V3 is the functional reference. The same sample reads "Example structure", the status reads "Demo terrain · no live seed", and the scale slot reads "Scale: illustrative". Catalog rows that are not examples read "Catalog entry · location unknown" and "Coordinates not resolved". |
| The document title "Master V10" names the layout. | `<title>` of `3DMC-master-V14.html` and of the three `*-V2.html` shells | The approved files are Master V14 and the named theme shells. The title text is a stale label on those files, not a second layout. |
| The four themes other than Living Atlas V2 and Creative Explorer V1 are future signed-in choices. | Handover `REQUIREMENTS.md` and `DECISIONS.md` | Six themes stay supported. The Phase 3 specification does not require an account to select an appearance theme. Contract 0.1 has no account interface. The V3 dialog offers only the two defaults, while its embedded CSS contains all six. This outline keeps all six in the inventory and does not add an account gate. Whether the dialog lists two themes or six is unresolved and is not closed here. |
| `setTheme` sets `color-scheme: dark` only when the id is `creative-explorer-v1`. | V3 script | Creative Explorer V2 is also a dark palette (`#F1F4F8` on `#20252D`). A later shell sets `color-scheme` from the theme's actual page background, for every id. |
| Inline icon strokes at width 1.7 are the icon artwork. | V14 and V3 | `icons.json` names Lucide Static 0.456.0 at stroke width 2 and says `upstream import required`. The inline paths are a transcription. Later import uses the upstream files and the approved names. This task does not redraw them and does not vendor them. |
| The V3 synonym list and prefix score are the search ranker. | V3 script | That script is reference behavior for a labeled catalog dropdown. It is not the production ranker (`O-09`). A catalog hit has no world coordinate. |
| Build the shell in the production application, with no prototype directory. | Handover `DEVELOPMENT.md` | Authorized frontend feasibility material goes under `prototypes/render/`. This file is an outline. `src/` stays empty of an application. |

No conflict was found that withdraws the V14 region layout, the six themes, the default light and dark ids, the biome and variant inventories, the 30 Lucide names, or the compass SVG.

`bastion-remnant-treasure-room` is a bastion variant. It remains. It is not the buried-treasure feature.

## 3. Application shell

Desktop browser only (`D-008`, `EX-12`). The reference page is a column: header, workspace, status. The workspace is a three-column grid.

```text
grid-template-columns: 12.12% minmax(0,1fr) 15.4666666667%
gap: 8px
collapsed rail: 48px
page min-width: 1050px
page min-height: 720px
header min-height: 52px
status min-height: 38px
status columns: 26% 26% 26% 22%
```

`UX-01` also requires resizing, ultrawide, and mixed DPI. The 1050 by 720 floor is what the approved CSS does today. A later shell keeps this layout at desktop reference sizes, including the handover's 1721 by 864 check, and has to show that a narrower desktop window does not clip controls. That check is not a reason to add a mobile layout.

One map scene is the workspace for every later mode (`UX-01`, `D-004`). The reference stands in for that scene with a static image. There is no second page and no candidate-preview modal (`FR-MAP-04`).

### Header, one row

1. Layout mark and the word `3DMC`. A separate product logo is deferred (`O-14`). The mark already in the header stays; it is not one of the 30 Lucide names.
2. `Explore` (active on this shell), `My Worlds`, `Help`.
3. World context: `Seed` text field, `Edition` (`Java`, `Bedrock`), `Version`, `Dimension` (`Overworld`, `Nether`, `End`), `Generate`.
4. `Save`, `Share`, and an icon-only account button.

The seed value painted in the reference is the decimal text `847291630`. It is a demonstration literal. The control is a string field. Nothing in this shell marks the world loaded.

Version options in V3 are `1.21.x`, `1.20.x`, and `26.x (preview selection)`, with the title "Example version selections; compatibility validation pending". Those abbreviations are not support claims and they are not the priority strings Java 1.21.11 and 26.3.

### Left tool rail

`Explore`, `Markers`, `Measure`, `Build planning`, `Foundation`, `Infrastructure`, `Terraforming`, `Layers`, then a divider, then `Workspace settings` and `Collapse sidebar`.

`Explore` is the only connected selection in the reference. The other tools toggle the active style and tell the user the tool is not connected. They stay visible because they are part of the approved layout. They do not gain graphics presets, cache limits, or topographic controls.

### Map

The center region is labeled "Illustrative Minecraft terrain reference". Its image alt text calls the picture static illustrative terrain. The picture, including painted names and the baked compass rose, is local reference media and stays out of Git (`O-04`).

Chrome on the map, from the HTML rather than from the raster:

- Bottom-right: zoom in, zoom out, go to spawn, fullscreen.
- Bottom-left: the 144 by 94 reference-axis graphic. Its status slot says the scale is illustrative. Dynamic world-space scale is deferred. The graphic's own "100 blocks" caption stays as approved art and is not a measured camera scale.
- Top-right of the picture: the compass rose. Use `assets-approved/map/compass.svg` for that rose when a shell is built. Do not scale it with the fake image zoom. V3 says the baked compass is not transformed with the reference image.

Zoom, spawn, and fullscreen in V3 do not move a world camera. Zoom and spawn report that world navigation is not connected. Fullscreen uses the map element when the browser allows it.

### Right panel

`Search`, then go-to coordinates, then results, then `Location details`.

Search is a button showing the current catalog name. It opens a dropdown with one text field, placeholder "Name or describe…", and grouped matches: Biomes, Structures and features, Structure variants. Escape closes the dropdown. Enter activates the first match. A click outside closes it.

Go-to coordinates is `X` and `Z` only. Both values must be signed integers before the reference accepts them. Acceptance still does not move the map. `Y` appears in location details, not in this jump row.

Results and details:

- Village in the Overworld shows three labeled examples. The selected row is a keyboard button after the V3 script runs.
- Any other catalog id shows "Catalog match selected. World locations require the seed engine." Coordinates become an em dash. Copy and Add marker are disabled.
- A dimension change picks a biome in that dimension and says the terrain is still illustrative.

Copy reports that the copied numbers are example coordinates.

### Status

Four cells: coordinates, biome, scale, world state. V3 world-state text is "Demo terrain · no live seed". There is no green-only loaded indicator in that footer. The unused `.dot` rule remains in the theme CSS from the older "World loaded" shell and is not a production status.

### Absences to preserve

No minimap. No home button beside spawn. No persistent Filters button. No topographic view and no contour control (`D-005`, `EX-08`, `FR-MAP-02`). No render-quality preset, render-distance control, or cache-cleanup control (`D-006`, `D-007`, `EX-09`). No ore, chest, loot, or buried-treasure search (`EX-02`, `FR-DISC-11`). No player marker (`EX-03`). No world-import control (`EX-06`). Layer toggles, when a later task adds the behavior behind the existing `Layers` tool, are map content controls.

Appearance extras named in `FR-MAP-05` (water, shadow, fog, day-night) are not in the reference and stay out until `O-15` is resolved. They are not added as manual graphics settings.

## 4. Reusable components

These are the V14/V3 regions, named so a later implementation does not invent a second shell. No component is built in this task.

| Component | Approved content |
|---|---|
| `AppShell` | Header, workspace grid, status. Owns left-closed and right-closed. |
| `TopBar` | Product mark, primary navigation, world context, save, share, account. |
| `WorldContext` | Seed string, edition, version label, dimension. Version and edition changes do not imply support. |
| `ToolRail` | Eight tools, workspace settings, collapse. Active tool is a single selection. |
| `MapViewport` | One scene slot. Today the slot explains that the picture is illustrative. Later it is the continuous scene, still without a second preview surface. |
| `MapChrome` | Zoom, spawn, fullscreen, illustrative axes, compass rose from `compass.svg`. |
| `SearchPanel` | Catalog button, dropdown, X/Z jump, results, details, copy, add marker. |
| `CatalogDropdown` | Dimension-filtered groups. Production data omits buried treasure. A hit has no coordinate. |
| `AppearanceDialog` | Native dialog. Closed means not visible. Open means centered, using the active panel colors, with Close and Escape. |
| `Notice` | `role="status"`. The reference removes it after 3.5 seconds. It is how unconnected actions explain themselves. |

The dialog markup is created by the V3 script, not by the static HTML. Its approved contents are the title "Workspace settings", the label "Appearance", `Light · Living Atlas V2`, `Dark · Creative Explorer V1`, and Close. Theme CSS has no `dialog`, `appearance-dialog`, or `::backdrop` rule. Centering and the closed state come from the user agent's `dialog` behavior plus the shared `.panel` class. A later implementation keeps that behavior and does not restyle the dialog into a new panel design. Backdrop color is not specified by the theme files.

`Workspace settings` is removed from the tab order when the left rail is collapsed, because `.leftbottom` is `display: none`. The heading chevron remains and its `aria-expanded` flips. The collapsed chevron character swaps between `«` and `»`.

## 5. Interface states

| State | Approved behavior |
|---|---|
| First paint | Theme `living-atlas-v2`. Left and right rails open. Search target `Village` with three example rows. Dialog closed. |
| `creative-explorer-v1` | The dark default. Page text `#eef4f3` on `#121b20`. The V3 script is the only place that sets `color-scheme: dark`, and it does so only for this id. |
| Any of the other four themes | CSS is approved and already embedded in V3. The dialog does not list them. See the unresolved sign-in conflict in section 2. |
| Left collapsed, right collapsed, or both | Grid rails become 48px. Labels hide. The opposite panel stays. |
| Search open | Field focused. Matches grouped. Empty copy: "No matching catalog entries in this dimension." |
| Example result selected | Details say "Example structure". Copy and marker actions are enabled. Coordinates are examples. |
| Catalog result selected | Details say "Catalog entry · location unknown". Status says "Coordinates not resolved". Copy and marker are disabled. |
| Invalid X/Z | Notice: "Enter valid integer X and Z coordinates." |
| Generate, Save, Share, My Worlds, Help, Account | Notice that the action is not connected. |
| Tool other than Explore | Active style plus a notice that the tool is not connected. |
| Dialog open | `showModal`. Choosing a listed theme applies it and closes the dialog. Close and Escape dismiss it. The shell underneath stays mounted. |
| Dialog closed | The dialog element is not shown. V3's acceptance note for this fix is that closed means no visible modal. |
| Fullscreen unavailable | Notice, no layout change. |
| Dimension changed | Catalog target moves to a biome of that dimension. The map picture does not become a generated world. |

Notices that name Phase 3B, 3C, or 3E are historical schedule labels inside the reference. Later copy uses the same restraint ("not connected", "example", "illustrative") and does not cite those phase codes as product promises.

Simulated planning controls are allowed only when the interface says the data is simulated, and only in a task that authorizes them. This outline does not add those controls.

## 6. Semantic theme tokens

`themes.json` is the inventory.

| Id | Role | Token count | Final page colors, from the last `html,body` rule |
|---|---|---|---|
| `living-atlas-v1` | alternate | 43 | `#213c31` on `#e5e3d8` |
| `living-atlas-v2` | default light | 50 | `#152F29` on `#152F29` |
| `worldcraft-v1` | alternate | 40 | `#203b56` on `#e5eef5` |
| `worldcraft-v2` | alternate | 53 | `#263345` on `#dcebf5` |
| `creative-explorer-v1` | default dark | 43 | `#eef4f3` on `#121b20` |
| `creative-explorer-v2` | alternate | 53 | `#F1F4F8` on `#20252D` |

Numbered `--color-NN` variables are an extraction order. The same index is not the same role in every file. V2 files keep a dark base rule and then append a second palette that overrides it. The appended rule is the approved appearance. `assets-approved/README.md` already says these variables are not semantic component tokens.

A later shell may introduce semantic aliases. Each alias copies the winning declaration for that component in that theme. Hex values stay the approved ones. Suggested alias names, matched to selectors that already exist:

| Alias | Winning selector |
|---|---|
| `--shell-page-bg`, `--shell-page-fg` | `html, body` |
| `--shell-header-bg`, `--shell-header-fg`, `--shell-header-border` | `header` |
| `--shell-logo` | `.logo svg` |
| `--shell-separator` | `.sep` |
| `--shell-control-bg`, `--shell-control-fg`, `--shell-control-border` | `button, input, select` |
| `--shell-control-hover-border` | `button:hover` |
| `--shell-nav-active-bg`, `--shell-nav-active-fg`, `--shell-nav-active-border` | `header .active` |
| `--shell-primary-bg`, `--shell-primary-fg`, `--shell-primary-border` | `.primary` and `header .primary` where the file overrides it |
| `--shell-panel-bg`, `--shell-panel-fg`, `--shell-panel-border` | `.panel` |
| `--shell-heading` | `.heading` |
| `--shell-tool-bg`, `--shell-tool-border` | `.tools button` |
| `--shell-tool-active-bg`, `--shell-tool-active-fg`, `--shell-tool-active-border` | `.tools .active` |
| `--shell-field-bg` | `.search-box`, `.coords input` |
| `--shell-result-bg`, `--shell-result-border` | `.result` |
| `--shell-result-selected-bg`, `--shell-result-selected-border` | `.result.selected` |
| `--shell-muted` | `.result small`, `.detailhead small`, `.xyz small` |
| `--shell-map-bg`, `--shell-map-border` | `.map` |
| `--shell-map-control-bg`, `--shell-map-control-fg` | `.map-controls button` |
| `--shell-marker-bg`, `--shell-marker-fg` | `.marker` |
| `--shell-status-bg`, `--shell-status-border` | `.status` |
| `--shell-overlay-shadow` | `.dropdown` box-shadow |
| `--shell-scale-stroke` | `.reference-scale text` stroke |

Living Atlas V2, the default light theme, resolves the override block to this set. Values are the committed `--color-45` through `--color-50` hexes (`#152F29`, `#38765D`, `#8BBE77`, `#E9DAB5`, `#F2A65A`, `#f3ead4`).

| Component | Background | Text | Border |
|---|---|---|---|
| Page | `#152F29` | `#152F29` | |
| Header | `#152F29` | `#E9DAB5` | `#38765D` |
| Logo mark | | `#8BBE77` | |
| Panel and status | `#E9DAB5` | `#152F29` | `#38765D` |
| Controls, tools, fields, results, dropdown | `#f3ead4` | `#152F29` | `#38765D` |
| Active nav, active tool, selected result | `#38765D` | `#E9DAB5` | `#8BBE77` |
| Generate | `#F2A65A` | `#152F29` | `#F2A65A` |
| Add marker | `#8BBE77` | `#152F29` | `#38765D` |
| Map buttons | `#152F29` | `#E9DAB5` | `#38765D` |

Page text and page background are the same hex. Header, panel, and control rules then set their own pairs, which is why the light screenshot is readable. Inherited text on the page background has contrast 1. This outline does not change the hex. A later accessibility review has to decide whether that inherited pair is reachable. See section 8.

Creative Explorer V1, the default dark theme, has no trailing override. Its first rule is the palette: text `#eef4f3`, page `#121b20`, header `#18252b`, controls `#233239`, borders `#445d63`, logo `#74d9b2`. The rest of the component map is the shared selector list above, read from `creative-explorer-v1.css`.

Theme files use global selectors. Load one theme at a time, as the asset README requires. There is no custom theme editor.

Biome and structure icons keep the colors painted in their SVG files. Those colors are not theme tokens.

## 7. Asset inventories

Counts were checked against the JSON registries and the SVG filenames. Every `asset` path exists. No extra SVG sits outside the JSON ids.

| Inventory | Count | Production use |
|---|---|---|
| Biome icons | 67 | All 67. Nine of them are ocean cubes: `ocean`, `deep-ocean`, `warm-ocean`, `lukewarm-ocean`, `deep-lukewarm-ocean`, `cold-ocean`, `deep-cold-ocean`, `frozen-ocean`, `deep-frozen-ocean`. |
| Structure icons | 27 files | 26 in a production registry. Omit `buried-treasure`. |
| Structure variants | 22 | All 22, including `bastion-remnant-treasure-room`. |
| Lucide names | 30 | Names only, stroke width 2, package `lucide-static` 0.456.0. Files are not vendored. |
| Compass | `map/compass.svg` | The map rose. Distinct from the Lucide name `compass`, which is the Explore control. |

Biome groups in `biomes.json`: Temperate 9, Oceans 9, Mountain 10, Arid 7, Cold and coniferous 6, Rivers and shores 5, Tropical 3, Underground 4, Wetlands 2, Rare 1, Technical 1 (`the-void`), Nether 5, End 5. `editionIds` and `versionAvailability` are null on every biome, structure, and variant. The design names are not a Minecraft registry and not a version-support claim. `the-void` is marked `technical`.

Production structure ids, by the category already stored:

- Overworld: `village`, `abandoned-village`, `abandoned-camp`, `pillager-outpost`, `woodland-mansion`, `desert-pyramid`, `jungle-pyramid`, `swamp-hut`, `igloo`, `ancient-city`, `mineshaft`, `stronghold`, `trial-chambers`, `trail-ruins`, `shipwreck`, `ocean-ruins`, `ocean-monument`.
- Overworld / Nether: `ruined-portal`.
- Nether: `nether-fortress`, `bastion-remnant`, `nether-fossil`.
- End: `end-city`, `end-ship`.
- Additional world-generation features: `monster-room`, `fossil`, `desert-well`.

Variant parents: village 5, abandoned village 5, bastion remnant 4, mineshaft 2, ocean ruins 2, shipwreck 2, ruined portal 2.

The 30 Lucide names are `compass`, `folder`, `circle-help`, `circle-user-round`, `play`, `save`, `share-2`, `sun-moon`, `map-pin`, `ruler`, `layout-grid`, `blocks`, `route`, `mountain`, `layers`, `settings`, `panel-left-close`, `panel-right-close`, `plus`, `minus`, `crosshair`, `maximize`, `search`, `chevron-down`, `navigation`, `map-pin-plus`, `copy`, `bookmark`, `x`, `check`.

`icons.json` does not bind a name to a control. The V14 strokes are the picture a later import has to match. Names with no dedicated control in this shell (`settings`, `bookmark`, `check`, and any name that only approximates a transcribed path) stay in the approved set and do not grow new buttons. The header cube is layout art, not a thirty-first icon.

Ocean "corrected" status was not re-audited. The asset package has no SPDX file. Publication-rights review is still outstanding. Do not describe the SVGs as official Minecraft textures.

## 8. Accessibility requirements

`UX-01` and `UX-03` are the requirements. The reference does not meet all of them yet. A later shell closes the gaps below without a new visual direction.

Required, and already present in the reference:

- The page language is English. The viewport meta tag is present.
- Seed, the search field, X, Z, zoom, spawn, fullscreen, and both rail chevrons have accessible names.
- Collapse buttons expose `aria-expanded`.
- The search field supports Escape and Enter. Example rows become `role="button"` with Enter and Space after the script runs.
- The settings surface is a `dialog`, so Escape and a Close button dismiss it, and `showModal` keeps it centered.
- Status text carries the world-state message. The V3 footer does not use color as the only status.
- Map zoom does not pretend to be world scale.

Required, and missing from the approved CSS and script:

- No `:focus` or `:focus-visible` rule. A later shell adds a focus ring that uses an existing border token so keyboard focus is visible in every theme.
- The account button has no accessible name. The script falls back to the word "Account" only when the button is clicked.
- The dialog has no accessible name. The visible heading is a `<strong>` inside a string of HTML.
- Catalog icons are inserted with empty `alt`. The adjacent text names the entry. The image should stay decorative (`alt=""`) only when that text is present, including in the collapsed result row.
- Static result rows in the HTML, before the script, are not keyboard controls. The shell's result list should be real buttons.
- No `prefers-reduced-motion` rule. The reference has no cinematic motion. `UX-03` still requires a reduced-motion path when cinematic approach exists, keeping the target and the controls, and a map click still interrupts.
- Living Atlas V2 sets `html, body` color and background to `#152F29`. Computed contrast of that pair is 1. Header text `#E9DAB5` on `#152F29`, and panel text `#152F29` on `#E9DAB5`, are the pairs the screenshot actually shows. Those descendant pairs were not certified against a contrast standard in this task. `VALIDATION.md` already says the contrast audit is incomplete.
- The left rail's "Workspace settings" label disappears when the rail collapses. The chevron remains. Its accessible name stays "Collapse tools".
- `min-width: 1050px` forces horizontal scrolling below that width. Desktop resize still has to be checked (`REN-08`, `REN-09`). Those rows do not pass from this note.
- Notices disappear after 3.5 seconds. A later shell keeps the message available until the user moves on, or repeats it in the control it describes.

Do not rely on the status dot. Do not encode uncertainty, disabled actions, or selection by color alone. Selected results already change the border and sit inside a named group. Disabled copy and marker buttons are `disabled`.

## 9. Data dependencies on contract 0.1

The shell reads contract 0.1 fields and does not invent replacements. Placeholders stay unresolved.

| UI region | Contract type | Rule |
|---|---|---|
| Seed, edition, version, dimension | `WorldConfig` | `seed` is a decimal string. `versionLabel` is the requested label, not a support claim. `generationProfileId` other than the placeholder `vanilla` is `unsupported`. |
| Catalog dropdown | `CatalogQuery`, `CatalogHit` | A hit has `registryId`, `label`, and `matchReason`. It has no coordinate. Buried treasure, ores, ancient debris, hidden chests, and loot are not legal location `registryIds`. The same exclusion applies to this dropdown. |
| Example village rows | `SimulatedProvider` | If a later demo keeps them, origin is `simulated` and the row shows that label. They are not `LocationHit` values and they are not generation evidence. |
| Go to coordinates | `BlockCoord` | `x` and `z` are signed decimal integers. The reference jump does not collect `y`. |
| Location details | `LocationHit` when a search task exists | Show `origin` and `accuracy` separately. `unknown` stays unknown. `unsupported` shows the reason and no fabricated payload. `ResultError` is not a location. |
| Map picture | `TerrainResult` | `payload` and `bounds` are unresolved until an engine comparison names them. The illustrative image is not a terrain result. Analytical elevation does not change to suit a frame rate. |
| Foundation and route tools | `PlanningResult` | `measures` is unresolved (`O-08`). The tools stay visibly unconnected. |
| Save, share, account, companion | None in 0.1 | Those controls stay visibly unconnected. |

`bounds` for location search and terrain are placeholders. Seed width and text-seed hashing wait on version identification. Schematic and route results are not in 0.1.

No contract change is proposed. The shell can be described, and later labeled with simulated data, on 0.1. A terrain payload is a core and integration change before any scene claims to show world data.

## 10. Licensing and redistribution

- Reference HTML embeds a terrain PNG. The Phase 3A screenshots include that picture. Rights to redistribute those rasters are unresolved (`O-04`, `SEC-18`). They were read in place and not copied into this worktree.
- `assets-approved/README.md` says the SVG geometry is transcribed design inventory, not official Minecraft textures, and that publication-rights review is outstanding. There is no SPDX file beside the package. The SVGs stay in the historical tree because they are the approved inventory. This outline does not clear them for public redistribution.
- Lucide is named as ISC in that README, for `lucide-static` 0.456.0. This task did not re-audit the license file and did not run `npm install` or `import-icons`. A later import records the license and the source in `docs/development/DEPENDENCIES.md` before use, on an integration-approved manifest.
- Minecraft textures and models stay out (`O-04`). The M0 render slice, when authorized, uses solid colors.
- No credentials, seeds of a private world, or pairing codes are recorded here. `847291630` is the literal already painted in the public reference.

## 11. Implementation sequence

Only step 0 is authorized. Steps 1 through 7 are the order a later authorization would follow. They are not started.

| Step | What it produces | Gate |
|---|---|---|
| 0 | This outline. | `FRONTEND-001`. Done when the outline, the handoff progress note, and the inventory evidence exist. No acceptance pass. |
| 1 | Integration approves a manifest and a UI stack, or an explicitly framework-free shell. | User authorization. Not a frontend-branch install. |
| 2 | Import the 30 Lucide files at 0.456.0. Record the license. Bind names to the V14 controls. Leave unused names unused. | Step 1. |
| 3 | Assemble the shell from sections 3 through 6. Load one theme. Default light `living-atlas-v2`, default dark `creative-explorer-v1`. Dialog closed on first paint. Samples use the V3 wording. Production catalog omits `buried-treasure`. | A task that names this step. Still no world engine. |
| 4 | Accessibility gaps in section 8, including a focus ring from existing tokens and an accessible name on the account button and the dialog. The Living Atlas V2 page-color pair waits for an explicit decision before any hex changes. | Step 3. `REN-08` and `REN-09` still need their own evidence. |
| 5 | Connect catalog search to contract 0.1. Hits have no coordinates. Dimension filtering matches the reference grouping. | Contract stays 0.1 unless integration publishes a later version. |
| 6 | `M0-11` continuous scene in `prototypes/render/`, beside this outline. One Three.js scene, top-down and 3D inspection, no UI framework in that slice, no graphics presets, no Minecraft textures. Compass SVG and illustrative axes stay chrome, not terrain. | `M0-10` unless the user overlaps it. A height grid used before an engine result is labeled synthetic. |
| 7 | Camera modes, cinematic interrupt, reduced motion, and the planning tools. Each one against its own requirement. Simulated measures stay labeled `simulated`. | Separate authorizations. `O-08`, `O-09`, and `O-15` stop the step that would close them. |

`src/` receives an application only after integration names that directory. This sequence does not create it.

## 12. Stops

This task does not install dependencies, select a framework, scaffold the application, copy the reference media, edit the integration contract, edit the ledger, or touch the core and integration worktrees.
