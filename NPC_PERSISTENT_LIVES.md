## Physical garden-rest targets — Ratlaw 3.15.100

Garden-rest history and safe reload behavior now refer to stable per-bench venue IDs when groups use the activity. The visible bench geometry is rebuilt with the world; active movement remains transient.

## Shared garden-rest outings — Ratlaw 3.15.99

Quiet garden-rest outings now use registered routine targets and participate in the existing bounded group history and safe reload reconciliation. The activity remains transient in motion and host-authoritative in co-op, like other shared outings. Larger activity coverage and player-led outings remain open.

## Four-person trusted outings — Ratlaw 3.15.98

The persistent group-outing history and safe plan reconciliation now support three- or four-person groups. Stable participant lists, outcomes and reload safety remain bounded. Larger social circles, active-plan restoration, departures and general co-op persistence remain open.

## Mirrored group-outing diagnostics — Ratlaw 3.15.97

A guest's NPC inspector now shows when a group outing is being mirrored from the host, rather than incorrectly reporting no active outing. This is diagnostic state only and does not persist or mutate guest-owned social life.

## Co-op group-outing projection — Ratlaw 3.15.96

During a shared visit, guests can receive a bounded read-only description of active three-person outings from the host. The host remains authoritative for routes, reservations, phase changes and social memory. This is network projection, not persistent co-op state; active plans still reconcile safely through the local save rules.

## Safe group-plan persistence — Ratlaw 3.15.95

A planned three-NPC outing is saved before travel begins. If the session ends before resolution, reload marks the plan reloaded-abandoned instead of moving NPCs or reclaiming a venue reservation. Completed and interrupted outings retain their final history. Full active-plan restoration, larger social circles, departures and general co-op persistence remain open.

## Group-outing history — Ratlaw 3.15.94

Completed and interrupted three-NPC outings now leave a bounded local record that is restored with the player's save and shown in the NPC inspector. Active travel and reservations are discarded on reload and must be planned again by the living-world runtime. Larger social circles, departures, full possessions and general co-op persistence remain open.

## Bounded NPC group outings — Ratlaw 3.15.93

Two familiar visitors can sometimes invite a third familiar visitor to a nearby wildlife or refreshment stop. The invitation is bounded to three NPCs, one district, one compatible venue and one flexible schedule window; each participant receives a distinct route and reservation. Completion strengthens each pair's shared-activity memory. Active outings remain runtime state and are not yet serialized as durable cross-session plans. Larger social circles, departures, full possessions and general co-op persistence remain open.

## NPC keepsake exchanges — Ratlaw 3.15.92

Trusted NPCs may pass a small public keepsake during a completed social conversation. The transfer uses bounded local state and does not create a player reward, duplicate a quest item or alter the player's bag. Full daily-life execution, complete possessions, departures and general co-op persistence remain open.

## Public place knowledge — 3.15.91

NPCs retain up to eight public place memories each for 14 park days. Direct observations take priority over secondhand information. A completed relevant conversation can pass a place up to three hops. The host provides the talking NPC's public advice in co-op. Broader knowledge and full shared persistence remain open.

## Shared NPC social behavior — 3.15.90

The host owns conversations, shared outing reservations and relationship updates during a private visit. The guest receives visual conversation and activity state and can interrupt an interaction by talking to a nearby NPC. Quest-bearing actors are excluded from shared social behavior while connected. Relationship memory remains in the host's local save. Full NPC lives and general co-op persistence remain open.

## Shared guest outings — 3.15.89

Eligible visitors can act on a conversation by walking to a nearby wildlife viewing point or refreshment stop. Their routes and reservations are coordinated, and they begin together after arrival. Completed outings update local relationship memory. Interrupted plans release both reservations and return the guests to their routines. Cross-district travel and full daily-life coverage remain open.

## NPC conversation memory — 3.15.88

Completed conversations now create or update a bounded relationship between the two stable NPC identities. Local saves retain familiarity, affinity, trust, rivalry and recent topics. Casual pairs expire after seven park days, while important and established pairs receive retention priority. Off-duty scheduled staff and completed quest characters may participate. This covers conversation continuity only. Full daily lives, shared plans and network synchronization remain open.

## Ambient NPC-to-NPC conversation — Ratlaw 3.15.87 (partial)

Guests who are free of jobs, presentations, active routines and player dialogue can stop near another guest in an active district, exchange a brief personality/context-aware conversation, then resume. The local player or followed observer can overhear it. Start/end/interruption records use existing bounded session history only. No lasting relationship effects, memory across sessions, broad social scheduling or network replication are implemented.

## Keeper care-round routes — Ratlaw 3.15.86 (partial)

Keeper-role actors now inherit a shared daytime care-round schedule. Static Keepers can walk a short local loop assembled only from validated points within their existing district. The schedule remains flexible around assigned animal presentations; those presenters are held at their assigned point, and ambassador handlers remain stationed. The shared activity appears in route-based dialogue context. This is one reusable duty window, not detailed care work, sleep/meals/arrival/departure, or the complete life of every Keeper.

## Generic routine targets follow scheduled activity — 3.15.85 (partial)

For non-profile actors, the shared routine planner now prefers local targets whose activity ID matches the current resolved schedule intent. Existing Groundskeeper targets are classified as `work.groundskeeping`, so their hard shift leads to work destinations; concrete sweep/inspect tasks remain. If no matching target exists in a district, the actor safely uses its prior routine target set. This is a reusable schedule-to-action bridge, not complete schedule coverage or full daily-life behavior.

## Hard schedule windows gate generic routine movement — 3.15.84 (partial)

Existing generic staff routines now pause movement outside an authored hard schedule window, both in the player's loaded district and during coarse offscreen updates. The actor keeps its route and current location and continues when the next hard window is active. Active tasks finish naturally; flexible visitor activities do not use this hard-shift gate. This improves existing schedule execution but does not add any new actor schedules or cover all PL-01/PL-02 life requirements.

## Scheduled activity identity in generic routine history — 3.15.83 (partial)

Generic non-profile routine actors carry the active resolved schedule activity ID alongside their concrete task. Existing Groundskeeper route-start/arrival/completion records can therefore be read as scheduled groundskeeping while still distinguishing sweep and inspection actions. Developer inspection shows both values, and an inactive or removed schedule clears the current assignment. This is a traceability improvement only; it does not add routines, schedule coverage, continuity, transport, or full daily lives.

## Waiting NPC plans react to live opportunity changes — 3.15.82 (partial)

The current planner-backed visitor routine keys its next plan by park hour plus schedule, runnable-capability and local-target registry revisions. Waiting visitors can therefore respond after schedule/template edits, a new handler becoming runnable or a local activity target being added/removed without waiting for another park hour. Actors finish an in-progress route/task normally; task completion clears the prior reservation before the next plan. This remains a partial B3 runtime bridge, not the required full daily/weekly life for every regular NPC. Classification, broad role coverage, sleep/meals, arrival and departure, off-park continuity, persistence and multiplayer synchronization are still open.

## Live presentation context in NPC dialogue — 3.15.67 (partial)

During an active Keeper talk or stage performance, conversation context now identifies the event activity and dialogue framing describes the speaker accordingly. When the event ends, framing returns to the NPC's actual routine, route or idle state. The state is read from the running event, not inferred from schedule intent. This adds one contextual channel; full dialogue and persistent-life acceptance remain open.

## Scheduled NPC event history — 3.15.66 (partial)

When a Keeper presentation or Lantern Stage performance starts, finishes or is interrupted by a day/reset transition, each assigned NPC receives a bounded in-memory activity-history record. DEVMENU shows the active assigned event and the diagnostic export includes its current name/state. This helps compare authored commitments with event execution. Records are not persisted or synchronized as NPC histories; the event system still owns actual presentation state.

## Keeper presentation schedules projected from events — 3.15.65 (partial)

The existing recurring Keeper encounters and exhibit talks now project their weekday, start and event duration into the shared weekly NPC schedule registry, making those commitments visible in the inspector. The original event definitions remain authoritative and the existing event system still starts and animates each presentation. Future Keeper presentations are included by the same post-build projection. This is not a complete Keeper shift or daily life: animal care routines, breaks, meals, travel, handoffs and overnight states remain open.

## Full-week schedule projection in DEVMENU — 3.15.64 (partial)

The inspector now shows all weekly occurrences for the selected actor, including day, time, duration, commitment and handler availability. The roster count is labeled as schedule registration coverage only; a registered schedule may still cover just one event and is not proof of a full persistent life.

## Revision-aware patrol schedule cache — 3.15.63 (partial)

Patrol eligibility is cached per actor and park minute but invalidated when schedule definitions or runnable capability/handler state changes. This lets a currently loaded NPC respond to in-session schedule edits and late activity activation without waiting for a minute boundary. It does not provide additional role schedules or a full daily life.

## Scheduled Park guide patrol — 3.15.62 (partial)

The existing route patrol for `Park guide` actors runs during one shared daily work window and pauses outside it without relocating or resetting the route. Active job, quest, routine and event-audience routes retain priority. This does not model guide breaks, meals or departures.

## Role-level schedule coverage diagnostic — 3.15.61 (partial)

The developer roster audit groups schedule status by the actor's existing role, including template coverage and roles still needing schedule authoring or classification. This is diagnostic support for adding templates in sensible groups; it does not automatically create runnable behavior for uncovered roles.

## NPC-role template matching — 3.15.60 (partial)

The schedule registry can now resolve a shared template from the NPC's existing role label. Visitors and Groundskeepers inherit their templates through that mapping; district builders do not need to add schedule-specific tags. Explicit stable role IDs remain available for scoped groups, and authored actor schedules still override templates. Other roles remain unscheduled until a suitable shared template and runnable behavior exist.

## Shared Visitor and Groundskeeper schedules — 3.15.59 (partial)

Visitor leisure and Groundskeeper work now run only within their shared role-based schedule windows. Groundkeeping uses the existing sweep/inspection route and runnable maintenance handler. Role templates apply without individual schedule copies. Other employee shifts, arrival/departure, rest, meals, sleep, social plans and cross-district life continuity remain open.

## Shared Visitor leisure window — 3.15.58 (partial)

The regular Visitor role now inherits a shared daily 9:00 AM–6:00 PM flexible leisure window, and local routine planning checks that schedule before starting. The shared template applies to existing and later-created Visitor-role actors without per-actor copies. It does not implement their arrivals/departures, work shifts, meals, sleep, persistent off-duty lives, or cross-district travel.

## Late-bound visitor routine enrollment — 3.15.54 (partial)

Eligible route-based visitors can now join the shared routine planner after their local target becomes available, including actors created after the first world build. Existing work, seating and routines take precedence. This provides a reusable enrollment hook inside built districts, not arrivals/departures, cross-district life continuity, sleep/meals, or all-NPC schedules.

## Registry-backed visitor activities — 3.15.53 (partial)

Eligible route-based visitors now resolve leisure targets from a shared district registry rather than carrying independent copied target arrays. New venue targets become available to visitors already planned in that district on a later decision window. This removes an arbitrary four-visitor ceiling, preserves actors with existing routines, and keeps selection deterministic. It does not yet give staff full shifts, make NPCs travel between districts or complete persistent lives.

## Shared schedule template foundation — 3.15.52 (partial)

The existing weekly schedule registry now supports stable role templates that multiple actors can share. The Lantern Trio's recurring Saturday and Sunday stage commitments are defined once; unique actor schedules still take precedence. This does not mean every NPC has an implemented daily life yet. Generic visitor, staff, performer and rare-event routines still need their role templates and executable activity integrations; new districts must register content once so compatible schedules can discover it.

## Observed NPC district activation — 3.15.51 (partial)

Following an NPC in an unvisited built district activates that district for local observation. All actors there continue the existing route/life update; service carts, wildlife and decor also animate within the active view. The player's own district remains active while the player stays put. This does not implement complete schedules, cross-district travel or every NPC's persistent life.

## Personality-shaped leisure preference profiles — 3.15.50 (partial)

The existing visitor leisure routine now chooses its immutable weekday/weekend interest weights from the stable personality already assigned to each visitor: cheerful, curious, reserved or thoughtful. Stable actor identity and the planning window continue to seed choice, so matching a personality template does not clone decisions. The first Wildlands demonstration NPC retains its earlier profile. Bowling, mini-golf and garden rest remain latent interests until a compatible venue, handler, target and route exist. This is a small B3 preference-authoring slice, not daily schedule execution, a complete life profile or behavior for staff and event NPCs.

## Shared activity planner for existing visitor routines — 3.15.49 (partial)

The first planner-backed Wildlands visitor routine is now generalized to existing route-based visitors in all five built districts when at least two local routine venues are registered. Stable actor identity and park-day/hour planning windows feed the existing weighted planner; choices must pass current venue/handler capability checks and use existing local routes, capacity reservations, arrival checks and activity completion. The existing shared-world activity snapshot includes these planner-backed actors, with the host retaining routine authority. The DEVMENU rate controls now reach the bounded simulation clock, including one queued 25 ms step while paused. Only existing wildlife-viewing and refreshment actions run today; bowling, mini-golf and garden-rest preferences remain dormant until implemented venues exist. This is a broader leisure slice, not a complete daily schedule, cross-district journey, persistent life record or validated full-roster multiplayer simulation.

# Ratlaw — Persistent NPC Lives, Schedules, Arrivals and Departures

Owner directives, December 10, 2026 (local date). Read with NPC_SOCIAL_SIMULATION.md, TIME_AND_WEEKLY_CALENDAR.md, GRAND_HOTEL_AND_LIVING_CALENDAR.md, LIVING_WORLD_EXPANSION.md, GAME_DESIGN.md and DEVELOPMENT_TRACKER.md. No new gameplay is claimed.

## Mandatory owner requirements
- PL-01 Every regular NPC, authored or procedural, has a believable daily and weekly schedule throughout their presence at Ratlaw. Recurring characters are persistent identities, not disposable quest/event props. Include staff, performers, keepers, hotel residents, regular visitors, families, vendors, security, drivers, detectives when recurring, and named comedic regulars. Ordinary day guests have arrival, activity, meal/rest and departure plans. Every new regular NPC ships with a valid schedule and home/lodging/arrival plan.
- PL-02 Schedules produce actual observable behavior. A performer with a 9 PM show prepares, travels, performs, packs up, returns to hotel, sleeps, wakes, gets dressed, eats breakfast, rides rides, eats lunch, rests on a bench, socializes, and performs again on the next booked evening. Staff and regulars similarly live outside their jobs. NPCs physically walk or use transport and use beds, chairs, food, rides, instruments and other items using shared player/NPC parity. Do not merely switch visibility at showtime.
- PL-03 Rare genuinely intermittent Easter egg characters are exempt from full daily/weekly life simulation. They still have authored entry trigger, short encounter/behavior, exit, cooldown and return rules if applicable. No secret schedule disclosed to players. A quirky but regularly present character is not exempt merely because they are humorous.
- PL-04 Recurring characters have differing availability: daytime only, nighttime only, always based at Ratlaw, weekends only, specific weekdays or shifts, multi-day hotel visits, occasional bookings and recurring visitors. 24/7 residence is not 24/7 awake or interactable: sleep, private rooms and breaks still matter. Regulars who appear only on weekends still have schedules during their visits. Distinguish predictable availability from secret triggers.
- PL-05 NPCs can actually enter and leave the sanctuary. Use existing parking/arrival area and connected public routes; walk to assigned vehicles, board, drive through a valid exit and leave the active world. On next eligible visit, arrive by car, park, exit, walk to admission, check in when appropriate and resume a schedule. Support transit and walking alternatives. No new real-world travel or paid services.
- PL-06 Comedic, surreal and Easter egg departure methods: a helicopter occasionally picks up an NPC; an unusual character falls into a cartoon bottomless pit and later falls back into the world. These owner examples must be supported as authored rare sequences, with safe staging, visible animations, appropriate effects, arrival/exit state and controlled recurrence. Other playful exits may be proposed. The bottomless-pit gag is fictional slapstick, no gore, player trapping or ordinary path hazard. Character identity and relevant memories persist through exits. Do not apply surreal exits to all visitors; normal departures predominate.
- PL-07 Integrate schedules with shared clock, hotel, parking, vehicles, operating hours, stats, needs, relationships, autonomous conversations, quests, secrets and multiplayer. Preserve IDs, inventory/outfits, prior interactions, all existing features and saves. No actor double-booking, duplication, inexplicable visible teleporting or lost quest progress. Real browser and two actual client acceptance.

## Persistent character lifecycle
Registry fields: stable identity, authored/procedural/rare class, residence/lodging or off-map base, availability weekdays and local time intervals (including midnight wrap), arrival/departure dates and modes, weekly commitments, habits, traits, sleep/wake rhythm, wardrobe sets, gear, wallet, social group, relationships, current location/activity, travel and vehicle reservation, persistence policy and quest restrictions. Ordinary visits have bounded persistence; named recurring characters retain meaningful history. Off-map lives need not be rendered or simulated in full. Distinguish present, active, off-duty, sleeping, private, traveling, departed, expected back and rare hidden state. Do not interpret 24/7 presence as constant access. Keep secret whereabouts undisclosed.

Activity definition fields: stable activity ID, actor(s), weekday/time window, duration, priority, flexibility, venue/approach, required outfit/props, reservation, travel buffer, action animation, fallback, interruption, recurrence and state. Hard commitments (show, work, animal care) versus flexible meals, leisure, naps, errands, social plans. Use traits/needs/preferences, actual availability and seeded variation; do not clone everyone's day. Plan at day/week boundaries, replan for weather, closure, mood, delays and conversations; never duplicate or visibly teleport actor. Actual activity lifecycle: prepare/equip -> travel -> queue/reserve -> act -> finish/clean up -> record -> next activity. Respect private sleeping guests and occupied rooms; outfits change privately or offscreen.

### Example musician schedule (illustrative, not fixed canon)
| Time | Activity |
|---|---|
| 1 AM–8:30 AM | Sleep in assigned hotel room |
| 8:30–9 AM | Wake and dress |
| 9–10 AM | Walk to breakfast, order/eat and converse |
| 10 AM–noon | Aviary walk with binoculars |
| Noon–1 PM | Lunch with bandmate |
| 1–3 PM | Mini golf or Ferris wheel |
| 3–4 PM | Nap on park bench or in room |
| 4–6 PM | Return to hotel, change outfit, rehearse |
| 6–7:30 PM | Dinner and travel to venue |
| 7:30–9 PM | Setup and soundcheck |
| 9–10:30 PM | Perform booked show |
| 10:30–11:30 PM | Pack up, optional audience chat, leave |
| 11:30 PM–1 AM | Lounge snack and return to room to sleep |
On day off: attend another act, enjoy rides, write music, shop, or check out and drive home. Owner's 9 PM is an example, not a change to Saturday 8 PM jazz.

Other roles: keeper Mara wakes, eats, travels, does care round and presentation, lunches, hands over, visits pottery, rests; diver prepares, dives, cleans gear, eats, enjoys boardwalk and sleeps; bellhop does check-ins, breaks, handoff and evening music; night guard sleeps daytime, eats, patrols at night, hands over at dawn and leaves; family arrives and spends day exploring, drives out or checks into hotel; retired regular visits selected weekdays for dawn birding, coffee and conversation then returns home; detectives investigate at night, research and rest in day. Recurring comedic characters have their own schedules.

## Availability examples (provisional)
- Morning-only birdwatcher: drives in before dawn, leaves after lunch.
- Day-only school group: arrives by bus, visits exhibits, eats lunch, departs.
- Night-only investigator: arrives at dusk, works case, returns to hotel or drives out.
- 24/7 resident pianist: lives in hotel, sleeps privately, performs and takes days off.
- Weekend regular: Friday evening check-in, Saturday activities, Sunday checkout/drive home.
- Tuesday/Thursday artisan: visits on assigned shifts, otherwise off-map.
- Rotating guest band: booked multi-day stay, concert, leisure, departure.
- Long-term keeper: regular shift, staff housing/off-map base, off-duty activities.
- Rare alien or strange mascot: event-only appearance and unusual exit, no public full schedule.

## Transport and ordinary arrivals/departures
Parking lot is an actual simulated place, not decorative. Audit current arrival car, road, gate, parking and valid paths. Assign vehicles/parking spaces, reserve routes, manage safe speed, pedestrian yielding, occupancy, luggage and groups. NPC walks to car, opens door/boards, drives out and becomes off-map only after exiting view/park boundary. Arrival inverse with parking and entry. Shared vehicles and family groups travel together; NPCs can be drivers or passengers. NPC-compatible versions for player-accessible vehicles and props. No need for every off-map car to be rendered. Keep traffic out of pedestrian-only space, collision-safe; never strand players. Optional buses, trams, shuttles, taxis and bicycles as future modes. Vehicle identity can persist for recurring guests. Luggage, tickets and room checkout integrate with NPC and hotel registry. If path blocked, wait/replan or reconcile safely offscreen; no duplicate avatars.

## Rare departure/arrival gags (owner examples plus proposed additions)
- EX-01 Helicopter pickup: rare NPC receives a radio message, walks to a safe designated landing/pickup area, helicopter appears and visibly takes them away; subsequent return depends on authored rules.
- EX-02 Bottomless pit: comedic NPC steps into a clearly staged fictional hole/portal, falls out of view, later falls from above into a safe authored landing spot and resumes life with funny reaction. No injury, collision hazard or player punishment. Preserve identity, belongings and memory. Rare and surprising; no public countdown or marker.
- EX-03 (proposal) A tiny model train arrives and a peculiar character hops aboard before it rolls out of sight.
- EX-04 (proposal) An odd magician exits behind a theatrical curtain and reappears on a later visit.
- EX-05 (proposal) A fictional time traveler steps into a phone booth and vanishes with a harmless sound cue.
- EX-06 (proposal) Goldfish King departs on a comically ornate swan boat during a special event.
- EX-07 (proposal) A guest appears to fold into a life-sized cardboard cutout before the cutout is carried away.
- EX-08 (proposal) A mysterious character boards a fictional unmarked tram at a concealed platform.
These supplement, not replace, the existing RS/SE/NG/encounter catalogs. Each needs stable encounter ID, trigger, prerequisites, duration, cooldown, return rules, animation, safe approach, optional accessibility alternative and solo/co-op test. No global secret count. Ordinary character departures should remain believable and far more frequent.

## Interaction and implementation
NPCs can converse in leisure, plan joint meals/rides/performances, and react to known schedules. Preserve active quest progress when they leave, with next eligible window or alternate contact/hand-off; rare clues remain fair and not permanently missable. Do not allow players into other occupied hotel rooms without consent. No private messages exposed. NPCs use all applicable items and tools with actual actions/props. Public calendar can show work performances and public events, not private sleep locations or rare event triggers. Nearby players see NPCs prepare, walk, board, eat, ride, nap, work and depart; far away simulate coarse state with shared deterministic anchors and bounded persistence. Hotel skips, reload, week rollover and reconnect reconcile destination state without phantom rewards or duplicate NPCs. Shared room authority synchronizes clock, actor state, location, outfit, equipment, schedule, vehicles and rare events; independent player saves and solo offline fallback.

## Acceptance
1. Audit all existing NPCs and classify regular, transient scheduled visitor or rare exempt; missing schedule and invalid availability are validation errors.
2. Reusable schedule, activity and transport registry; check time overlaps, travel buffers, capacity, actor duplication, paths and operating hours.
3. Vertical slice musician: observable sleep, breakfast, ride, bench nap, outfit, show, packdown and return to sleep. Test active dialogue/quest continuity, day off and departure.
4. Demonstrate ordinary guest walks to parking, boards car, drives off and later returns as same character; family/car group; day/night/weekend/24-7 availability and off-map reconciliation.
5. Test two owner-specified rare exit gags and return without duplicated actor or lost inventory, no normal UI spoilers.
6. Test real browser at midnight/week rollover, hotel skip, weather/closure, privacy, saves, paths, visible animations and performance; test two actual clients and reconnect. Preserve baseline features and all previous requirements. Documentation and mocks are not completion.

## Player departure and shared transportation extension

[RESORT_TRANSPORT_AND_QUESTS.md](RESORT_TRANSPORT_AND_QUESTS.md) extends transport to own-car save/drive-away/title exit, actual tram and other scheduled passenger services, and controllable vehicle proposals. NPCs physically use routes, reserve seats, board, ride, disembark and plan schedules around travel time. Keep persistent identity and independently saved co-op players; only own-car exit ends a player's visit.

## Era-displaced and expedition NPCs

[MEGAREGIONS_AND_COMPANIONS.md](MEGAREGIONS_AND_COMPANIONS.md), [EXPEDITION_PROGRAM.md](EXPEDITION_PROGRAM.md), and [TIME_MACHINE_AND_ERA_LAYERS.md](TIME_MACHINE_AND_ERA_LAYERS.md) extend persistent NPC schedules to regional, expedition and period-layer residents. Recurring characters retain schedules and identities; genuinely rare time-machine visitors use authored arrival/exit triggers. Distinguish time-displaced characters, ancestors and fictional variants; no duplicate actor, lost memories or forced teleports. NPC crews work, rest, socialize and travel, and can own compatible regional companions.

## Future district availability

[CATALOG_DEPTH_EXPANSION.md](CATALOG_DEPTH_EXPANSION.md) requires persistent regular NPCs to discover compatible future venues/activities through shared capabilities, calendars and routes. An earlier musician may perform at a new district, eat, play, rest and return to lodging without edits to original identity. Preserve commitments, authored roles, hidden/private access, and real shared actor state.

## 3.15.27 reservation lifecycle checkpoint

The existing visitor leisure example now uses a capacity-aware reservation with route-time estimate, explicit arrival buffer, a bounded flexible-slot search, and venue-hour recheck at its reserved activity start. The generic service tracks arrival, activity, completion, release and expiry, and validates revisioned snapshots. This one bounded routine does not meet PL-01 schedule acceptance: recurring jobs, meals, lodging, transit, durable state, host-authoritative synchronization and district-to-district lives remain open.

## 3.15.26 bounded runtime integration checkpoint

One existing Wildlands visitor now uses a generic future-compatible preference profile and deterministic hourly planner decision to reach an existing wildlife viewpoint or refreshment stop. Existing movement and props are reused; other actors remain unchanged. This is a flexible leisure slot slice only, not acceptance for PL-01 persistent schedules, jobs, lodging, meals, transport, travel buffers, reservations, NPC save persistence, cross-district lives or shared multiplayer actor state.

## Forward-compatible preference profiles (FC-01–05)

[FORWARD_COMPATIBLE_CONTENT.md](FORWARD_COMPATIBLE_CONTENT.md) requires authored preferences for both current and planned semantic activities, contextual relative weights (weekday/weekend/time), availability filtering, normalized choice among runnable categories, then compatible venue selection. Eddie bowling 50 weekday / 90 weekend weights remain latent before bowling exists. Missing venues never invalidate actor profiles or require rewriting actors; no eligible options leads to supported safe idle/rest or reachable fallback. New venues become eligible at normal planning boundaries, not by cancelling valid existing commitments. Future job assignments may remain dormant; no temporary job required solely to satisfy the technical architecture. Shared deterministic decisions, bounded retry and zero/one/many tests required.

## 3.15.35 spawn anchor and presence lifecycle checkpoint

Existing park-built NPCs now enter a reusable reserve/arrive lifecycle at a stable anchor derived from their authored home spawn position. The presence registry enforces anchor bounds and capacity, one active instance per actor, and profile route/era/schedule/secret eligibility for logical transfer. Release and revisioned shared-snapshot contracts are available, with atomic rejection of duplicate, stale, over-capacity or unauthorized state. This is not yet cross-district visual travel, saved current location, arrival/departure simulation or host/guest actor synchronization; PL-01–07 acceptance remains open.


## 3.15.36 candidate — authored entrance spawn bounds repair

The owner’s 3.15.35 screenshot showed home-anchor registration rejecting arrival staff/guests at z=-41 through -4.4 because Wildlands graph bounds began at zero. The candidate extends the existing Wildlands region’s graph minimum to z=-48, retaining exact arrival positions and identities. Owner-browser startup confirmation remains pending.


## 3.15.37 — Wildlands ride-attendant anchor follow-up

A second owner screenshot showed the remaining bounded-presence startup error at the existing ride attendant’s home point `(17.8, 200.4)`. Wildlands graph bounds now extend to z=208 at the north end and -48 at the entrance; the physical zone still ends at z=196. Tests exercise this precise anchor without changing NPC placement or save state. Real-browser start is not yet confirmed.


## 3.15.38 — Stable character voice and live conversation location

NPC personality is now captured once when the actor is constructed, so a future district move will not silently change their voice. Ordinary conversation builds its context from the actor’s current coordinates and the shared world-graph region registry, not only their original home district. Unmatched authored lines receive a daypart-, setting-, activity- and personality-aware frame, with original text preserved. This prepares the dialogue/person identity foundation for future movement; current actors still do not physically travel between districts, persist current location, or synchronize presence with multiplayer.


## Coarse offscreen route continuity — 3.15.45 (partial)

In single-player, existing NPCs in another built district continue their already-authored local waypoint route, and the existing routine planner/timers continue to run. Updates are low-frequency for offscreen characters and full-step for the NPC currently followed by DEVMENU. Active escort quest actors wait for the player. Multiplayer pauses this offscreen movement because the full NPC roster is not synchronized. This does not implement the PL-01 schedule registry or the PL-02 full daily-life behavior; meals, sleep, arrival/departure, needs/stats, transport, persistent schedule history and cross-district travel remain open. No character receives invented schedule data.


## Weekly schedule data contract — 3.15.46 (foundation only)

`npc-schedule.js` now provides stable actor/entry/activity IDs, weekday recurring windows, hard/flexible commitment labels, bounded duration, optional venue and fallback IDs, overlap validation for hard commitments (including overnight/week wrap), and absolute-minute occurrence inspection. The DEVMENU exposes current, next and same-day authored entries when present. No regular NPC has an authored schedule in the registry yet, and the module does not execute activities, change location, persist schedule history, or synchronize co-op state. PL-01/PL-02 and all full-life acceptance criteria remain open.


## First calendar-backed NPC schedules — 3.15.47 (partial)

The existing Lantern Stage trio now has registry-backed recurring commitments for the park's Saturday 8:00 PM jazz and Sunday 10:00 AM brunch performances. These times, durations, activity and venue are drawn from the existing recurring event and opening windows. The current event system still drives the performances; the schedule registry only describes and exposes the intent. This does not imply daily lives or completed schedule coverage for other regular NPCs. PL-01/PL-02 and all broad roster, continuity and co-op criteria remain open.


## Observed-district NPC continuity and roster audit — 3.15.48 (partial)

When DEVMENU follows an NPC into another district, that observed district uses normal local NPC route, idle and applicable routine/presentation animation updates for the full visible roster. Other remote districts keep their bounded coarse update. The player stays in the original game location, and multiplayer remains blocked from this local test session. Existing districts are constructed at startup; no on-demand geometry/asset stream loader is claimed.

A registry audit now accounts for each live `people` actor as scheduled, missing a schedule (only if explicitly classed regular/transient), unclassified, or rare-event with an unverified encounter lifecycle. The current audit intentionally reports unknown classifications instead of assigning every current NPC a guessed status. PL-01 acceptance still requires a complete verified classification/schedule set and PL-02 actual full-day behavior.
