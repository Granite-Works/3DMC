Candidate: Chunker-worldgen
Status: INVESTIGATED, NOT SELECTED
Role under investigation: Detailed Java generation and whether a browser build is plausible
Source URL: https://github.com/mochensky/chunker-worldgen
Retrieved revision: f9296e3420257d7baabc72f998d79071e7bace0a on main, committer date 2026-10-12
SPDX: MIT OR Apache-2.0, as stated by the README and by the presence of LICENSE-MIT and LICENSE-APACHE. GitHub's license API returned Apache-2.0 only. Both files were named, not legally compared.
Redistribution: Either named license can permit redistribution with its notice requirements. This record does not approve redistribution. The README says the project is not an official Minecraft product.
Versions claimed by upstream: Minecraft Java Edition 26.3 only. crates.io 0.2.1, published 2026-10-12, repeats that claim. No 1.21.11 target was documented in the retrieved README.
Build system: Rust. Cargo.toml for crate version 0.2.1 sets rust-version 1.90 and edition 2024. The root contains Cargo.lock.
Browser or native target: Native Rust library that writes vanilla region files. No WebAssembly target was identified in the retrieved README or crate docs.
License or maintenance concern: The project was created on 2026-10-11 and has one recorded contributor. Its quick start downloads a Mojang server jar when allowed and writes generated chunks into a world folder. That behavior needs a separate authorization before any experiment, because this task forbids dependency installation, Minecraft downloads, and world access. The crate also describes ore and structure-mob generation, which must not be exposed under EX-01.
Decision: not selected. ADR 0008. It was not run, it writes region files, and it claims 26.3 only.
Evidence path: tests/evidence/GEN-09/2026-12-02-priority-versions.md

Retrieved 2026-12-02 from the GitHub API, the README, and the crates.io page https://crates.io/crates/chunker-worldgen. The repository was not cloned, Cargo was not installed, and no server jar was downloaded.

## Verified from the repository metadata

- The repository exists and is the same repository named by the crates.io package.
- Both MIT and Apache-2.0 license files are present.
- The crate declares Rust 1.90 as its minimum.

## Documented by the README and crate docs, not measured

The project describes itself as a bit-exact reimplementation of Java Edition 26.3 world generation, including biomes, terrain, caves, features, structures, and structure-placed mobs, checked against decompiled server classes. No such comparison was run for 3DMC. A bit-exact claim is not evidence for GEN-01 or GEN-09.

The documented workflow opens a server or world directory and writes region files. Pointing that workflow at a real Minecraft world would conflict with EX-05. A disposable directory would still require the user to authorize the fixture and the server-jar download.

Rust, Cargo, and rustup were absent at initialization and were not installed.
