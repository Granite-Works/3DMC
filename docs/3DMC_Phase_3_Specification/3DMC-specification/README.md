# 3DMC — Phase 3 specification package

Revision 0.1 · working baseline · 1 December 2026

This package is intended to be placed in a repository's `docs/` directory and read by Cursor. It contains requirements and a proposed architecture/roadmap, not source code or executed tests. Review the decision log before approving the baseline. Do not start implementation beyond M0 feasibility without explicit authorization.

## Reading order

1. MASTER_PROJECT_SPECIFICATION.md — product, authority, scope and release gates.
2. SCOPE_EXCLUSIONS.md — hard prohibitions and deferred features.
3. DECISION_LOG.md — approved choices, superseded proposals and open gates.
4. FUNCTIONAL_REQUIREMENTS.md — feature behavior.
5. UX_UI_REQUIREMENTS.md — user interaction.
6. TECHNICAL_ARCHITECTURE.md — proposed systems and technical risks.
7. ACCEPTANCE_CRITERIA.md — evidence and tests.
8. DEVELOPMENT_ROADMAP.md — milestone order and Cursor operating rules.
9. COMPATIBILITY_MATRIX.md — all feature support initially untested.
10. COMPLETION_LEDGER.md — all checks initially not started.

## Cursor starter instruction (after baseline approval and authorization)

Read all ten documents before making changes. Treat explicit approved product decisions and exclusions as binding, proposed architecture and numerical targets as provisional, and open decisions as unresolved. Do not add product scope. Start with M0 only: inspect existing repository if any; establish fixture/test infrastructure and plan the smallest independently testable generation and rendering feasibility prototypes. List exact requirement and test IDs, dependency candidates, license checks, evidence outputs and blockers. Never claim a test or benchmark passed without actually running it and recording evidence. Do not deploy, alter billing, access arbitrary local Minecraft files, or implement production features before the relevant gate. Return a proposed task breakdown for approval if a decision affects scope, costs, privacy or release compatibility.

## Provenance and limitations

Consolidated from available project conversation, including the later user corrections and Phase 2 decisions. Earlier exact research reports and external source claims were not independently reverified during this consolidation. The package does not assert third-party library support, Cloudflare quotas, legal compliance, performance or Minecraft version accuracy as proven. Those are explicit M0/release gates. Previous research and planning completion is not implementation completion. Where earlier descriptions differed, later user choices supersede; remaining proposed interpretations are documented in the decision log.
