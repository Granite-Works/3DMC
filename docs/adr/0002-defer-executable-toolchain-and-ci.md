# ADR 0002 — Defer executable toolchain and CI

- Status: Accepted as a process decision
- Date: 2026-12-01
- Deciders: development initialization
- Related: DEVELOPMENT_ROADMAP.md M0 step 0; user instruction not to select a frontend framework, generation engine, or production architecture during initialization

## Context

The roadmap asks initialization to establish a CI and test harness after coding is authorized. The initialization request also says to create only infrastructure the immediate work needs, and not to select the production stack. No application code exists. GitHub Actions or a language-specific runner would imply a stack and, if pushed, a remote.

## Decision

Initialization provides a language-neutral fixture, evidence, and benchmark layout, plus written benchmark and evidence procedures. It does not add a test runner, a package manifest, a compiler toolchain, or a CI workflow.

The first authorized M0 prototype adds the smallest runner required to execute that prototype and records the pinned toolchain in `docs/development/DEPENDENCIES.md`. CI is reconsidered when there is a reproducible command worth running on every change, and only if a remote or hosted runner has been authorized.

## Consequences

`COMPLETION_LEDGER.md` stays entirely `NOT STARTED` after initialization. There is no automated check to drift from that fact. Local reproducibility starts when the first prototype command is written down and re-run.

## Non-decisions

This record does not reject CI for later milestones. It does not choose Node, Rust, Java, or Python as the product language.
