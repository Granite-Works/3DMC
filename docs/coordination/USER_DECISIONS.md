# User decisions

The user resolved these policies on 2026-12-02. Earlier recommendations from the same day are superseded. A resolved policy is not a closed technical, legal, or validation gate. The release gates are listed in [RELEASE_BLOCKERS.md](RELEASE_BLOCKERS.md).

## Resolved product policies

| Id | Policy |
|---|---|
| O-02 | Survival-conscious cave, ravine, geode, dungeon, spawner, ancient-city, mineshaft, stronghold, and trial-chamber discovery is allowed. Unrestricted underground blocks are not. Ore, ancient debris, hidden chests, buried treasure, and loot stay excluded, including indirect disclosure. An unsafe view stays unavailable. |
| O-04 | Released software uses assets whose distribution rights are established. The current SVG inventory is not assumed to have those rights. Personal Minecraft installations are not an asset source. |
| O-05 | Guests keep the approved core. Later registration may use email and the approved federated options, with minimal data, deletion, and export. Registration stays off until legal requirements are met. Children are not assumed to be eligible. |
| O-06 | The operating target is €0 per month. Free verification may be used. Quota exhaustion degrades service. There is no automatic paid upgrade, and guest use continues. |
| O-10 | M2 is local projects. M3 may add accounts and private metadata sync. M4 adds sharing, collaboration, and companion integration. Private is the default. Roles are owner, editor, and viewer. |
| O-14 | The working name is 3DMC. A provisional original mark may follow the approved visual direction. No domain purchase or public branding commitment is authorized. |
| O-15 | All six themes are available without an account. Living Atlas V2 is the default light theme. Creative Explorer V1 is the default dark theme. Map appearance, camera preferences, layer visibility, and layer opacity stay in scope. Day and night waits. Graphics presets, fog, shadow quality, render distance, and cache controls stay out. |
| O-16 | Saved projects are separate from disposable caches. Exports are versioned and omit restricted connected-world data, credentials, unauthorized seeds, world archives, and schematic bytes unless a specification clause permits them. Work is not silently discarded. Retention stores as little as the applicable rule allows. |
| O-17 | Approved scope remains. M2–M3 is manual placement, basic collision, manual infrastructure, and the approved exploration and planning tools. M4 is companions, generation history, hybrid worlds, and sharing. M5 is automatic routing and placement, geometry-aware siting, terraforming preview, advanced geography, secondary formats, and further version expansion. |
| O-18 | Schematic bytes stay on the device. Sync may carry placement metadata and an identity. A missing file is shown as missing and may be reselected. There is no central schematic host. |
| O-19 | The server controls seed and terrain disclosure. A hidden seed is not sent to an unauthorized client. External inference is not promised against. |

## Open technical and validation gates

| Id | What remains |
|---|---|
| O-01 | Java biomes are Xpple Cubiomes `c4d818d`. Map ground stays the approximate Cubiomes density sample. Java columns use Deepslate in `prototypes/` only. ADR 0008. Water, vegetation, structures, and Bedrock stay unselected. Accuracy rows stay as written. |
| O-03 | No secure rented-server transport has been validated. |
| O-07 | Hardware, browsers, workloads, thresholds, and budgets are not measured. |
| O-08 | The synthetic fixture accepts a first-placement override, restores the recommendation, and stores that override on a local project. A real site is not implemented. |
| O-09 | Measurable ranking is required and confidence percentages are forbidden. The metrics are not calibrated. |
| O-11 | Java and Bedrock companions are unevaluated. No loader is selected. |
| O-12 | A saved project says when its seed differs from the current seed. Expiry and remote erasure are not implemented. |
| O-13 | No third-party format is approved. None is a dependency. |

O-04, O-05, O-06, O-14, and O-16 also keep the public-release gates named in the release-blocker register. The Minecraft EULA was accepted by the user on 2026-12-02 for official Java server jars used in the disposable fixture directory.

## Blocker resolutions

The user resolved these nine policies on 2026-12-02. A resolved policy authorizes the local work it names. It does not by itself close a measured acceptance row or authorize public activation.

| Id | Decision |
|---|---|
| B-01 | Legally compatible generation technologies may be selected, evaluated, developed, and combined. Accuracy criteria stay as written. |
| B-02 | An existing Minecraft server is available. Companion work proceeds locally. Connection details are requested only when an external test is actually required. That world is not modified. |
| B-03 | Accounts are for users aged 16 and above. Younger users need a lawful parental-consent path. Guests remain. Local tests use fictional identities. Legal compliance remains a public-release requirement. |
| B-04 | Cloudflare stays the infrastructure provider. Email behavior is provider-independent and is tested locally. A free transactional provider is chosen when a domain exists. No paid service. |
| B-05 | All 117 historical SVG assets are original artwork created for 3DMC. Eligible originals are kept and used. Buried treasure stays excluded. Reference rasters and Minecraft textures or models are a separate review. |
| B-06 | Performance measurement, optimization, benchmarking, and technical thresholds are delegated. |
| B-07 | The product name is 3DMC. Logo, visual identity, and domain selection stay with the user. The approved interface design stays. |
| B-08 | The infrastructure budget remains €0. No automatic upgrade and no financial commitment. |
| B-09 | The application is completed for localhost. No public deployment or launch until the user has tested it and explicitly approved. |
