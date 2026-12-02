# Conflict resolutions

Date: 2026-12-01. This file records coordination decisions. It does not rewrite the Phase 3 specification or the handover package.

## Documentation authority

1. Explicitly approved user decisions take precedence.
2. The Phase 3 specification governs product functionality, scope, privacy, security, and acceptance requirements.
3. Approved design references govern visual design, interface layout, themes, icons, and frontend interactions.
4. Proposed technical architecture remains provisional until approved.
5. Superseded handover instructions have historical reference value only.

When a handover instruction disagrees with this file, this file governs. The original files stay in place so the disagreement remains visible.

## Applied decisions

| Topic | Resolution |
|---|---|
| Feasibility phase | `M0-03` compiler preparation is complete. Later M0 tasks, including `M0-04`, stay unauthorized until the user names them. |
| Parallel work | Discontinued on 2026-12-02. Later work is sequential on `main`. |
| UI stack | React, TypeScript, and Vite remain candidates pending coordinated stack approval. |
| Package manager | pnpm is preferred, pending dependency reconciliation. No shared install is authorized. |
| PostgreSQL | Not an approved production dependency. |
| Infrastructure direction | Cloudflare Workers, Static Assets, and D1 remain approved. No project is provisioned. |
| Version coverage | Broad Java and Bedrock compatibility remains the objective. No minimum version is promised before validation. |
| Validation priorities | Java 1.21.11 and 26.3 remain the initial priorities. |
| Design references | Approved frontend design decisions are preserved. |
| Themes | All six approved interface themes are available without an account. Living Atlas V2 is the default light theme and Creative Explorer V1 is the default dark theme. Themes are interface appearance, not graphics presets. |
| Graphics controls | Manual graphics presets and cache management remain excluded (`EX-09`, `D-006`, `D-007`). |
| Buried treasure | Discovery remains permanently excluded (`EX-02`). The historical icon must not enter the active production asset registry. |
| Simulated data | A frontend demonstration, including planning controls, may use simulated data when the interface says so. Simulated results are not Minecraft generation evidence. |

## Handover instructions that are historical

These handover statements are not active requirements:

- Build the production React, TypeScript, and Vite application immediately.
- Use PostgreSQL as the approved store.
- Skip a feasibility phase.
- Promise Java from 1.7 and Bedrock from 1.14 as supported floors.
- Treat the nested Cursor rule as an active instruction.

## Cursor rule change

The handover rule at `3DMC-Cursor-Handover/3DMC-Cursor-Handover/.cursor/rules/3dmc.mdc` was removed from the active rules path. Its bytes are preserved at `docs/coordination/historical/3dmc-handover-rule.original.mdc.txt`. Root rules were updated and three rules were added: `frontend-design-authority.mdc`, `ownership-and-worktrees.mdc`, and `integration-contract.mdc`.

## Approved design references

| Reference | Local location | In Git |
|---|---|---|
| Master V14 layout | `3DMC-Cursor-Handover/3DMC-Cursor-Handover/reference/3DMC-master-V14.html` | No. Embedded terrain raster. |
| Phase 3A V3 interface | `reference/3DMC-phase-3A-V3.html` | No. Embedded terrain raster. |
| Six themes | `assets-approved/themes/` for Living Atlas, Worldcraft, and Creative Explorer, each V1 and V2 | Yes. CSS and JSON. Theme HTML shells are local only. |
| Default light theme | Living Atlas V2 | Yes, as theme tokens. |
| Default dark theme | Creative Explorer V1 | Yes, as theme tokens. |
| 67 biome icons | `assets-approved/biomes/` (67 SVG files) | Local only until publication-rights review closes. |
| Ocean icons | Nine ocean SVG files are present, including deep and frozen variants | Present. Pixel-level "corrected" status was not re-audited. |
| 27 structure icons | `assets-approved/structures/` | Local only, including the historical buried-treasure file. |
| 22 structure variants | `assets-approved/variants/` | Local only until publication-rights review closes. |
| 30 Lucide mappings | `assets-approved/interface/icons.json` | Yes. Names only. |
| Compass | `assets-approved/map/compass.svg` | Local only until publication-rights review closes. |
| Production Asset Package V1 | No file uses this title. `assets-approved/` is the package treated as V1 | Partially. See exclusions. |

Read excluded reference media only from:

`F:\3DMCWorld\3DMC-Cursor-Handover\3DMC-Cursor-Handover\reference\`

Do not copy those HTML or PNG files into the application. Do not commit them until redistribution rights for the embedded terrain rasters are resolved (`O-04`, `SEC-18`).

## Missing references and licensing uncertainties

- The handover does not contain a document titled "Production Asset Package V1".
- Official Lucide SVG files are not vendored. `icons.json` says `upstream import required` for `lucide-static` 0.456.0. The license file was not re-audited during setup.
- `assets-approved/README.md` says the SVG geometry is transcribed design inventory, not official Minecraft textures, and that publication-rights review is still outstanding. The SVG files and `preview.html`, which embeds them, stay on disk and are gitignored. They are not part of the commits pushed to GitHub. The asset package has no SPDX license file.
- Reference HTML files embed a PNG described as static illustrative Minecraft terrain. Phase 3A light and dark PNGs are UI screenshots that include that presentation. Rights to redistribute those rasters are unresolved, so they are not in Git.
- No statement in the asset package identifies which ocean icons were corrected, or against which earlier file.

## Buried treasure

`assets-approved/structures/buried-treasure.svg` and the matching entry in `assets-approved/structures.json` remain in the historical package. An active production registry must omit that id, name, and file. Do not expose it as a search result or map marker.
