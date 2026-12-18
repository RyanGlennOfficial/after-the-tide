## Ratlaw 3.16.15 · Independent region-based world · December 18, 2026

Replaced the active five-shell map with a new geography runtime in `master-world.js`. The new world draws terrain, water, district markers, complete region/local-stop links and gate barriers from the canonical map register. Spawn begins at the neutral Visitor Exchange and the sanctuary is a later destination. Legacy gameplay groups remain hidden during migration. The map covers all 13 districts, 56 regions and 107 local stops; dev mode opens all non-secret expansion routes. Browser verification and publication to the current GitHub Pages site follow this pass.

## Ratlaw 3.16.14 · District-correct seated guests · December 17, 2026

C · Replaced Z-band-only bench guest assignment with the bench’s actual root district group. The master geography uses overlapping Z ranges by design, so assigning a bench from its Z coordinate alone could register a Wildlands bench visitor under the Great Aviary. Bench guests are positioned from the owning district’s local origin; service-counter attendants convert world-space approach points before placement. NPC home anchors come from each actor’s actual world transform and validate against the correct stable region. Expansion gates remain unlockable in the memory-only DEVMENU session. Browser preview confirms successful startup. The memory-only gate toggle reports all 11 non-secret expansion gates open, and the master map displays 56 regions and 107 local stops. Full physical traversal of every route was not tested.

## Ratlaw 3.16.13 · Dev-only expansion gate access · December 17, 2026

C · Added a DEVMENU master-geography control to open all non-secret gates temporarily. Closed route geometry is now built but hidden in normal play; the local memory-only test override shows the route network, hides gate barriers and permits walking on the routes, including over reserved water crossings. The master map reflects the override. Exiting the test session resets it; planned district content and secret access remain unchanged. NPC home anchors now use each actor’s resolved world position, while bench guests are spawned in district-local coordinates. Legacy region bounds cover the moved scenes, so the roster registers at startup. `git diff --check`, `node --check geography.js` and inline-module syntax checks passed. No browser gameplay acceptance was run.

## Ratlaw 3.16.11 · Ocean Coast local foundations · December 17, 2026

C · Added visible reserve geometry for every C01–C18 coast anchor, using the authored level/type to distinguish beach, boardwalk, pier, harbor, research, water, island, village, venue, horizon and lighthouse frameworks. The Ocean Coast gate remains closed and all coast systems remain staged. `git diff --check`, `node --check geography.js` and module-script syntax checks passed; no browser gameplay acceptance was run.

## Ratlaw 3.16.10 · Central Lake activity frontages · December 17, 2026

C · Added physical, source-linked reserve frontages for L03, L04, L05, L06, L10, L13 and L15. The map’s partial lake anchors now have recognizable club, boathouse, cove, pier, dock, cabin and model-pond frameworks without registering incomplete rentals, safety, fishing, lodging or minigame systems. `git diff --check`, `node --check geography.js` and module-script syntax checks passed; no browser gameplay acceptance was run.

## Ratlaw 3.16.9 · Grand Marina frontage · December 17, 2026

C · L01 now has a source-linked promenade, walkable dock frontage, mooring rails, lamps, a skipper stand and an explicit future rental handoff landmark. Rowan’s authored dialogue keeps the existing Willow Cove swan-boat rental as the only active lake watercraft. No new transport, boat rental or save behavior was opened. `git diff --check`, `node --check geography.js` and module-script syntax checks passed; no browser gameplay acceptance was run.

## Ratlaw 3.16.8 · Lake local foundations · December 17, 2026

C · Added source-linked physical markers for the walkable Central Lake shoreline anchors: L01, L03–L06, L10, L13 and L15. Each has a low reserve deck, posts and labeled planned-stop sign; Willow Cove and the two island landforms are preserved. No attraction, watercraft, lodging or fishing behavior was opened. `git diff --check` passed; no browser gameplay acceptance was run.

## Ratlaw 3.16.7 · Coast foundation · December 17, 2026

C · The authored coastline now drives a 3D land/water foundation, reserved shore edge, rocks and the Ocean Coast & Harbor gate sign. The coast is still inaccessible; no coast activity or transport behavior was opened. `git diff --check` passed; no browser gameplay acceptance was run.

## Ratlaw 3.16.6 · Ocean Coast local geography · December 17, 2026

C · Added stable graph IDs, coordinates, parent sockets and public-map markers for C01–C18, then added the remaining U/SK/AP/HQ/SM local registers. The eastern coastline boundary and all 107 named local sockets are reserved; hidden entries remain discovery-gated and unopened districts remain planned/closed. Terrain, transport, safety systems, NPCs and activities remain open. `git diff --check` passed; no browser gameplay acceptance was run.

## Ratlaw 3.16.5 · Central Lake local geography · December 17, 2026

C · Added stable graph IDs, coordinates, parent sockets and public-map markers for L01–L18. Willow Cove remains open; walking-path anchors and the two island landforms are partial; floating, vessel, submerged and secret stops retain planned/secret access states. The map search lists all 56 world-scale regions and 18 lake stops. Lake attractions, boats, services, NPCs and full district gameplay remain open. `git diff --check` passed; no browser gameplay acceptance was run.

## Ratlaw 3.16.4 · Master Geography · December 17, 2026

C · Added the lake-centered present-day layout as the main world. The shared module registers all 56 canonical world-scale regions, 13 district anchors, route links, gates and map access states. The in-game map, graph and route geometry now use the same authored coordinates. East/west shoreline anchors, loop routes, bridge crossings and neighboring links now agree with map orientation; the main district approaches have signed gate anchors. The five existing district scenes moved to separate positions around the lake; the entrance promenade and central shore loop are walkable. The old Starlight Walk strip is no longer built in the active scene. Existing save and district IDs remain in place.

The full 56-region inventory, access plan, and crosswalk for every numbered megaregion/location register is in MASTER_GEOGRAPHY.md. Future district activities, local venue coordinates, and complete path connections remain open. No browser gameplay acceptance was run for this pass.

## Ratlaw 3.16.3 · Lantern Inn · December 17, 2026

B2 · The Lantern Inn desk supports solo and shared rest. Tested the vote and synchronized clock with two local browser contexts over a test relay, including cancellation, decline, a busy partner, disconnect, separate balances and the Saturday set. Native WebRTC across devices still needs verification. Rooms, staff and full hotel services remain open.

## Ratlaw 3.16.2 · Welcome Center · December 17, 2026

A · Photo submissions and ordinary saves now share currentVisitSave. Preserve the trail, NPC relationships, shared place knowledge, exchanges and outing histories. Refuse writes from a session whose existing save could not be decoded.

B3 · WC-01, WC-02, WC-04 and WC-06 partial. The entrance test uses the Classic window and routes. Personal orientation, preferred first stop and tip preference persist in the existing save. Payment happens after selection. An interrupted selection can resume without charging. Existing pass holders and pre-admission-format saves bypass orientation. A visitor with fewer than five credits can request an assistance pass. The optional walk derives from personal pet, stamp and trail records. No additional wallet award.

Chromium with software WebGL and scripted positions checked window targeting, gate closure before admission, destination selection, a single five-credit payment, petting, stamp collection, portrait recognition, duplicate photo submission, field-card download and reload with the gate open. External provider playback, independent two-device check-in, accessibility across devices, staff handoffs, advanced lessons and the permanent campus remain open.

## 3.16.1 · Classic farmyard and camera displays

- The public entry first returned to the exact 3.16.0 runtime at 2734a6f. The frozen copy remains in classic-3.16/. Continue against the root page, never the archived prototype.
- Maple and Biscuit now have curved horns and split pupils. Clover and Marshmallow have distinct faces, fleece and ears. Pip and Hazel have distinct coats, twitching noses and a hopping gait. Clover starts clear of the shelter wall. Pet and feed controls, actor IDs, personal gallery, wallet and existing field trail are retained.
- Mara’s optional album derives its six best resident portraits from saved photographs. Minimum score 45 per individual. Deleting a photo removes that picture from the print. There is no new currency claim or save schema. Select Field trail, then Mara’s farmyard album.
- A · Camera Room repair. Four separate viewports and matching provider actions, one per wildlife district. Monitor playback is muted. A provider error or 25-second connection timeout brings up an unavailable message. E near the middle opens retry and individual players. Leaving disposes of all media surfaces. Real public broadcast availability and simultaneous device playback remain unverified.
- Browser evidence in Chromium with software WebGL and scripted positioning. Verified a fresh admission save, all six named photo recognitions, 1800 × 1630 PNG download, four distinct embedded screen placements, simulated timeouts, retry and room cleanup. Recheck Safari, cross-device co-op, third-party streams and performance on real hardware. A–F gates remain open.

## Classic restored · December 17, 2026

Classic 3.16.0 is again the main game and the development baseline. Preserve existing saves, districts, models, play style and features as work proceeds. Follow the owner-approved A–F sequence in [the roadmap](DEVELOPMENT_ROADMAP.md). Changes to the master layout belong in C after the shared systems are proven. The Willow Lake prototype is archived separately and its replacement plan is retired. All future feature requirements remain active.

## Ratlaw 3.15.100 — Make garden-rest targets physically legible

- Added up to two visible bench-backed garden-rest venues per district.
- Assigned stable per-bench venue IDs so shared outings can choose among physical targets.
- Added activity-specific garden-rest invitation wording.
- Focused social-sync, group-outing, keepsake-exchange and module syntax checks passed. WebGL gameplay and two-client browser acceptance remain unverified.

## Ratlaw 3.15.99 — Add shared garden-rest outings

- Registered one quiet garden-rest target per district using the existing exploring preference lane.
- Added the garden-rest routine handler, NPC dialogue context and shared-activity relationship support.
- Extended group plan/history and co-op projection contracts to support leisure.garden-rest.
- Focused social-sync, group-outing, keepsake-exchange and module syntax checks passed. WebGL gameplay and two-client browser acceptance remain unverified.

## Ratlaw 3.15.98 — Expand trusted group outings to four NPCs

- Added pairwise trust validation for up to two additional invitees, allowing a bounded four-person group.
- Generalized group plan/history validation and route assignment from three to four participants.
- Extended social snapshot validation and host projection to carry four-person outings without granting guest authority.
- Focused social-sync, group-outing, keepsake-exchange and module syntax checks passed. Two-client browser acceptance remains unverified.

## Ratlaw 3.15.97 — Expose mirrored group outings in diagnostics

- Fixed the DEVMENU diagnostic path so guest-side network group outings are visible.
- Host-owned and guest-mirrored outing metadata now remain distinguishable in exported social diagnostics.
- No guest planning, reservation, movement-authority or relationship-write behavior changed.
- Focused social-sync, group-outing, keepsake-exchange and module syntax checks passed. Two-client browser acceptance remains unverified.

## Ratlaw 3.15.96 — Mirror bounded group outings in co-op

- Extended the social snapshot contract with bounded three-participant group-outing projections.
- Host snapshots include district, activity, venue, phase and participant positions for up to three active outings.
- Guests clear and reapply read-only group metadata without creating reservations or relationship writes.
- Focused social-sync, group-outing, keepsake-exchange and module syntax checks passed. Two-client browser acceptance remains unverified.

## Ratlaw 3.15.95 — Persist group-outing intent safely

- Group outings write a planned intent before any NPC enters travel state.
- Save reload converts unfinished planned entries to reloaded-abandoned rather than resurrecting routes or venue reservations.
- Completion and interruption resolve the planned entry into one bounded final outcome; replay-safe history behavior remains intact.
- Focused group-outing, keepsake-exchange and module syntax checks passed. WebGL gameplay, save reload and two-client acceptance remain unverified.

## Ratlaw 3.15.94 — Persist bounded group-outing history

- Added a bounded group-outing history registry keyed by stable outing ID and participant identities.
- Completed and interrupted three-person outings are recorded replay-safely with activity, venue, simulated minute and outcome.
- Save/load and DEVMENU diagnostics now include recent group-outing history; active movement and reservations remain transient by design.
- Focused group-outing, keepsake-exchange and module syntax checks passed. WebGL gameplay, save reload and two-client acceptance remain unverified.

## Ratlaw 3.15.93 — Bounded trusted NPC group outings

- Added a trust-gated invitee selector for a third visitor with topic affinity, same-district bounds and deterministic ranking.
- Generalized shared-outing route assignment from two participants to a maximum of three distinct arrival points, rejecting overlong or colliding routes.
- Group reservations now require venue capacity for all participants and release partial reservations on failure before any actor enters travel state.
- Completed group outings update shared-activity memory pairwise; the DEVMENU diagnostic includes the current group size.
- Focused group-outing, keepsake-exchange and module syntax checks passed. WebGL gameplay, save reload and two-client acceptance remain unverified.

## Ratlaw 3.15.92 — NPC keepsake exchanges

- Added a bounded NPC-only keepsake inventory with stable item IDs, topic compatibility and deterministic role/activity seeding.
- Completed trusted social conversations may transfer one item atomically. Replay attempts, declined plans and inventory changes do not duplicate or lose a keepsake.
- Save data, the DEVMENU inspector and privacy-limited NPC diagnostics expose the bounded inventory and exchange history. Social relationships retain gift count and last item.
- Focused smoke checks and JavaScript syntax checks passed. WebGL gameplay, save reload and two-client acceptance remain unverified.

## Ratlaw 3.15.91 — Share public place knowledge

- Added bounded per-NPC memory for public registered activity stops. Nearby clear paths provide direct observations; completed relevant conversations can pass one place to the other NPC.
- Memories expire after 14 park days and stop propagating after three hops. The local save retains the records.
- The local conversation menu offers advice with an approximate direction and distance. A co-op host supplies the talking NPC's public knowledge to the guest.
- The inspector and diagnostic export show remembered places. Syntax and whitespace checks passed. Automated smoke suites and WebGL gameplay were not run.

## Ratlaw 3.15.90 — Share NPC social behavior in co-op

- Host simulation now includes the guest's district for eligible NPC routines and social activity.
- Added bounded, revisioned conversation and speech snapshots with validation. Guests interpolate host-owned social positions and receive activity targets and props.
- Guest dialogue interrupts host social activity when the guest is within range. Quest-bearing NPCs are excluded from shared social behavior.
- Relationship records remain host-local. Syntax and whitespace checks passed. Automated smoke suites and two-client WebGL gameplay were not run.

## Ratlaw 3.15.89 — Coordinate shared guest outings

- Eligible guests can follow a completed conversation with a nearby wildlife visit or refreshment break. The planner uses registered targets, compatible venues, separate walkable positions and shared start-time reservations.
- Existing movement and routine poses carry out the outing. Schedule changes, player dialogue, unavailable targets, reservation loss and travel timeouts cancel it and release both bookings.
- Completed outings update the pair's saved relationship memory and can inform later dialogue. The NPC inspector and diagnostic export include the current outing and shared activity history.
- JavaScript syntax and whitespace checks passed. Automated smoke suites and WebGL gameplay were not run. Co-op synchronization remains open.

## Ratlaw 3.15.88 — Remember NPC conversations

- Added stable social interests influenced by personality, role and existing activity preferences. A shared topic selector considers both participants, district theme and recent topics. Two authored exchanges per topic support variation, with contextual openings and repeat greetings.
- Completed meetings update bounded familiarity, affinity, trust and rivalry values. The local save restores the records. Casual pairs expire after seven park days, and the 512-pair cap favors important or established ties. Interrupted exchanges do not create a relationship.
- Eligible off-duty staff and completed quest characters can converse. Active quests, duties, player dialogue and district changes interrupt or prevent conversations. The selected NPC inspector and diagnostic export show social profiles and relationships.
- JavaScript syntax and `git diff --check` passed. Automated smoke suites and WebGL gameplay were not run. Co-op social synchronization remains open.

## Ratlaw 3.15.87 — Add bounded ambient guest conversations

- Eligible nearby guests in active player/followed districts can have a short four-turn NPC-to-NPC exchange, face one another, gesture while speaking and resume previous route/wait behavior. Dialogue uses the shared resolver/framer for personality, daypart and district context; nearby observers hear lines in the ambient speech HUD.
- Staff, handlers, event casts, active routines, actors in player dialogue and network-controlled actors are excluded. Existing bounded session history records conversation lifecycle; no persistent relationship changes or co-op replication were added.
- Inline module and changed dialogue-module syntax checks plus `git diff --check` passed. Automated smoke suites and WebGL gameplay were not run.

## Ratlaw 3.15.67 — Reflect active scheduled presentations in dialogue

- The shared dialogue context resolves a selected NPC's currently active assigned Keeper event or Lantern Stage event from the park event runtime. Activity wording now distinguishes leading an animal presentation from playing a music set; existing routine, route and idle context applies when no event is active.
- Because context reads live event state, an authored schedule or future inactive event cannot cause false dialogue. This extends contextual dialogue coverage but does not complete all NPC dialogue channels or event/NPC multiplayer state.
- Smoke suites and browser gameplay were not run; `git diff --check` is the only validation run. WebGL/two-client acceptance remains open.

## Ratlaw 3.15.66 — Record scheduled NPC presentation activity

- The existing bounded in-memory NPC activity history now records start, completion and interruption of Keeper presentations and Lantern Stage musician events. The existing event runtime remains authoritative; this adds execution evidence rather than a second event runner.
- DEVMENU now identifies an actor's currently active assigned presentation, supports filtering those actors as `presenting`, and includes a privacy-limited event summary in the downloadable diagnostic record. History is local/in-memory and is not yet saved or synchronized between co-op clients.
- Smoke suites and browser gameplay were not run; `git diff --check` is the only validation run. Full NPC lives, scheduled work outside events, and WebGL/two-client acceptance remain open.

## Ratlaw 3.15.65 — Project Keeper presentations into weekly schedules

- Added a reusable event-to-schedule adapter that reads existing Keeper presentation definitions after content construction. It projects daily/weekday recurrences and weekday-specific time/duration variants into the weekly NPC schedule registry, converting real event seconds to park-clock minutes.
- The registered education capability lets the inspector identify the presentation activity as runnable. The park event runtime remains authoritative and does not receive a second execution path from this projection.
- The five existing Keeper encounters and three exhibit talks are inspectable schedule commitments. Care rounds, meals, breaks, travel, arrivals/departures and complete daily lives remain open. Smoke suites and browser gameplay were not run; `git diff --check` is the only validation run.

## Ratlaw 3.15.64 — Show weekly NPC schedule projection

- The selected-actor schedule detail now includes the registry's complete current-week occurrences, not just today/current/next. Each row includes weekday, entry/activity, start, duration, commitment, runnable status, resolved fallback and any availability reason.
- Roster coverage wording now states that the count means at least one registered schedule exists; it does not claim a full daily life. Rare-event lifecycle and classification gaps remain distinct.
- Smoke suites and browser gameplay were not run; WebGL acceptance remains open.

## Ratlaw 3.15.63 — Make patrol schedule cache revision-aware

- Exposed read-only revision counters from the schedule and capability-handler registries. Register/replace/remove schedule operations and capability/handler changes advance their respective counters. Reapplying the same handler-enabled value is a no-op.
- Route eligibility reuses its cached answer only when the park minute and both registry revisions still match; new content or role-template edits therefore invalidate the cached decision immediately. The per-frame hit path performs only integer reads/comparisons.
- Smoke suites and live browser movement were not run for this slice; WebGL acceptance remains open.

## Ratlaw 3.15.62 — Add role-scheduled Park guide patrols

- Registered `work.guest-guidance` with the existing NPC route-patrol adapter and added a shared daily 8:00 AM–5:00 PM template for `Park guide` actors.
- The local/observed and coarse offscreen route loops now check cached schedule eligibility before advancing an uncommitted base patrol. Job/quest routes, routine-owned activities, and active jazz audience routes retain movement priority. An off-duty guide remains at their current point and continues its same route when the shift opens.
- The visitor and groundskeeper routine schedules are unchanged. Smoke and browser gameplay checks were not run for this slice; WebGL acceptance remains open.

## Ratlaw 3.15.61 — Surface NPC schedule gaps by role

- `auditCoverage` now preserves each actor's role and returns aggregate counts for scheduled, template-scheduled, schedule-required, classification-required and rare-event lifecycle-unverified actors per role. Existing global totals and actor-level records remain available.
- DEVMENU displays the largest uncovered role groups alongside the existing global coverage summary, giving a concrete backlog for reusable template work. This does not assign schedules to currently uncovered roles or change routine behavior.
- Smoke and browser gameplay checks were not run for this slice. The existing role-template behavior remains partially implemented; complete roster schedules and daily lives remain open.

## Ratlaw 3.15.60 — Resolve shared schedules from NPC roles

- Schedule templates can now match the actor's existing role label as well as stable schedule-role IDs. The registry checks collisions across both match types, and per-actor schedules still take precedence.
- The Visitor and Groundskeeper templates declare their actor roles. The developer inspector and routine gate resolve schedules from the same actor role metadata, so later actors created with those roles inherit the shared template without schedule-specific edits in each district builder. Existing explicit role IDs remain compatible for the Lantern Stage performers.
- This improves automated template assignment; it does not create schedules for every role or add arrival/departure, sleep, meals, cross-district travel or other missing routine handlers. Full smoke and browser gameplay checks were not run for this slice.

## Ratlaw 3.15.59 — Shared schedules for visitors and groundskeepers

- Generalized the active schedule-window gate from planner-backed visitors to any routine actor with a schedule role. Added a shared daily Groundskeeper shift backed by the existing sweep/inspection routine and registered work capability.
- Visitor leisure and Groundskeeper work schedules resolve from stable role templates at actor creation; explicit per-actor schedules still override templates.
- Focused role/template and execution-gate checks added. Full repository, embedded syntax and whitespace checks pass; live release verification pending. Other NPC roles, arrivals/departures, needs and cross-district travel remain open.

## Ratlaw 3.15.58 — Shared visitor schedule execution

- Added a reusable schedule-intent adapter and one role template for the daily flexible local-leisure window. Person creation assigns the stable Visitor schedule role; existing and later-created Visitors inherit the shared schedule, and routine execution checks the registered active window before planning.
- Activity choices remain preference-weighted, capability-checked and limited to currently registered local targets; schedule events enter the current-session NPC history.
- Focused execution and startup-wiring checks added. Full smoke, embedded syntax and whitespace results are recorded in the changelog; live verification pending. Staff schedules, arrival/departure, cross-district movement and full daily lives remain open.

## Ratlaw 3.15.57 — Downloadable NPC diagnostic report

- Added a bounded JSON report builder and explicit DEVMENU download for the selected NPC. It includes stable identity/profile, position/presence, routine, preferences, schedule projection, reservation and recent history; player-specific relationship/dialogue-context data are excluded.
- Focused privacy/serialization and startup-wiring checks added. Full smoke, embedded syntax and whitespace checks are recorded in the changelog; deployment verification pending.
- This remains a local diagnostic aid, not a persistent history, co-op report, or complete NPC behavior acceptance test.

## Ratlaw 3.15.56 — Routine activity history

- Added bounded per-actor in-memory routine history and wired enrollment, planner outcomes, failures, reservations, arrival, start, completion and recovery into the existing lifecycle. The DEVMENU shows the latest ten events for its selected actor.
- Focused history and startup-wiring checks added. Full smoke, embedded syntax and whitespace checks pass; live deployment pending.
- History is not persisted or sent to multiplayer guests. It does not claim complete NPC route, schedule, dialogue or social event logs.

## Ratlaw 3.15.55 — DEVMENU roster filters

- Added bounded, read-only NPC roster filtering by search text, current region, activity state and simulation presence. The console dynamically lists activity states from the live roster and reports matching/total counts.
- Focused filter and startup-wiring checks added. Full smoke, embedded syntax and whitespace validation are recorded in the changelog; deployed page verification pending.
- This improves inspection only. NPC schedule execution, route history, live district loading and two-client diagnostics remain open.

## Ratlaw 3.15.54 — Late-bound routine enrollment

- Added a bounded eligibility selector and runtime reconciliation so eligible visitors can join after a target appears or after the actor is created. Planner-driven routines now store no duplicate venue target arrays. Existing actor work and routine assignments are preserved.
- Focused enrollment and startup-wiring checks pass. Full smoke-suite, embedded syntax and whitespace results are recorded in the changelog; live release verification pending.
- Supports target additions inside already-built districts only. Runtime geography expansion, cross-district movement and schedule execution remain open.

## Ratlaw 3.15.53 — Registry-backed visitor targets

- Added a reusable venue-to-movement-target registry with venue/activity/region validation, district lookup, replacement/removal, bounds and snapshots. Flexible visitor routines query it at planning time instead of relying on per-actor copied targets.
- Every eligible existing route-based visitor in a built district now receives the planner when at least one target exists; actors with an existing routine, job or seat are preserved. A newly registered compatible target in that district becomes available without editing actor routine lists. Cross-district movement and live district streaming remain open.
- Focused target-registry and startup-wiring checks added. All 27 repository smoke suites, embedded-module syntax and whitespace checks pass; WebGL gameplay remains unverified.

## Ratlaw 3.15.52 — Shared role-based weekly schedule templates

- Added shared weekly schedule templates resolved by stable role IDs. Explicit actor schedules override templates; template edits affect all matching actors; ambiguous matches fail safely. The existing Lantern Trio uses one recurring schedule template rather than three duplicate schedule definitions.
- Added coverage counts for template-scheduled actors and focused checks for reuse, edits, overrides, occurrence identity, ambiguous matches and unclassified actors. All 26 repository smoke suites, embedded-module syntax validation and whitespace checks pass. Complete automatic NPC lives, dynamic venue replanning for future districts, and in-world/browser execution remain open.

## Ratlaw 3.15.51 — Observed district simulation scope

- Following an NPC in another built district creates a validated scope containing the player's and followed character's districts. The scene reveals that district and adjoining context; NPC life updates and services continue in both active districts, and wildlife/decor animate in the observer's visible neighborhood.
- Added focused scope validation for remote observation, paired simulation, neighborhood visibility and invalid districts, plus startup wiring checks. All 25 repository smoke suites, embedded-module syntax validation, and whitespace checks pass. WebGL gameplay and two-client acceptance remain unverified.

## Ratlaw 3.15.50 — Personality-shaped visitor preferences

- Added immutable weekday/weekend preference templates for the four existing stable visitor personality labels. The profile retains all five semantic interests, including planned bowling, mini-golf and garden-rest activities; only currently runnable local activities may be selected.
- Existing route-based visitors across the five built districts receive a template at routine construction. Planning remains deterministic by stable actor ID and time window; the first Wildlands example retains its exact previous baseline and dialogue. No schedules, classifications, venues or activity actions were added.
- Added direct profile and runnable-activity planner coverage plus startup wiring checks. All 24 repository smoke suites, embedded-module syntax validation, and whitespace checks pass; WebGL gameplay and two-client acceptance remain unverified.

## Ratlaw 3.15.49 — Shared leisure profiles for routine visitors

- Extended the existing stable weighted-planner profile from one Wildlands example visitor to each of the existing route-based visitor routines in all five built districts that has at least two local registered routine targets. These actors use the existing deterministic activity planner, venue capability checks, route movement, reservations, arrival confirmation, work timers and host activity snapshots.
- Current runnable choices remain wildlife-viewing and refreshment stops. Bowling, mini-golf and garden-rest preferences stay dormant until venues and handlers are actually registered. The first Wildlands visitor retains its authored dialogue; other visitors keep their existing contextual fallback. No weekly schedules or actor classifications were fabricated.
- The routine visitor loop and locally authored target list still bound eligibility. The DEVMENU rate buttons and bounded 25 ms single-step control are now connected to the simulation clock; a source-level handler check covers active rate changes, rejection of steps while running, and one queued step while paused. This does not implement complete schedules, new venue discovery across districts, day-long lives, needs, lodging, departure/arrival, or complete co-op NPC state.
- Startup/source checks and the repository smoke suite are the release validation; WebGL gameplay and two-client acceptance remain unverified.

# Development Tracker — After the Tide

Historical baseline: December 7, 2026 • Park Life 2.3 • source commit `88b999b03468c0f10da2974a63380c3dd5b1771e`. Current source candidate: Ratlaw 3.15.84 (generic hard-shift routes pause off duty and resume later; WebGL verification pending), continuing the Ratlaw 3.10.1 repository lineage. Versioned save compatibility, stable player/NPC identity, owner-scoped inventory stacks, quest/activity progress snapshots and an idempotent owner-scoped reward ledger for quests, quizzes, stamps, discoveries, keeper encounters, penny collections and photo payouts is present in the existing save boundary. A graph-backed venue registry distinguishes declared capabilities from runnable handlers; deterministic weighted activity planning and a capacity-aware, clock-aware reservation lifecycle now cover existing route-based visitor routines across all five built districts when local targets qualify. Revisioned activity/reservation snapshots travel through the host-authoritative shared-world channel for planner-backed visitors; guests follow host state and smooth position updates. The 3.15.34 population profile registry and 3.15.35 bounded spawn-anchor/presence lifecycle now cover stable eligibility and logical occupancy for existing actors; a user-browser startup regression in 3.15.35 from arrival actors outside the old Wildlands graph bounds is corrected in 3.15.36 candidate; visible cross-district movement and network presence authority remain open. Other NPC routines and full schedules remain open. The canonical page/version and startup safety screen were browser-verified; this cloud browser has WebGL disabled, so gameplay, payout/reload and two-client acceptance remain open. Calendar gameplay is partial and co-op is not complete multiplayer.

Authority: [GAME_DESIGN.md](GAME_DESIGN.md). The owner authorizes each gameplay phase separately. This baseline is a source audit, not real-browser acceptance testing. No feature is marked Tested and functioning solely because code or simulated tests exist.

Status vocabulary: Not started; In development; Partially implemented; Implemented but untested; Tested and functioning; Blocked by a technical dependency.

| § | Requirement | Status | Evidence / remaining work |
|---|---|---|---|
| 1 | DEVELOPMENT DIRECTIVE | Implemented but untested | Master directive stored; phase-by-phase approval and documentation established. |
| 2 | ABSOLUTE FEATURE PRESERVATION REQUIREMENT | Partially implemented | 2.7 backup of 2.6 retained; exact source and registry parity verified; mock checks passed on mirror commit, subsequent small optimization syntax-checked. Browser acceptance pending. |
| 3 | OVERALL GAME VISION | Partially implemented | Five districts, live viewing, shops, farmyard, NPCs, astronomy; substantial expansion pending. |
| 4 | Livestreams Are a Foundational Feature | Partially implemented | All existing stream configurations preserved. 63 wildlife player configurations plus seasonal RattleCam research entry; current playback and permissions not individually verified. |
| 5 | Every New Animal or Astronomical Exhibit Requires a New Stream | Partially implemented | 3.3 four new habitats with distinct provider-published YouTube IDs and official/source links; current playback and embed acceptance pending. Existing 64 sources retained. |
| 6 | Mandatory Exhibit and Livestream Consistency | Partially implemented | 3.3 preserved old data/registry; four new IDs W-065–068, corresponding procedural species, facts, provider sources, photography and adoption entries. |
| 7 | Central Exhibit Registry | Partially implemented | 3.3 central registry 68 wildlife habitats, four new source-status entries. |
| 8 | Creative Livestream Integration | Partially implemented | Recessed windows and booths; unconventional integrations pending. |
| 9 | Livestream Reliability | Partially implemented | 2.4 retry, enlarged player and errors retained. 2.5 source-aware simulated foreground; provider-specific live/replay status and alternatives remain pending. |
| 10 | Absolute Mouse and Control Requirements | Partially implemented | 2.4 central modal state, clears drag/keys, automatic mouse release and restore request, browser-policy resume fallback, keyboard focus and closure. Simulated checks passed; actual pointer-lock verification pending. |
| 11 | Physical Buttons Must Directly Operate Objects | Partially implemented | 2.4 previous/next physical telescope buttons depress and directly switch camera; no redundant menu. Other controls and browser visual verification pending. |
| 12 | Universal Interaction Prompts | Partially implemented | 2.7 mirror interaction prompt and searchable destination added; existing E and physical control interactions retained. Full prompt audit pending. |
| 13 | Third-Person Camera Overhaul | Partially implemented | 2.7 rear/front/first-person cycle and configurable V/B/C/T shortcut, longer framing, sampled terrain/collider/bench obstruction avoidance with contraction and first-person fallback. Mock tests passed; full real-browser clipping coverage pending. |
| 14 | Player Character Animation | Partially implemented | 2.7 independent articulated avatar, moving upper/lower arms and legs, elbows/knees, shoes, head, customizable skin/hair/clothes, wave and hands-on-hips poses, motion-driven gait, seating, holding, eating and reaching. Camera and ride actions await their features. Stylized model and contact/animation quality require visual testing. |
| 15 | Player Reflections | Partially implemented | 2.7 five dedicated planar outfit mirrors use same avatar, equipped cosmetics and held props, including first person. One nearby 512×768 target active at a time. Three.js Reflector addon pinned to current version. Real reflection rendering/performance unverified; window, glass, water and metal reflections pending. |
| 16 | Physical First-Person Interactions | Partially implemented | 2.9 free physical digital camera with modeled hands, shutter movement/sound, zoom and capture; previous physical props retained. Actual grip/render acceptance pending. |
| 17 | Audio Balancing | Partially implemented | 2.4 reduces continuous noise gain by 30%; adds saved master, environment/crowds, animal calls, interface and live audio sliders. No separate music/weather/attraction channels yet; actual listening test pending. |
| 18 | Critical Animal Audit | Partially implemented | 2.5 every registered wildlife exhibit instantiates foreground models in simulation; 130 model instances across 50 procedural types; actual visual inspection and rendering failures still outstanding. |
| 19 | Species-Accurate Animal Models | Partially implemented | 3.3 four new stylized procedural models: bison, red-tailed hawk, giant Pacific octopus, honeybee; actual geometry fidelity pending. |
| 20 | Ground Contact and Habitat Boundaries | Partially implemented | 3.0 targeted z-fighting fix: habitat pocket top surfaces previously exactly coplanar with main pavilion floor. Raised solid substrates 0.045 m and moved associated model origins with them; adjusted water depth bound. Real WebGL visual inspection and broader mesh audit pending. |
| 21 | Animal Animation | Partially implemented | 3.2 adds intermittent head exploration, browsing posture and trunk movement without changing habitat travel bounds. Existing gait/swim animations retained; real visual check pending. |
| 22 | Species-Specific Behavior | Partially implemented | 3.2 adds modeled idle behavior variations and corresponding photographic behavior tags; not a full enrichment/feeding simulation. |
| 23 | Wildlife Intelligence and Individual Personalities | Partially implemented | 3.2 deterministic individual variation in idle behavior timing; richer wildlife intelligence pending. |
| 24 | Naturalistic Habitats | Partially implemented | 2.5 dedicated foreground model pockets, perches/roosts, dry penguin shelves, selective reef/kelp decoration, shallow simulated alligator pool, browse vegetation and polar rock details. Full naturalistic habitat redesign pending. |
| 25 | Animal Audio | Partially implemented | 2.5 adds low-volume, intermittent synthetic local wolf/elephant/penguin and other appropriate cues while retaining district audio. Field recordings, full species coverage and listening tests pending. |
| 26 | Realistic Park Geography | Partially implemented | 3.5 extends the existing Willow Bridge river east into a navigable lake, gated side promenade, dock, island and waterfront café; original path between Wildlands/Aviary retained. Real visual/collision acceptance pending. |
| 27 | Progression-Based Time System | Partially implemented | 3.7 clock capped at 8 simulated minutes/s; actual timing unverified. |
| 28 | Suggested Daily Journey | Partially implemented | 2.6 adapts existing order to morning Wildlands, midday Aviary, afternoon Ocean, dusk Hidden Kingdom and nighttime Observatory. Future attractions not built or scheduled. |
| 29 | Arrival-Coordinated Scheduled Events | Partially implemented | 2.6 five arrival-triggered keeper presentations wrap existing animal encounters; 8 seconds of preparation only while nearby and exploring, repeatable on demand, no expiration. Full scheduled entertainment, feeding, diving and show systems pending. |
| 30 | Post-Finale Nighttime Exploration | Partially implemented | 2.6 final route milestone sets night exploration without closing park; earlier regions remain accessible and clock never reverses. Simulated backtracking checked; planned fireworks/finale attractions pending. |
| 31 | Complete Park Map Redesign | Partially implemented | 3.5 Willow Lake, boardwalk, swan-boat rental and café indexed on park map; initial routing via bridge opening. Real browser navigation pending. |
| 32 | Physical Handheld Map | Partially implemented | 2.6 first-person map held in modeled hands with unfolding animation, interactive map panel, PDF brochure download. Six-object PDF/xref structure checked with stub JPEG, actual print/browser appearance pending. |
| 33 | Physical Navigation and Signage | Partially implemented | 2.6 23 public directory signs/boards including 10 mounted location-specific maps, plus existing signs and guides. Physical navigation and accessibility audit pending. |
| 34 | Toggleable Floating Labels | Partially implemented | 2.9.1 owner revision: overhead quest icons only, range presets and off mode; physical signs, E interaction prompt and explicit destination navigation retained. Mock checks passed; visual acceptance pending. |
| 35 | Cinematic Mode | Partially implemented | Cinematic and photo modes exist; actual behavior unverified. |
| 36 | Greatly Expand the Zoo | Partially implemented | 3.3 first expansion adds four habitats, nine model instances, four museum displays, four photography quests and four expansion pennies. Quality and verified source candidates prioritized; much larger species expansion pending. |
| 37 | Creative Exhibit Catalog | Partially implemented | 3.3 prairie overlook, raptor perch, octopus grotto with enrichment prop and educational comb/hive window. Integrated in spare court positions; full unconventional architecture/tunnels pending. |
| 38 | Observatory Preservation | Partially implemented | 2.8 dome, linked screen, education, spacecraft terminal and previous sources retained. |
| 39 | Nighttime Observatory Progression | Partially implemented | 2.8 dusk lighting and evening signage; staff routines pending. |
| 40 | Giant Physically Moving Telescope | Partially implemented | 2.8 larger fork-mounted telescope with eased azimuth/elevation movement, motor cue and eyepiece zoom. |
| 41 | Physical Telescope Controls | Partially implemented | 2.8.2 TURN LEFT/RIGHT and PREV/NEXT AIM physically rotate to adjacent camera stations; fine aiming retained in eyepiece. Eleven focused simulated checks passed; actual aiming and browser tests pending. |
| 42 | Telescope-Linked Livestream Screen | Partially implemented | 2.8.3 projected simulated sky and analog static during physical slew; acquisition overlay fades to selected source. Four original sky cameras and spacecraft sources preserved; actual browser playback pending. |
| 43 | Functional Simulated Astronomical Viewing | Partially implemented | 2.8 projected simulated eyepiece synchronized with actual telescope azimuth, elevation and zoom; illustrative fixed directions, not ephemeris. |
| 44 | Astronomical Discoveries | Partially implemented | 2.8 eight training targets and saved deduplicated observation journal; photography and rewards pending. |
| 45 | Observatory Atmosphere and Encounters | Partially implemented | 2.8 red path accents and mechanical status display; special encounters pending. |
| 46 | Default Player Camera | Partially implemented | 2.9 free permanent digital camera via K or inventory, 1–3x zoom, grid, Space capture, shutter animation/sound, count and modeled hands. Actual rendered WebGL JPEG path implemented; cross-origin video excluded. Mock capture only, real-browser JPEG acceptance pending. |
| 47 | Persistent Photo Gallery | Partially implemented | 2.9 IndexedDB gallery, 120-photo/24 MB limit, view/rename/favorite/delete/download JPEG, location/date/time, recognized subjects and ratings, submissions and filters by district/species/type/favorites. 3.15.68 blocks persistent deletion during the memory-only DEVMENU session; 3.15.69 labels temporary test changes and visibly disables saved-photo deletion and reward submission. Normal gallery remains readable. Mock storage reload passed; real persistence/download pending. |
| 48 | Wildlife Photograph Recognition | Partially implemented | 3.3 new wildlife identities automatically integrated into recognition, guide and adoption candidates; actual visual recognition pending. |
| 49 | Wildlife Photography Submission Booths | Partially implemented | 2.9 five physical Field Photo Labs, one per district, map and proximity interaction, individual and submit-all options; photos retained. All five approaches passed simulated validity check; real placement pending. |
| 50 | Suggested Photography Rewards | Partially implemented | 2.9 established globally one-time subject/behavior/enclosure claims and challenge rewards; later values adjusted to the existing economy. 3.15.21 routes each eligible subject and challenge payout through the shared owner-scoped claim contract while preserving legacy `photoLedger` keys. Legacy flags suppress retroactive awards; matching reward claims restore missing flags without repaying. Live farmability and save acceptance remain open. |
| 51 | Photograph Evaluation | Partially implemented | 2.9 five explained ratings based on visibility, framing, size and distance. Scenic photos allowed without a recognized subject. Actual score calibration and rarity/weather factors pending. |
| 52 | Photography Challenges | Partially implemented | 3.3 New Horizons four-species submitted-photo challenge and original district goals retained. 3.15.21 routes every existing challenge completion payout through a stable claim while preserving challenge IDs, current payout values, and legacy completion keys; actual challenge play remains untested. |
| 53 | Zoological Field Journal | Partially implemented | 2.9 physical journal adds photo progress, challenges and per-discovered-type illustrated pages with highest-rated or player-selected photo; field guide uses existing exhibit facts and discovered behaviors. Scientific taxonomy/ranges/diets/conservation entries and unknown silhouettes remain pending. |
| 54 | Photography Equipment Shop | Partially implemented | 2.9 equipment available at photo labs: 6x telephoto, 0.65x wide-angle and rose strap. Free camera remains sufficient. Macro/night/tripod/filter/body upgrades pending. |
| 55 | Quest Givers Throughout the Entire Park | Partially implemented | 3.3 four additional roving photography quest visitors, one near each new habitat; 34 quests total, tested patrols. |
| 56 | Quest Indicators | Partially implemented | 3.0 only quest overhead icons: gold !, muted active diamond, gold ? ready. Existing range/off controls preserved; no other floating labels. |
| 57 | Multiple Simultaneous Quests | Partially implemented | 3.0 concurrent active quest dictionary, independent completion, persistence of found/pinned/escort progress, confirmed abandon and reaccept. 3.15.12 adds owner-scoped snapshot validation for existing active quest state without changing quest IDs/objectives. 3.15.13 adds a distinct idempotent payout claim keyed by quest ID. Simulated simultaneous/out-of-order completion and contract smoke checks pass; real payout/reload and full escort walkthrough pending. |
| 58 | Physical Quest Journal | Partially implemented | 3.0 physical journal pages for active requests plus management panel, reward, giver, district, objectives, status, pin up to three, optional map marking of usual guest area and abandon. Completed count and relationship page retained; richer completed archive pending. |
| 59 | Quest Examples | Partially implemented | 3.0 seven implemented objective types: escort, lost doll, animal photograph, museum read, stamp, quiz and Moon observation. 30 requests across five districts; additional delivery, rare behavior, gift and hidden attraction missions pending. |
| 60 | Meaningful Branching Dialogue | Partially implemented | 3.0 branches for quest details, relevant sequential follow-up, directions, kindness, jokes, dismissal and apology; hidden request revealed in conversation. Existing scripted dialogue expanded, not fully unique dialogue trees. |
| 61 | Facial Expressions and Emotional Reactions | Partially implemented | 3.0 mouth and eyebrow expressions for concern, relief, gratitude, happiness, amusement, disappointment, curiosity and annoyance; reaction timers. Actual animations and facial fidelity pending. |
| 62 | Individual NPC Personalities | Partially implemented | 3.0 20 named new visitors with four personality styles; role and local context affect responses. Individual deeper backstories and full staff branching pending. |
| 63 | Persistent Relationships and Conversation Memory | Partially implemented | 3.0 stable district/name relationship keys, saved visits, bounded affinity and revealed requests; memory-aware greetings and forgiving apology branch. Gift and purchase memory not yet implemented. |
| 64 | Subtle Spoken-To NPC Indicators | Partially implemented | Owner preference 2.9.1 retained: no overhead speech or ordinary NPC indicators; 3.0 tracks conversations and disposition in journal instead. Existing quest symbols only. |
| 65 | Rewards for Natural Social Interaction | Partially implemented | 3.1 eligible visitors can offer a one-time region-specific item after positive interactions and affinity threshold; gift ledger prevents repeated payout. Wider encounter library pending. |
| 66 | Dialogue-Triggered World Discoveries | Partially implemented | Penguin photo booth exists and NPC hint is available; true conversation unlock still missing. |
| 67 | Independent Discovery Must Remain Important | Partially implemented | 3.2 five physical hidden rubber ducks, independently discoverable or hinted at in friendly conversation; persistent discoveries and one-time $3 reward. |
| 68 | Dialogue-Triggered Encounter Library | Partially implemented | 3.2 friendly guests can reveal directions to actual hidden duck props; local staff explain their current tasks. Wider encounter library pending. |
| 69 | NPC Information Networks | Not started | NPC information networks pending. |
| 70 | Consequences Without Excessive Punishment | Not started | Social consequence system pending. |
| 71 | Technical Dialogue Implementation | Partially implemented | Scripted dialogue functions; modular branching/state architecture pending. |
| 72 | Functional Pressed Penny Machines | Partially implemented | 3.1 ten physical presses, two per district, four designs each, contextual E interaction, visible coin/crank/output models, three timed crank turns and mechanical cues. $1–$2 charged only on completion; cancellation and duplicate guards. 3.15.20 routes collection-completion bonuses through owner-scoped claims; actual browser acceptance remains open. |
| 73 | Unique Penny Designs | Partially implemented | 3.3 four $2 expansion commemoratives P41–P44, separate $20 completion bonus, original 40-design and district rewards retained. Expansion completion now uses the stable personal claim `penny.collection.expansion.reward`; visual interaction remains untested. |
| 74 | Pressed Penny Album | Partially implemented | 3.1 saved album interface, empty slots, regional filters, dates, discovered machine location, map marking, completion percentage and PNG export. Regional $25 and full $100 completion rewards now use stable personal claims. Existing `pennyAwards` flags remain intact and do not grant retroactive payouts; physical held album, detailed embossed artwork and visual acceptance remain pending. |
| 75 | Functional Shops | Partially implemented | 3.1 adds carryable sea otter plush, owl figurine, moon ornament and mug to existing district shops; existing immediate-use purchase flow and avatar props retained. More shop types and all planned merchandise pending. |
| 76 | Animal Feeding Experiences | Partially implemented | Existing farmyard approved feeding retained; additional species-specific feeding experiences not implemented in 3.1. |
| 77 | Symbolic Animal Adoption | Partially implemented | 3.1 Wildlands adoption desk offers all 136 modeled wildlife/farm individuals; saved symbolic records, existing exhibit facts and available player photos, personalized PNG certificates. Full taxonomy, conservation status and individual personality profiles pending. |
| 78 | Underwater Observation Tunnel | Not started | Underwater observation tunnel pending. |
| 79 | Butterfly Conservatory | Not started | Butterfly conservatory pending. |
| 80 | Ferris Wheel | Partially implemented | 3.4 Lantern Wheel in Wildlands: 12 upright gondolas, 50-second full ride, $5 ticket, boarding platform, first-person camera synchronized to moving gondola, K photography, E early return and safe exit. Lights brighten at dusk. No walk-in cabin/third-person ride pose yet; actual browser ride and sightlines pending. |
| 81 | Swan Boats | Partially implemented | 3.5 three procedural swan boats (one rentable), $8 unlimited-duration rental, independent W/S propulsion and A/D steering, mouse look, wake/bobbing, K camera, E pathfinds to dock; 722 sampled return positions and focused autopilot checks passed. Direct boarding rather than walk-on animation; third-person rider and pedal animation pending. |
| 82 | Lakeside Cafés and Restaurants | Partially implemented | 3.5 Willow Café waterfront awning, two outdoor tables and four sit-able benches, string lights, toggleable synthesized original music and seven purchasable consumables including four new held food models. Enclosed dining interior, larger menu, real sound/render testing pending. |
| 83 | Moonlight Garden | Partially implemented | 3.4 small Moonlight Garden on observatory terrace with two benches, flowers, four lamps, animated wishing fountain. Koi pond/feeding, bridge, gazebo, waterfall, larger botanical garden, nocturnal wildlife/streams pending. |
| 84 | Park Transportation | Not started | Park transportation pending. |
| 85 | Carnival Games | Partially implemented | 3.6 four physical carnival booths (ring toss, basketball, claw and balloon gallery), animated canvas games, three timed skill attempts per $2 entry, claw lateral controls, actual hit/miss, inventory prizes and one-time completion per round; ring and basketball props move in the world. In-world aiming/throwing and real-browser acceptance pending. |
| 86 | Paint-Your-Own Pottery | Partially implemented | 3.6 Painted Paw Studio: five figurine designs, four individually configurable color regions, dots/stripes/plain pattern, live 2D preview, personalized names, $6 save, 40 persistent creations, downloadable PNG. Direct brush painting, 3D glazed figurines and seasonal designs pending. |
| 87 | Flower Shop | Implemented but untested | 3.12.0 Petals & Lanterns and the Curiosity Shop offer a saved custom arrangement: four color palettes, three wraps and three stem counts, physical hand-held bouquet model, $8 purchase, equip and reload persistence. Personalized gift messages and browser acceptance remain pending. |
| 88 | Wishing Fountain | Partially implemented | 3.4 fountain interaction accepts private local written wish (120 characters), $1 coin toss, animated trajectory/splash cue, journal and persistent save (most recent 30). Scrapbook and real visual verification pending. |
| 89 | Personalized Admission Tickets | Implemented but untested | 3.11.0 named day pass produces a branded personalized PNG with issue date and ticket ID; browser download not verified. |
| 90 | Souvenir Photo Booths | Partially implemented | 3.6 two physical souvenir portrait booths (Ocean penguin and Observatory starlight), clone actual avatar with equipped cosmetics, three poses, three backdrops, three frames, optional caption, free preview and $3 saved JPEG. Existing photo storage and distinct filter, no research payout or multiplayer claim. Actual WebGL crop, visual quality and reload pending. |
| 91 | Hidden Personal Messages | In development | 3.13.3 fixes child-object world coordinates for proximity/targeting, guarantees fallback placement in every district and preserves one-time saved rewards. Owner supplied `Uncaught ReferenceError: buildHiddenLettersSafe is not defined`; 3.13.4 fixes the missing function boundary that nested this helper outside module scope. Module syntax and helper-scope checks pass. Actual WebGL-enabled browser startup, prompts, reading UI, visual placement and save reload remain unverified; the available cloud browser has WebGL disabled. |
| 92 | Jukeboxes and Music | Implemented but untested | 3.11.0 adds five physical, staffed district jukeboxes, four original synthesized instrumentals per cabinet, proximity-based playback and existing Music/master/mute controls. 3.11.0 also equips binoculars with a B-key magnified first-person wildlife view; actual browser visual acceptance remains outstanding. A T-key flashlight also equips a modeled hand prop and adjustable on/off spot light; browser light falloff remains unverified. Browser sound and placement remain unverified. |
| 93 | Hanukkah Celebration | Implemented but untested | 3.11.0 seasonal Festival of Lights gathering appears during the Hebrew Hanukkah date window; modeled menorah, host, lighting sequence and synthesized cue. Browser rendering/audio pending. |
| 94 | Scheduled Entertainment | Partially implemented | 3.2 keeper talks, diver, jazz plus 3.11.0 seasonal Hanukkah, fountain and fireworks events on the nightly schedule. Other events and browser acceptance remain. |
| 95 | Keeper Talks and Animal Presentations | Partially implemented | Five supervised keeper encounters; scheduled presentations pending. |
| 96 | Live Music | Partially implemented | 3.8 Lantern Trio performs an original scheduled synthesized set; 3.15.71 projects its musician schedules from the event cast and weekly event slots rather than a separate role template; future event builders can use the same adapter. 3.15.72 labels event-derived schedules in diagnostics; 3.15.73 merges event commitments with existing schedules and reports hard-time conflicts; 3.15.74 makes the highest-priority active window the current commitment; 3.15.75 blocks new flexible visitor plans during hard commitments and clears an active cast member’s leisure route/reservation when the show begins; 3.15.76 bounds event-hold history to one check per planning window. 3.15.77 keeps cast commitments in a distinct actor projection, composing them with role templates while preserving the template link so future shared-template edits flow to event-assigned NPCs; snapshots and composed hard-time validation include projections. 3.15.78 refreshes event entries from the complete post-build event set, replacing changed show slots and removing stale actor assignments while preserving the underlying authored and role-template schedules. 3.15.79 prevents shared-template registration or replacement from introducing hard-time collisions with affected cast projections, leaving the prior template intact on rejection. 3.15.80 also refreshes the DEVMENU projection result map with the registry so removed cast assignments do not remain in inspection. 3.15.81 passes the active flexible schedule activity and priority into visitor planning, biasing eligible choices while keeping other interests as fallback. 3.15.83 preserves the resolved activity identity in generic routine history and exposes it beside the concrete task in the inspector. Complete schedule execution remains open. 3.11.0 adds staffed physical jukeboxes with original district music. Actual browser audio remains unverified. |
| 97 | Illuminated Fountain Shows | Implemented but untested | 3.11.0 evening fountain sequence animates the existing Moonlight Garden wishing fountain at its scheduled event; visual/audio acceptance pending. |
| 98 | Evening Fireworks | Implemented but untested | 3.11.0 scheduled night finale animates colored sky bursts and synthesized audio; browser visuals/audio pending. |
| 99 | Employee Routines | Partially implemented | 3.2 five groundskeepers have collision-checked local routines between display approaches, sweeping/inspection gestures and props. Tasks alternate without player input and pause for conversation. 3.15.83 history identifies their shared scheduled work activity separately from the concrete sweep/inspect task. More staff roles and service jobs pending. |
| 100 | Keeper Vehicles | Partially implemented | 3.2 one compact driven maintenance cart in Wildlands on checked 14 m route, waits at endpoints and yields to nearby visitors. Delivery/unloading/boarding and broader service routes pending. |
| 101 | Aquarium Divers | Partially implemented | 3.2 one recurring virtual diver in Kelp forest, 5 s arrival preparation, 32 s animated swim and tool motion, bubbles, exit and 45 s cooldown; photo recognition registered. Real visual inspection and more tank tasks pending. |
| 102 | Ambassador Animal Encounters | Partially implemented | Five modeled keeper encounters and return thresholds; expanded ambassador encounters pending. |
| 103 | Guests as Living Characters | Partially implemented | 3.2 17 existing non-quest visitors receive activity routes, camera/refreshment props and task poses; 30 quest patrols unchanged. More family, group, seating and cross-district behavior pending. |
| 104 | Encounter System | Partially implemented | 3.2 arrival-based diver cycle and persistent hidden-detail discoveries added; wider random encounter engine pending. |
| 105 | Cute Animal Encounters | Not started | Random cute encounters pending. |
| 106 | Funny and Heartwarming Guest Encounters | Not started | Random guest encounters pending. |
| 107 | Employee and Zookeeper Encounters | Not started | Random employee encounters pending. |
| 108 | Secret Rooms and Unexpected Locations | Partially implemented | Five existing walk-in rooms (retired carriage, greenhouse, photographer’s darkroom, archives, and Camera Room) and five hidden rubber-duck details remain in the park. 3.15.17 makes first-time room and Easter-egg rewards owner-scoped and idempotent; the broader secret-location catalog, concealment audit, and solo/co-op acceptance remain open. |
| 109 | Interactive Environmental Quirks | Partially implemented | 3.2 inspectable duck props, schedule boards and animated cart; no new floating labels. |
| 110 | Running Jokes and Recurring Characters | Partially implemented | 3.2 recurring rubber-duck gag with five named variants; more recurring characters pending. |
| 111 | Romantic and Wholesome Encounters | Not started | Romantic encounters pending. |
| 112 | Rare and Unexpected Events | Not started | Rare events pending. |
| 113 | Fundamental PDF Redesign | Partially implemented | Three simple PDF souvenirs, structural test only; authentic redesign pending. |
| 114 | Admission Tickets | Not started | Admission ticket documents pending. |
| 115 | Animal Adoption Certificates | Partially implemented | 3.1 personalized PNG adoption certificate exists; authentic photo/seal/signatures pending. |
| 116 | Wildlife Field Journal | Partially implemented | Downloadable simple field guide; authentic illustrated journal pending. |
| 117 | Astronomy Observation Documents | Partially implemented | Star map keepsake PDF; accurate observation records pending. |
| 118 | Pressed Penny Collection Documents | Partially implemented | 3.1 PNG collection page export exists; authentic booklet pending. |
| 119 | Postcards | Partially implemented | Simple postcard PDF; authentic redesign pending. |
| 120 | Additional Authentic Artifacts | Not started | Additional documents pending. |
| 121 | Comprehensive Digital Scrapbook | Not started | Scrapbook pending. |
| 122 | Authentic Scrapbook Design | Not started | Scrapbook design pending. |
| 123 | Beautiful Nighttime Environment | Partially implemented | 3.2 gradual increase in existing lamp emissive intensity at dusk; broader nighttime lighting pending. |
| 124 | Distinct Environmental Identities | Partially implemented | Five district themes and audio; visual refinements pending. |
| 125 | Relaxation and Scenic Exploration | Partially implemented | Benches, picnic tables and viewing; expanded relaxation pending. |
| 126 | Weather and Environmental Changes | Partially implemented | 3.12.0 adds a progression-timed Wildlands shower, animated camera-relative rain, overcast fog, water cues and a post-shower rainbow with a saved first-sighting flag. Only one short scripted weather cycle; persistence, broader weather and browser visuals/audio remain pending. |
| 127 | Balanced Gameplay Loop | Partially implemented | 3.1 adds inexpensive collectible purchases, one-time regional/full collection completion bonuses, adoption purchases and one-time social gifts. Prices chosen to fit current park economy; balancing pending. |
| 128 | Save System | Partially implemented | 3.6 carnival best scores and play counts, pottery recipes and metadata saved in existing local save, portraits stored using existing photo IndexedDB. Simulated persistence paths verified; actual reload pending. |
| 129 | Performance Optimization | Partially implemented | 2.9 JPEG width up to 1280px, 120 photos/24 MB cap, five-card gallery pagination and shutter-only recognition. Actual raycast/render latency and memory profiling pending. |
| 130 | Interface and Accessibility | Partially implemented | 3.7 added controls reference, shortcut labels and jump; full keybinding and accessibility audit pending. |
| 131 | Mandatory Functional Standards | Partially implemented | 3.6 36 full simulated runtime checks, eight game/collection focused checks and six portrait preview/encoding focused checks passed; exact existing source parity and syntax checked. |
| 132 | Mandatory Gameplay Testing | Partially implemented | 3.6 mock runtime verifies all seven placement/approaches, four game success paths, missed shots and guards, pottery save and patterns, avatar clone/cosmetic metadata and preview/save/failed encoding. Actual WebGL, animation appearance, input timing and storage/download quality unverified. |
| 133 | DEVELOPMENT PRIORITY ORDER | Partially implemented | Superseded by Ratlaw revised 14-priority order; initial reconciliation and critical corrections underway. |
| 134 | FINAL EXECUTION REQUIREMENTS | Partially implemented | 3.6 backup branch, exact existing wildlife/museum/sky/space source and registry parity, no new dependencies, no new live animal or sky exhibits. |

## Preservation and regression gate

- [x] Snapshot source commit on `backup/park-life-2.3-before-master-plan`.
- [x] Enumerate configured wildlife, museum and sky entries from source.
- [x] Preserve game source and existing localStorage schema during documentation setup.
- [ ] Real desktop playthrough, console and performance profiling.
- [ ] Individual exhibit, species/model, sound and livestream availability/authorization audit.
- [ ] Actual interface, camera, purchase, animal, quest, PDF and save/reload regression checks.

The 2026-12-08 owner directive supersedes prior phase gating for this single-player sprint. Multiplayer and cooperative play are postponed indefinitely. Record changes, tests, blockers and temporary regressions in CHANGELOG.md.

## Priority 1 — 2.4 regression results (2026-12-07)

- Source parity: identical embedded wildlife/museum/sky JSON and ISS source definitions compared with backup; 64 wildlife entries, 30 museum entries, 4 sky and 2 ISS sources; 76 NPCs, 8 shops/counters, 20 items, 10 guest missions, 14 stamps in mock startup.
- 18 checks passed in lightweight DOM/Three.js simulation on first 2.4 commit: startup, automatic pointer request, modal input clearing, stale purchase rejection, held food, partial bite saved, exactly-once consumption, journal turn cancellation, cosmetic ownership, E close, animal transfer, keeper return, lost mission, enlarged camera frame, frame cleanup, direct sky button, stationary dome, audio controls, reset cleanup. Follow-up interrupt/legacy inventory guards passed syntax validation only.
- The real browser could not be accessed through the available unmetered route. Pointer lock, actual video playback/audio, 3D button targeting/appearance, rendering and performance remain unverified. Do not mark these as Tested and functioning based on simulation.
- Remaining Phase I audit: source identity, current availability, authorization, model/species alignment, fallback alternatives, actual autoplay and audio in browser. No new exhibit or stream added.

## Priority 2 — Park Life 2.5 regression results (2026-12-07)

- Final game commit `0b8314e7da4452370d5cdc1aa610e3aeb057fe21`. Backup 2.4 blob `7ec4ce4f0e5ad27a18e57153843ada71c4e0fe26` verified. Exact embedded wildlife, museum, sky and spacecraft configuration parity.
- 64 exhibit entries, 63 configured wildlife stream entries (one seasonal research display without embedded feed), 30 museum entries, four sky and two ISS source definitions unchanged. 130 simulated foreground models across 50 types; district counts 30 / 25 / 56 / 19. Existing 76 NPCs, 8 shops, 10 guest missions and 14 stamps unchanged.
- 13 mock-runtime checks passed: startup, registry count, model count/types, primary and secondary assignments/approximate static bounds, penguin assignments, sea nettle pulsing, marine mammals, finite animation and bounded water model origins, food, journal, keeper return, lost quest and telescope. These tests use approximate geometry and DOM/Three.js stubs, not a real rendering engine.
- Identified and repaired a mixed-species count bug that duplicated secondary animals instead of instantiating primary fur seals, snakes and badgers. Verified primary and secondary model coverage after correction.
- Representative provider subject cross-checks: Monterey Bay Aquarium, Cornell Lab, Alveus Sanctuary, Project RattleCam. These confirm habitat/subject compatibility for selected entries, not current embedded playback or permission of every ID.
- Outstanding: real WebGL rendering and frame rate, animated mesh collision/ground contact, individual camera playback/source accuracy/authorization, deeper animal behavior and audio realism. No paid API, new external dependency, or new exhibit stream. Do not mark complete. Public deployment not independently verified.

## Priority 3 — Park Life 2.6 regression results (2026-12-07)

- Backup branch `backup/park-life-2.5-before-geography`; backup blob `cccd134dfc1727337ac7821e384a881d7ea3302d`; final game commit `61e6cc7550351d43eca5a8237b001ae5753d1e5c`. Exact preserved embedded wildlife/museum/sky data, animal registry and spacecraft sources. Existing 64 exhibit entries, 130 wildlife models, 50 model types, 30 museum installations, 76 NPCs, 8 shops, 10 missions, 14 stamps and original feed configurations retained.
- 165 public searchable map entries, 23 directory signs including ten mounted static location maps, four added rest courts and existing hilltop arrival terrace, 44 benches total, five arrival-triggered keeper experiences.
- 27 final mock-runtime checks passed: startup at 8am, 64/130 counts, mounted maps, idle/forward/backtrack and saved progression, physical map opening/folding/closing, destination and route selection, navigation modes, cinematic independence, event preparation/paused departure/ready/attendance, finale and backtracking, food, journal, keeper, quest and telescope. All five district stream budgets exercised in mock runtime. Brochure PDF six-object header/xref structure passed using a stub JPEG. Actual JPEG appearance/download, real rendering, source playback, performance and controls remain unverified.
- Implemented time by forward-only longitudinal route progress, not a real-time clock; quick travel can advance this mark. Existing layout retained rather than wholesale relocation. Keeper events reuse existing interactive encounters; not new live animal feedings or entertainment shows. The night finale is a progression state, not fireworks. Future attraction categories have no current stations; map is a stylized coordinate-derived schematic, not a fully illustrated geographic brochure with all future features. No new dependencies or streams.

## Priority 4 — Park Life 2.7 regression results

- Backup branch `backup/park-life-2.6-before-player-overhaul`; original blob `1acbbf2751e4138505b429eff8e6bf07376c9b9b`. Exact embedded exhibit/museum/sky data, wildlife registry and ISS configurations match backup. No prior source removed. Final commit `fc4fb797ae06e35a47abfd142c6e9a54c283239f`.
- 24 mock runtime checks on `9e41c36a71855e9758d1fddd9132a0ce7565044f` passed: startup, preserved model/NPC counts, rear/front/first-person views, wave pose, boundary contraction, five mirrors/single active, first-person visibility restore, skin/hand consistency and saved appearance, bouquet/plush/daypack, food priority and restore, world book and page turn, map body prop, keeper carry and return, seating, telescope and progression. Final follow-up caches static bench positions, avoids repeated texture updates and resets gait on jump; syntax-checked only.
- Five mirrors at safe candidate locations, one per region: Wildlands (-11,17), Aviary (-11,237), Ocean (-11,391), Hidden Kingdom (-11,601), Observatory (-11,809); interactive approach. Map has 170 entries, catalog 22 items, 76 NPCs and 130 foreground wildlife models retained. Reflection test used a stub callback, not actual pixel output. The CSS3D livestream layer will not be captured by WebGL Reflector; no claims of window/water reflections. No photography capture, rides or penny machines in this phase. Public deployment and actual desktop graphics unverified.

## Priority 5 — 2.8 regression results

Backup: `backup/park-life-2.7-before-observatory`. Final game commit `880696e2c5b61c6d5a6f4bac908d43a2b13b00c6`. Exact original wildlife/museum/sky JSON, wildlife registry and original NASA spacecraft definitions preserved. 27 simulated checks passed on d3e9c9cf, including startup, counts, 12 controls, smooth rotation, elevation, zoom, fixed-coordinate projection, independent feed selection, log deduplication and saving, and previous food, journal, map, keeper and lost-doll interactions. Final follow-up synchronized background stars and updated plaques/signage; syntax and source parity checked. Real browser rendering, source playback and permissions, continuous hold controls, actual astronomy ephemeris, extra lunar/solar sources, staff routines, photography and special encounters remain outstanding.

## Priority 5 owner correction — 2.8.1

The telescope's actual horizontal movement determines which remote sky feed appears on its linked screen. Four virtual azimuth sectors correspond to the four preserved sky cameras. Previous/next target controls physically slew the instrument; manual rotation also changes the selected source when it settles in a different sector. Elevation and magnification refine the simulated eyepiece. The screen keeps its previous camera during movement and switches once on arrival, avoiding needless reloads. Dome/player remain stationary relative to telescope commands; spacecraft terminal independent. Commit `e9cf9049a1f5511eb790ffc44d46443ccd0682b1`; nine focused simulated tests passed, source parity and syntax checked. Actual deployed visual and playback testing pending. This supersedes any previous statement that sky camera selection is independent of telescope aim.

## 2.8.2 — Direct telescope turns (owner clarification)

The physical TURN LEFT and TURN RIGHT buttons now rotate the instrument one full camera station per activation, exactly like PREV/NEXT AIM. The screen stays on the previous feed until the telescope reaches its new heading. Fine azimuth adjustments remain in the simulated eyepiece; same-station fine aiming, tilt and magnification do not reload the feed. Quick travel settles selection without unnecessarily starting playback. Original four sky sources, all wildlife/museum data, model registry and all spacecraft sources preserved. Eleven focused simulated tests passed; syntax checked. Commit `92cf9715d979bd3791652fbd7dd220158d30086b`. Actual rendering and stream playback unverified. Priority 6 photography not started.

## 2.8.3 — Telescope acquisition animation

During physical telescope rotation/tilt, the linked screen displays an opaque simulated moving sky with dense translucent analog grain and scanlines. Stars and haze are projected from the instrument's actual changing azimuth/elevation. After a new camera sector is reached, the new player loads behind the acquisition layer; the layer fades over 260 ms when ready (minimum 500 ms, maximum 2.6 seconds of acquisition wait) or on reported error. Provider readiness is not proof of video playback. Same-sector adjustments retain the existing iframe, and the original stream audio is suppressed during the effect. One reusable canvas is used; leaving the observatory clears the effect. All existing camera configurations preserved; no new media dependencies. Twelve focused simulated transition checks passed, syntax and source parity verified. Game commit `af0ff941439606da7420f57678e09599580dfce5`. Real browser visual quality, performance and playback remain unverified.

## Priority 6 — Park Life 2.9 / Through the Lens

- Pre-change branch `backup/park-life-2.8.3-before-photography`; final game commit `2d095c83d949aefc3d20fcd5f4cdc4f551db47ac`. Exact embedded wildlife/museum/sky JSON, wildlifeRegistry, spacecraft sources and added Sen source preserved.
- Free camera K, shutter Space, G gallery, +/- zoom, optional thirds grid, camera model and shutter effect. WebGL render copied to JPEG after removing HUD/held-camera props; existing inactive exhibit display substitutes for cross-origin iframe image only in captured image, not normal gameplay. No fabricated animal images or actual external video capture claim.
- Five physical photo labs at simulated valid approaches: (-13,6.7), (-18,234.7), (-18,392.7), (-18,598.7), (-13,798.7). IndexedDB image/metadata records; gallery 120 photos / 24 MB limit, JPEG export, filters, sort, rename, favorites, deletion, submissions. If storage fails, session-only images with warning. First photo and challenge payouts stored with wallet; previous payouts survive photo deletion and visit resets. Three optional equipment upgrades; nine permanent challenges. Journal now generates illustrated discovery pages from player images and allows selecting a featured photo.
- Tests: 21 initial mock-runtime checks including startup, five labs, map index, 64 exhibits/130 wildlife/30 museum entries, zoom, mock JPEG capture, no-hit recognition, restoring camera, reward dedup, save ledger, deletion, new individual, gallery, journal and telescope. Final refinement eight focused mock checks: best photo, chosen photo, page parity, ambassador type, dedup, paid claims, storage reload and deletion/feature cleanup. Actual WebGL pixels, IndexedDB implementation, download, recognition accuracy, raycast performance and in-browser visual acceptance not verified. No claim of real livestream pixels or new animal behaviors. Rare/young animal rewards, rotating events, complete naturalist taxonomy and further equipment remain pending. Priority 7 awaits authorization.

## 2.9.1 — Roaming quest guests and quieter navigation (owner detour)

All ten existing quest guests receive collision-checked local patrol loops within 15 m of their familiar starting areas after geography and photo labs are built. They stop and face the player when approached or in dialogue, resume after a short pause, and continue roaming during lost-object quests; escort guests retain their destination-following behavior and wait if the player falls behind. Completed guests resume patrols and lose their quest icon. Only unfinished quest guests have overhead symbols (gold ! or active quest symbol); removed floating exhibit/shop/activity/NPC labels and the nearby activity list. Physical signage, contextual E prompt, map/search and explicitly selected destination guidance remain. Navigation presets now change quest-marker range or hide them. Game commit `baf6733f66b40900d315c36d970d80c36c829e7a`. Seventeen mock-runtime checks passed, including movement in all five districts, conversation hold, lost-object patrol, marker filtering/removal, immersive mode, startup and content preservation. Actual browser movement, appearance and deployment remain unverified. Priority 7 full quest expansion not started.

## Priority 7 — Park Life 3.0 / Stories Along the Way

- Backup: `backup/park-life-2.9.1-before-social`. Final game commit `164a0fb3cb45b06806cb57c63ce5379c5c555da8`. Existing 64 wildlife entries, 130 wildlife models, 30 museum installations, sky/ISS sources and five photo labs preserved. Exact source and registry parity checked.
- 30 quest givers (six per district), 96 NPCs total; all quest guests have local patrols. 20 new requests, seven objective types overall. Five hidden quiz requests, evening Moon observation gated at 19:00. Original ten requests preserved. Active quests can coexist, save progress, independently complete, pin up to three, locate guest area, abandon and reaccept. Completion rewards and disposition retained. Physical journal adds request pages and acquaintances. Only quest icons remain overhead.
- Branching dialogue: context-specific request follow-ups, local advice, compliment, joke, dismissal and apology. Four personality styles, saved conversation count/affinity/reveal status, mouth and brow expressions. Relationships forgiving. Keeper/shop-specific conversation overhaul and deeper quest types still pending.
- Targeted mesh fix: pavilion floor top was `base`; animal pocket floor also ended at `base` (both land and water), causing coplanar depth conflict. Pocket substrate top now `base + 0.045`, associated animal model origin raised by the same amount and water depth reduced accordingly. This resolves an identified code-level overlap; not an exhaustive mesh audit or verified visual repair.
- 22 final mock checks passed: startup, six quest givers per district, patrols, old content, simultaneous lost missions, out-of-order turn-in, duplicate reward prevention, independent photo objective, hidden dialogue reveal, quiz objective, emotional reactions, relationship repair, saved payload, quest manager, journal, escort path/completion and evening availability. Actual browser rendering, real reload, path traversal, all dialogue and source playback remain unverified. Priority 8 awaits authorization.

## Priority 8 — Park Life 3.1 / Little Treasures

- Backup branch `backup/park-life-3.0-before-collecting`; final game commit `12fde649582f33b97dd2fb3736d4c38e1d109bcb`. Ten physical penny machines, two in each district, 40 unique numbered designs. Standard designs $1, commemorative $2. Select design, animated insertion, three crank turns, mechanical cue, elongated coin appears, single purchase on completion. Cancellation and out-of-range guard. Collection completion awards $25 per district and $100 for all designs, once each. Album opens with L, inventory or journal; includes regional filters, empty slots, dates, discovery locations, map marking and downloadable PNG collection pages.
- Four new carried souvenirs in existing shops: otter plush $14, owl figurine $9, copper moon ornament $10, ceramic mug $8. Symbolic animal adoption desk in Wildlands, 136 individual virtual residents (6 farmyard at $30, 130 exhibit models at $50), existing exhibit information and available player photos, personalized PNG certificates, saved journal records. One-time region-specific gifts from eligible friendly NPCs. No real donations or expanded feeding claims.
- 27 final mock checks passed: startup, ten machines, 40 unique designs, valid approaches, ten map entries, all 30 quest routes, discovery, insertion, early completion guard, crank readiness, three turns, duplicate prevention, cancellation, regional bonus, album, export path, adoption desk, purchase availability, recorded adoption, certificate path, four carry props, one-time gift, save payload and existing content. Exact wildlife/museum/sky data, registry and spacecraft source parity verified. Mock renderer/canvas only; actual images, animations, sound, browser reload and performance unverified. Physical hands-held album, actual embossed designs, seasonal/secret machines, wider feeding, full adoption profiles and economy balance remain incomplete. Priority 9 awaits authorization.

## Priority 9 — Park Life 3.2 / A Living Day

- Backup `backup/park-life-3.1-before-living-world`; final game commit `32404b42d794ef7c2ed75d8275028f51b50d9ec1`. 101 NPCs total; 22 local routine participants (five groundskeepers and 17 existing ordinary visitors), 30 quest patrols retained. Route to existing exhibit approaches and refreshment areas, alternate travel with task poses/props; staff sweep/check displays, guests photograph or drink. Conversations interrupt routines. One Wildlands maintenance cart on a checked 14 m route at x=-3.7, z=58–72, yields near player or pedestrians; no boarding, unloading, or hard dynamic collision yet.
- Five actual physical schedule boards link keeper presentations and recurring Kelp forest virtual diver. Diver prepares for five seconds nearby, swims with bubbles and a cleaning tool for 32 seconds, then exits for 45 s cooldown. Diver is a recognizable photo attraction, not a new livestream. Five independently discoverable named rubber ducks, friendly dialogue hints and $3 one-time rewards; saved journal discoveries. Lamps brighten at dusk; intermittent modeled browsing/head/trunk behaviors and corresponding photo tags. No new overhead labels.
- 20 full mock runtime checks passed on initial implementation: startup, preserved counts, routines, quest patrols, five secrets, five boards, cart/diver, staff route/task/continuation, cart motion/yield, diver prepare/appear/exit, reward dedup, journal/save, all districts. Seven focused checks passed after refinements: elephant trunk behavior, movement tag, stale-tag clearing, diver world approach, tool entry/exit and nighttime lamps. Exact original source/registry parity and syntax checked. Actual WebGL visual quality, cart and guest path interactions, audio, photo recognition, persistence and deployment unverified. Additional staff behaviors, group and cross-district routines, vehicle delivery, broader secret encounters, scheduled music/fountain/fireworks and full mesh audit pending. Priority 10 awaits authorization.

## Priority 10 — Park Life 3.3 / New Horizons

Backup `backup/park-life-3.2-before-expansion`; final game commit `ecac1ec0e913cfbd56c87a52ea9f3db030aaf9e3`. Four new habitats: W-065 Bison prairie overlook (Parks Canada/explore.org, WjxG5mHc3kg), W-066 Red-tailed hawk observation perch (Cornell Lab, afsaYKQ3vac), W-067 Giant Pacific octopus grotto (Oregon Sea Grant, mWBiD577YHQ), W-068 Honeybee observation hive (BeeStream hive entrance, CIYS0wDuqEs). Provider-published video IDs researched 2026-12-07; actual current live/embedding status unverified. OSU's separate OctoCam page reports unavailable stream; do not assume the new southern source is playing. Bee camera is exterior entrance, simulated comb is educational. Each habitat occupies an additional site in the last existing court; old placements and all original source configurations retained. Four species-specific procedural models, nine additional animals (139 total), four educational displays (34 total), four roaming photo quests (34 total), 105 NPCs. New Horizons submitted-photo challenge $200, four additional $2 pennies P41–P44 with separate $20 reward. Original photo collection goals and 40-penny bonuses preserved. Map, photography metadata and adoption list integrated (145 virtual residents).

26 initial full mock-runtime checks passed, including all four walkable viewing approaches, model animation, map entries, photo registry, active stream candidates, quests, existing stations and telescope. Four focused checks after the collectible refinement passed (original photo goal, original penny award, expansion award, duplicate guard). Syntax and old source parity verified. Real visual/mesh, playback, download and deployment acceptance pending. Broader botanical gardens, unusual habitats, expanded astronomical experiences and further species remain outstanding. Priority 11 awaits authorization.

## Priority 11 — Park Life 3.4 / Moments Together (first installment)

- Backup branch `backup/park-life-3.3-before-date-night`; final game commit `eab1bd37b3a07b976f50ad0ffc23340491a4723b`. Lantern Wheel in Wildlands, approach (-35,167.9); Moonlight Garden wishing fountain in Observatory, approach (-21,826.75); Petals & Lanterns florist approach (-22.5,833.9). All three map-indexed and collision-checked in simulated runtime. No additional floating labels. All existing 68 wildlife exhibits, 139 animal models, 34 museum displays, 44 pennies, 34 quest givers and all original data retained.
- Lantern Wheel: twelve counter-rotating gondolas, 10.3 m wheel diameter, $5 full revolution (50 s of active play), first-person seated-height camera coupled to the gondola, free look and K camera, E/Escape accelerate return to platform, restores prior view on exit. Quick travel cancels without duplicate completion. No elapsed-time progression from riding; earlier Wildlands site can be revisited after dusk. Actual physical stair walking/third-person rider animation, panoramic sightlines, rotation appearance and safe exit in real browser pending.
- Compact Moonlight Garden: flower beds, two benches, four lamps and tiered animated wishing fountain. $1 written wish, coin trajectory, splash cue, last 30 wishes stored locally, journal count and recent entries. Florist sells existing $6 pink/cream carryable bouquet; custom arrangements pending. No koi/wildlife added; full pond, gazebo, bridge and nocturnal habitat streams remain pending.
- 19 initial mock checks and 20 final mock checks passed. Final checks covered startup, existing counts/patrols, three sites and map entries, valid approaches, ticket/de-duplication, panorama math and upright cabins, camera mode, return/time preservation, travel cleanup, wish purchase/coin flight/landing, save/journal, bouquet purchase/carry, nighttime lamps and photo registry. Exact existing wildlife/museum/sky/space data preserved. Actual WebGL, audio, pointer lock, screenshot capture, reload and public deployment not verified. Remaining Priority 11 includes swan boats, lakeside dining, garden expansion, transportation, carnival games, pottery, personalized tickets, photo booths, private messages, jukebox, Hanukkah and entertainment/fireworks. Do not mark phase complete.

## Priority 11 — Park Life 3.5 / Willow Lake (second installment)

- Backup `backup/park-life-3.4-before-lake`; game commit `deb126b40bf28f472a33cb9bd1e36972b3ff8cbd`. Extended river east of Willow Bridge (between Wildlands and Aviary) with edge-joined water surfaces, boardwalk through opening in east bridge rail, dock, planted island and signposts. New deck is walkable only within its defined bounds; water remains impassable on foot. Existing main bridge and original exhibits/streams preserved.
- Swan boats: three original procedural boat models, one player-operated rental ($8). W/S propulsion, A/D steering, arrow alternatives, independent free look, bob/wake, first-person camera, K photo mode, E autopilot return with collision-aware path around island and moored boats. Modal pauses travel, quick travel cancels, prior camera restored; saved completed-trip count, no simulated clock advancement while boating. Boarding is immediate via rental interface rather than physical walk-on animation. No multiplayer, additional wildlife habitat or associated new stream.
- Willow Café: seven food/drink choices, two outdoor tables/four usable benches, awning, display props, string lights, toggleable synthesized original ambient chord pattern. New held tea ($3), cocoa ($4), croissant ($4), garden sandwich ($8) use existing purchase and consume animation pipeline. Café and dock map-indexed, no overhead labels. Enclosed dining interior, visible pedal/player ride animations, broader menu and richer music remain pending.
- 18 full simulated runtime checks passed on initial implementation (startup, existing content, deck/blocked water, map, transaction guard, propulsion, steering, camera, safe return, tea, new food models and save). Refined collision-aware path tested from 722 sampled navigable starts with no sampled path failures; seven final focused checks passed (table clearance, obstacles, path around island, modal pause, water-bound movement, return and camera restoration, idempotent completion). Syntax and exact original wildlife/museum/sky/space source parity verified. Actual WebGL rendering, sound, live feeds, export/capture quality, real reload and public deployment not verified. Broader mesh audit pending; phase remains open for carnival games, pottery, transport, tickets, photo booths, personal messages, Hanukkah and entertainment/fireworks.

## Priority 11 — Park Life 3.6 / Playful Memories (third installment)

- Backup `backup/park-life-3.5-before-carnival`; final game commit `6492e37d0e3081dc15046bcd7c2364f63a278023`. Seven physical booths: Lantern Ring Toss (Wildlands -45.5,141.9), Canopy Basketball (Aviary 37.5,283.9), Ocean Claw Machine (Ocean -49.5,459.9), Lantern Balloon Gallery (Hidden Kingdom -39.5,645.9), Painted Paw Studio (Wildlands -45.5,111.9), Penguin Portraits (Ocean -49.5,501.9), Starlight Portraits (Observatory 13.5,827.9). Simulated valid approaches and searchable map entries. No overhead labels.
- Four skill-based carnival games: animated canvas aiming and release timing, claw position controls, three attempts per $2 entry, outcome-based inventory prizes. One hit earns postcard, two earns pin, three earns game-specific plush/cap/doll plus $3. Saved best scores/play counts, repeated fire/payment/completion guards. Ring and basketball props animate in physical booth. No direct first-person projectile physics; gameplay occurs in interaction panel.
- Painted Paw: five designs (owl, sea otter, rabbit, penguin, moon), four editable color areas, plain/dot/stripe pattern, named artwork and instant 2D preview. $6 on save only, 40 persistent recipes, downloadable PNG from bag. No freehand brush or painted 3D carried figurines yet. Existing coffee menu label corrected from cocoa.
- Penguin and Starlight Portraits: clone current actual avatar with equipped cosmetics, three poses, ocean/mascot, rose garden and star backdrops, vintage/date-night/winter frames, optional caption. Free preview, $3 on successful encode; saved JPEG in existing photo gallery with portrait filter, not eligible for wildlife rewards. Friendly Ocean guests can point to penguin booth. No second player or multiplayer representation.
- 36 full mock startup/interaction checks on initial commit, eight focused game/collection checks after refinement, six focused preview/encoding checks. All passed after correcting a mock-only missing console object. Exact original wildlife/museum/sky/space sources and registry unchanged. No new streams or dependencies. Actual rendered pixels, browser interaction timing, pointer lock, IndexedDB reload, audio, physical model appearance and public deployment remain unverified. No full mesh audit yet. Priority 11 remains open.


# Ratlaw continuation reconciliation — 3.7

The new owner directive in GAME_DESIGN.md supersedes conflicting legacy instructions. All 134 legacy section rows above remain in force where compatible. The table below tracks every numbered revised requirement separately (122 total). Source inspection is not actual gameplay testing; no new status implies actual visual or livestream verification. Prior owner observations of broken features override mock checks. This is an initial section-level reconciliation; individual 245/75/60 libraries and actual per-exhibit mesh/feed checks remain outstanding.

| New § | Requirement | Status | Current evidence / gap |
|---|---|---|---|
| R1 | CURRENT DEVELOPMENT STATUS | Implemented but requiring refinement | Actual 3.6 baseline inspected; 3.7 correction commit. Counts derived from source, not gameplay. |
|