Candidate: Helix worldgen
Status: INVESTIGATED, NOT SELECTED
Role under investigation: Bedrock generation
Source URL: https://github.com/helix-bedrock/worldgen
Retrieved revision: 79cccac28d09e9c479ed780e8baf47b01b9f981f on main, committer date 2026-11-28
SPDX: The license file identifies PolyForm Noncommercial License 1.0.0. GitHub's license API returned NOASSERTION / Other, so the SPDX field is taken from the license heading rather than from GitHub metadata. SPDX identifier used by the license text: PolyForm-Noncommercial-1.0.0.
Redistribution: The license grants use for a permitted purpose and limits distribution. Noncommercial terms are not an approval to ship this library in 3DMC. ADDITIONAL-PERMISSIONS.md and NOTICE.md were not reviewed as a legal opinion.
Versions claimed by upstream: The README, in a status section dated 2026-10-27, says generation is built from Bedrock Dedicated Server 1.26.52 and brought to 1.26.60, and that only the newest version is kept. That is a Bedrock version string. It is not Java 26.3.
Build system: Go. go.mod and go.sum are present.
Browser or native target: Native Go library. No browser or WebAssembly target was identified.
License or maintenance concern: PolyForm Noncommercial is a product-license blocker until legal review. The README lists buried treasure and ores among generated content, which 3DMC must not expose. The generator reads vanilla data from the separate helix-bedrock/helix-data files. The parent server project is helix-bedrock/helix, which is a different repository and was not evaluated as the generation library.
Decision: not selected. ADR 0008. The license is PolyForm Noncommercial and the generator is Bedrock-only.
Evidence path: tests/evidence/GEN-09/2026-12-02-priority-versions.md

Retrieved 2026-12-02 through the GitHub API. The module was not downloaded and no Bedrock world was generated.

## Identity

helix-bedrock/worldgen is the identifiable project for the architecture name Helix. It is part of the Helix Bedrock server organization and its own description says it matches BDS. No second current project with this role was needed to resolve the name.

## Documented by the README, not measured

The README says all three dimensions are generated and that most parts match BDS block for block while the rest are close. It also says the API is not stable. Those statements were not checked against a Bedrock Dedicated Server. Bedrock 1.26.60 appears in the Minecraft Wiki's Wilderness Bound hotfix list, which also starts at Bedrock 26.50 for the same drop as Java 26.3. Matching one Bedrock build would not establish Java generation and would not establish every Bedrock build in that list.
