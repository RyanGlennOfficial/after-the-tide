# Ratlaw — Legacy Map Time Capsule & Universal Feature Expansion Contract

Owner direction, December 10, 2026 (owner local date). This is an additive owner requirement; no new playable feature is claimed. Read GAME_DESIGN.md, CURRENT_OWNER_PRIORITIES.md, DEVELOPMENT_TRACKER.md, TIME_MACHINE_AND_ERA_LAYERS.md, MEGAREGIONS_AND_COMPANIONS.md, EXPEDITION_PROGRAM.md, RESORT_TRANSPORT_AND_QUESTS.md, and every earlier register. Existing owner requirements and historical builds remain preserved.

## Mandatory requirements (FX-01–06)
- FX-01 A rare time-machine destination recreates the OG Version 13 map as an explorable historical Ratlaw time capsule. Working interpretation is Ratlaw 3.13.0, corrected welcome-screen commit cccd237e27a11e25500ae6516c9ddd07e1ba5e2e (published source commit 9adf4da425453da7ddfc3f5b3bd19bd7e4aecd10), before 3.13.3 connected routes; confirm if the owner intended a different snapshot. Do not overwrite the canonical game, deploy a separate version as the primary game, or blindly execute outdated code. Preserve original snapshot/history; use modern runtime with a legacy district graph/era asset manifest reproducing recognizable layout, topology, attractions, signs and atmosphere. New systems, safe return, saves and solo/co-op must work; do not recreate bugs. Preserve historical stream references for archival records; verify any current embedded feeds separately and identify them as current, not historical footage. Provide optional original-era exclusives and distinct historical records. Future historical build layers possible, not mandatory.
- FX-02 Every new region, era, attraction, expedition and relevant character/item/animal expands existing gameplay systems in parallel. No disconnected showcase zones, no orphaned features, no silent removals or fixed-five-district assumptions. Apply the matrix below to each region/era/venue manifest; explicit justified N/A only where genuinely inappropriate. A single tiny room need not contain its own penny machine, but its meaningful content must integrate all applicable shared systems. Plan, implement and verify supporting content alongside each expansion. New actual animals/astronomy exhibits require appropriate distinct genuine stream/source verification per existing directive.
- FX-03 Convert existing fixed-region collections, photo challenges, routes, shops, quest distribution, stamp trails, presentation schedules and UI totals to stable registry-driven systems supporting indefinitely many region/era IDs. Preserve all old IDs, counts, rewards, inventory, progress and history; use migration aliases, schema version and baseline challenge definitions. New content gets unique IDs; no hard-coded index offsets or accidental collision. Keep previously completed sets completed. Expansion sets are separate or explicit versioned extensions; never revoke completion or pay legacy claims twice. No global secret denominator.
- FX-04 Every expansion receives a per-system applicability/coverage ledger with explicit status (planned, partial, implemented/untested, tested, N/A with reason), asset and dependency IDs, solo/co-op, accessibility, real-browser acceptance and regression evidence. Shared data-driven builders and validators generate/verify legitimate content, not placeholder or arbitrary duplicate filler. Maintain catalogs indefinitely and never delete completed requirements.
- FX-05 Extend economics, save/ownership, NPC parity, clock/schedules, secret discovery, accessibility, controls, performance, and documentation/release preservation across all expansions, including alternate eras and expeditions. Preserve independent player rewards, actual shared state, consent, offline solo, original livestream integrity, no farming, Jewish-only holiday-themed seasonal policy. No unapproved paid services.
- FX-06 Before every major region release, audit existing baseline, record expansion coverage and confirm no prior feature IDs lost, no stale or truncated documentation writes. Full regression against current and previous known-good builds, including historical map travel, return, old save migration, two actual clients. Do not block all incremental work on a massive rewrite: implement bounded vertical slices with accurately tracked open dependencies.

## Actual source audit — current 3.15.1 lineage, source only
- pennyNames() defines five arrays of eight names (40 design definitions). buildCollecting() loops i<5, two machines per district, four designs each, arithmetic P01–P40 IDs and fixed zone indexes. Intended 10 machines; actual placement can skip if no suitable site. Preserve all 40 definitions and existing machine IDs, physical crank/coin/output, prices, rare designs, album, download and one-time awards. Replace positional generation with stable registry, validate placement/visibility and no duplicate ID. New IDs begin after legacy range or use namespaced IDs with migration compatibility.
- photoClaims() deduplicates claims via photoLedger for species, individual, behavior, enclosure and other subject kind/id; excludes portraits/live frames from wildlife payments. photoChallenges() includes New Horizons, birds, swimming penguin, marine, nocturnal and museum challenges, plus zones.slice(0,4) collection sets; hard-coded zone filtering and excluded newer exhibit IDs preserve old sets. Convert to explicit immutable legacy challenge definitions and additive region/era collections, not dynamic expansion of already-completed goals. Preserve subject scoring and no-farming. New subject kinds and eligibility rules need actual camera evidence and stable IDs, no repeated cash from same subject/era or alternate clone.
- journalPages() has fixed 14-stamp total, five keeper encounters, zone-index counts and original collection scopes. buildSocialQuests() and buildHiddenLetters() loop over five zones. Preserve every old quest/letter/stamp/award, their actual placement, legacy collection scope and quiet three-pin journal; make new quests, stamps, hidden letters and journals manifest-driven. Existing five letters remain a specific startup/interaction regression concern.
- adoptionCandidates(), adoptionPanel(), adoptionCertificate() provide symbolic residents and saved adoptions. Add true companion system independently; do not overwrite old records.
- Existing setupLife/setupActivities, buildDateAttractions, buildExpansionActivities, buildPhotoStations, buildJukeboxes, buildScheduledExperiences, buildJazzStage, buildEveningCelebrations, buildLivingWorld, buildSecretRooms, map/projection/navigation, arrival/return paths and buildLanternInn are foundations. Source inspection is not proof of every feature functioning. Integrate new areas with their actual interfaces and verify against current build.

## Universal expansion matrix (EXF-01–42)
For each substantial region and era, fill applicable rows with named content IDs and links; for each venue/vehicle/expedition apply relevant subset, not a copy of every mechanic. Examples illustrate additions, not fixed requirements for exact item counts.
| ID | Existing or planned system to carry forward | Required extension / checks |
|---|---|---|
| EXF-01 | Pressed penny machines | Physical region/landmark presses, unique dies, rare and era-exclusive variants, reachable crank and pickup, NPC use. No legacy ID collisions. |
| EXF-02 | Penny album / printable pages | Region/era tabs, discovered/owned/known distinctions, old sets intact, no hidden global count. |
| EXF-03 | Photography subjects | Actual 3D animal, behavior, habitat, landmark, ride, vessel, NPC, scenic and event subjects; respect consent/private areas. |
| EXF-04 | Photography challenges | New region/era/time/weather/behavior themed sets, one-time objective rewards, immutable completed legacy sets. |
| EXF-05 | Photography economy | Stable canonical subjects/claims across clones and eras; no repeat payouts, no wildlife rewards for portrait or live-frame captures. |
| EXF-06 | Photo gallery/camera/field guide | New tags/metadata region, era, day, actual subject, filters, thumbnails, accessible controls, export, genuine feed labeling. |
| EXF-07 | Portrait booths | Unique regional backdrops, props, frames, avatar/partner/pet poses and consent; preserve existing photos. |
| EXF-08 | Stamps and stamp trail | Regional stamps, physically accessible stations, new books/sheets, retain original 14-stamp set and ID history. |
| EXF-09 | Souvenirs and collectibles | Unique local postcards, pins, plush, figurines, clothing, records, jewelry, replica artifacts, ticket stubs; NPC-compatible meshes/actions. |
| EXF-10 | Inventory and equipment | Expand categories, search/filter, stable IDs, slots, visible worn/held items, carry capacity only if owner approves; no old-item loss. |
| EXF-11 | Avatar customization / mirrors | Local outfits/hair/accessories and period styles, actual appearance, matching NPC-compatible versions, preserve profile. |
| EXF-12 | Shops and merchants | Meaningful regional goods, prices, stock rotation, scheduled staff, NPC shopping, virtual-only purchases, receipts. |
| EXF-13 | Food and dining | Region menus, meal times, physical consumption, NPC use, shared meals, dietary choice and existing food animations. |
| EXF-14 | Gifts and flowers | Regional gifts, bouquet customization, consented transfers, independent wallets, keepsakes. |
| EXF-15 | Symbolic adoption | Extend eligible modeled residents, certificates and records, no false real adoption, preserve old symbolic records. |
| EXF-16 | Actual companions | Region pets, suitable care/housing, follow/recall, pet-safe routes, vehicles, NPC pets, persistence and consent. |
| EXF-17 | Animal exhibits | Accurate species models, habitat, behaviors, plaques, matching distinct genuine feeds and source status, old exhibit preservation. |
| EXF-18 | Keepers and animal presentations | Multiple actual scheduled species-appropriate activities, staff/prop animations, welfare/education review. |
| EXF-19 | Museums and education | Distinct exhibits, interactive models, quizzes, guides, verified educational facts, regional museum photography. |
| EXF-20 | Astronomy, science and live feeds | New authentic astronomy/animal sources as appropriate, controls and educational records, simulated anomaly separation. |
| EXF-21 | Camera Room and screens | Real available streams on actual screens; appropriate regional/era sources, retry/fallback, audio/permission; no fake live feeds. |
| EXF-22 | Quests | New varied actual objective graph, regional NPCs/activities, relationship, multi-visit, solo/co-op, no duplicate payout. |
| EXF-23 | Secrets and hidden letters | New genuine discoveries, anchored interaction, hidden clues, time/era context, no player-facing undiscovered markers/count. |
| EXF-24 | Secret rooms/hidden entrances | Distinct concealed geometry, fair clue paths, safe return, no obvious signs, preserved IDs. |
| EXF-25 | NPC profiles, dialogue and social lives | Named and generic actors with traits, wardrobe, actual schedule, friendships, local topics, item usage and rare exceptions. |
| EXF-26 | Staff and operations | Real assigned shifts, tools, queues, breaks, travel, rooms and work actions, off-duty leisure. |
| EXF-27 | Calendar/day-night/weather | Regional daily/weekly activity, operating windows, night lighting, local weather/tide/era separation, no permanent miss. |
| EXF-28 | Entertainment and music | Unique acts, actual performances, instrument props, original/authorized tracks, volume and audience behavior. |
| EXF-29 | Rides and minigames | Meaningful physical controls/objectives, regional venues, solo/co-op/NPC usage, records, safe boarding and exit. |
| EXF-30 | Arts/crafts/creative activities | Local pottery, paintings, photos, records, recipes, meaningful saved and exportable products. |
| EXF-31 | Map and navigation | Registry-driven region/era/floor/transport layers, valid approach, public wayfinding, accessible routes, no hidden spoiler. |
| EXF-32 | Transportation | Actual connections, stops, schedules, accessible routes, own-car exit vs travel, safe NPC/player boarding. |
| EXF-33 | Benches and relaxation | Actual sit/stand, viewpoints, picnics, lighting, audio, partner seating and NPC resting, collision-safe access. |
| EXF-34 | Hotels/resting and lodging | Appropriate rooms/cabins/berths, unique encounters, privacy, time advance with co-op consent, safe return. |
| EXF-35 | Journal/field notes/scrapbook | Region/era/time metadata, visit memories, collected items, quest records, bookmarks, optional sharing, printable exports. |
| EXF-36 | Tickets/certificates/documents | Authentic styled regional/era keepsakes, admission, transport, show, adoption, maps, photos and actual download. |
| EXF-37 | Audio and atmosphere | Distinct environmental sounds, music, animal call accuracy, volume zones, captions, no white-noise-only atmosphere. |
| EXF-38 | Controls, accessibility and comfort | Consistent E interaction, controller/keybind extensions as applicable, reduced motion, readable text, alternative clues, safe exits. |
| EXF-39 | Save, identity and ownership | Versioned stable IDs and migrations, independent inventories/rewards, room/era return, no reset or accidental duplicate. |
| EXF-40 | Real multiplayer | Shared actor, vehicle, calendar, activity and discovery state; personal progress/consent, reconnect, two actual clients. |
| EXF-41 | Seasonal and fictional lore | Jewish-only holiday events, accurate real Hebrew calendar distinct from fictional clock/era; neutral seasons, optional Nightglass. |
| EXF-42 | Performance, testing and documentation | Stream/chunk budgets, visible interactions, geometry/collision, baseline ID audit, actual browser and co-op evidence, backup and merge-safe docs. |

## Example substantial-region coverage seeds
| Region | Pennies / stamps | Photo challenges | Additional supporting content |
|---|---|---|---|
| Central lake | Swan boat, lighthouse, ferry, houseboat, lake wildlife | Sunrise reflection, boat silhouette, virtual freshwater species, island landscape | Marina shop, regional meals, ferry passes, fishing quests, pet-friendly paths, scheduled cruises |
| Ocean coast | Lighthouse, surfboard, reef, seashell, submarine | Tide-pool modeled species, reef survey, sunset pier, coastal wildlife | Coastal menus, beachwear, snorkel equipment, regional pets, marine presentation, beach games |
| Research submarine | Vessel emblem, sonar motif, reef/wreck keepsakes at shore station | Mission-specific actual viewport photos and mapped fictional discoveries, no repeat payouts | Research journal, mission patches, NPC crew, docking, replica samples, safe return and records |
| Underground city | Retro diner, railway, artificial sun, city crest (after discovery) | Historic-inspired architecture, fictional resident portraits by consent, archive details | Local currency handling only if approved, local souvenirs, period clothes, meals, pets, transit and recurring quests |
| Skytower | Tower silhouette, panorama, elevator, rooftop | Viewpoint, sunrise/sunset, night skyline, safe aerial perspective | Observation tickets, rooftop dining, staff, glass floor, music, lounge, hidden floor |
| Airport | Aircraft, terminal, vintage propeller, baggage tag | Aircraft/terminal landmarks, aerial landscapes, scheduled flights | Travel tickets, luggage, gift shop, crew schedules, assisted flight, pet carrier rules |
| HQ | Ratlaw emblem, archive, mapmaker, original logo | Public operations, displays, fictional history | Offices, lost-and-found, archives, staff, optional secret records, old brochures |
| Legacy 3.13.0 era | Original map press set preserved, distinct vintage bonus dies only | Legacy architecture and former viewpoints; canonical wildlife claims deduped | Vintage maps/admission, original souvenirs/letters/quests where appropriate, familiar residents and modern return portal |
| Other alternate eras | Period-specific die/stamp, historical replica if appropriate | Historical-inspired landscapes, original architecture, era-only subjects | Era-specific original/authorized music, period clothes/vehicles/menus, local quests and companions |
| Space / remote expeditions | Mission patches and optional destination presses at bases | Fictional terrain, scientific objects, crew and equipment | Mission records, crew quarters, regional collectibles, vehicle controls, accessible solo/co-op |

## Authoring workflow and release gate
1. Select next region/era/attraction; record manifest stable IDs, connections, original features affected and all EXF applicability.
2. Add the core interaction plus supporting regional content in a bounded vertical slice. Each new substantial region should be recognizable as Ratlaw: collectibles, photos, local interactions, routes, quests, NPCs and atmosphere, not an empty model. Explicitly track incomplete matrix rows; do not call region complete.
3. Build validators: duplicate IDs, unresolved anchors, missing assets, reward ledger conflicts, invalid schedule/paths, missing matching source, NPC-item parity, unhandled region index, fixed totals, stale references. Retain immutable legacy sets and cross-era canonical identity.
4. Test actual browser from existing save, new save, old region and new region, photograph/press penny/collect stamp/shop/quest/secret, safe vehicle/era return, journal export and two clients. Test old content still works. Save backups and evidence.
5. New requirements/ideas are additive, never erase historical rows. If tool output is truncated or concurrent updates occur, obtain full contents via safe bounded fetch or Git blob and verify before write; do not overwrite with partial result. Compare IDs and preserve newer status. Link this contract in owner priorities, tracker and related registers.

## Required integration and dependency-order extension

[PHONE_ROOMS_AND_VR.md](PHONE_ROOMS_AND_VR.md) adds UX-01–08 and IX-01–20 integration examples to EXF-01–42. EXF-07 must explicitly plan and actually place distinct regional photography/portrait booths as content expands, not replace them with the phone camera or defer indefinitely. Include local themes, props, frames, poses, partner/pet where appropriate, gallery/export and room display. New items should support physical display/decoration where appropriate; regional NPCs may become in-game phone contacts with actual invitations. Every major addition needs multiple meaningful cross-system paths and verified per-system coverage. [DEVELOPMENT_ROADMAP.md](DEVELOPMENT_ROADMAP.md) sets dependency order: action/world/ownership/save/co-op contracts before mass content, shared UI and world/portal foundations early, integrated vertical slices, in-game VR venue acceptance using ordinary browser controls. Preserve original sets, all previous EXF entries and evidence.

## Tenfold integrated district expansion

[DEVELOPMENT_ROADMAP.md](DEVELOPMENT_ROADMAP.md) active A–F sequencing controls: systems first, master geography second, integrated districts thereafter. [CATALOG_DEPTH_EXPANSION.md](CATALOG_DEPTH_EXPANSION.md), [WORLD_SCALE_EXPANSION.md](WORLD_SCALE_EXPANSION.md), and [MINIGAMES_AND_DATE_NIGHTS.md](MINIGAMES_AND_DATE_NIGHTS.md) extend all categories; keep EXF-01–42 and IX-01–20, add meaningful distributed games/date activities, local physical photo booths, actual NPC cross-district routing and distinct regional variants as each district is built. No exact tenfold release quota or repetitive filler, no loss of old completion. Specialized modules only where useful; common core and one canonical game remain mandatory.

## Optional contextual tutorials with every expansion

[VISITOR_WELCOME_AND_TUTORIALS.md](VISITOR_WELCOME_AND_TUTORIALS.md) requires a reusable lesson framework and optional guidance at new mechanics/venues. In each district coverage package, include actual first-use instruction, staff or Help fallback, skip/revisit, accessibility, no secret spoilers, and independent solo/co-op progress. Use normal shared actions, no fake or farmable tutorial rewards. Preserve original entrance guide and R41.

Owner clarification: the Welcome Center itself and its brief first-visit orientation are required before ordinary park access, not optional; returning visitors enter directly. Subsequent contextual and advanced tutorials remain optional. See VISITOR_WELCOME_AND_TUTORIALS.md WC-01–06.

## Runtime progress — 3.15.4 world graph route access

The shared `world-graph.js` registry assigns stable IDs and spatial bounds to the current five districts and registers the existing ramp paths as unverified for accessibility pending physical checks. Legacy numeric zone indices remain intact. This is a partial FX-03/D01 foundation only: existing fixed-index photo, penny, stamp, quest, schedule, and reward systems still require incremental migration; future-district content parity, per-expansion coverage, actual portal/scene transitions, and browser/co-op acceptance remain open.

## Runtime progress — 3.15.5 shared action contract

`action-registry.js` introduces stable semantic action IDs and explicit state-ownership metadata; the current desktop E interaction is its first compatibility-preserving adapter. Phone and simulated-world action adapters, broader feature migration, identity and save ownership integration, and browser/two-client acceptance remain open.


## Runtime progress — 3.15.6 versioned save compatibility envelope (candidate)

`save-contract.js` wraps the existing `after-the-tide-life-v1` localStorage record with a schema-versioned envelope on subsequent writes. It reads legacy flat saves without mutation and refuses to overwrite invalid, unknown-format, or newer-schema records. The original payload and key are preserved. This is only an EXF-39/D02 compatibility boundary: no ownership separation, identity migration, atomic multiplayer transactions, export/recovery UI, or actual-browser reload acceptance is claimed. See `tests/save-contract-smoke.mjs` and the current tracker.


## Runtime progress — 3.15.7 save payload validation hardening

The `save-contract.js` compatibility adapter requires the existing game’s finite, nonnegative wallet field in legacy and schema-1 payloads. It rejects malformed, unrecognized, invalid-wallet, and newer-schema records so the runtime does not overwrite them. This remains a local compatibility boundary only; ownership migration, multiplayer save/reconnect and browser reload acceptance are outstanding.


## Runtime progress — 3.15.8 player identity and ownership contract

`identity-contract.js` provides stable `player.*` IDs, an extensible identity registry for player/NPC/entity/item kinds, and validated ownership scopes. The local save envelope now carries the player ID and `personal` owner reference; desktop `world.interact` passes the same actor and ownership references through the shared action registry. Identity-free legacy saves and schema-1 envelopes from 3.15.6–3.15.7 remain compatible and receive identity metadata only on a normal subsequent save. This is an EXF-39/D02 interface slice, not account authentication, NPC future-venue routing, network authority, save separation, or gameplay acceptance. The published page title and startup diagnostic were browser-verified; the available browser has WebGL disabled, and save reload/two-client tests remain open.


## Runtime progress — 3.15.9 existing NPC identity migration (candidate)

Existing sanctuary people created by `person()` now register as `npc.*` identities keyed from authored home region, legacy source seed and display name, with home region stored separately from current location. Relationship and conversation ledgers copy legacy `zone|name` values to stable identity keys without deleting old keys or overwriting an existing stable record. This advances EXF-25/39 and D02 identity compatibility; cross-district routing, persistent schedule/venue capability work, and browser/two-client acceptance remain open. The 3.15.9 browser check also exposed a cached-module export mismatch that blocked startup; 3.15.10 adds a cache-busted module URL and awaits browser verification.


## Runtime progress — 3.15.10 cache-safe identity module loading

The 3.15.9 browser run showed that a cached identity module did not contain `createNpcIdentity`, preventing startup before the world loaded. Candidate 3.15.10 versions the module URL in both import sites. This hotfix preserves the 3.15.9 NPC identity migration. Browser verification now reaches the WebGL context limitation rather than the missing-export failure; gameplay, save migration and two-client acceptance remain open.


## Runtime progress — 3.15.11 owner-scoped inventory stacks

`inventory-contract.js` maps existing bag counts to deterministic `stack.*` records carrying exact legacy item IDs, quantities, and the personal player owner ID. The legacy bag payload remains alongside the snapshot and must match it on decode, so current item lookup/equipment/shop behavior is unchanged and mismatch data is protected from overwrite. Old flat saves and prior envelopes are compatible; conversion occurs on the next ordinary save. The photo payout writer now uses the same envelope. This advances EXF-10/39 and D02; shared transfers, separate authoritative inventories, multiplayer transaction ownership, actual inventory/save browser verification and two-client acceptance remain open. The 3.15.11 page was browser-checked through module startup to the known WebGL limitation.

## Runtime progress — 3.15.12 owner-scoped completion and quest state

`progress-contract.js` mirrors all existing `completed` keys and active `questStates` keys into deterministic entries tagged to the save owner. It retains the original mixed completion map without assuming each key represents a quest payout; quest and activity IDs, objective fields, and rewards are not rewritten. The existing payload remains authoritative for gameplay, and the envelope decoder rejects a progress snapshot that differs from either legacy projection or carries a different owner. Flat saves and earlier envelopes without progress metadata remain compatible and gain the snapshot only on the next normal save. This advances D02 and the D04 journal migration boundary; it does not add a reward-claim ledger, deduplication transaction, account/cloud storage, network authority, or shared co-op save. The canonical page/imports were checked in browser to the existing WebGL context limitation; actual quest play, save/reload and two-client behavior remain open.

## Runtime progress — 3.15.13 owner-scoped quest reward claims

`reward-transaction.js` issues an explicit `quest.<quest-id>.reward` claim key and returns an all-or-nothing wallet, bag, and ledger result. The existing quest completion path commits that result once, persists claims in `rewardClaims`, and records an owner-bound deterministic ledger snapshot in the save envelope. A duplicate claim returns no second credit or item; a previously recorded claim can reconcile a quest completion without paying again. Historical `completed` flags are not converted into claims, avoiding assumptions about old rewards. This advances D02 canonical reward IDs/idempotent transaction slices and connects to D04 quest completion. The separate photo-submission `photoLedger` behavior remains unchanged. No network authority, co-op disconnect-race guarantee, or actual browser payout/reload acceptance is claimed.


## 3.15.14 quest completion startup hotfix

The first live browser check of 3.15.13 found a cut-off `finishQuest` reward message that prevented the game module from parsing. The complete completion path and one-time owner-scoped reward transaction have been restored; the entrance bulletin records both the 3.15.13 feature and this hotfix, and the 3.15.13 failure remains in release history. The targeted function syntax check passed. GitHub Pages deployment succeeded, and the live page loaded 3.15.14 and progressed past JavaScript parsing to renderer initialization; this browser then reported `Error creating WebGL context`, so gameplay could not start here. Quest payout, save/reload, photography regression and two-client behavior remain untested in WebGL-capable clients.

## 3.15.15 Discovery Challenge reward transaction

The five existing district quiz IDs (`quiz-0`–`quiz-4`) now issue stable `activity.<quiz-id>.reward` claims through `reward-transaction.js`. Correct answers commit wallet, district item, claim and the existing completion flag together; a matching pre-existing claim reconciles completion without paying twice, and claim conflicts leave progress untouched. Wrong answers, reward values, existing IDs and historical completion flags remain unchanged; old flags are not retroactively treated as claims. Reward transaction smoke coverage includes the activity claim namespace. Browser quiz play, existing-save reconciliation and two-client co-op remain untested in a WebGL-capable browser. D00 remains active; next validate reward/save flows in a supported browser and continue auditing other one-time award paths.

## 3.15.16 discovery stamp reward transaction

Existing first-time stamp IDs retain their `completed` keys and $2 payout, now recorded as `stamp.<stamp-id>.reward` claims owned by the current player. Wallet and claim update together before the original completion flag is saved. If a claim exists while the completion flag is absent, the flag is reconciled without another payout; conflicts leave the stamp incomplete and unchanged. Historical completion flags are not inferred as claims. The reward transaction smoke suite now covers zero-item currency claims and duplicate stamp claims. Actual stamp play, old-save reconciliation, save/reload and two-client behavior remain untested in WebGL-capable clients. D00 remains active; next continue live acceptance when a WebGL browser is available and audit the remaining one-time award paths.
## Ratlaw 3.15.17 — discovery reward safety

The existing hidden-room, letter, and Easter-egg rewards now use the shared owner-scoped claim ledger without changing their IDs, reward contents, shared discovery visibility, or older saved discoveries. New claims do not retroactively pay existing discovery records. Browser gameplay and two-client acceptance remain open pending a WebGL-capable browser.

## Incomplete-content resilience (FC-01–05)

[FORWARD_COMPATIBLE_CONTENT.md](FORWARD_COMPATIBLE_CONTENT.md) is binding: every feature system must tolerate valid planned-but-unimplemented semantic references and zero/one/many actual registered instances. Never depend on future geometry, assets or handlers for startup. Filter out unavailable tasks and retain declared preferences/goals until relevant content is built. Preserve hard prerequisites, save data, secrecy and rewards; use safe fallback rather than fake completion. Each new district registers runnable capabilities with existing systems and tests old actor/save integration. Distinguish declared future IDs from invalid IDs; no duplicate engines or phantom content. This adds to EXF/IX coverage, not replaces it.


## B2 reservation lifecycle integration — 3.15.27

The single Wildlands visitor activity slice now requests a capacity-limited reservation before using its existing movement routine. Travel estimates reuse the approved calendar rate and actual route distance/speed; a buffer, flexible slot search and opening check at planned start are explicit inputs. Arrive/start/complete/release/expiry and validated revisioned snapshot import/export are implemented and smoke-tested. The shared-world network adapter still does not carry the reservation or NPC activity snapshots, and broad schedule, migration, WebGL play and two-client acceptance remain open. No EXF/FX entries or deferred districts are removed by this narrow B2 addition.

## B2 existing actor integration — 3.15.26

The 3.15.25 deterministic planner now drives one existing Wildlands visitor’s flexible leisure routine at an hourly planning boundary. Only the real registered wildlife-viewing and refreshment targets this routine can execute are eligible; latent interests remain dormant, bounded retries end in idle, and other NPC routines are preserved. This extends the implementation foundation for FC-01–03 without narrowing the EXF/FX matrix or claiming full schedules, reservations, travel buffers, saved preference state, cross-district NPC routing or multiplayer acceptance.

## B2 forward-compatible actor decision foundation — 3.15.25

The registry-backed deterministic planner adds an implementation slice for FC-01/FC-03 without narrowing FX-01–06 or the EXF-01–42 expansion matrix. It preserves dormant semantic preferences, resolves only genuinely runnable and route-eligible activity instances, normalizes context weights by activity category, and returns a safe idle result when content is absent. Venue count is a separate selection step and does not multiply category preference. Runtime actors, reservations, movement, shared authority, persistence and live acceptance remain open; future district coverage and all catalog entries stay required.


## Shared actor-state integration checkpoint — 3.15.28

The bounded B2 vertical slice carries one existing visitor's activity/venue/reservation state over the established host world channel, with guest-side local-planner suppression and position interpolation. It preserves shared identity and personal reward/save ownership; it does not reduce FX-01–06, EXF-01–42, IX-01–20 or any catalog coverage. Broader NPC schedules, future-region activation, real two-client lifecycle and the per-district integration gate remain outstanding.

## Supplemental district completion and world behavior checks

[DISTRICT_COMPLETION_AND_WORLD_BEHAVIOR.md](DISTRICT_COMPLETION_AND_WORLD_BEHAVIOR.md) extends the per-expansion ledger with DC-01–24 and relevant WB-01–16 acceptance checks. Each substantial district assesses physical connectivity, real interiors/interactions, service and operating rhythms, contextual populations, replayability, local identity, shared state, safe lifecycle/recovery, accessibility and actual performance/real-client acceptance alongside all existing EXF/UX/IX/MG/DN and other requirements. Smaller attractions link shared amenities, with justified N/A. Use stable IDs and evidence; never count dormant/placeholder content as complete. No replacement of existing scope or new release quota.
