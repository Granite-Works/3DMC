# Project status

This is the only project status document. The task queue is [ACTIVE_TASKS.md](ACTIVE_TASKS.md). History stays in [CHANGELOG.md](CHANGELOG.md).

| Item | State |
|---|---|
| Date | 2026-12-03 |
| Workspace | `F:\3DMCWorld` |
| Branch | `main` |
| Git remote | Private `https://github.com/Discount152/3DMC`. Local `main` is pushed there. |
| Contract | 0.3 |
| Acceptance ledger | 108 tests; 7 passed; 2 failed; 0 verified. GEN-02 and GEN-04 stay failed. GEN-03 stays not started. |
| M0-03 | Complete. Evidence: `tests/evidence/M0-03/2026-12-02-ucrt64-gcc.md` |
| Java fixtures | 26.3 and 1.21.11 measured. Deepslate aquifer noise is bound for 26.3. Fresh 26.3 ocean ground matched. Its dry surface misses are snow on snowy plains, which is not a named biome surface. A 1.21.11 holdout matched dry ground and ocean water. Ocean ground missed 2 of 40. GEN-04 stays failed. |
| Ledger | 108 acceptance tests; 7 passed; 2 failed; 0 verified |
| Xpple `c4d818d` | Compared, not selected. |
| Production application | Interface shell on `main`. Generate shows approximate biomes. Overworld ground height is a separate approximate density sample. Water and vegetation stay unsupported. |
| Engine | Not selected. Product policies are resolved; release gates remain in `docs/coordination/RELEASE_BLOCKERS.md`. |
| Frontend framework | React 19.3.1, TypeScript 7.0.2, and Vite 8.4.0 for the shell. ADR 0004. |
| Themes | All six approved themes are available without an account |
| C compiler | MSYS2 UCRT64 GCC 16.2.0 at `C:\msys64\ucrt64\bin\gcc.exe` |
| Synthetic scene | The shell and `prototypes/render` use Three.js 0.187.0 for the labelled fixture. ADR 0005. REN rows stay not started. |
| Shell navigation | Simulated pan, zoom, catalog match reasons, and local save. A catalog group can be hidden from search. The view names its 16-block chunk, and that label hides with the coordinates. A marker can be renamed in place, keeps the chunk that contains it when the view moves, and the view can move to that marker without moving it. The view says when it is at a saved marker, and hiding marker names hides that sentence. A local project can be renamed without changing its seed, and it can restore a synthetic placement override. Planning sites name their chunks, and the view can move to a visible site. Removing the site removes that control and leaves the view where it is. Avoiding ground-66 or ground-64 removes that site from the list and leaves a linked route in place. Preferring ground-64 puts that site first without a suitability percentage. A manual route stores horizontal length, names the chunks at its ends, flags a same-point link, names a linked site's chunk while that site is listed, and keeps the route when the site leaves the list. Moving that site flags the route and keeps the saved ends. Measure reports horizontal distance, including one waypoint, the chunks at those points, and unknown elevation. A completed measurement stays in this browser. Changing the seed leaves that distance in place and says the measurement was saved for a different seed. The hand-written search says when its defined area is covered. An empty site list names the total limit, the avoided sites, or both, and does not change those choices. A site limit, an avoid choice, and a preference stay in this browser. Requiring a classified slope removes the fixture sites because the slope is unknown. A moved site stays in this browser until the fixture positions are restored. The two listed sites say they are 80 blocks apart and that cut and fill differ. Changing the seed leaves a saved route length in place and says the route was saved for a different seed. Two hand-written regions keep a fixed offset, including a negative X, and that offset stays when the placement moves. A hand-written bridge reports a span of 16 and says clearance is unknown. A hand-written tunnel reports a length of 8 and says excavation is unknown. The hand-written facing starts east, flips east and west when mirrored, and then follows the quarter turns. A measurement and a route say that both the proposed elevation and the ground elevation are unknown. A hand-written placement counts terrain, vegetation, liquid, structure, intentional air, and unknown separately. The foundation fixture states a width of 10 and a depth of 5, and that slope is not classified. Its fifty columns report no water interference, tree removal, or existing structures. A labelled sample counts one of each and is not that footprint. Explicit basement air is clearance, and unknown air stays unknown until it is explicitly counted. The hand-written layer shows its horizontal mirror, and the quarter-turn control turns that layer. A saved mirror is applied before those turns, and reset turns the mirror off. An integer placement can move the view, and reset restores quarter turns and that placement without changing the unknown-air choice. That transform stays in this browser and is not a preview, because the schematic file is missing. Not a generated world. |

Blocker policies B-01 through B-09 are resolved as product policy. Public deployment, a domain, a logo, paid services, and legal clearance for public registration remain activation requirements. The original SVG inventory is in the application except buried treasure. A fictional local account, a browser outbox, and named local projects can be tested on localhost.

Execution follows `.cursor/rules/agentic-execution.mdc` and the plan in `ACTIVE_TASKS.md`. The project stop hook remains installed. Its diagnostic record is in `docs/development/CONTINUATION.md`. Progression inside a turn does not depend on that hook.

`CORE-001` research and the `FRONTEND-001` reconciliation outline are on `main`. Neither result selects an implementation or moves an acceptance row. Pinned Xpple Cubiomes `c4d818d` compiles with the `M0-03` compiler. Its biome probe is unverified library output. No generator is selected.

The unapproved interface scaffold remains at `F:\3DMCWorld-scaffold-recovery`. Generated `node_modules/` and `dist/` directories were removed from this workspace. Local design references remain under `3DMC-Cursor-Handover/`. The icon SVGs and `preview.html` stay on disk and are not pushed while publication-rights review is open.

The original history before that exclusion is the offline bundle `F:\3DMCWorld-history-backup\3dmc-pre-github-sync.bundle`. `Project idea updates.txt` stays on disk and is gitignored.
