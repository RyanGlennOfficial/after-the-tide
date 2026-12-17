## Event diagnostic projection refresh — Ratlaw 3.15.80 (partial)

The shared event schedule refresh replaces its DEVMENU result map together with the registry projection. A removed actor assignment no longer leaves an old cast result in the inspector after a later full-set refresh.

## Template edits preserve hard event commitments — Ratlaw 3.15.79 (partial)

Role-template registration and replacement check affected event-assigned actors before committing the edit. A hard-time collision rejects the change without mutating the existing template or role mapping; flexible schedule windows continue to compose with event commitments.

## Reconciled event schedule projections — Ratlaw 3.15.78 (partial)

The post-build event schedule pass now refreshes its event-derived entries from the supplied complete event collection. Changed weekly slots replace previous occurrences, and projections for actors no longer assigned are removed. Hard-time conflict reporting remains visible against the underlying authored or role-template schedule.

# Ratlaw — DEVMENU Developer Testing Console

## Event projection overlays — Ratlaw 3.15.77 (partial)

Event-derived cast entries remain in a distinct actor-keyed layer. If the actor also matches a role template, the inspector composes both sources while retaining the template link; a later shared-template edit flows into that actor's schedule. The event schedule layer appears in snapshots and validates for unavailable activities and hard-time collisions.

## Event-hold history follows the planning window — Ratlaw 3.15.76 (partial)

Routine planning now exits immediately when its current deterministic planning window was already handled. This keeps an event-hold diagnostic to one record per window instead of duplicating it on every simulation update.

## Hard schedule commitments gate leisure planning — Ratlaw 3.15.75 (partial)

When the visitor leisure planner encounters an active hard schedule entry, it records the commitment and does not create a competing activity plan during that planning window. It also checks live event cast membership, so a schedule-projection collision cannot enable leisure during a show. If an assigned presentation begins while the actor is traveling to or using a leisure venue, the routine releases its reservation, clears the leisure route, and records the interruption. Cast members pause ordinary patrol-route movement until the presentation ends. Event and work handlers remain responsible for carrying out the commitment.

## Active schedule priority — Ratlaw 3.15.74 (partial)

If schedule windows overlap, the current intent now resolves to the highest-priority active entry, with the latest start time breaking ties. Weekly rows stay in chronological order. A priority-100 recurring performance therefore appears as the current commitment during its slot even if it overlaps a visitor's broad flexible leisure window.

## Composed event schedules — Ratlaw 3.15.73 (partial)

Recurring cast commitments now merge with an actor's existing authored or role-template schedule instead of being omitted. Mixed records are labeled `mixed`; event-only records remain `event-projection`. Event projections report hard-time conflicts rather than overwriting existing commitments. The event runtime still controls presentation state.

## Schedule provenance in the inspector — Ratlaw 3.15.72 (partial)

Actor schedules now expose their source: direct authored entry or recurring-event projection. Role-inherited schedules continue to show as templates. The inspector and diagnostic report present that field so users can tell how the schedule was supplied; it does not change schedule execution or claim full life coverage.

## Event-cast schedule projection — Ratlaw 3.15.71 (partial)

The weekly schedule inspector now receives stage musician commitments projected from the same recurring event definition that drives the set. The event-to-schedule adapter accepts any event-declared cast/activity/venue assignment and preserves the existing Keeper fallback. It does not execute the event or establish the full life of performers.

## Published source integrity repair — Ratlaw 3.15.70 (partial)

The canonical page source was reconstructed from the intact 3.15.68 file and the 3.15.69 gallery UI changes, preserving prior gallery and camera functions. WebGL gameplay and action-level acceptance remain unverified.

## Gallery controls in memory-only tests — Ratlaw 3.15.69 (partial)

The photo gallery identifies that test-session edits and captures are temporary, and visibly disables saved-photo deletion and research reward submission. The function-level persistence guards remain active as defense in depth. Gallery state is not yet cloned to a separate test namespace.

## Saved photo gallery protection — Ratlaw 3.15.68 (partial)

In the local memory-only session, the normal photo gallery can be inspected but cannot be deleted. The deletion guard runs before changing the in-memory list, clearing photo-linked settings or opening an IndexedDB write transaction. It complements the existing blocked photo capture/storage, reward submission, normal save and shared-room writes. Photo library cloning into a separate temporary test namespace and full normal-save isolation acceptance remain open.

Owner directive, December 11, 2026 (local date). HIGH PRIORITY: implement a usable first slice immediately after any urgent startup repair, before further broad NPC behavior/content expansion. This is a permanent in-game testing facility for the owner, not a separate game or website, and not a replacement for automated tests or actual browser/two-client acceptance. Extend incrementally with each system and district. The requested time controls, NPC schedule inspection, follow camera and accelerated movement are first-slice priorities. All other proposed tools below are additive testing infrastructure; stage those that depend on future systems, never fake availability. Preserve the entire A–F roadmap and all previous requirements.

## Live event-aware dialogue context — Ratlaw 3.15.67 (partial)

The selected NPC's dialogue framing now follows active Keeper talks and Lantern Stage performances using current event state. The schedule inspector and routine behavior are unchanged; this adds a presentation activity phrase to the reusable context resolver. Browser and co-op dialogue acceptance remain open.

## Scheduled NPC activity evidence — Ratlaw 3.15.66 (partial)

The inspector can now identify active Keeper and stage-musician presentations and the in-memory history records their starts, completions and interruptions. Diagnostic export includes the active event name/state. This is local evidence only and does not claim save or co-op history synchronization.

## Keeper schedule projection — Ratlaw 3.15.65 (partial)

The inspector's weekly schedule projection now includes assigned Keeper presentations derived from existing park event definitions. The current event system remains authoritative. This does not establish full Keeper lives or overall NPC schedule completeness, and browser verification remains open.

## Full-week schedule projection — Ratlaw 3.15.64 (partial)

The inspector now shows every current-week occurrence, including day, time, duration, commitment, runnable status and any fallback/block reason. The coverage summary explicitly reports registered-schedule presence; it does not assert full daily-life completion.

## Live route schedule cache invalidation — Ratlaw 3.15.63 (partial)

The patrol loop now invalidates its per-minute result when schedule templates/actor schedules or activity capability-handler availability changes. Inspector updates can observe a same-minute schedule edit on the next simulation tick. No browser movement acceptance was run.

## Role-scheduled Park guide patrol — Ratlaw 3.15.62 (partial)

The local/observed and offscreen route loops now honor the Park guide's shared shift window for ordinary patrols. Active routines, quest routes and jazz audience paths are prioritized. The schedule check is cached to the current park minute to avoid inspecting the full schedule every frame. Browser movement/timing acceptance remains open.

## Schedule coverage grouped by role — Ratlaw 3.15.61 (partial)

The live NPC schedule audit now reports per-role totals and unresolved classifications, and the inspector displays the largest schedule gaps. This helps direct incremental template coverage work; it does not fill a missing template or claim full NPC-life acceptance.

## Groundskeeper schedule execution — Ratlaw 3.15.59 (partial)

The schedule-window gate now also controls the existing Groundskeeper sweep/inspection routine during its daily shared shift. Its active schedule and routine events appear in the existing inspector/history/report. This is not complete staff scheduling or whole-roster schedule acceptance.

## Visitor schedule execution — Ratlaw 3.15.58 (partial)

The inspector's role-template schedule now gates new leisure routine plans for the regular Visitor role, with the current daily window shown in its existing schedule projection. Schedule-window active/inactive events are included in the bounded routine history and JSON report. Only the Visitor local-leisure slice is executable; no whole-roster schedule acceptance is claimed.

## Selected NPC report export — Ratlaw 3.15.57 (partial)

The inspector offers an explicit JSON download containing the selected NPC's stable identity/profile, location, routine state, activity preferences, weekly schedule projection, reservation and recent routine history. It omits player relationship and dialogue-context data and does not write to game saves. It is not a complete developer report bundle or co-op export.

## NPC routine event history — Ratlaw 3.15.56 (partial)

The DEVMENU inspector now shows the latest ten in-memory routine events for the selected NPC. The current event sources include routine enrollment, planner selection/idle, route failure, reservation lifecycle, arrival, activity start/completion and recovery. This does not persist history or replicate it to multiplayer guests; full DEV-04 route history, event log and export requirements remain open.

## NPC roster filters — Ratlaw 3.15.55 (partial)

The live inspector now filters the current registered NPC roster by district, routine/activity state and simulation presence, in addition to name, role and stable ID search. It reports matching counts and keeps selection when the actor remains in the filtered results. This does not provide event history/export, prove routine execution, load unbuilt geography, or satisfy full DEV-04 acceptance.

## DEV-01 — Hidden activation and safe testing sessions (P0)
- On the canonical game, typing DEVMENU (case-insensitive; accept optional trailing period) during ordinary gameplay activates a hidden developer panel. Prefer a buffered key sequence, with a secondary code-entry field if helpful for keyboard accessibility; do not trigger while typing chat, player names, journal notes, form fields, or ordinary gameplay text input. Consume only the activation sequence where possible without unexpected movement/interaction. Make activation possible even if player is in onboarding or safely paused; provide accessible close/return controls. No ordinary player-facing spoilers or visible menu by default.
- Label the panel and active session prominently "DEV MODE / TEST SESSION", include version/build/scene and mode, and an obvious exit/reset button. Close panel independently of leaving dev session; keybinding for reopen once unlocked, normal input/camera restored on close. Dev tools are not a debug overlay that permanently obscures gameplay.
- A client-side code in a public static game is discoverable, NOT authentication or authorization. Do not claim DEVMENU is a security boundary, embed secrets, or allow remote guests to acquire host privileges by entering it. Mutations and accelerated simulation are restricted to an isolated local test session or deliberately opted-in private dev co-op room under validated host authority. Normal shared rooms reject dev mutation messages. Read-only diagnostics must not expose another player's private data.
- Before any test mutation, preserve an unmodified checkpoint of normal persistent progress and switch all relevant storage to a separate temporary/test namespace (including photos, IndexedDB, currency, achievements, relationships, quest/collection ledgers and time). Prefer memory-only for quick tests; explicit separately labeled test save/export if needed. Normal save/autosave cannot be overwritten by test activity or test rewards; isolate initial onboarding bypass, discoveries and unlocks. Exiting restores normal saved progress and ordinary speed/camera/input, with no leakage even on reload or crash. Confirm before discarding a test session, no option that silently merges test achievements into real play. No mandatory accounts or paid infrastructure.

## DEV-02 — Precise clock, calendar and event controls (P0)
- Show actual continuous simulation minute, day/date within fictional week, absolute day/week, weekday, lighting phase and current/next scheduled events, alongside normal approximate HUD reading.
- In isolated test state set exact time and weekday (also absolute day/week), advance by 15/30/60 minutes, jump to dawn/midday/sunset/night, next opening, scheduled event or selected NPC activity. Freeze/unfreeze time, optionally advance one simulation step, inspect event state. Forward jumps reconcile schedules, reservations, actors, weather, events and lighting through actual shared calendar pathways. Backward time requires restoring/replaying an appropriate sandbox checkpoint or explicit test-only reset/rebuild of temporal state; never corrupt monotonic normal calendar, replay rewards or silently create impossible histories. Show exact target and current state.
- Distinguish time-only fast forward (calendar skipping/reconciliation) from whole simulation acceleration (watch behavior unfolding). Keep ordinary TC-07 two-hour day and quarter-hour HUD unchanged when dev mode ends. Real-world clock, actual Jewish holiday dates, actual external livestream playback, external services and network deadlines must NOT be accelerated or falsified.

## DEV-03 — Whole-world simulation speed and stepping (P0)
- Provide clear selectable 0x/pause, 0.25x, 0.5x, 1x, 2x, 5x, 10x and optional 20x if stable; these are proposed defaults. Include restore 1x and pause/step. Render/spectator UI remains responsive even when simulation paused.
- "Simulation speed" scales the actual shared simulation, including NPC movement, local animations, travel, activities, timers, event and calendar progression together. It must not merely fast-forward the HUD, teleport actors, or speed the player camera without changing their observed behavior. Keep meaningful durations and route/collision safety, accelerate in bounded fixed/substeps or equivalent validated approach, no giant dt, skipped collisions, infinite catch-up or runaway browser workload. Clamp unavailable rates with clear reason; document which legacy timers/animations are not yet controlled and integrate them incrementally. Do not claim whole-world acceleration until representative movement/activity/timer tests pass.
- Separate real-time UI, input responsiveness, media, wall-clock networking/heartbeats, saves and diagnostic timestamps from scaled simulation. Do not alter source livestreams or induce externally visible side effects. In opted-in dev co-op, host broadcasts agreed simulation state/rate; guest cannot secretly change it; normal play never affected. Test transition 1x -> 5x -> 1x -> pause -> resume and compare schedule/movement elapsed, path/collision and lifecycle outcomes.

## DEV-04 — NPC roster, schedule and live inspector (P0)
- Search/filter by stable ID, name, role, district, current activity, presence (active/coarse/offscreen), availability and status. Select any existing registered NPC, not hardcoded test actor or future unbuilt character; missing/not-yet-integrated fields explicitly "not implemented / unavailable" rather than fabricated.
- Show character name/profile, ID, personality, preferred activities/weights (weekday/weekend etc.), latent planned interests, home and actual current region/venue/position, current task/state, next action, time remaining, today's and weekly planned schedule, hard commitments vs flexible intentions, reservations, arrival buffers, route/destination, actual history and why replanned. Distinguish authored schedule from selected plan, actual executed activities, and projected predictions. Display failed/blocked/idle reasons, eligibility and missing capability/venue reasons, relationships/known facts and current dialogue-context selection (within local test data). Show real schedule data; legacy NPCs without full planner may expose actual patrol/routine and clearly labeled limitations. Copy/export useful diagnostic record.
- Use a generic registry-backed inspector and optional feature adapters, not separate panels per actor. Observe changes live, support pause/freeze snapshot and selected actor event log. Inspect multiple NPCs/venue occupancy when convenient. Every new NPC system should register appropriate inspectable state.

## DEV-05 — Lock-on spectator camera and world navigation (P0)
- From selected NPC choose Follow/Lock On. Camera follows actual moving actor at configurable offset/distance (third-person chase/orbit, optional first-person view only if safe), not moving the player's normal avatar through collisions or triggering quests. Optional free camera, show route overlay/waypoints, target, actor name/status and path progress; toggles dev-only. Keep spectator input independent, permit pause/speed and inspector while tracking.
- Follow across actual region/scene/floor/transport transitions when implemented, preserve stable actor identity, handle temporarily unloaded/offscreen actor through legitimate loading/anchor or an explicit unavailable state; allow reselect, wait or exit. Do not invent a physical path for a not-yet-implemented capability or spawn duplicate actor. Never force hidden district into normal player's map. Safe collision-aware camera, no permanent input/pointer trap; exit restores original avatar position, camera and controls. Follow and free camera must not issue normal reward/collection actions.
- Additional sandbox navigation tools: select registered region, venue, landmark, entrance or event; jump to safe accessible anchor; optional noclip/free flight for geometry inspection only, reset to safe spawn, toggle paths/collision volumes/waypoints/region bounds/interact targets. Clearly flag shortcuts as dev-only; don't bypass actual route acceptance when testing.

## DEV-06 — Feature test harness and controlled scenarios (P1, add with relevant systems)
- Registry of available test scenarios/actions, searchable by subsystem and feature ID; show required dependencies, supported state, test instructions, run/reset and expected outcome. Reuse actual action, lifecycle, reservation, ownership, quest and event APIs; not parallel mock gameplay. Provide repeatable seeded scenarios and checkpoint/restart. Unimplemented future scenarios marked planned/disabled, never required by startup.
- NPC: inspect/trigger eligible activity, route or social event, simulate venue closure/full capacity, unavailable capability, route failure, missing handler and replan; test context dialogue and known-vs-unknown secrets. Clearly separate natural scheduler observation from forced sandbox behavior.
- Calendar/weather/events: start or skip to real registered event occurrence, inspect audience/performer/venue state, change simulated weather and time conditions in test only, restore seed; no fabricated real live feed or holiday claims.
- Economy/items/quests: give test currency/items, equip/clear sandbox inventory, inspect quest flags and claim ledger, start/reset test quest, test duplicate reward prevention, retry/rejection/insufficient funds, save failure, ownership and recovery; no real save mutations.
- Transport/activities: test boarding, reservation/capacity, seat/role state, forced cancellation, safe return, portal/era/expedition/in-game VR transitions as implemented. Map/geometry inspection and trigger diagnostics.
- Collections/education/streams: inspect registered subjects, claims, booths, stamps, presses, discoveries, cameras and source availability; reveal hidden content only in sandbox, no fake live or test-earned normal discoveries.
- Player/UI: skip first-time tutorial in test only, reset onboarding sandbox, select supported avatar/equipment/pose, test seating, controls, tutorial, accessibility and UI focus.
- Co-op: opt-in isolated dev room, host/guest identity and authority, snapshot revisions, network state/latency, reservations, independent reward ownership, reconnect and leave recovery; simulated failure injection via local test adapter, never disrupt normal rooms or remote services. Normal guest must be unable to invoke host tools.

## DEV-07 — Diagnostics, coverage and test reports (P1, continuously extend)
- Build/commit/version, session mode, current region/scene, FPS/frame time, scaled simulation time/rate, active/offscreen actor count, registered venues/actions/activities, loaded assets/stream status, reservations, network metrics, save schema and last write/result. Show unavailable metrics honestly. Bounded structured logs for startup/errors, planner selection and rejection reasons, movement/arrival, activity lifecycle, dialogue selection, events, transactions, scene changes and network snapshots. Filter by NPC/feature/severity/time, pause/copy/export diagnostic report without secrets or private player data.
- Integrate DC/WB/EXF acceptance check IDs and scenario references; report passed/failed/blocked/untested with real observations. No automatic assertion that a visible debug panel, synthetic tests or isolated forced scenario establishes normal play acceptance. Preserve canonical build history and diagnostics helpful to owner reports. Add startup error diagnostics that remain readable even if 3D initialization fails, without needing a successfully rendered park; do not promise spectator features when WebGL unavailable.

## DEV-08 — Priority, dependencies and acceptance (P0)
- Next bounded implementation slice after urgent startup repair: hidden entry, visibly labeled isolated sandbox, exact time controls and first NPC inspector/follow using current shared state. Add actual simulation acceleration/stepping with movement and event checks as an immediate next slice if necessary. These P0 features must be prioritized ahead of wider NPC schedule/content rollout; don't spend many passes building every optional P1 command before delivering usable P0. Integrate with existing B2/B3 contracts and D00 stability, not new competing engine or second public build.
- Test activation in normal gameplay and text entry, menu close/focus, normal save unchanged on dev start/mutation/exit/reload, exact clock vs HUD, time jumps and event reconciliation, speed change preserving actual movement, pause/step, actor select/schedule display from actual state, spectator follow/exit, absent/disabled feature handling, normal co-op rejecting mutation and opt-in dev room host authority. Validate selected known existing NPC rather than invent future actor. Automated unit/integration plus actual WebGL browser owner test and real two clients where relevant; disclose blocked tests.
- Every new major reusable subsystem/district package must assess relevant dev inspection, scenario controls and diagnostics, register actual supported tools, update checklist/tracker/changelog/entrance board as appropriate (no ordinary player-facing secret spoiler). Keep dev tools stable and expand incrementally, avoid duplicate test systems. Document exact activation, controls and implemented/partial limitations in developer handoff. The owner needs a practical console to test the real game, not only a specification or a fake screenshot.

Current context: repository 3.15.39 is developing contextual NPC dialogue and population infrastructure; recent owner-browser spawn-boundary startup regressions need real confirmation. Do not postpone urgent stability fixes. Existing activity/venue/calendar/NPC sync modules provide starting points. This document is a requirement and prioritized plan only, not evidence that DEV mode has shipped.


## Implementation checkpoint — 3.15.40 candidate (partial, not acceptance)

A first local slice now provides a buffered hidden `DEVMENU` / `DEVMENU.` listener that ignores text-entry targets, a clearly labeled memory-only session, persistence/photo/network write guards, forward-only exact park-day/time controls with routine/event reconciliation, calendar-only freeze, an inspector for existing live actor fields and a same-scene follow camera. Session entry is denied when connected to a shared multiplayer peer; exit reloads while the write guard is still active. This is not authentication and is not a separate save namespace. Whole-simulation rate/pause/step, backward-time restore, complete weekly schedules, independent camera navigation, scenario harness and diagnostic reports are still outstanding. Do not mark DEV-01–08 complete from this checkpoint; see DEVELOPMENT_TRACKER.md.


## Input regression note — 3.15.41 candidate

The activation recognizer must preserve ordinary movement: its initial `D` prefix is now observed without preventing or consuming the gameplay keydown; only later characters in a matching activation sequence are buffered. A live input check remains required in a WebGL-capable browser.


## Spectator follow improvement — 3.15.42 candidate

The current follow slice now separates spectator placement from player movement bounds, reveals the already-built district for the selected actor, and temporarily masks/restores scenery directly blocking the third-person view. It cycles registered actors with arrow keys and offers first/third-person views using `V` and an inspector button. The player’s position and interaction state remain untouched. Cross-scene streaming, a free camera, WebGL quality and two-client acceptance are still unverified; the owner must test following across the current NPC roster in a WebGL-capable browser.


## Whole-world speed checkpoint — 3.15.43 candidate (partial)

Implemented locally in the DEVMENU: 0× pause, 0.25×, 0.5×, 1×, 2×, 5× and 10× plus one 25 ms step while paused. A 25 ms maximum quantum, 50 ms real-frame clamp and bounded substep count prevent unbounded catch-up. The current local loop scales calendar time, player movement, loaded-district NPC movement/routines, event activity and supported local timers. UI, renderer/camera response, media streams and network services remain real-time. The memory-only local session denies multiplayer entry and persistent save/photo/network writes.

Status is partial: 3.15.45 advances existing single-player offscreen routes and routine timers coarsely. Ratlaw 3.15.46 added the weekly schedule registry and 3.15.47 registers the three Lantern Stage musicians against their existing recurring weekend event slots. The inspector checks activity-handler availability. The registry does not execute activities. Full NPC schedules, multiplayer speed/state sync and older timer/animation audits remain open. Ratlaw 3.15.49 connects the rate buttons and pause-only one-step button to the bounded clock; a focused source-level handler check verifies rate change, step rejection while running, and one queued 25 ms step while paused. Repository smoke suites pass. Actual movement, rendered pause/step behavior, browser startup and two-client behavior still need a WebGL-capable browser. See DEVELOPMENT_TRACKER.md for evidence and next dependency.



## 3.15.44 candidate rollback

The route-motion candidate was removed after the live 3.15.44 page failed before park entry with `Unexpected identifier 'waiting'`. The cause was a truncated rewrite of the large inline game file. The exact pre-change `index.html` blob has been restored; offscreen NPC routine movement and the entrance board from that candidate are not retained. Confirm the restored 3.15.43 build before further implementation. Do not treat the candidate as accepted or deployed.


## Source integrity recovery — 3.15.43

The rollback copy still contained a literal truncation marker in the embedded JavaScript. Its missing span has been recovered from the intact 3.15.42 source while retaining the 3.15.43 console code. The embedded module passes Node syntax validation. Pages deployment run 48886986922 succeeded and the live page reaches graphics initialization; the available browser cannot create a WebGL context. No in-world gameplay acceptance is claimed.


## Coarse offscreen NPC step — 3.15.45 (partial)

Single-player simulation now continues the already-authored local routes and routine planner/timers for built-district NPCs when they are outside the player’s current district. Offscreen movement updates every 0.25 simulated seconds; the actor under DEVMENU follow uses the regular simulation step. Active escort quest actors wait for the player. Multiplayer skips these offscreen updates to avoid creating unsynchronized guest movement. No full schedule, cross-district travel, new destination or daily-life behavior is added. Actual WebGL camera/movement and two-client verification remain open.


## Weekly schedule registry inspection — 3.15.46 (foundation only)

The existing-NPC inspector now reads `npc-schedule.js` by the selected actor's stable ID and the current absolute fictional minute. If a schedule is registered, it reports classification, current and next occurrence and today's entries, including whether the activity is runnable, fallback-ready, dormant or not runtime-checked. The registry validates stable IDs, weekly day/time windows, duration, and overlapping hard commitments; optional fallback IDs remain authored data. No existing NPC has been assigned a weekly schedule in this release. The registry is not connected to movement or activity execution, so it does not complete DEV-05 or the living-NPC requirements.


## Existing recurring performer schedules — 3.15.47 (partial)

The three existing Lantern Stage musicians have authored recurring entries for Saturday 8:00 PM jazz (180 minutes) and Sunday 10:00 AM brunch (150 minutes), matching the event and venue calendar already in the game. DEVMENU shows those registry entries and whether `performance.live-music` has an enabled runtime handler. The existing event scheduler still drives the performance; these records do not independently start or move NPCs. The remaining NPC roster has no weekly schedule coverage yet.


## NPC observation loads the district — 3.15.48 (partial)

Selecting/following a character in another built district activates that district for full local NPC simulation while the camera observes it. All NPCs in the observed district use regular route, idle, service, routine and applicable presentation animation updates; NPCs in other remote districts continue their existing coarse solo updates. The player's location and interactions are not moved with the spectator camera. District scene groups are already constructed at startup in the current game, so this activates/reveals an existing district rather than providing new on-demand asset streaming. Multiplayer observation is still unavailable in the isolated DEVMENU.

The same release adds a roster coverage audit: registered schedules, classified regular/transient actors missing schedules, actors needing classification, and rare-event lifecycles still needing verification are counted separately. Unknown actors remain unknown; rare classification does not count as complete lifecycle acceptance.
