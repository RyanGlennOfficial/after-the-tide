## Physical garden-rest targets — Ratlaw 3.15.100 (partial)

Each district now exposes up to two visible benches as registered garden-rest targets. NPCs can route to those physical points through the existing leisure planner, and shared groups can select a compatible target with capacity and distinct-route validation. The social contract itself is unchanged.

## Shared garden-rest outings — Ratlaw 3.15.99 (partial)

Visitors whose conversation topic is exploring can now coordinate a quiet rest in a registered garden target. The runtime uses the same flexible schedule eligibility, venue capacity, distinct route assignment, atomic reservations, bounded history and host-authoritative co-op projection as other shared outings. NPC routine dialogue identifies the activity as a garden rest.

This adds one activity lane without claiming arbitrary player invitations, five-plus groups or full activity coverage.

## Four-person trusted outings — Ratlaw 3.15.98 (partial)

A trusted pair may now invite up to two additional visitors when each candidate is topic-compatible, nearby, schedule-eligible and familiar enough with every current member and every other invitee. Groups remain within one district and one compatible venue. The route solver assigns distinct walkable arrival points, and reservation commits remain all-or-nothing. The social snapshot carries the bounded four-person projection to guests.

Five-plus groups, arbitrary group conversations, player invitations and guest-authoritative mutation remain open.

## Mirrored group-outing diagnostics — Ratlaw 3.15.97 (partial)

The NPC inspector now reports either the host-owned active outing or the guest's read-only network projection. Guest output labels the projection explicitly and preserves activity, venue, phase and group size. This corrects observability without changing simulation authority or movement.

## Co-op group-outing projection — Ratlaw 3.15.96 (partial)

The host now publishes a bounded projection for active three-person outings through the existing social snapshot. Each projection contains stable participant IDs, district, supported activity, venue, phase and current positions. Revision ordering, participant uniqueness, activity validation and overlap rejection protect the guest from malformed or stale data. The guest records the projection as read-only metadata while the activity snapshot continues to own movement and reservations.

This does not give the guest planning authority or local relationship writes, and it is not yet two-client browser acceptance.

## Safe group-plan persistence — Ratlaw 3.15.95 (partial)

Before a three-person outing begins moving, its stable participants, activity, venue and simulated minute are written as a planned intent. If the local save is later loaded, the history registry converts that unresolved plan to reloaded-abandoned. The runtime does not restore routes, reservation holds or active movement. A normal completion or interruption removes the planned intent and records the resulting outcome.

This is durable intent reconciliation, not active-plan restoration. Larger groups, player invitations, guest-authoritative state and two-client acceptance remain open.

## Group-outing history — Ratlaw 3.15.94 (partial)

Three-person group outings now leave a bounded local history record whether they complete or are interrupted. The record stores stable participant IDs, activity, venue, simulated minute and outcome, and survives through the existing local save envelope. Replay attempts are ignored. Active routes, reservations and in-flight movement are deliberately not restored, so loading cannot create stale venue claims or duplicate NPC movement.

This improves social observability and persistence without claiming durable active plans, larger groups, player invitations, guest-authoritative state or two-client acceptance.

## Bounded NPC group outings — Ratlaw 3.15.93 (partial)

A completed conversation between two visitors may produce a small group invitation. The third visitor must be nearby, eligible for the same flexible schedule window, interested in the conversation topic and already familiar enough with both hosts. The runtime caps the group at three, keeps the outing inside one district, requires a compatible venue with capacity for everyone and assigns distinct walkable arrival points. Reservations are all-or-nothing; if travel, scheduling or capacity validation fails, no group outing starts. A completed outing increments shared-activity memory for each pair.

This advances the group-planning lane without claiming larger parties, arbitrary group conversation, player invitations, guest-authoritative co-op state or two-client acceptance.

## NPC keepsake exchange slice — Ratlaw 3.15.92 (partial)

After a relationship has enough familiarity and trust, a completed topic-matched conversation may offer one small public keepsake. The source inventory is role/activity-shaped and bounded; the destination must not already own the item. Commit is atomic and replay-safe, and no player inventory, wallet, quest reward or secret item is touched. Gift count and last item remain in the sparse relationship record, while the item ledger is included in the local save and diagnostics. This advances the item/possessions lane without claiming full NPC item parity, needs, player gifting, or two-client acceptance.

## Public place knowledge — 3.15.91

An NPC can notice a registered public activity stop within 4.5 metres when the intervening walkable space is clear. Direct observations supersede secondhand memories. Each NPC retains up to eight places, with a 14-park-day lifetime and a maximum of 512 remembered actors.

During wildlife, photography and refreshment conversations, a participant can mention one relevant place the other does not know. The listener learns it only when the exchange completes. Information stops after three hops. A player can ask about a known place and receive its name and an approximate direction and distance. Co-op guests receive public advice from the host. Secret and private venues are excluded.

## Shared social state in co-op — 3.15.90

The host runs eligible conversations and shared outings in both players' districts. A bounded, revisioned snapshot carries conversation participants, their positions and nearby speech. Existing activity snapshots carry shared outing targets, poses and reservations. Guests interpolate host positions and display the corresponding activity props. Nearby guest dialogue interrupts the host's social activity, and the NPC faces the guest.

Quest-bearing actors are excluded from shared social behavior while connected. Relationship records remain in the host's save. Other NPC behavior and full two-client acceptance remain open.

## Shared guest outings — 3.15.89

Some completed conversations lead to a real local wildlife visit or refreshment break. The planner checks each guest's flexible schedule and venue compatibility, finds distinct walkable positions, and reserves a common activity window. Both guests must arrive before starting. A duty, player dialogue, lost booking, unavailable target or timeout cancels the outing and releases the reservations.

Completed outings update the pair's relationship record and can influence later greetings. DEVMENU exposes the current outing and shared activity history. Cross-district plans, other activity types, group outings and co-op synchronization remain open.

## Conversation topics and relationship memory — 3.15.88

The local conversation loop selects topics using both NPCs’ interests, existing activity preferences, district themes and recent meetings. Completed exchanges update familiarity, affinity, trust and rivalry. Later meetings can acknowledge familiarity and avoid recent topics. Authored interests and important relationships can be supplied by actor data. The local save retains a bounded graph of up to 512 pairs. Casual pairs with fewer than three meetings expire after seven park days.

Scheduled staff may join outside their commitments and completed quest characters may join when free. Active requests, duties, player dialogue and changes to the active district take priority. DEVMENU displays social profiles and relationships. Co-op synchronization, shared activities, item exchanges, knowledge propagation and broader authored dialogue remain open.

## Bounded ambient guest conversations — Ratlaw 3.15.87 (partial)

The social simulation now pairs eligible guests within the same active district and walking-distance range. One conversation runs at a time; four short alternating lines use shared personality/daypart/setting framing, actors face and gesture to each other, and both resume normal behavior after completion or interruption. The nearby player or followed observer can overhear the active speaker. Busy actors and network-controlled actors are excluded. Activity history is session-local; persistent relationships, social propagation, co-op replication and dialogue breadth remain open.

## Scheduled Keeper care rounds — Ratlaw 3.15.86 (partial)

Static non-handler Keepers now receive a safe, district-local patrol when three or more nearby points pass the existing walkability check. A shared flexible schedule supplies `work.animal-care`, and active presentation assignments stop travel in both local and offscreen simulation. Current scheduled route activity is available to dialogue context. This creates visible movement for a previously stationary role while preserving handlers and incomplete-content fallbacks; it does not add Keeper-to-Keeper social behavior or complete daily lives.

## Routine target selection from schedule intent — 3.15.85 (partial)

Generic non-profile routines now choose among local destinations matching the current scheduled activity when any are registered. Otherwise they retain their existing route-target fallback. The Groundskeeper routine now labels its destinations with the scheduled groundskeeping capability, making the hard shift select work locations instead of visitor leisure target IDs. Future role/district builders can opt in by registering matching activity IDs on their targets. This does not add social behavior or missing activities.

## Hard-shift gating for generic routine routes — 3.15.84 (partial)

Generic routine movement now resolves hard schedule availability in both loaded and coarse offscreen updates. Groundskeeper route movement pauses out of shift without discarding its current destination and resumes at the next eligible window. The patrol cache includes schedule and handler revisions; profile-based flexible visitor travel is unaffected. The generic work action can finish before the next schedule check. This is routine scheduling behavior, not complete social simulation or roster coverage.

## Waiting routine plans react to schedule and activity revisions — 3.15.82 (partial)

Planner-backed visitor wait states now use the current park-hour window together with schedule, runnable-capability and activity-target registry revisions. Shared template edits, handlers becoming runnable and local target additions/removals can therefore change the next waiting plan without actor-specific code. A current travel/work action finishes normally; completion clears its reservation before the next planning attempt. This is live replanning for one existing routine family, not mid-action interruption, complete schedule execution, social behavior or full NPC-life coverage.

## Dialogue context for active Keeper talks and music sets — 3.15.67 (partial)

Conversation framing now identifies whether an assigned Keeper is leading an animal presentation or a Lantern Stage musician is playing a set, but only while the corresponding park event is actively running. Event completion naturally returns the speaker to the underlying routine/route/idle context. Other ambient, NPC-to-NPC, phone and broader scheduled dialogue channels remain incomplete.

## Scheduled presentation activity history — 3.15.66 (partial)

Keeper and Lantern Stage NPCs now record start, completion and interruption of their assigned event activity in the existing bounded session history. The inspector and privacy-limited diagnostic export expose current presentation state. History remains local and ephemeral; it does not implement saved NPC memory, social propagation or complete schedules.

## Event-derived Keeper schedule commitments — 3.15.65 (partial)

The five existing Keeper encounter presentations and three exhibit talks now appear in each assigned Keeper's weekly schedule projection. A reusable post-build adapter reads the same event definitions and converts event duration to park-clock minutes, including weekly day variants. The existing event scheduler still executes presentations. This does not provide care rounds, social plans, breaks, meals, departures, or complete character lives.

## Weekly schedule diagnostics — Ratlaw 3.15.64 (partial)

The selected-actor inspector now exposes the full current-week schedule projection. Its coverage summary clarifies that registration presence is not equivalent to a complete daily life; dialogue and social behavior coverage are unchanged.

## Live schedule eligibility updates — Ratlaw 3.15.63 (partial)

The base-patrol schedule cache now follows the revisions of both schedule intent and activity-handler availability. A same-minute template change or newly enabled handler is reflected at the next update while ordinary frames avoid repeated schedule inspection. This is runtime plumbing only; NPC social coverage is unchanged.

## Existing guide routes follow role schedules — Ratlaw 3.15.62 (partial)

The shared role template now gates existing uncommitted Park guide route patrols during an 8:00 AM–5:00 PM shift, including coarse offscreen movement. The guide pauses in place after the shift and resumes the retained route at its next active window; quest and event audience routing is preserved. Other staff schedules and complete NPC lives remain open.

## Schedule coverage by actor role — Ratlaw 3.15.61 (partial)

The NPC schedule audit now aggregates actor-level coverage by role and the DEVMENU surfaces the largest gaps. This keeps missing coverage visible as district and character populations grow. It is an authoring aid and does not claim every role has a schedule.

## NPC-role schedule template matching — Ratlaw 3.15.60 (partial)

Shared templates may match either stable schedule-role IDs or an NPC's existing role label. This removes the need for schedule-specific assignment code in each district builder for already-mapped roles. The live routine gate and inspector resolve the same template; unregistered roles still remain visibly unscheduled. This is schedule assignment automation only and does not satisfy full schedule coverage or NPC life simulation.

## Shared routine schedules — Ratlaw 3.15.59 (partial)

Role templates now gate the existing Visitor leisure and Groundskeeper sweep/inspection routines. Visitors inherit a flexible daily activity window; Groundskeepers inherit a daily maintenance shift. The schedule registry is now connected to multiple actual routine families, but no autonomous NPC-to-NPC social behavior or full schedule coverage is claimed.

## Shared Visitor schedule execution — Ratlaw 3.15.58 (partial)

The shared weekly schedule service now affects one runtime path: regular Visitor actors inherit a flexible daily local-leisure window, and their existing activity planner runs only during that window. Role matching supplies the same template to existing and later-created Visitors; unique actor schedules can still override it. This does not implement social conversations, staff/performer schedules, arrivals/departures or cross-region routes.

# NPC Social Simulation — Ratlaw

Owner direction, December 10, 2026 (local date). Read with GAME_DESIGN.md, CURRENT_OWNER_PRIORITIES.md, DEVELOPMENT_TRACKER.md, LIVING_WORLD_EXPANSION.md, WORLD_BIBLE.md, ENCOUNTER_REGISTER.md and NIGHTGLASS_AND_SEASONAL_REGISTER.md. No implementation is claimed.

## Active owner direction
- NS-01 Autonomous NPC-to-NPC conversations: unique/handcrafted and non-unique/procedural NPCs alike can initiate, sustain and finish conversations with one another without a player triggering them. Support generic↔generic, generic↔authored and authored↔authored pairings, and staff where context allows. Both can initiate, respond, decline or leave. NPCs retain stable authored identities and intentional outfits; generic NPCs generate diverse compatible outfits and items.
- NS-02 Integrated character attributes: every NPC has a structured profile with personality stats, interests, possessions, outfit, social context and current state that materially influence interaction and activity choice. NPCs actually use compatible player items and react to each other's items, activities and clothing. Stats affect tendencies, not deterministic caricatures. Unique characters have authored values; generic profiles use seeded, varied generation. Preserve LW-01–05.
- NS-03 Living social behavior: NPCs visibly converse, notice other people, choose activities, respond to changing circumstances and behave independently of the player. Build on existing player/NPC dialogue, routines, relationships and information-network requirements; avoid replacing working interactions. Use the same reusable social simulation for ordinary and special characters. Preserve single-player and coherent two-player shared world.

## Proposed detailed design (tunable, not individually owner-approved)
### Character profile
- Stable identity, authored/procedural type, age-appropriate avatar, occupation/role, signature outfit or procedurally selected compatible wardrobe, possessions/equipped items, budget, preferred attractions, favorite animals/food/music, conversational topics, skills, fears, schedule, group membership and existing quest role.
- Illustrative 0–100 traits: sociability, confidence, kindness, curiosity, reasoning/knowledge, humor, patience, courage, competitiveness, superstitiousness, generosity, emotional sensitivity. Keep knowledge domain-specific where useful; avoid linking intelligence, morality or personality to ethnicity, gender, body type, religion or appearance.
- Changing needs/moods: hunger, thirst, energy, boredom, happiness, fear, curiosity, loneliness, irritation, excitement, available money. Decay and restore through ordinary actions; bounded, no disruptive runaway feedback. NPC wants snacks -> chooses shop -> queues -> purchases -> holds/eats item -> resumes activity. Use real items, animation and budget where applicable; no player wallet effects.
- Example Johnny Two-Tone (provisional): sociability 85, confidence 92, kindness 68, curiosity 55, knowledge 65, humor 80, patience 30, courage 85, competitiveness 96, superstitiousness 40, generosity 72, sensitivity 45. Favorite activities racing/dancing/bowling/jukebox; music rockabilly/doo-wop; comb, leather jacket, sunglasses, arcade tokens and root beer; mechanic; challenges guests to races. Values are illustrative, not canon.

### Conversation engine
- Topic selection based on location, current events, visible outfit/held item, interests, knowledge, relationship, mood, goals, recent memories, secrets and role. Use contextual authored dialogue templates/branch graphs, appropriate procedural variations, speaker-specific voice/style, follow-ups, interruptions, questions, gestures, expressions, turn taking, and believable exits. Include conversations between groups of 3+ eventually. No requirement for paid LLM or runtime generative AI; prefer performant local deterministic architecture and original dialogue.
- Example: two visitors both carry otter plushies and compare souvenirs; guest wearing race jacket talks to greaser about go-karts; camera user asks another visitor about a photograph; child asks keeper about an animal; two detectives debate a clue; Goldfish King meets skeptical detective and offers dubious intel; park employee discusses a delayed show with musician. An outfit may signal interests, but never assume personality from clothing alone.
- Dialogue outcomes can change mood, topic knowledge, affinity, trust, shared plans, item gifting/trading (within NPC simulation), invite activities, recommend places, develop friendships or friendly rivalries, or end politely. Add apologies and reconciliations, avoid permanent punishment or unbounded hostility.
- NPCs acknowledge or invite a nearby player only contextually. Players may quietly overhear, wait for a natural pause, join when appropriate, ask follow-up, or simply leave. Subtitle/interaction options, local spatial audio if available, accessible text, distinct speakers, no overhead dialogue clutter or automatic forced dialogue; protect private player conversations. Prevent NPC conversations from blocking quest access or trapping player controls.
- Conversation events may start side activities: two NPCs agree to race, play chess, buy lunch, watch wildlife, ride Ferris wheel, go to a show, exchange items or walk together. Implement action commitments with actual pathing, queue, timeout and fallback; don't just describe activity that never happens. Handle conflicting requests, staff duties, quest escorts, unavailable items and closed venues.

### Relationships, information and memory
- Per-pair relationship values such as familiarity, affinity, trust and rivalry; authored baseline for named characters, generated family/friend groups, bounded memory of significant interactions (topics, promises, gifts, shared activity, witnessed event). Avoid O(N²) persistent matrices; sparse relationship edges, capped records, stable IDs, expiry for routine visitor chatter, durable authored/important state. Preserve existing player-NPC relationship data; separate player-specific memory from shared NPC relationships.
- NPCs acquire facts through actual observation or conversation, not omniscient access. Track fact/provenance, timestamp, confidence, who may disclose, spoiler flags and authored truth. Rumors can be mistaken or humorous but clearly fictional; do not leak Nightglass secrets prematurely. Information can spread through conversations, with limited reach and decay; reliable clues have alternate discoverable routes and do not depend on random chatter.
- Special examples: greaser and midnight cowboy become friendly rivals; two ordinary visitors bond over birdwatching; a keeper corrects an animal misconception; two investigators compare evidence; NPCs remember seeing the player win a game (only if actually witnessed). NPC groups reunite and pursue activities without a player.
- Avoid repeating same conversation in earshot; cooldown per topic/pair, variation and recent-memory guard. Some conversations are mundane and never yield a quest or reward. Rare authored conversations can unlock a clue, hidden event or one-time keepsake when eligibility is satisfied; do not expose undiscovered map markers or farm rewards.

### Runtime/co-op architecture and acceptance
- Shared item registry from LW-01; profile registry, needs/mood state, activity planner, social interaction scheduler, bounded memory graph, knowledge tokens and dialogue templates. Event-driven candidate choice from spatial neighborhoods, weighted scores and seeded randomness. Idle/approach/reserve/face/converse/resolve/exit states; release reservations on cancellation, path failure, urgent duty or disconnect. Budget near-player conversations and simulations; simulate distant guests in simplified steps, no expensive all-pairs checks. No arbitrary population target until profiled.
- Shared room authority or validated deterministic events for NPC state, speaker/turn, equipment, mood and visible outcomes; both clients see coherent interactions and actual movement. Personal quest progress, private player dialogue and inventories stay isolated. Graceful host/disconnect/reconnect and single-player offline fallback; no privileged credentials, mandatory fees or account requirements.
- Incremental acceptance: (1) two ordinary NPCs autonomously hold contextual conversation and resume routines; (2) all three pairing types plus both initiator directions; (3) changing actual items/outfits/traits/mood changes topic and choices; (4) conversation leads to an actual shared NPC activity with appropriate props; (5) relationship and information persist as intended and avoid repetition/spoilers; (6) players can overhear/join or ignore; quest remains accessible; (7) real-browser performance/pathing/animation/accessibility checks with populated district; (8) two actual clients see matching speakers, topic, state and outcome, and reconnect correctly; (9) preserve existing saves, player interactions, attraction functionality and solo play. Unit/simulation checks are not real-browser acceptance.
- Stage after reusable NPC item/profile foundations; integrate the existing personality, memory and NPC information-network sections rather than inventing parallel incompatible systems. Record evidence/status for each NS requirement and promote proposed detailed features as owner approves. Continue adding NPC archetypes, topics, animation sets and encounter variety over time.

## Recurring schedules and staff/guest shifts

Integrate [TIME_AND_WEEKLY_CALENDAR.md](TIME_AND_WEEKLY_CALENDAR.md) with character profiles, needs, actor reservations and social activity planning. NPCs arrive, work, attend activities, take breaks, leave/rest and return by weekday/time; authored shifts, performer rotation, off-duty outfits where intentionally designed, quest handoffs and coherent shared room state. Preserve stable identities and active quests across midnight and hotel skip; no duplicate actor instances, impossible double bookings or reset of durable relationships.

## Mandatory persistent lives and departures

[NPC_PERSISTENT_LIVES.md](NPC_PERSISTENT_LIVES.md) defines PL-01–07. Every regular NPC has actual daily/weekly actions, off-duty leisure, meals, sleep and presence windows; ordinary arrivals and departures via parking/cars; rare event-only exception with special authored entry/exit, including helicopter and cartoon pit return. Social plans, wardrobe, items, relationships and memories influence actual activity choices and persist across departures. No duplicate actors or forced visible teleporting.

## Graphical smartphone and NPC communication

[PHONE_ROOMS_AND_VR.md](PHONE_ROOMS_AND_VR.md) adds schedule/relationship-driven fictional NPC contacts, calls/texts, invitations and actual consequences; NPCs use phones or period-appropriate alternatives, with private player ownership, opt-in contact, quiet mode, no real-world calls and no spam. Use shared action/identity/event services; [DEVELOPMENT_ROADMAP.md](DEVELOPMENT_ROADMAP.md) establishes dependencies before content expansion.

## Dynamic cross-district routing (CE-SYS-02)

[CATALOG_DEPTH_EXPANSION.md](CATALOG_DEPTH_EXPANSION.md) mandates a shared venue/activity capability registry and route graph. Existing and future regular NPCs may book compatible stages, eat, shop, play, socialize and travel in districts constructed after their original identity definition. Match skills, preferences, hours, equipment, reservations and actual travel buffers; retain authored lore, privacy, secret and era access constraints. Test an earlier musician booking, reaching and performing at a newly registered venue and returning to hotel, with two real clients. No hardcoded home-district confinement.


## Implementation checkpoint — 3.15.22

A first runtime capability-registry slice now registers the existing Lantern Stage by stable venue ID, region, live-music capability, instrument requirement and weekday hours. Existing trio actors are matched against that registration through their stable NPC identities. A focused synthetic-region test confirms the same actor profile can match a compatible connected venue added after the actor was authored. Route eligibility is returned from the shared world graph; physical travel, reservations, schedule replanning, social life simulation and cross-district performance behavior are still open. This checkpoint records partial implementation evidence only; it does not reduce CE-SYS-02 or any later acceptance criteria.

## 3.15.27 reservation lifecycle extension

The existing local leisure routine now reserves capacity before travel, calculates a bounded travel estimate from route distance and speed, leaves an arrival buffer, checks venue hours at the planned start, and tracks completion/cancellation/expiry. A revisioned snapshot contract is available for future shared-world transport, but network serialization and guest actor following remain open; this does not claim multiplayer social or actor-state acceptance.

## 3.15.26 bounded existing-routine adapter

One pre-existing visitor routine now queries the shared planner on an hourly boundary and executes only registered local wildlife-viewing or refreshment targets using existing route movement and props. A generic profile retains unbuilt interests as dormant; an empty choice waits safely and path/target retries are capped. This is not social activity, NPC-to-NPC interaction, network-authoritative shared state, persistence, or cross-district travel; those acceptance requirements remain.

## Future-compatible preferences and safe empty registries

[FORWARD_COMPATIBLE_CONTENT.md](FORWARD_COMPATIBLE_CONTENT.md) extends CE-SYS-02 and the 3.15.22 venue registry. Authored NPC profiles may prefer declared future activities before venues exist, with weekday/weekend/time weighting. Filter actual executable options first, normalize positive category weights, then select suitable venue; zero options safely fall back without infinite retries. New venues activate existing preferences automatically, no actor edits, no independent per-frame/co-op random selection. Existing preferences and commitments preserved; no new runtime feature claimed.


## Implementation checkpoint — 3.15.23

The venue registry distinguishes declared future activity capabilities from runnable handlers. The existing Lantern Stage requires a registered live-music handler and stage asset tag; missing handlers/assets and inaccessible or closed venues are not returned as executable matches. Synthetic Eddie preference data can reference planned bowling and mini-golf with no runtime venue, while the real current musician profile continues to match the existing stage. Weighted choice, safe fallback, reservation/travel, runtime Eddie behavior, cross-district movement and two-client actor state remain open. This checkpoint is partial FC-01 evidence; it does not reduce the full social, schedule or multiplayer acceptance requirements.


## Related runtime checkpoint — 3.15.28

A single existing Wildlands visitor with a flexible activity profile now provides an initial shared-actor-state slice: the host publishes its activity target, reservation and pose through the shared-world channel, while guests pause their local planner and follow the host pose. This does not implement social conversation, speaker reservation, item parity, shared NPC memory, relationship authority, full schedules, or NPC-to-NPC co-op activities described above. Those requirements and all acceptance steps remain in force; actual browser and two-client verification are outstanding.


## Additional owner-approved requirements — NS-04 and NS-05 (December 11, 2026)

- NS-04 — Context-responsive dialogue for every NPC. All dialogue channels must select or adapt lines using the relevant live context: speaker identity and personality/voice; current activity, task and role; precise shared time and day; physical region, venue and nearby setting; current event and weather; relationships, mood and recent memory; quest/progression state; and what the NPC has actually observed or is allowed to disclose. Apply this to ambient speech, player dialogue and branches, quest/encounter dialogue, autonomous NPC conversations, scheduled performance/meeting interactions, and fictional calls/texts. The context layer should reject contradictions and ineligible/spoiler lines, favor fitting authored material, and safely fall back when a context-specific line is absent. A line need not explicitly mention every dimension, but must reflect the applicable context. Preserve authored voices, existing dialogue choices, lore and gameplay outcomes; no paid/runtime generative AI is required.
- NS-05 — Appropriate NPC population throughout the expanding park. Every developed public district and attraction area receives fitting visitors, staff, performers, recurring cast and encounters as appropriate to its geography and content. Reuse profile, identity, spawn/population, schedule, venue-capability, activity and route systems; previously authored NPCs can visit/work/perform in later districts. Keep population lively without an arbitrary fixed count or unbounded performance cost; preserve all established identities, special wardrobes, secrecy/access rules, solo play and shared-world authority.

### NS-04/05 dependency and acceptance

Stage B3 establishes reusable context data/resolution and spawn/population contracts using existing park NPCs. Stage D/E district packages author or register populations and dialogue coverage alongside actual venues and schedules. Test one NPC in contrasting activity/time/location/relationship/quest contexts, including an unavailable venue and a secret the NPC has not learned; verify personality/voice and safe fallback with no contradictory or spoiler line. Exercise all dialogue channels listed above. Verify an existing authored NPC appears and functions in a newly added district without changing its original identity definition. Test population coverage/performance in each developed region, save compatibility, single-player and two real co-op clients. These owner requirements expand, and do not replace, NS-01–03 or any earlier NPC dialogue, relationship, schedule, multiplayer, catalog or district requirement. No runtime acceptance is claimed.


## NS-04 implementation checkpoint — 3.15.29 (partial)

`npc-dialogue-context.js` provides a bounded deterministic authored-line resolver that checks actor identity, line position and available activity/state, daypart, region/setting, personality, mood, relationship band and quest context. No matching line returns the original authored fallback. One existing Wildlands visitor uses activity-, time- and personality-aware variants for its three routine conversation lines while travelling, observing wildlife or taking a refreshment break. Other NPCs and all other dialogue channels, including ambient, quest, encounter, NPC-to-NPC, scheduled and fictional phone dialogue, remain outstanding. This does not satisfy NS-04 acceptance; in-world and two-client behavior remain untested. NS-05 population scope is unchanged and no NPC population code is added.


## NS-04 implementation checkpoint — 3.15.30 (ambient extension)

The existing repeated-snacking ambient comment now uses the shared resolver. Authored variants respect the observation trigger, speaker personality, daypart and current region/setting, with the original line as safe fallback. This extends only one ambient case across visitors; all broader ambient, quest/encounter, social, autonomous, scheduled and phone coverage remains open. No population runtime or browser/two-client acceptance is claimed.


## NS-04 implementation checkpoint — 3.15.31 (quest dialogue extension)

The shared resolver now covers quest introductions, active/ready check-ins and reminder/detail replies. Candidate eligibility uses the dedicated quest channel, phase, speaker personality, daypart, district and supported activity state; the NPC context builder also supplies stable identity/role, setting/venue, mood, affinity and quest type for future use. Quest objective text, choice labels, rewards and progression outcomes remain unchanged. Fallback preserves original authored text if no contextual candidate applies. This remains partial coverage: encounter branches and other quest lines/channels still need integration, and WebGL/two-client behavior is untested.

## NS-04 implementation checkpoint — 3.15.32 (scheduled presentation dialogue)

The five existing keeper presentations now prepend a short authored introduction resolved from the same NPC context service. It uses the keeper’s stable identity and role, personality, current calendar daypart, presentation event/state, current district and setting. Original animal facts and all encounter timing/interactions remain unchanged. Focused tests cover voice, time, event state, place and fallback; real browser and two-client acceptance remain open. This is one scheduled channel slice; all-NPC/all-channel dialogue and NS-05 population work remain incomplete.

## NS-04 implementation checkpoint — 3.15.33 (keeper care encounters)

The five current ambassador keeper interactions now resolve hold offers and held-animal return requests by stable actor/encounter, speaker role and personality, interaction phase, park daypart and district/setting. Original lines remain safe fallback and all existing hold, return, reward and save behavior is preserved. Focused and repository smoke checks pass; WebGL, persistent-save and two-client acceptance remain open. Broader dialogue-channel coverage and NS-05 district population remain incomplete.

## NS-05 implementation checkpoint — 3.15.34 (population eligibility contract)

Every existing park-built NPC now registers a stable population profile with kind, home region, public roles, connected-public mobility, era boundaries and optional weekday/time availability. A newly registered connected public region can query earlier actors by role without rewriting their identity, while secret locations stay filtered unless granted explicitly. Candidate queries allow current instances to be excluded and remain deterministic. This establishes part of the B3 spawn/population interface only: no visible spawning, actual cross-region route travel, persistent schedule, crowd budget policy or two-client authority is implemented. NS-05 acceptance remains open.

## NS-05 implementation checkpoint — 3.15.35 bounded presence lifecycle

`npc-presence.js` now provides region-bound anchors, role filters, capacity, reserve/arrive/release, eligibility-checked logical transfer and revisioned presence snapshots. Existing NPC creation records every built actor at a stable home anchor using the existing initial position; stable identity and profile are preserved. The service rejects duplicate actor presence, full-anchor placement, schedule/route/era violations and unauthorized secret access. It does not yet integrate transfer with visual pathing, durable current location, NPC social activity, density selection or the host multiplayer snapshot channel. NS-05 district coverage and real-browser/two-client acceptance remain outstanding.


## 3.15.36 candidate — NPC spawn bounds startup repair

The existing arrival NPCs occupy the real entrance forecourt in front of the Wildlands’ former graph bounds. The owner supplied browser evidence that anchor validation then prevented startup. The candidate includes that forecourt in Wildlands bounds without moving characters; verify startup after deployment.


## 3.15.37 — Existing ride-attendant spawn included in Wildlands

The follow-up to the owner-reported 3.15.36 failure adds the existing ride-attendant home anchor `(17.8, 200.4)` to the Wildlands graph-only extent (maximum z=208). This prevents bounded NPC registration from rejecting the character while keeping its current location, role, identity, visuals and save unchanged. Exact-anchor smoke coverage is added; owner-browser startup remains unverified.


## 3.15.38 — Ordinary conversation framing for all current NPCs

The shared talk panel now adds a voice-sensitive contextual lead for lines without an applicable authored contextual variant. It uses the actor’s present graph region, local public setting, current park daypart, activity state and stable personality. The exact authored speech remains at the end of the utterance; matching character-specific dialogue retains priority. Social replies, local guidance and quest speech in the same panel use this layer too. This does not yet resolve every NPC-to-NPC, ambient, phone, event/weather/memory or hidden-knowledge conversation. Existing dialogue is covered through the shared panel rather than mass replacement or rewriting of character lines.


## NS-04 implementation checkpoint — 3.15.39 safe activity framing

Ordinary NPC conversation now obtains activity wording from the reusable `npc-dialogue-activity.js` helper. It distinguishes known work tasks and registered venue names, uses safe fallbacks for incomplete routine data, and keeps travel wording generic so unknown or secret destinations are not exposed. The change fixes an undefined venue-name reference reachable while speaking to an NPC during a work routine. No authored line, dialogue branch, reward, or persistent record changes. This remains a narrow robustness slice and does not complete NS-04; phone, autonomous NPC-to-NPC, broad ambient, weather/event/memory and knowledge eligibility remain open, as does live two-client acceptance.
