Requirement IDs: FR-WORLD-01, FR-WORLD-03, D-002, CORE-12
Test or benchmark IDs: GEN-01 and GEN-09 are prepared and were not executed
Milestone: M0-01
Status observed: NOT STARTED
Date: 2026-12-02
Executor: CORE-001 source check in F:\3DMCWorld-core
Commit: 9e6480c802bf466aa1ec8425999a3289077d2ebc
Engine or adapter revision: none
Browser and version: not used
Game edition, version, build, data version: recorded below from published pages; no game or server was run
Profile and fixture ID: none
Hardware and OS: not applicable
Command or manual steps: Public pages were retrieved on 2026-12-02. No Minecraft installation was opened, no version jar was downloaded, and no world file was read.
Expected result: Java 1.21.11 and Java 26.3 each correspond to a published Java Edition release, with Bedrock identifiers recorded separately.
Observed result: Both strings are published Java Edition releases. The numeric metadata below is wiki-reported unless a publisher page is named. It was not read from version.json or a saved world.
Evidence files: this note
Failure detail: none for release identification; data versions remain unverified against a game build
Regression risk: none; documentation only
Blocker: GEN-09 still needs a fixture observation before a data version can be treated as fixture metadata
Follow-up: M0-03 tool approval, then M0-04 fixture authorization
Ledger updated: no

## Java Edition 1.21.11

Publisher identity was not re-fetched as a Minecraft.net article during this check. The Minecraft Wiki page for the release is the source used here.

| Field | Value | Source class |
|---|---|---|
| Edition | Java Edition | Wiki infobox |
| Version string | 1.21.11 | Wiki infobox |
| Official name | Mounts of Mayhem | Wiki infobox |
| Release date | 9 December 2025 | Wiki infobox |
| Protocol version | 774 | Wiki infobox; not read from version.json |
| Data version | 4671 | Wiki infobox; not read from a world |
| Resource pack format | 75.0 | Wiki infobox |
| Data pack format | 94.1 | Wiki infobox |
| Minimum Java | Java SE 21 | Wiki infobox |
| Obfuscation | Final obfuscated Java release; a separate unobfuscated 1.21.11 build is also documented | Wiki article text |

Source: https://minecraft.wiki/w/Java_Edition_1.21.11 retrieved 2026-12-02.

The wiki also calls 1.21.11 the final Java release to require Java 21 and the final release to use the old 1.x.y version format. Those statements are wiki claims, not a compatibility result.

## Java Edition 26.3

| Field | Value | Source class |
|---|---|---|
| Edition | Java Edition | Publisher article and wiki |
| Version string | 26.3 | Publisher article and wiki |
| Official name | Wilderness Bound | Wiki infobox |
| Release date | 15 September 2026 | Publisher article, published 9/15/26 |
| Data pack format | 121.0 | Publisher article, Technical Changes |
| Resource pack format | 97.1 | Publisher article, Technical Changes |
| Protocol version | 777 | Wiki infobox only |
| Data version | 5023 | Wiki infobox only |
| Minimum Java | Java SE 25 | Wiki infobox only |

Publisher source: https://www.minecraft.net/en-us/article/minecraft-java-edition-26-3 retrieved 2026-12-02.

Wiki source: https://minecraft.wiki/w/Java_Edition_26.3 retrieved 2026-12-02.

The publisher article confirms the Java release, the date, and both pack formats. It does not, in the text retrieved for this note, state the data version, protocol version, or minimum Java version. Those three remain wiki-reported.

## Bedrock is a different version string

Java 26.3 is not a Bedrock version identifier.

| Item | Record |
|---|---|
| Same-day Bedrock release name | Wilderness Bound |
| Bedrock version named by the publisher changelog | 26.50, posted 15 September 2026 |
| Wiki mapping for the drop | Java 26.3 with Bedrock 26.50 and later Bedrock strings through 26.66 |
| Java 1.21.11 Bedrock equivalent | Not mapped by this check |

Publisher source: https://feedback.minecraft.net/hc/en-us/articles/48826825649933-Minecraft-Bedrock-Edition-26-50-Changelog-Wilderness-Bound retrieved 2026-12-02.

Wiki source: https://minecraft.wiki/w/Wilderness_Bound retrieved 2026-12-02.

No Bedrock protocol, level version, or pack format was recorded. Broad Bedrock compatibility remains an objective, not a completed claim.

## What this note does not establish

- No chunk was generated and no coordinate was checked, so GEN-01 and GEN-09 stay NOT STARTED.
- A wiki data version is not fixture metadata until it is observed from a game or server build.
- The setup machine has JDK 25.0.5. That matches the wiki minimum for Java 26.3 and does not prove that JDK 25 can run the Java 21 server required by the 1.21.11 wiki minimum. JDK 21 is not installed. Neither server was run.
- Java 26.3 adds content such as the dappled forest and abandoned camps. That content is not added to the discovery catalogue by this note.
