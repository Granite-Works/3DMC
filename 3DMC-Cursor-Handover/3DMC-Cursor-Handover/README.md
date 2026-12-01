# 3DMC | Cursor development handover
Date: 2026-12-01. Project name provisional.

## Start here
1. Extract this folder into your chosen development directory. If you already have a repository, merge these files carefully rather than overwriting work.
2. Open the extracted folder (the one containing this README and `.cursor`) in Cursor.
3. Ensure Git and a supported Node.js LTS/npm are installed. Cursor should verify local versions and dependency requirements before scaffolding.
4. Open Cursor Agent and paste the entire text from `START-CURSOR.md`.
5. Run the application locally using the commands Cursor establishes; inspect it in a browser and iterate in the actual app.

This is a handover, not an already initialized or deployed application. No further design approval or separate feasibility phase is required.

## Source of truth
- `docs/REQUIREMENTS.md`: consolidated confirmed product requirements.
- `docs/ARCHITECTURE.md`: approved stack and proposed implementation boundaries.
- `docs/DEVELOPMENT.md`: incremental implementation and acceptance checks.
- `docs/DECISIONS.md`: approved decisions and unresolved issues.
- `reference/3DMC-master-V14.html`: locked layout.
- `reference/3DMC-phase-3A-V3.html`: approved functional reference, including modal fixes. Static illustrative terrain and example data only.
- Other reference HTML files: six approved theme designs. PNGs are earlier Phase 3A screenshots, not proof of V3 modal rendering.
- `assets-approved/`: approved production asset inventory; original validation notes predate approval and technical caveats still apply.
- `.cursor/rules/`: persistent project rules. If Cursor does not activate these automatically, ask Agent to read them explicitly.

Keep references read-only in practice. Do not copy the prototype as the application or serve the reference directory in production. Read HTML locally; do not send its large embedded image data into prompts unnecessarily.
