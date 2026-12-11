# Ratlaw — Living World & Date-Night Expansion Register

Recorded December 10, 2026 (owner local date). Companion to GAME_DESIGN.md, CURRENT_OWNER_PRIORITIES.md, DEVELOPMENT_TRACKER.md, WORLD_BIBLE.md, ASSET_REGISTER.md and ENCOUNTER_REGISTER.md. Preserve all existing requirements and playable features. No entry below is evidence of implementation.

## A. Owner directives (requirements, not optional)

- LW-01 — Universal player/NPC item parity. Every item accessible to a player must also be accessible to NPCs as an appropriate wearable, held prop, consumable, tool, instrument, ride/vehicle, interactable or usable object. Retrofit existing items; every new player item must ship with an NPC-compatible version. Prefer shared asset definitions, attachments, animations and action interfaces rather than duplicate meshes. No silent player-only exceptions: if an object is fundamentally player UI, provide the equivalent in-world NPC behavior and document the distinction.
- LW-02 — Procedural everyday guests. Generate varied ordinary NPCs from the complete compatible player/NPC wardrobe and accessory pool (context-appropriate combinations; no clipping or nonsensical attachment conflicts), with faces, hair, age-appropriate silhouettes, personalities, interests, group relationships, routines and activity preferences. Ordinary guests may use any applicable clothes; no artificial whitelist that silently excludes new items. Include children, adults, older visitors, families, couples, tourists and themed visitors. Keep NPC population performant, diverse and alive.
- LW-03 — Hand-authored special NPCs. Quest givers, story NPCs, rare/one-off encounters, secret characters and named recurring cast have stable identities, intentional fixed signature outfits, distinctive props, personalities, dialogue, schedules, prerequisites and behavior. Staff such as zookeepers have deliberate uniforms. A greaser has an intentional 1950s look. Do not overwrite handcrafted wardrobe with procedural randomization; temporary outfit changes must be intentional.
- LW-04 — Ordinary and absurd characters coexist. Include Abraham Lincoln (fictional park cameo) and the Goldfish King (believes he controls fish), alongside recognizable normal guests, children, employees and 1950s greasers. Give each named character meaningful, distinct interactions, not merely a costume/name. Add a large continuing catalog of playful, rare, surreal and genuinely hidden encounters. Avoid revealing secrets via map/quest icons before discovery; grant meaningful one-time rewards when applicable.
- LW-05 — Ratlaw is an expanding, feature-rich long-distance date destination. Zoo remains the primary anchor and must remain a complete rewarding experience. Expand into a huge park of rides, mini-games, performances, places to see and things to do. Preserve single-player; new activities must be designed for real two-person participation when appropriate, not a remote avatar watching a menu. Do not substitute a collection of decorative facades or repetitive quests for functional content.

## B. Implementation design and acceptance

- Maintain a single item registry with stable IDs, category, model, equip/hold attachment points, size/rig adjustments, animation/action, player and NPC eligibility, interaction role, availability and multiplayer visibility. Add an automated content validation report for parity, missing assets and incompatible combinations; inspect actual rendered player and NPC versions. Include retroactive audit of the entire existing inventory, including cosmetics, food, tools, instruments, souvenirs and future ride/vehicle assets.
- Distinguish procedural visitors, staff, recurring authored characters, quest/story characters, rare encounters and hidden characters in the spawn system. Persistent identities for authored NPCs; controlled random seeds for procedural guests. In multiplayer shared sessions synchronize relevant guest appearance, motion, equipment, schedules, activities and rare encounter state. Keep personal conversations/progress private where appropriate.
- NPCs should actively eat, shop, take photos, watch wildlife, play games, ride attractions, drive vehicles, carry prizes, picnic, dance, sit, perform jobs and attend shows with actual visible props and animations. NPCs should form groups, queue, sit together, compete and react; do not require the player to trigger every behavior. Avoid blocking paths; use LOD/spawn budgets and validate performance.
- For every attraction record district, mechanics, controls, accessibility, physical assets, NPC use, solo play, co-op mode (shared/competitive/cooperative/parallel), timing, rewards, economy limits, save/reconnect, test evidence and dependencies. Reuse and deepen current attractions before duplicating them. Respect licensing, free infrastructure, independent inventories, anti-farming, privacy, existing saves and feature preservation. Do not claim completion before real-browser testing and relevant two-client acceptance.
- Keep secret character/area locations off undiscovered maps. Define trigger, cooldown, prerequisite, repeatability, reward and discovery ledger. Avoid checklist saturation; allow spontaneous encounters and relaxing activities with no quests.

## C. Brainstormed expansion candidates (proposed backlog, not individually owner-approved yet)

These ideas implement the broad owner vision. They are recorded for review and phased prioritization; do not treat every idea as a binding approved requirement or promise of immediate implementation. Reconcile duplicates against the existing master design, encounter catalog and tracker; preserve all earlier commitments.

### Proposed districts (D01–D07; names and layouts provisional)

- D01 Retro Row: 1950s diner, drive-in, bowling, roller rink, jukeboxes, vintage arcade, rockabilly stage, go-kart track.
- D02 Boardwalk: waterfront carnival, coaster, carousel, bumper cars, concession stands, midway, street performers, water rides.
- D03 Botanical Gardens: butterfly conservatory, koi ponds, greenhouse, flower fields, hedge maze, gazebos, hidden picnic spots.
- D04 Curiosity Village: antiques, books, magic shops, escape rooms, flea markets, odd museums and eccentric residents.
- D05 Music District: listening rooms, jazz club, dance hall, amphitheater, buskers, open mics, record shop.
- D06 Adventure Woods: hiking, treehouses, zip lines, caves, fishing, camping, horseback rides, treasure hunts.
- D07 Forgotten Park: truly concealed abandoned attractions, maintenance tunnels, remnants of fictional park history, hidden rewards and characters. No undiscovered map pins.
- Retain and expand all existing sanctuary, aquarium, aviary, underground, museum, observatory, lake and garden experiences. Plan pedestrian links, park transit, sightlines, wayfinding, queues and time-of-day progression; avoid sprawling empty geography.

### Playable attraction catalog (A01–A12; each line contains individual candidates)

- A01 Racing: go-karts (solo timed laps, two-player race, optional tandem/driver-passenger vehicles), tandem bikes, pedal cars, time trials.
- A02 Rides: roller coaster, log flume, carousel, bumper cars, teacups, drop tower, miniature train; actual ride control/boarding, shared seating, scenery, ride photos, NPC riders.
- A03 Sports: mini golf, bowling, billiards, darts, basketball, table tennis, badminton.
- A04 Arcade: pinball, skee-ball, air hockey, rhythm games, racing cabinets, claw machines.
- A05 Carnival: balloon darts, ring toss, milk bottle knockdown, duck pond, strength tester; expand current midway.
- A06 Water: canoe, kayak, paddleboat, fishing, lazy river; approved wildlife interactions only.
- A07 Creative: pottery and canvas painting, jewelry and bracelet making, flower arranging, build-a-plush, portrait drawing.
- A08 Music: karaoke with authorized audio, playable instruments, rhythm/dance games, songwriting station, record listening, more original/appropriately licensed live music, rotating acts, buskers.
- A09 Puzzles: escape rooms with asymmetric cooperative clues and solo alternatives, riddles, scavenger hunts, jigsaw puzzles, chess and checkers.
- A10 Adventure: geocaching, metal detecting, fossil excavation, zip lines, hedge maze.
- A11 Relaxation: picnics, stargazing, birdwatching, approved duck feeding, reading, campfires, comfortable scenic seating without a mandatory task.
- A12 Seasonal: ice skating, sledding, snowball games, seasonal markets; weather and calendar-aware content without restricting basic park access.

### Authored NPC and encounter candidates (C01–C14)

- C01 Abraham Lincoln: recognizable period outfit, tall hat, unexpected animal-related wisdom; nobody remarks on his identity. Owner requested character.
- C02 Goldfish King: homemade crown, fish scepter, grandiose claims of command over fish; humorous failed attempts and possible secret encounter. Owner requested character.
- C03 Johnny Two-Tone: 1950s greaser with leather jacket, hangs at diner, challenges players to go-kart race. Owner requested greaser archetype; name/story proposed.
- C04 Detective Mallard: duck-related absurd investigations.
- C05 Pigeon Lawyer: represents birds in imaginary legal disputes.
- C06 Time Traveler: claims Ratlaw will be historically significant in 2174.
- C07 Midnight Cowboy: guitar-playing stranger who appears after dark.
- C08 Invisible Man: animated clothes with no visible body.
- C09 Professor Pickles: scientist researching a comically useless phenomenon.
- C10 World's Worst Magician: failed tricks occasionally reveal a clue.
- C11 Goose Cult: whimsical matching goose-costumed group, harmless absurdity.
- C12 Last Pirate: searches the lake with an inaccurate treasure map.
- C13 Park Historian: knows the history of old attractions and abandoned spaces.
- C14 Employee Who Never Left: elusive former employee near closed attractions.
- Expand with ordinary named zookeepers, children, families, tourists, older couples, musicians, artists, maintenance workers, security and other grounded visitors. Use stable encounter IDs, clues, scripts, individual objectives, non-farmable rewards and actual testing; character details beyond owner-specified concepts remain proposals.

### Long-distance date interactions (P01–P12)

- P01 Consent-based handholding, hugs, dances, sitting and synchronized walking; either player can cancel, solo controls unaffected.
- P02 Shared vehicles, side-by-side rides, two-player ride photos, safe boarding/exit, optional driver/passenger roles.
- P03 Gift flowers, clothing, food and souvenirs with accept/decline, atomic inventory transfer and distinct wallets.
- P04 Selfies, group photos, portrait painting, matching bracelets, custom plushes and keepsakes.
- P05 Movie theater with synchronized authorized public-domain/embeddable video, playback controls, popcorn, shared seating and honest provider latency handling.
- P06 Record listening together; authorized music only, no unlicensed streaming.
- P07 Full restaurant experience: choose table, order individually or offer to pay for both, receive food, eat/drink with real props and separate consumption ownership.
- P08 Friendly two-player competitive and co-op mini-games, optional NPC opponents, solo equivalents, clear scores and rematches.
- P09 Tandem activities and cooperative puzzles, e.g. shared paddling and asymmetric escape-room clues.
- P10 Personalized letters, hidden surprises, customizable shared itinerary and quiet conversation spots; do not expose personal content without consent.
- P11 Optional voice chat with mute, push-to-talk and explicit permission; investigate free peer-to-peer infrastructure and privacy before adding; text chat stays available and no recording by default.
- P12 Optional persistent shared date scrapbook: opt-in photos, concert tickets, notes, pressed pennies, receipts, ride photos, achievements, dates and memories. Export/share only by choice. Optional anniversary of first shared visit. Preserve private records and individual ownership.

### Living-world and replayability candidates (R01–R06)

- R01 Dynamic daily events: changing performers, pop-up markets, wandering entertainers, parades and temporary themed events; shared schedule and optional replays.
- R02 Layered secrets: environmental puzzles, odd conversations, concealed doors, sound cues, multi-stage mysteries and rare one-time keepsakes.
- R03 Park-wide culture: recurring running jokes, fictional newspapers, radio announcements, lost-and-found, park history exhibits and evolving character relationships.
- R04 Souvenir ecosystem: district clothing, postcards, pins, plushes, tokens, ticket stubs, custom merchandise; all subject to NPC parity and anti-farming rules.
- R05 Date modes: unstructured free roam by default; optional short/long suggested itineraries, wishlists and daily agenda that can be ignored.
- R06 Functional transport: train/tram routes, shuttle stops, bikes and walking shortcuts; actual vehicle movement, seating, NPC boarding and two-player compatibility.

## D. Tracking and staging

A requirements LW-01 through LW-05 are active owner direction; status is open pending item-level code audit. Proposed entries D/A/C/P/R are a candidate feature backlog, not shipped or individually approved. Existing overlapping features keep their existing tracker status; no status regression inferred. Start with inventory/NPC parity and shared activity foundations alongside existing multiplayer priorities, then progressively build and verify attractions and encounters. Keep DEVELOPMENT_TRACKER.md, WORLD_BIBLE.md, ENCOUNTER_REGISTER.md and ASSET_REGISTER.md aligned as designs are approved and implemented. Record actual browser and two-client evidence, not just code or catalog entries.

## Subsequent owner clarification — seasonal policy and secret narrative

A12 and R01 seasonal content must comply with [NIGHTGLASS_AND_SEASONAL_REGISTER.md](NIGHTGLASS_AND_SEASONAL_REGISTER.md): exclusively Jewish holiday-themed celebrations; neutral winter activities/weather permitted, no Halloween, Christmas, Easter, Valentine's Day or other non-Jewish holiday-themed content. D07 Forgotten Park and R02 layered secrets now also support a mandatory optional dark fictional conspiracy and X-Files-inspired alien investigation. Read SC-01–SC-04 and the proposed Nightglass, Easter egg and Jewish festival catalogs together with this register. These requirements supersede any inconsistent brainstorm suggestions; no features are claimed implemented.

## Owner clarification — connected park growth and vertical circulation (December 11, 2026)

The first major workstream after the 3.13.1 package is the actual park/map redesign. Ratlaw should retain a clear overall visit through the zoo while branching often and reconnecting through loops, cross-links, shortcuts and multiple district entrances/exits. Treat districts as modular route-network sections with connection points for later attractions, so new areas can be inserted and interwoven instead of extending one long dead-end corridor. Make upper and lower routes real: bridges, overlooks and canopy walks above grade; caves or other passages below grade; clear stairs/ramps/lifts and accessible alternate paths between them. The map must distinguish these levels and show their connections. Keep the animal sanctuary as the anchor, fit planned go-karts and more live music into the connected plan, conceal undiscovered secrets, and avoid empty placeholder acreage. This is owner-approved direction; specific district names and placement remain design work, not approved content.

## Subsequent owner clarification — autonomous NPC social simulation

Read [NPC_SOCIAL_SIMULATION.md](NPC_SOCIAL_SIMULATION.md). NS-01–NS-03 extend LW-01–05: all procedural and authored NPCs can converse autonomously with one another, and their stats, inventory, outfits, interests and contextual state influence social and activity decisions. Preserve fixed outfits, full player/NPC item parity and solo/co-op consistency. Proposed detailed design includes meaningful conversation outcomes, relationships, dynamic needs and information networks. Do not confuse documentation with implementation.

## Calendar and hotel expansion reference

[TIME_AND_WEEKLY_CALENDAR.md](TIME_AND_WEEKLY_CALENDAR.md) records owner-approved TC-01–06: repeating simulated days and weeks, rotating venue/keeper/ride schedules, time-specific encounters and physical hotel with time advance. New attractions, transport, staff, restaurants and entertainment must use the shared calendar, with independent solo and coherent co-op. Preserve prior catalogs and existing event functions; names, rate and sample weekly lineup remain tunable proposals.

## Resort transportation and quest expansion

[RESORT_TRANSPORT_AND_QUESTS.md](RESORT_TRANSPORT_AND_QUESTS.md) adds active RX-01–06 and initial proposed TR-01–25, GX-01–25 and QX-001–100 catalogs. Reuse existing arrivals/parking, rides and quests; own-car departure ends active play, scheduled tram and controllable modes connect expanding vertical districts, NPCs actually ride and all future content participates in shared calendar and quest systems. Preserve all prior proposals and features.

## Further owner world expansion

[MEGAREGIONS_AND_COMPANIONS.md](MEGAREGIONS_AND_COMPANIONS.md), [EXPEDITION_PROGRAM.md](EXPEDITION_PROGRAM.md), and [TIME_MACHINE_AND_ERA_LAYERS.md](TIME_MACHINE_AND_ERA_LAYERS.md) record all owner-requested megaregions, actual pet companions, controllable submarine missions and rare time-machine region layers. Additional expedition and era concepts are proposed. Extend NPC/item parity, schedules, regional pets, quests, secrets and actual solo/co-op; no prior feature removal.

## Universal expansion and legacy map

[FEATURE_EXPANSION_CONTRACT.md](FEATURE_EXPANSION_CONTRACT.md) requires existing systems to grow with every major new region/era/attraction. EXF-01–42 covers collections, photo challenges, gifts, outfits, NPCs, schedules, rides, quests, secrets, transport, maps, documents, saves, co-op and other systems. Legacy Version 13 map time-machine destination is additive. Preserve all earlier concepts and original completion/rewards.

## Distributed tenfold expansion

[WORLD_SCALE_EXPANSION.md](WORLD_SCALE_EXPANSION.md), [CATALOG_DEPTH_EXPANSION.md](CATALOG_DEPTH_EXPANSION.md) and [MINIGAMES_AND_DATE_NIGHTS.md](MINIGAMES_AND_DATE_NIGHTS.md) preserve and substantially extend all previous categories. Date activities, Ferris wheels and other rides, games, dining, music, creative activities and photo booths are distributed across compatible venues, not confined to a single district. Existing NPCs can dynamically visit future districts. Follow active A–F systems-first/district-by-district roadmap; individual seeds and counts proposed.


## Subsequent owner clarification — populated districts and contextual NPC dialogue (December 11, 2026)

- LW-06 — Living population in every developed district. As the park expands, each developed public area/attraction package must include an appropriate population of visitors, employees, performers, recurring characters and encounters, supported by reusable identity/profile/spawn/schedule/activity systems. Use geography- and performance-appropriate density rather than an arbitrary global count. Existing and newly added compatible NPCs may use future districts dynamically. Do not leave new regions empty or remove/replace established characters.
- LW-07 — Context-responsive dialogue across all NPCs. Every ambient utterance, player-facing branch, quest conversation, NPC-to-NPC exchange and scheduled/phone communication must respect relevant current activity, personality/voice, time/day, location/setting, relationships/memories, event/weather, quest state and knowledge/secrecy boundaries. Use one reusable context contract with authored fallbacks and safe variation; preserve authored wording/lore and progression outcomes where they fit, and do not force every line to mention every dimension. No contradiction with an NPC's present action or knowledge.

Implementation order: build shared actor/activity/calendar/location/social context and a reusable population/spawn interface in Stage B3 using existing districts; then include fitting NPC populations, schedules and contextual dialogue registrations in every Stage D/E district package. Requirements are owner-approved; exact population counts, line catalog sizes and authored scripts remain to be designed. No runtime implementation is claimed.


## LW-07 implementation checkpoint — 3.15.29 (partial dialogue slice)

A reusable dialogue context resolver is connected to one existing Wildlands leisure visitor’s ordinary conversation. It selects authored lines for wildlife-watching, refreshment or travel based on available activity state, daypart, region and personality, and preserves the existing line as fallback. The requirement still covers every NPC and every channel; broad integration and actual browser/co-op acceptance are not complete. LW-06 remains not implemented: this release adds no district NPC population or spawn system.


## LW-07 implementation checkpoint — 3.15.30 (ambient extension)

The existing repeated-snacking ambient reaction now selects an authored line through the shared context resolver using the observed-snacking state, concerned mood, current park region/setting, speaker personality and daypart. Sixteen variants and the original fallback are covered by smoke tests. This is one ambient trigger, not general ambient or all-channel integration; LW-06 and browser/co-op acceptance remain open.


## LW-07 implementation checkpoint — 3.15.31 (quest dialogue extension)

Quest introduction, active/ready check-in, and reminder/detail lines now pass through the shared context layer. Context includes current actor/channel, quest phase/type, routine or travel state, daypart, region/setting, personality, mood and relationship band. Authored objective instructions and progression choices remain intact, with original-line fallback. This is limited quest-channel coverage; other quest and encounter text, other NPC channels, full district populations, real browser play and two-client acceptance remain open.

## LW-07 implementation checkpoint — 3.15.32 (scheduled keeper presentation)

Contextual dialogue now also frames the five existing scheduled keeper presentations according to speaker identity/role and personality, current event state, park daypart, district and setting. Educational animal facts remain verbatim and unchanged. Focused smoke coverage exercises context selection and safe fallback. This is limited scheduled-dialogue coverage; all-NPC/all-channel implementation, browser/co-op acceptance and LW-06 district populations remain open.

## LW-07 implementation checkpoint — 3.15.33 (keeper encounter dialogue)

The existing keeper animal-care offer and held-animal return request now use context-filtered authored lines based on keeper identity/role/personality, encounter activity phase, park time and place. Original dialogue is a safe fallback and animal handling, completion, reward and persistence outcomes remain unchanged. This is a limited encounter slice; full dialogue coverage, browser/co-op acceptance and LW-06 population work remain open.

## LW-06 implementation checkpoint — 3.15.34 (population eligibility foundation)

`npc-population.js` now registers every existing actor built by the park’s human NPC factory using the actor’s stable identity and unchanged authored home region. Profiles include public role capabilities, connected-public mobility, compatible era access and optional weekly availability. Connected public regions registered in the shared graph later can query already-authored visitor, keeper/staff and performer profiles without actor-definition edits; secret areas remain excluded unless explicitly authorized. Home-region eligibility is checked at registration. This is a population contract, not dynamic visible spawning or travel: no new people, density target, anchor placement, departure/return persistence or shared actor authority is claimed. LW-06 remains partial and district-by-district population remains required.

## LW-06 implementation checkpoint — 3.15.35 (presence lifecycle foundation)

`npc-presence.js` adds stable region-bounded anchors, optional role/capacity constraints, schedule- and access-aware presence reservation, arrival, release and logical transfer over the 3.15.34 population registry. Existing park-built actors register an anchor at their original initial position and are activated through that lifecycle without changing their identity or visible spawn location. Revisioned snapshots reject stale/duplicate/unknown/over-capacity and secret-unauthorized states atomically. Physical routing, visible cross-district transfer, saved location, host authority, crowd policy and new-district population are not implemented; LW-06 remains partial.


## LW-06 startup regression repair candidate — 3.15.36

Owner browser evidence showed the old Wildlands graph bounds excluded existing entrance NPC positions, blocking startup when their anchors registered. The candidate extends the Wildlands graph boundary to include the arrival forecourt and adds a regression assertion; all actors stay at their authored positions. Confirm the game starts in the owner’s browser after deployment before treating the population lifecycle as usable.


## LW-06 / R136 follow-up — 3.15.37 spawn boundary

The owner’s second screenshot found a ride-attendant anchor at `(17.8, 200.4)` beyond Wildlands’ graph maximum z=196 after the 3.15.36 forecourt-only fix. The 3.15.37 graph-only boundary extends to z=208 and includes an exact-anchor presence regression. The physical region and visible NPC stay unchanged. Browser startup is pending owner confirmation; the wider population/spawn lifecycle remains partial.


## LW-07 / R135 follow-up — Ratlaw 3.15.38 ordinary conversations

A reusable deterministic dialogue frame now applies across the existing NPC roster’s ordinary conversation and related local-advice, social-response and quest speech when no authored context-specific line fits. It reflects park daypart, current registered region/visible setting, current activity and a stable speaker personality, and preserves the original authored sentence exactly. Matching authored variants still take precedence. Current coordinates are resolved against the shared world graph for later region registration. Full LW-07 remains open: other ambient remarks, NPC-to-NPC and phone exchanges, current event/weather and memory, secrecy eligibility and broad real-play testing remain. Population density per new district is still a district-package task, not shipped here.
