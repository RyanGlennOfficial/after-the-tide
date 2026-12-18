## Ratlaw 3.16.15 · Independent region-based world · December 18, 2026

Replaced the active five-shell map with a new geography runtime in `master-world.js`. The new world draws terrain, water, district markers, complete region/local-stop links and gate barriers from the canonical map register. Spawn begins at the neutral Visitor Exchange and the sanctuary is a later destination. Legacy gameplay groups remain hidden during migration. The map covers all 13 districts, 56 regions and 107 local stops; dev mode opens all non-secret expansion routes. Browser verification and publication to the current GitHub Pages site follow this pass.

## Ratlaw 3.16.14 · District-correct seated guests · December 17, 2026

Fixed NPC home registration for resting guests on the redesigned map. Bench ownership now resolves from its actual district scene root, so overlapping north–south coordinate bands cannot assign a Wildlands bench guest to the Aviary (or another district). Service-counter attendants convert world-space approach points into the correct district-local origin before placement. NPC home anchors are measured from each actor’s actual world transform and checked against that actor’s stable region. Dev-only access to every non-secret expansion gate remains available. Browser preview now starts successfully. In the memory-only developer session, the gate toggle reports all 11 non-secret expansion gates open; the master map reports 56 regions and 107 local stops. Full physical traversal of every route was not tested.

## Ratlaw 3.16.13 · Dev-only expansion gate access · December 17, 2026

Added a DEVMENU control that opens every non-secret expansion gate for the current memory-only test session. Closed route meshes are prepared in the scene and become walkable with the override; the map marks them as temporarily open. Leaving the session/reloading restores normal access. NPC home anchors now register from each actor’s resolved world position; seated guests are spawned in district-local coordinates. Expanded the Wildlands, Hidden Kingdom and Observatory bounds to cover their original scenes, fixing startup registration across moved districts. No district activities, attractions or transport were activated. `git diff --check`, geography module syntax and inline-module syntax passed; browser gameplay acceptance remains unverified.

## Ratlaw 3.16.11 · Ocean Coast local foundations · December 17, 2026

Added source-linked C01–C18 reserve silhouettes across the gated Ocean Coast: beach stops, boardwalks, harbor, research buildings, water platforms, island reserves, coastal village/theater shells and the lighthouse. The district remains inaccessible; no coast travel, tide safety, swimming, submarine or research gameplay was opened.

## Ratlaw 3.16.10 · Central Lake activity frontages · December 17, 2026

Added source-linked reserve frontage for the remaining walkable/partial lake anchors: Sailing Club, Paddling Center, Swimming Cove, Fishing Pier, Houseboat Docks, Lakeside Cabins and Model Boat Pond. Each now has a recognizable physical framework tied to its numbered geography; sailing, swimming, fishing, lodging, houseboat and model-boat behavior remain staged.

## Ratlaw 3.16.9 · Grand Marina frontage · December 17, 2026

Turned the L01 Grand Marina reserve marker into the first recognizable lake arrival slice: a source-linked shoreline promenade, walkable dock frontage, mooring rails, lamp posts, a skipper stand, and a labeled future rental handoff. Rowan now staffs the stand with dialogue that keeps the active Willow Cove swan boats distinct from the unopened transport package. No new watercraft system was opened.

## Ratlaw 3.16.8 · Lake Local Foundations · December 17, 2026

Added physical reserve markers for the currently walkable Central Lake shoreline anchors. L01, L03–L06, L10, L13 and L15 now have low shoreline decks, posts and labeled framework signs; Willow Cove and the two existing islands retain their dedicated geometry. The attraction packages remain unopened.

## Ratlaw 3.16.7 · Coast Foundation · December 17, 2026

Built the first source-driven 3D foundation for the new eastern coast: shaped land and water boundary, reserved shore edge, shoreline rocks and an Ocean Coast & Harbor gate sign. The coast remains inaccessible while its district package is developed.

## Ratlaw 3.16.6 · Ocean Coast Local Geography · December 17, 2026

Added stable C01–C18 Ocean Coast anchors with coordinates, parent sockets and planned access states, then extended the same local register to U01–U18, SK01–SK12, AP01–AP14, HQ01–HQ15 and SM01–SM12. The map now reserves the eastern coastline boundary and shows all 107 named local stops alongside the 56 world regions; district terrain, transport, safety systems and activities remain future work.

## Ratlaw 3.16.5 · Central Lake Local Geography · December 17, 2026

Added stable L01–L18 geography anchors for the full Central Lake location catalog, with coordinates, parent sockets, map markers and access states. The detailed map now shows each lake stop code and lets visitors mark existing shoreline and island paths; water, cruise, submerged and secret stops remain staged behind their access states. Attraction gameplay, boat services, and the full lake district package remain future work.

## Ratlaw 3.16.4 · Master Geography · December 17, 2026

The present-day park now uses a lake-centered, non-linear master layout. The shared geography module registers all 56 canonical expansion regions, 13 district anchors, route sockets, access states, and secret destinations. The visitor map and 3D route framework use the same coordinates, including correctly oriented east and west shore landings. The five existing district scenes are repositioned around the lake; the arrival promenade, lake shore loop, islands and bridges are built as the first connected outdoor slice. Planned district routes end at signed gates. Existing activity and save identifiers remain intact, and the old Starlight Walk strip is no longer built in the active world. The in-game master map opens in its detailed view, lists the 56 numbered regions, and can mark the walkable central-lake shore. MASTER_GEOGRAPHY.md crosswalks the L/C/U/SK/AP/HQ/SM location catalogs and MR01–18 proposals to their parent regions; individual venue coordinates and scene packages remain part of district development.

## Ratlaw 3.16.3 · Lantern Inn · December 17, 2026

Visit the Lantern Inn desk in Hidden Kingdom for a free nap, a weekday wake-up call or a reminder 15 park minutes before a wildlife presentation, aquarium maintenance or live music. The planner marks the selected destination when you wake. Today’s boards and map follow the weekly calendar. In shared visits, the host proposes a time and the partner can accept or decline.

## Ratlaw 3.16.2 · Welcome Center · December 17, 2026

Clara’s existing admission desk now has a covered Welcome Center. New visitors choose a first stop on a local map. Existing pass holders can go straight into the park. F1 opens the visitor guide.

Noah’s optional Wildlands walk recognizes a gentle pet, a qualifying farm portrait and a Wildlands stamp in any order. Earlier accomplishments count. Open Field trail to track the walk and download a field card. Photo submissions now preserve the field trail and NPC histories.

## Ratlaw 3.16.1 · Little Farmyard · December 17, 2026

Meet Maple, Biscuit, Clover, Marshmallow, Pip and Hazel with new animal models and animations. Field trail now includes Mara’s farmyard album. Photograph all six residents at 45 points or higher to download a keepsake print. The Camera Room has four individually aligned screens with provider status and retry controls.

## Classic restored · December 17, 2026

Classic 3.16.0 is again the main game and the development baseline. Preserve existing saves, districts, models, play style and features as work proceeds. Follow the owner-approved A–F sequence in [the roadmap](DEVELOPMENT_ROADMAP.md). Changes to the master layout belong in C after the shared systems are proven. The Willow Lake prototype is archived separately and its replacement plan is retired. All future feature requirements remain active.

## 2026-12-17 — Ratlaw 3.16.0 — Field season

The naturalist’s trail adds four personal photography assignments. Visit Admission, open Field trail, mark a viewing spot and use K to raise the camera. Scroll to zoom and press Space to take a picture. Each district keeps its highest qualifying score. Visit the Celestial Observatory after dark to see the northern lights once you have all four plates. The trail uses the existing save slot. Gallery deletion removes the linked image but keeps the score. The existing photo lab handles cash awards separately.

The new illustrated title, timber pavilion, farm details, district lighting, moving clouds, vegetation, atmospheric particles, water shaders and revised signs share a compact HUD. Menu offers an Economy setting that reduces draw distance and pixel density and disables real-time shadows and floating particles. Camera movement slows for framing. Sharing the current browser tab for livestream photography is opt-in through the camera bar.

Restored the HTML doctype, fixed an unterminated diagnostic build string and restored the developer readout callback. Updated the startup checks to match current schedule projections and added trail grading and save tests. Browser QA used Chromium with software WebGL, local copies of the pinned Three.js modules and scripted viewpoints. Two-client networking, external live streams and physical GPU frame rates were not tested.

## 2026-12-16 — Ratlaw 3.15.100 — Make garden-rest targets physically legible

Each district now exposes up to two visible benches as garden-rest targets instead of one abstract point. Trusted groups can choose among those registered venues, and garden-rest invitations use activity-specific wording. Capacity, route, persistence and co-op behavior remain unchanged.

Focused social-sync, group-outing, keepsake-exchange and module syntax checks passed. WebGL gameplay and two-client browser acceptance were not run.

## 2026-12-16 — Ratlaw 3.15.99 — Add shared garden-rest outings

The existing exploring preference lane now has a real quiet-garden activity target in each district. Trusted three- or four-person groups can coordinate a garden-rest stop with the same topic, schedule, capacity, route, persistence and co-op safeguards as wildlife and refreshments. NPC dialogue now reflects the rest activity.

Focused social-sync, group-outing, keepsake-exchange and module syntax checks passed. WebGL gameplay and two-client browser acceptance were not run.

## 2026-12-16 — Ratlaw 3.15.98 — Expand trusted group outings to four NPCs

Trusted group outings can now include up to four visitors when every added member is familiar with the full group, shares the topic, remains in the same district and fits an available venue. Route assignment, capacity validation, reservations, persistence and co-op projection now accept the bounded four-person maximum. Larger groups remain out of scope.

Focused social-sync, group-outing, keepsake-exchange and module syntax checks passed. Two-client browser acceptance was not run.

## 2026-12-16 — Ratlaw 3.15.97 — Expose mirrored group outings in diagnostics

The DEVMENU inspector now distinguishes a host-owned active group outing from a guest-side network projection. Guest diagnostics show the mirrored activity, venue, phase and group size instead of reporting no active outing. This is an observability correction; authority and movement behavior are unchanged.

Focused social-sync, group-outing, keepsake-exchange and module syntax checks passed. Two-client browser acceptance was not run.

## 2026-12-16 — Ratlaw 3.15.96 — Mirror bounded group outings in co-op

The host's social snapshot now carries a bounded projection of active three-person outings: stable participants, district, activity, venue, phase and positions. Guests apply that projection read-only alongside the existing host-owned activity snapshot. The guest does not plan outings, reserve venues or write relationship state.

Focused social-sync, group-outing, keepsake-exchange and module syntax checks passed. Two-client browser acceptance was not run.

## 2026-12-16 — Ratlaw 3.15.95 — Persist group-outing intent safely

A three-person group plan is now recorded before movement begins and saved through the existing local envelope. If the session reloads before completion, the persisted plan is reconciled as reloaded-abandoned rather than resurrecting routes or venue reservations. Normal completion or interruption replaces the planned record with its final outcome.

Focused group-outing, keepsake-exchange and module syntax checks passed. Full WebGL gameplay, save reload and two-client acceptance were not run.

## 2026-12-16 — Ratlaw 3.15.94 — Persist bounded group-outing history

Completed and interrupted three-person outings now write a bounded, replay-safe history ledger. The save envelope restores that history, and the DEVMENU diagnostic exposes recent group outings per NPC. Active travel and reservations remain runtime-only so a reload cannot resurrect stale movement or venue holds.

Focused group-outing, keepsake-exchange and module syntax checks passed. Full WebGL gameplay, save reload and two-client acceptance were not run.

## 2026-12-16 — Ratlaw 3.15.93 — Bounded trusted NPC group outings

A completed conversation between two sufficiently familiar visitors can now invite one additional familiar visitor into a wildlife or refreshment outing. The group is capped at three NPCs, stays in one district, requires topic fit and pairwise relationship readiness, checks venue capacity, assigns distinct walkable arrival points and reserves every participant atomically. Completed outings update each pair's shared-activity memory. The existing two-person path remains available; guest clients still do not author NPC social state.

Focused group-outing, keepsake-exchange and module syntax checks passed. Full WebGL gameplay, save reload and two-client acceptance were not run.

## 2026-12-16 — Ratlaw 3.15.92 — NPC keepsake exchanges

Trusted NPC pairs can now exchange one bounded public keepsake after a completed conversation. Role- and activity-shaped inventories choose a topic-compatible item, transfer it atomically, and record a replay-safe local history. The exchange is separate from player inventory, wallet, quest rewards and co-op ownership; declined or stale transfers do not move an item.

The save envelope, DEVMENU inspector and privacy-limited NPC diagnostic include the bounded inventory and exchange history. Focused item-exchange and social-memory smoke checks plus JavaScript syntax checks passed. WebGL gameplay, save reload and two-client behavior were not run.

## 2026-12-15 — Ratlaw 3.15.91 — Share knowledge of public places

NPCs can notice registered public activity stops nearby when the walkability check between them and the stop is clear. They remember up to eight places for 14 park days. During a completed wildlife, photography or refreshment conversation, one NPC may tell the other about a relevant place. Information can pass through up to three speakers.

Ask an NPC about a place they know in the local conversation menu. They can name a public stop and give an approximate direction and distance. The host supplies this advice during a private visit, and the inspector and diagnostic export show each NPC's remembered places. Secret and private venues are excluded.

JavaScript syntax and whitespace checks passed. Automated smoke suites and WebGL gameplay were not run.

## 2026-12-15 — Ratlaw 3.15.90 — Share NPC social behavior in co-op

The host now runs eligible NPC conversations and shared outings in both visitors' districts. Guests receive validated conversation positions, speech and activity state, including the separate positions and props used for shared outings. Nearby guest dialogue interrupts the host's conversation or outing and holds the NPC facing the guest.

Quest-bearing NPCs are excluded from shared social behavior while connected to protect individual quest progress. Relationship memory remains in the host's local save. Other NPC behavior and complete co-op acceptance remain open.

JavaScript syntax and whitespace checks passed. Automated smoke suites and two-client WebGL gameplay were not run.

## 2026-12-15 — Ratlaw 3.15.89 — Give guests shared outings

Some completed guest conversations now lead to a real nearby wildlife visit or refreshment break. Both guests must have compatible activities and a flexible schedule. They take separate walkable routes to distinct positions, reserve capacity at the same venue and begin together once both arrive. The outing ends if a duty, player conversation, unavailable venue, lost reservation or travel timeout interrupts it.

Completed outings update the pair's relationship memory and can influence later greetings. DEVMENU shows the current shared outing and its venue in the selected NPC report. Plans are local to the active district and remain outside co-op synchronization.

JavaScript syntax and whitespace checks passed. Automated smoke suites and WebGL gameplay were not run.

## 2026-12-15 — Ratlaw 3.15.88 — Remember NPC conversations

Nearby guests now select a conversation topic from their shared interests and local setting. Existing activity preferences influence those interests. Completed conversations update a bounded set of NPC relationships with familiarity, affinity, trust, rivalry and recent topics. Later meetings can acknowledge previous encounters and avoid recently discussed topics. Off-duty staff and completed quest characters can participate when their other commitments allow. Conversations end when a duty, player interaction or district change takes priority.

The local save includes the relationship records. Casual pairs with fewer than three meetings expire after seven park days, while important and established relationships receive retention priority within the overall limit. DEVMENU shows social profiles and relationships and includes them in the selected NPC diagnostic export. Co-op conversations remain disabled and relationship synchronization is still open.

JavaScript syntax and whitespace checks passed. WebGL gameplay and automated smoke suites were not run.

## 2026-12-14 UTC — Ratlaw 3.15.87: Let nearby guests talk to each other (partial)

Eligible guests in the player's or followed observer's active district can now pause for a brief four-turn conversation. Pairing is local and bounded; both guests face one another, show a small speaking gesture, and resume their prior route or routine afterward. Lines use the shared dialogue resolver and framing with personality, time of day, and district context, and nearby players can overhear them through the ambient speech HUD. Jobs, animal handling, presentations, active routines, player conversations, and network-controlled actors are excluded. Session history records starts, completions and interruptions. This is ambient guest conversation, not persistent relationships, broad social networks or synchronized co-op dialogue.

Validation: inline module and changed dialogue-module syntax checks and `git diff --check` passed. Automated smoke suites and WebGL gameplay were not run.

## 2026-12-13 UTC — Ratlaw 3.15.86: Give stationary Keepers scheduled care rounds (partial)

Stationary Keeper actors that are not assigned as animal handlers receive a short loop assembled from nearby walkable points in their existing district. A shared flexible daytime schedule registers `work.animal-care`; the normal route simulation follows it. Assigned animal presentations hold their cast in place in both loaded and offscreen movement, while animal-station handlers retain their positions. Keeper dialogue context can now resolve the active shared schedule activity. Actors without enough clear local points are left as they were. This adds a patrol slice, not detailed animal-care tasks or complete Keeper lives.

Validation: inline module syntax and `git diff --check` passed. Automated smoke suites and WebGL gameplay were not run.

## 2026-12-13 UTC — Ratlaw 3.15.85: Select generic routine targets from scheduled activity (partial)

When a generic non-profile actor has an active schedule intent, the routine planner now prefers local routine targets carrying that activity ID. If the current district has no matching target, the actor retains its existing routine target fallback. The existing Groundskeeper destinations are now labeled `work.groundskeeping`, so the scheduled shift drives the actual route/task selection rather than only gating when planning occurs.

Validation: inline module syntax and `git diff --check` passed. Automated smoke suites and WebGL gameplay were not run.

## 2026-12-13 UTC — Ratlaw 3.15.84: Enforce hard staff shifts during routine movement (partial)

The route follower now applies hard schedule windows to generic non-profile routines in both the loaded local simulation and coarse offscreen movement. Groundskeeper routes pause outside their registered hard work shift and resume with the retained route at the next eligible window. The check follows schedule and handler registry revisions using the existing patrol cache. Flexible visitor activity routes still finish normally; active work tasks also finish before the routine planner stops assigning new tasks.

Validation: inline module syntax and `git diff --check` passed. Automated smoke suites and WebGL gameplay were not run.

## Ratlaw 3.15.83: Preserve scheduled activity identity in routine history (partial)

Reusable non-profile routines now carry the active schedule activity ID into route-start, arrival, and task-completion history. This lets the existing Groundskeeper routine report its scheduled `work.groundskeeping` activity while retaining its concrete `sweep`/`inspect` task. The DEVMENU shows the current scheduled routine activity beside the task. Removing or leaving a schedule window clears the assignment before the next plan. No new work behavior or schedule coverage is claimed.

Validation: inline module syntax and `git diff --check` passed. Automated smoke suites and WebGL gameplay were not run.

## 2026-12-13 UTC — Ratlaw 3.15.82: Wake waiting plans when world registries change (partial)

Visitor routine planning windows now include the schedule, runnable-capability and local-target registry revisions. Waiting actors can reconsider after a schedule/template edit, newly enabled activity handler, or target registration/removal without waiting for the next in-game hour. Activity target registry exposes its revision for this shared check. Completed planner-backed activities now close their reservation and return the actor to waiting before the next plan, including when the planning context changed while the actor was busy.

Validation: module and inline-script syntax checks and `git diff --check` passed. Automated smoke suites and WebGL gameplay were not run.

## 2026-12-13 UTC — Ratlaw 3.15.81: Let flexible schedules guide activity choices (partial)

A runnable flexible schedule entry now contributes its activity and authored priority to the shared visitor planner. The scheduled activity gets additional weight when a compatible local venue is available; other authored interests remain eligible, and the existing seeded chooser, venue selection, reservations and fallback behavior continue to apply. The resolved schedule fallback is used as the preference when the primary scheduled activity is unavailable. Hard commitments retain their existing handling.

Validation: JavaScript syntax checks and `git diff --check` passed. Automated smoke suites and WebGL gameplay were not run.

## 2026-12-13 UTC — Ratlaw 3.15.80: Refresh event projection diagnostics with the registry (partial)

The shared event-projection refresh now replaces both the schedule registry layer and the DEVMENU result map from the same complete event collection. Removed cast assignments therefore disappear from inspection instead of lingering as stale diagnostic records. This keeps inspection synchronized with the 3.15.78 schedule reconciliation behavior.

Validation: JavaScript syntax checks and `git diff --check` passed. Automated smoke suites and WebGL gameplay were not run.

## 2026-12-13 UTC — Ratlaw 3.15.79: Preserve event commitments during template edits (partial)

Registering or replacing a shared role template now checks the actors that would inherit it against their current event projections. A conflicting hard commitment rejects the template change before registry state is mutated; flexible windows remain compatible. This preserves the role-template update path while preventing new show/work double-bookings.

Validation: JavaScript syntax checks and `git diff --check` passed. Automated smoke suites and WebGL gameplay were not run.

## 2026-12-13 UTC — Ratlaw 3.15.78: Reconcile event schedules from the current event set (partial)

The post-build event projector now replaces each actor's event-derived schedule from the current authored event definitions and removes projections for actors no longer assigned. Updated show slots replace prior occurrences, while hard conflicts are evaluated against the actor's non-event schedule. Authored schedules and shared role templates remain separate and intact.

Validation: JavaScript syntax checks and `git diff --check` passed. Automated smoke suites and WebGL gameplay were not run.

## 2026-12-12 UTC — Ratlaw 3.15.77: Keep event schedules layered over role templates (partial)

Recurring event commitments now live in a separate actor-keyed projection layer. When an assigned performer also inherits a shared role schedule, inspection composes the entries without copying the template into a permanent actor override. Template replacements continue flowing through the composed schedule; event-only actors still resolve to `event-projection`, and combined actors to `mixed`. Projected entries and their stable actor-role lookup metadata are included in registry snapshots.

Validation: JavaScript syntax checks and `git diff --check` passed. Automated smoke suites and WebGL gameplay were not run.

## 2026-12-12 UTC — Ratlaw 3.15.76: Bound event-hold routine history by planning window (partial)

Visitor routine planning now checks its deterministic planning-window ID before evaluating an active event or schedule. A cast member's blocked-leisure event is therefore recorded once per planning window, rather than once on each routine update tick. Existing event and routine behavior is unchanged.

Validation: JavaScript syntax checks and `git diff --check` passed. Automated smoke suites and WebGL gameplay were not run.

## 2026-12-12 UTC — Ratlaw 3.15.75: Keep hard commitments from launching flexible leisure (partial)

The visitor leisure planner now yields when the selected current schedule entry is a hard commitment and checks live cast membership while a show is active. Thus a hard-time collision in the descriptive schedule cannot re-enable leisure during the actual event. When a presentation begins, an in-progress visitor leisure route or reservation is interrupted and released, and cast members stop following ordinary patrol routes during the show. The event/runtime handler remains responsible for executing the commitment; the schedule registry is not an event runner.

Validation: JavaScript syntax checks and `git diff --check` passed. Automated smoke suites and WebGL gameplay were not run.

## 2026-12-12 UTC — Ratlaw 3.15.74: Resolve active NPC schedule by priority (partial)

When schedule windows overlap, the current-window resolver now selects the highest-priority active commitment, using the most recently started window as a tie-breaker. This lets a specific scheduled performance take precedence over a broad flexible visitor/leisure window while leaving the weekly agenda chronological. It also improves routine gating for any future priority-based schedule layers.

Validation: JavaScript syntax checks and `git diff --check` passed. Automated smoke suites and WebGL gameplay were not run.

## 2026-12-12 UTC — Ratlaw 3.15.73: Merge recurring events into existing NPC schedules (partial)

Recurring event cast projections now compose with schedules an actor already inherits or owns instead of dropping event commitments whenever a schedule exists. The merged actor schedule preserves its prior entries and reports `mixed` provenance; actors whose schedule consists only of projected events remain `event-projection`. Hard-time collisions are returned as explicit conflict records and are not silently inserted. The event runtime remains authoritative, and projected schedules remain descriptive.

Validation: JavaScript syntax checks and `git diff --check` passed. Automated smoke suites and WebGL gameplay were not run.

## 2026-12-12 UTC — Ratlaw 3.15.72: Show schedule provenance in NPC diagnostics (partial)

The schedule registry now retains whether an actor-specific schedule was authored directly or projected from recurring event content. The DEVMENU inspector and privacy-limited NPC export already report the registry source, so event-derived cast schedules are now labeled `event-projection` instead of appearing as manually authored entries. Shared role schedules continue to identify as templates.

Validation: `git diff --check` and JavaScript syntax checks passed. Automated smoke suites and WebGL gameplay were not run.

## 2026-12-12 UTC — Ratlaw 3.15.71: Derive NPC schedules from assigned recurring events (partial)

The shared event-to-schedule adapter now accepts an event’s assigned cast, activity and venue, so recurring performer commitments are projected directly from event content. Lantern Stage musician schedules now come from the existing Saturday jazz and Sunday brunch definitions rather than a separate hard-coded role template. Keeper event projection remains supported. Future event builders can register their cast once and let the same post-build pass create inspectable schedules without per-NPC schedule entries.

Validation: `git diff --check` and JavaScript syntax checks passed. Automated smoke suites and WebGL gameplay were not run.

## 2026-12-12 UTC — Ratlaw 3.15.70: Restore complete gallery source in the published build (partial)

The published page has been rebuilt from the intact 3.15.68 source with the 3.15.69 test-session gallery controls reapplied. This preserves the existing camera, gallery, field-lab and photo-submission code while keeping test-session deletion and reward controls disabled. The source repair is not a substitute for WebGL gameplay acceptance.

Validation: `git diff --check` and inline-module syntax validation passed. Automated smoke suites and WebGL gameplay were not run.

## 2026-12-12 UTC — Ratlaw 3.15.69: Make test-session gallery limits visible (partial)

The photo gallery now labels memory-only DEVMENU behavior. Saved-photo deletion and research submission controls are visibly disabled while the session is active; gallery edits and new captures are identified as temporary. The existing runtime guards remain in place as a second protection layer.

Validation: `git diff --check` and inline-module syntax validation passed. Automated smoke suites and WebGL gameplay were not run.

## 2026-12-12 UTC — Ratlaw 3.15.68: Protect the saved photo gallery in DEVMENU (partial)

The DEVMENU memory-only session now blocks deleting photos from the player's regular IndexedDB gallery. The gallery stays readable during inspection, while photo capture, reward submission, persistent saving and deletion remain unable to write normal player progress. This closes a path that bypassed the existing save/photo-storage guards.

Validation: `git diff --check` and inline-module syntax validation passed. Automated smoke suites and WebGL gameplay were not run.

## 2026-12-12 UTC — Ratlaw 3.15.67: Reflect live presentations in NPC conversations (partial)

NPC dialogue context now resolves whether the speaker is assigned to a currently active Keeper presentation or Lantern Stage performance. Conversation framing describes that live activity, with distinct wording for animal talks and music sets; once the event ends, the existing routine, route or idle context resumes. Event state is read from the existing runtime, so schedules alone never make an NPC claim to be presenting.

Validation: implementation smoke suites and browser gameplay were not run for this slice. `git diff --check` is the only validation run.

## 2026-12-12 UTC — Ratlaw 3.15.66: Record scheduled NPC presentation activity (partial)

The bounded NPC activity history now records when assigned Keepers and Lantern Stage musicians begin, complete, or have an active event interrupted by a day/reset transition. The DEVMENU shows the selected NPC's active scheduled event, classifies presenters under a dedicated activity filter, and includes that event in the privacy-limited diagnostic report. History remains in-memory and local to each client; park events continue to own presentation execution and multiplayer event state.

Validation: implementation smoke suites and browser gameplay were not run for this slice. `git diff --check` is the only validation run.

## 2026-12-12 UTC — Ratlaw 3.15.65: Project Keeper presentations into weekly schedules (partial)

The five existing Keeper encounters and three exhibit talks now produce schedule entries directly from the same park-event definitions that drive them. Weekday-specific event variants and presentation durations are projected using park-clock time. The event runtime still owns presentation timing and animation; the schedule registry only describes and exposes those commitments. This does not add care rounds, feeding shifts, breaks, meals, travel, or complete Keeper lives.

Validation: implementation smoke suites and browser gameplay were not run for this slice. `git diff --check` is the only validation run.

## 2026-12-12 UTC — Ratlaw 3.15.64: Show full weekly NPC schedule projections (partial)

The DEVMENU now exposes all occurrences in the selected NPC's current week, including weekday, start, duration, commitment, runnable state and fallback/reason details, alongside today's entries and the next occurrence. The roster summary now says it counts actors with at least one registered schedule and explicitly distinguishes that from complete daily-life coverage.

Validation: implementation smoke suites and browser gameplay were not run for this slice. `git diff --check` is the only validation run.

## 2026-12-12 UTC — Ratlaw 3.15.63: Invalidate patrol schedules on live registry changes (partial)

The cached route-patrol schedule decision now keys off both park minute and the live schedule/capability revisions. Replacing/removing a role schedule or registering/enabling/disabling its activity handler takes effect on the next simulation update, even within the same minute. The revision reads are constant-time; schedule inspection remains cached between changes.

Validation: implementation smoke suites and browser gameplay were not run for this slice. `git diff --check` is the only validation run.

## 2026-12-12 UTC — Ratlaw 3.15.62: Schedule route-based patrols by role (partial)

Park guide patrol routes now run within one shared 8:00 AM–5:00 PM work shift selected from the existing `Park guide` role. Existing uncommitted Visitor routes follow their 9:00 AM–6:00 PM leisure window. Quest routes, active routine travel, and the scheduled jazz audience keep priority. The schedule decision is cached to the current park minute for bounded per-actor cost.

Validation: implementation smoke suites and browser gameplay were not run for this slice.

## 2026-12-12 UTC — Ratlaw 3.15.61: Schedule coverage by NPC role (partial)

The schedule audit now includes a role-by-role breakdown with scheduled, shared-template, and uncovered counts. DEVMENU shows the largest role gaps, helping prioritize new shared templates as the roster and park expand. Existing template matching and schedule execution are unchanged.

Validation: implementation smoke suites and browser gameplay were not run for this slice.

## 2026-12-12 UTC — Ratlaw 3.15.60: Automatic NPC-role schedule matching (partial)

Schedule templates now map directly to an NPC's existing role label as well as stable schedule-role IDs. Visitor and Groundskeeper routine gating, the DEVMENU inspector and schedule coverage audit resolve through that same mapping. Actors created later with those roles inherit the template without schedule-specific district-builder edits; explicit per-actor schedules and stable role IDs still work. Other NPC roles and complete daily lives remain open.

Validation: implementation smoke suites and browser gameplay were not run for this slice.

## 2026-12-12 UTC — Ratlaw 3.15.59: Shared visitor and groundskeeper schedules (partial)

The active schedule gate now applies to two existing routine families. Visitor-role actors share the flexible 9:00 AM–6:00 PM leisure window; Groundskeeper-role actors share an 8:00 AM–5:00 PM daily shift that gates their existing sweep/inspection routine. Both templates resolve by stable role, and the groundskeeping capability is backed by the existing maintenance routine handler. No per-actor schedule copies were added. Other staff, performers, rare-event lifecycles, arrivals/departures, cross-district movement, meals/sleep and complete NPC lives remain open.

Validation: 32 repository smoke suites, embedded-module syntax and whitespace checks pass. Live deployment and WebGL gameplay are pending.

## 2026-12-12 UTC — Ratlaw 3.15.58: Shared visitor leisure schedule (partial)

All NPCs created with the regular Visitor role now inherit one shared weekly schedule template for a flexible local leisure block from 9:00 AM to 6:00 PM daily. The existing routine planner executes only while the inherited window is active; inside it, each visitor still chooses among currently runnable interests and registered local targets. No individual schedules are copied. New Visitor-role actors inherit the same template through the shared person/profile path. Staff shifts, arrivals/departures, meals/sleep, runtime-created geography, cross-district movement and complete NPC lives remain open.

Validation: 32 repository smoke suites, embedded-module syntax and whitespace checks pass. Live deployment and WebGL gameplay are pending.

## 2026-12-12 UTC — Ratlaw 3.15.57: Downloadable NPC diagnostics (partial)

The DEVMENU can export a selected NPC report as JSON with stable identity, role/personality, current and home region, position/presence, current routine and planner status, activity preferences, schedule projection, reservation and bounded recent routine history. The report intentionally excludes player relationship and dialogue-context data. Downloading is an explicit local developer action; the report does not modify game saves.

Validation: 31 repository smoke suites, embedded-module syntax and whitespace checks pass. Live deployment and WebGL interaction are pending.

## 2026-12-12 UTC — Ratlaw 3.15.56: Bounded NPC routine history (partial)

The shared routine lifecycle now records visitor/worker routine enrollment, planner outcomes, venue/route failures, reservations, arrival, activity start, completion and recovery in a bounded in-memory history keyed by stable NPC identity. The DEVMENU inspector displays the latest ten events for the selected actor, including relevant activity, venue and reason fields. This is diagnostic session data only; it is not saved or synchronized to co-op guests, and it does not log every movement frame or every NPC dialogue.

Validation: 30 repository smoke suites, embedded-module syntax and whitespace checks pass. Live deployment and WebGL gameplay are pending.

## 2026-12-12 UTC — Ratlaw 3.15.55: DEVMENU NPC roster filters (partial)

The hidden test console can now filter registered NPCs by built district, current routine/activity state and simulation presence (player district, observed district or offscreen), as well as its existing name/role/ID search. Results show the matching count and preserve the selected actor when possible. Filtering is read-only and uses the live roster; it does not imply schedule execution or cross-district travel.

Validation: 29 repository smoke suites, embedded-module syntax and whitespace checks pass. Live deployment and WebGL gameplay are pending.

## 2026-12-12 UTC — Ratlaw 3.15.54: Late-bound visitor routine enrollment

The runtime now rechecks eligible route-based visitors against the shared district target registry. A compatible target added after initial park construction can enroll already-present visitors; later-created visitors can join too. Newly enrolled actors use the planner's shared target lookup and do not receive copied target arrays. Existing jobs, seats, and routines are preserved. This covers activity targets in already-built districts; it does not create districts or enable cross-district movement.

Validation: 28 repository smoke suites, embedded-module syntax and whitespace checks pass. Live deployment and WebGL gameplay are pending.

## 2026-12-12 UTC — Ratlaw 3.15.53: Registry-backed routine targets (partial)

Flexible visitor routines now resolve their venue movement targets from a shared district target registry at planning time instead of copied per-actor target lists. District content registers each venue/handler and concrete target once; every eligible route-based visitor in that district can consider it on its next planning window. Removed the previous four-visitor cap and allow a single runnable target. Existing routines are preserved, and targets must match registered venue/activity/region IDs. This is district-local: NPC transfers and cross-district movement remain open.

Validation: 27 repository smoke suites, embedded-module syntax and whitespace checks pass. Live deployment and WebGL gameplay are pending.

## 2026-12-12 UTC — Ratlaw 3.15.52: Shared role-based schedule templates (partial)

The weekly schedule registry now supports shared role templates that resolve for multiple NPCs, with stable actor-specific occurrence IDs. Authored per-actor schedules override a template; edited templates update all matched actors; ambiguous role matches are rejected. The Lantern Trio's Saturday jazz and Sunday brunch windows now live in one shared template rather than three copied weekly schedules. This is a reusable authoring foundation, not automatic complete schedules for every NPC or district.

Validation: all 26 repository smoke suites, embedded-module syntax validation, and whitespace checks pass. Live 3.15.52 title confirmed; in-world schedule execution remains unverified because this environment cannot create WebGL.

## 2026-12-12 UTC — Ratlaw 3.15.51: Load the observed district for live simulation (partial)

Following an NPC in a district the player has not visited now activates that district in the observation scope. The followed NPC and the rest of that district use the existing normal-rate NPC life simulation; service carts update in both the player's and observed districts, and wildlife/decor animate in the visible district neighborhoods. The player stays in place. This activates the existing built scene; it does not add runtime-generated geography, full NPC schedules or multiplayer authority.

Validation: all 25 repository smoke suites, embedded-module syntax validation, and whitespace checks pass. Live 3.15.51 page title was confirmed. WebGL gameplay and two-client acceptance remain unverified.

## 2026-12-12 UTC — Ratlaw 3.15.50: Personality-shaped visitor preferences (partial)

Eligible route-based visitors now receive a stable preference template based on their existing cheerful, curious, reserved or thoughtful personality. Profiles keep the same five semantic interests with weekday/weekend weights; the original Wildlands example retains its exact 3.15.49 baseline. Decisions remain seeded by stable actor identity and planning window, so actors with the same personality can still make different choices. Only currently registered wildlife-viewing and refreshment routines can run. Bowling, mini-golf and garden-rest preferences stay latent until compatible venues and actions exist. This adds no schedules, classifications, venues or new activity behavior.

Validation: all 24 repository smoke suites, embedded-module syntax validation, and whitespace checks pass. WebGL gameplay and two-client acceptance remain unverified.

## 2026-12-12 UTC — Ratlaw 3.15.49: Shared leisure profiles for routine visitors (partial)

Existing route-based visitor routines across the five built districts now use the existing weighted activity planner whenever at least two local, registered routine targets are available. Each eligible visitor chooses among currently runnable wildlife-viewing and refreshment venues, then uses the existing route, reservation, arrival and activity lifecycle. Stable identity and planning-window inputs keep choices reproducible. Latent bowling, mini-golf and garden-rest preferences remain dormant without compatible venues and handlers. The first Wildlands visitor keeps its authored contextual dialogue; no weekly schedules, actor classifications or other NPC behaviors were invented. This broadens an existing slice; it is not full daily/weekly lives, cross-district travel, or complete multiplayer NPC authority.

The DEVMENU simulation-rate buttons and paused single-step control are now connected to the bounded clock; a focused handler check confirms rate changes, pause-only stepping and one queued 25 ms step. Source and repository smoke checks pass; WebGL gameplay and two-client acceptance remain unverified.

## 2026-12-12 UTC — Ratlaw 3.15.48: Observed NPC district and schedule audit (partial)

- Following an NPC now activates the character's built district at full local simulation cadence so the visible NPC population continues its existing routes, idle/service animation and applicable event animation. The player remains in place; other remote districts remain coarse.
- DEVMENU now audits weekly schedule coverage and separates registered, missing-schedule, unclassified and rare-event-lifecycle-unverified actors without guessing classifications.
- The five existing district scenes are built at startup, so this activates an existing district rather than adding on-demand streaming. Full NPC lives, broad authored schedules, WebGL gameplay and co-op observation remain open.
- Embedded-module and schedule-module syntax plus `git diff --check` pass; smoke suites were not run.

## 2026-12-12 UTC — Ratlaw 3.15.47: Existing performer weekly schedules (partial)

- Registered the Lantern Stage trio's actual recurring Saturday 8:00 PM jazz and Sunday 10:00 AM brunch commitments in the weekly NPC schedule registry, matching their existing event/venue windows.
- The DEVMENU now reports these authored entries and checks whether the live performance capability has an enabled handler. The established event system still drives the performance; the registry does not move actors or execute routines.
- No additional NPC behavior was invented. The rest of the roster still needs authored schedules, and full NPC lives, cross-district travel and co-op sync remain open.
- Source syntax and diff checks only; smoke suites and WebGL gameplay were not run.

## 2026-12-12 UTC — Ratlaw 3.15.46: Weekly NPC schedule registry foundation (partial)

- Added a reusable weekly NPC schedule registry with stable IDs, weekday/time windows, overnight durations, hard/flexible commitments, overlap validation, optional venue/fallback references, and absolute-calendar inspection.
- The DEVMENU now reports only authored registry entries for the selected NPC, including current/next/today entries and runnable/fallback/dormant status when a runtime checker is available. No current NPC schedules are registered and none were fabricated.
- This registry does not move actors or execute routines. Full authored lives, cross-district travel and co-op synchronization remain open.
- JavaScript syntax and diff checks are the intended source checks; repository smoke suites and WebGL gameplay were not run.

## 2026-12-11 UTC — Ratlaw 3.15.45: Coarse offscreen NPC route continuity

- Existing single-player NPCs now keep progressing along their already-authored local route points when the player explores another district. Offscreen steps run every 0.25 simulated seconds; the NPC currently under developer follow updates at each simulation step, including basic walking motion. Existing routine selection, reservation and work timers now run for all built districts in solo play.
- Active player-escort quests remain in place until the player returns, and offscreen simulation pauses during a multiplayer visit to avoid unsynchronized guest movement. No schedules, activities, cross-district routes, or new actor behavior are invented. Full daily/weekly lives and co-op actor synchronization remain open.
- Embedded-module syntax validation and diff checks pass. The full smoke suite was not run for this slice. Browser/WebGL behavior and two-client acceptance remain unverified in the available browser.

## 2026-12-11 UTC — Ratlaw 3.15.43 source integrity repair

- Recovered the missing middle of the large inline game module from its intact 3.15.42 ancestor while preserving the 3.15.43 developer-console changes. The live startup error was caused by a literal truncation marker in the checked-in JavaScript source.
- The embedded module passes Node's JavaScript syntax check. Pages deployment run 48886986922 completed successfully; the live 3.15.43 page now passes module loading and reaches graphics initialization. This browser cannot create a WebGL context, so in-world gameplay and two-client behavior remain unverified.

## 2026-12-11 UTC — Ratlaw 3.15.44 candidate rollback

- The 3.15.44 NPC route-motion candidate failed before park entry in the live browser with `Unexpected identifier 'waiting'`. Investigation found that the oversized inline game file had been truncated during a source rewrite.
- Restored the exact pre-change `index.html` blob. The routine movement and entrance board from the failed candidate are not retained.
- The prior rollback restored a blob that still contained the damaged middle section. The source integrity repair is recorded above; no full game acceptance is claimed.

## 2026-12-11 UTC — Ratlaw 3.15.43: Whole-world test speed controls (partial)

- Added DEVMENU simulation rates of pause, 0.25×, 0.5×, 1×, 2×, 5× and 10×, plus one 25 ms step while paused. A bounded fixed-step clock limits catch-up work after long frames. Calendar time, player movement, active-district NPC movement/routines, scheduled event activity and migrated local activity timers advance through the selected simulation rate; rendering, interface response, streams and network services remain real-time.
- Controls are local/offline only and preserve the normal save through the existing memory-only session. Full offscreen NPC schedule simulation and co-op speed control are not provided. Some older animation and timer paths still need an in-world audit.
- All 23 repository smoke suites, module syntax, startup checks and `git diff --check` pass. Real-browser gameplay and two-client behavior remain unverified; the available browser has previously failed to create WebGL. Deployment verification pending.

## 2026-12-11 UTC — Ratlaw 3.15.42: Stable NPC spectator follow

- Reworked the DEVMENU follow camera so it no longer uses the player’s movement-boundary camera check. It follows registered NPCs in their already-built district scenes, temporarily masks scenery that blocks the camera view, and restores all masked objects and scene visibility when follow ends.
- Added arrow-key cycling through the live NPC roster, `V` first/third-person switching, matching inspector controls, and a clear on-screen hint for the active target. Follow remains spectator-only and does not move the player or trigger ordinary interactions.
- Added mode and scene lifecycle regression checks. All 22 repository smoke suites, source syntax and `git diff --check` pass. Live WebGL camera quality and two-client acceptance remain unverified because the available browser cannot create a WebGL context. The canonical GitHub Pages page now serves 3.15.42; its live title/version was confirmed in the browser. This confirms deployment only, not in-world camera quality.

## 2026-12-11 UTC — Ratlaw 3.15.41: DEVMENU movement-key fix

- Fixed a regression where the activation recognizer swallowed the first `D` key for up to 720 ms, preventing the normal right-movement handler from receiving it. The initial `D` now passes through immediately while the recognizer watches for the remaining sequence; subsequent activation characters continue to be buffered and replayed when the sequence does not match.
- Added a behavior-level smoke assertion using the live key-capture function and updated the entrance bulletin. All repository smoke suites pass; real-game input remains unverified because the available browser cannot create a WebGL context.

## 2026-12-11 UTC — Ratlaw 3.15.40: Memory-only DEVMENU first slice

- Added a hidden, buffered `DEVMENU` / `DEVMENU.` activation and a clearly labeled developer session. It is a local testing convenience, not authentication. The console is unavailable while connected to a shared multiplayer peer.
- Added a memory-only session guard for regular save writes, photo reward submission/IndexedDB writes and network world publishing; exit requests a reload so the last ordinary save is restored. Added forward-only exact park day/time setting, skips, event reconciliation, calendar freeze, live NPC roster/available runtime diagnostics and a lock-on follow camera.
- The calendar freeze affects only park-calendar advancement. Whole-simulation speed/pause/step, reverse-time restore, actual weekly schedule data, separate test save namespace, P1 scenarios and reports are not implemented.
- Added session contract coverage and updated the entrance bulletin. All 22 repository smoke suites, JavaScript syntax and `git diff --check` pass. Live WebGL gameplay/startup and two-client acceptance remain unverified because the available browser cannot create a WebGL context.

## 2026-12-11 UTC — Ratlaw 3.15.39: Safe activity descriptions for NPC dialogue

- Added a reusable NPC activity-description helper for work tasks, registered venues, travel, services, presentations and role-based activities. Unknown or missing task/venue data now falls back to safe wording instead of evaluating an undefined `venue` reference during ordinary conversation.
- Travel descriptions do not reveal specific destinations. No authored dialogue, quest choice/outcome, reward, save field, or NPC placement changed.
- Added focused helper and startup wiring regression coverage. Browser/WebGL gameplay and two-client conversation remain unverified; the available browser still cannot create a WebGL context.

## 2026-12-11 UTC — Ratlaw 3.15.36: Entrance NPC spawn bounds startup repair

- The owner’s real browser screenshot caught a 3.15.35 startup failure: entrance NPCs spawn in front of the Wildlands graph’s old `minZ: 0` boundary, so anchor registration rejected them. Expanded the existing Wildlands world-graph bounds to `minZ: -48`, covering its arrival forecourt and preserving all authored positions, identities and district membership.
- Improved spawn-anchor validation errors to include anchor ID, coordinates and region. Added regression checks for the entrance extents and current release module loading; no character was relocated and no save data changed.
- Run the repository smoke suites, embedded module/startup syntax and `git diff --check` before release. User-browser startup confirmation is still required after deployment; cloud-browser WebGL cannot independently start the scene.

## 2026-12-11 UTC — Ratlaw 3.15.35: Bounded NPC presence and spawn anchors

- Added `npc-presence.js`, a reusable registry for validated region anchors, per-anchor capacity, single-instance actor occupancy, schedule/role/access-aware reservations, arrival, release and atomic logical transfer. Revisioned snapshots validate actor/anchor membership, capacity, duplicate identities and secret-region authorization before applying any changes.
- The existing NPC constructor now registers each built character at a stable home anchor using the original spawn position, then completes the same reserve/arrive lifecycle. Character IDs, visual positions, routes, schedules, save data, rewards and dialogue remain unchanged.
- This establishes the next B3 population/spawn slice; logical transfer does not animate/path an actor, save current presence, choose crowd density or create host authority. Cross-district visible travel and genuine two-client presence remain open.
- All 19 `tests/*.mjs` suites, module syntax, startup integration assertions and `git diff --check` pass. Browser gameplay and two-client acceptance remain unverified due to the available browser's WebGL context failure.

## 2026-12-11 UTC — Ratlaw 3.15.25: Deterministic activity planning foundation

- Added a registry-backed planner that validates actor preference profiles, filters choices to enabled activities with compatible open venues and connected routes, normalizes weekday/weekend preference weights across eligible activity categories, and uses a shared world seed plus stable actor/planning-window IDs for reproducible choices across clients.
- Activity type is selected independently from venue instances, so registering another bowling alley does not multiply bowling's preference weight. Valid future preferences remain dormant until matching runnable content exists. No eligible positive-weight activity returns a safe idle decision; invalid undeclared IDs are reported.
- This is a B2 decision contract and integration slice, not a live NPC schedule: movement, reservations, travel buffers, action execution, authoritative network state and profile persistence are still open. The existing park routines and saves are unchanged.
- All 11 repository smoke suites pass, including the 14-check activity planner and existing venue registry suite; module/startup syntax and `git diff --check` pass. The canonical Pages site now serves 3.15.25 and its title/intro are browser-verified. The browser still cannot create a WebGL context, so in-world planner behavior, save/reload and two-client runtime behavior remain untested.

## 2026-12-11 UTC — Ratlaw 3.15.11: Owner-scoped inventory stacks

- Added deterministic owner-scoped item stacks to new versioned save writes while keeping the legacy `bag` object, item IDs and quantities unchanged for gameplay. Existing old saves gain stack metadata only on a normal save. Decoder checks the stack snapshot against the legacy bag and protects mismatched data.
- Routed the special photo-research payout save path through the same envelope so it preserves wallet/ledger atomicity and cannot downgrade the format.
- Validation: inventory, save, identity, action, world-graph and startup smoke suites, module syntax and diff checks. The public 3.15.11 page loads its modules and reaches the known WebGL context limitation; inventory save/reload, purchase/reward flows and two-client ownership remain unverified. No shared inventory transfer is claimed.

## 2026-12-11 UTC — Ratlaw 3.15.10: Cache-safe module loading

- The live 3.15.9 browser check exposed an import failure: `identity-contract.js` was loaded from a stale browser cache and lacked `createNpcIdentity`. This prevented park startup after the 3.15.9 title rendered.
- Added a versioned identity-module URL to both import sites to force a fresh fetch of the matching module. This retains the NPC identity changes and does not alter save data.
- Source identity/save/action/world/startup checks and syntax/diff checks pass. The public 3.15.10 browser now passes the cached-export error and reaches `Error creating WebGL context`; the environment still cannot verify gameplay, save/reload or two-client acceptance.

## 2026-12-11 UTC — Ratlaw 3.15.9: Stable NPC identities (startup regression)

- Existing NPCs now receive stable IDs derived from their authored home region, source seed and name. Their actor records keep identity separate from current district. Conversation and relationship records migrate lazily to the stable key while preserving every legacy key and existing stable value.
- This does not yet route NPCs to future-district venues or provide persistent cross-district schedules/co-op actor synchronization.
- Validation: identity, save, action, world-graph and startup smoke suites plus syntax/diff checks. Browser verification then found a cached older identity module missing `createNpcIdentity`, which blocks startup. The regression is recorded and addressed by the 3.15.10 cache-busted import candidate; actual NPC play, save reload and two-client testing remain open.

## 2026-12-11 UTC — Ratlaw 3.15.8: Stable player identity and ownership

- Added `identity-contract.js` for stable player IDs, extensible actor/item identity registration and explicit ownership scopes. The existing local player identity and personal owner reference now travel in the current save envelope and desktop interaction context. Legacy saves and identity-free 3.15.6–3.15.7 envelopes remain readable.
- This does not add account login, cloud saves, NPC routing into future districts, or completed co-op ownership.
- Validation: startup, world-graph, action-registry, save-contract and identity-contract smoke suites pass; module syntax and diff checks pass. The canonical 3.15.8 page title and startup diagnostic were verified in browser; WebGL gameplay and actual save/reload remain unverified, and two-client ownership remains open.

## 2026-12-11 UTC — Ratlaw 3.15.7: Save payload validation

- Hardened the new save adapter to require the existing finite, nonnegative wallet field in both legacy saves and schema-1 envelopes. Missing, nonnumeric, negative, malformed, unrecognized, and newer-schema records cannot be overwritten.
- Validation: save-contract checks cover invalid wallet values in both formats; startup, world-graph, action-registry and save-contract suites pass, along with syntax and diff checks. The canonical 3.15.7 title and startup diagnostic were verified in browser, but the browser cannot create a WebGL context. Gameplay, actual browser save/reload and two-client acceptance remain open.

## 2026-12-11 UTC — Ratlaw 3.15.6: Versioned save compatibility

- Added a versioned save envelope on the existing local save key. Legacy flat saves are read intact and migrate only on the next normal save; malformed, unrecognized and newer-schema data is protected from overwrite. The current payload, key and photo IndexedDB remain unchanged.
- This is a D02/EXF-39 compatibility slice only. Personal/shared ownership separation, stable item/reward identity migration, cloud/co-op persistence, and save export/recovery remain open.
- Validation: save-contract round-trip and preservation checks plus prior startup, world-graph and action-registry smoke checks; embedded module and shared-module syntax checks; `git diff --check`. The canonical website now serves 3.15.6. The browser startup diagnostic is verified, but WebGL gameplay, save/reload and two-client acceptance remain unverified because the available cloud browser has WebGL disabled.

# Changelog — After the Tide

## 2026-12-11 UTC — Ratlaw 3.15.27: Capacity reservations and travel buffers

- Added `activity-reservations.js` with venue-capacity checks, clock-rate-based travel estimates, an explicit arrival buffer, bounded flexible-slot search, opening-window recheck, lifecycle transitions and expiry/release handling. Revisioned snapshots can be validated and applied; stale, malformed and capacity-conflicting snapshots are rejected.
- Connected the existing Wildlands visitor routine: it reserves before using its existing route, waits for its slot when early, starts on arrival, and completes/releases its reservation after the existing camera/drink activity. The current example uses a two-game-minute arrival buffer and ten-minute activity, with a 20-minute maximum wait in five-minute slot steps.
- Planner/reservation and repository smoke suites, embedded startup/module syntax and `git diff --check` pass. Browser title/intro and deployment will be checked after publish. In-world movement, save/reload and two-client operation remain untested because the available browser cannot create a WebGL context; reservation snapshots are not yet connected to host-authoritative network messages.

## 2026-12-11 UTC — Ratlaw 3.15.26: Existing visitor routine planner integration

- Connected the deterministic activity planner to one existing Wildlands visitor at a one-game-hour planning boundary. The generic profile preserves latent bowling, mini-golf and garden-rest weights, while only current registered wildlife-viewing and shop-refreshment targets are eligible. Eddie remains an illustrative example and is not added to the cast.
- Reused stable NPC identity, existing route movement, and camera/drink props. Added a runtime venue allowlist, idle behavior for an empty eligible set, and a three-attempt bound for target/path failures. Every other existing routine remains on its prior path. No save format or reward behavior changed.
- Planner and repository smoke suites, embedded startup/module syntax, and `git diff --check` are run for this release. The canonical site can be inspected in a browser, but the available cloud browser cannot create a WebGL context; in-world routine movement, saves/reload, and two-client NPC synchronization remain untested. Reservations, travel buffers, persistent schedules, cross-district routing, and authoritative NPC state remain open.

## 2026-12-11 UTC — Ratlaw 3.15.5: Shared semantic interaction action

- Added a renderer- and DOM-independent action registry with stable IDs, explicit state-ownership labels, source context, validation and safe unknown-action results. The existing desktop `E` interaction now dispatches `world.interact` through the registry and retains its existing target selection and behavior.
- This is one D02/B1 action-contract slice. Phone and simulated-world adapters can dispatch the same action ID through the shared service, but those runtime adapters are not implemented here. No game interaction state, save format, ownership rules or multiplayer behavior changed.
- Validation: startup, world-graph and action-registry smoke checks pass; embedded game-module and both shared modules pass syntax checks; `git diff --check` passes. Real WebGL gameplay and two-client action synchronization remain unverified because the available browser has WebGL disabled.

## 2026-12-11 UTC — Ratlaw 3.15.4: Explicit route accessibility status

- World-graph route definitions now distinguish `accessible`, `not-accessible`, and `unverified`; accessibility-filtered route lookup only considers routes explicitly verified as accessible. The existing eight district ramp paths are registered as `unverified` until their physical grade and approach are audited.
- No current paths, map geometry, numeric district indices, save data, wildlife entries, or gameplay routing were changed. This corrects the 3.15.3 metadata so the graph does not imply a physical accessibility check that has not happened.
- Validation: startup and world-graph smoke checks pass, including exclusion of unverified routes from accessible-only lookup; embedded module and graph syntax checks and `git diff --check` pass. Full WebGL gameplay remains unavailable in the cloud browser; two-client acceptance remains open.

## 2026-12-11 UTC — Ratlaw 3.15.3: Extensible world graph foundation

- Added a reusable shared world graph for stable region, era, level, route, access, and spatial-bound records, with duplicate/reference validation and route lookup. Registered the five existing districts without changing their legacy numeric zone indices, and connected their existing west/east walkable ramps to the graph.
- Kept the current map, collision/navigation behavior, save keys, district content, and gameplay runtime intact. This is a B1 foundation slice; future-region registration is supported by the module but no new district or dynamic NPC venue routing is shipped here.
- Validation: `tests/startup-smoke.mjs` and `tests/world-graph-smoke.mjs` pass; embedded game-module and world-graph syntax checks pass; `git diff --check` passes. The canonical site was inspected in an actual browser, but this cloud browser reports WebGL disabled and cannot create a context; the safe startup error and retry appeared as intended, and one retry reproduced the renderer limitation. Full gameplay, old-save reload, Camera Room, and two-client acceptance remain open.

## 2026-12-11 UTC — Ratlaw 3.15.2: Stage A startup readiness

- The Enter button remains disabled until the first actual 3D render returns successfully; initialization errors identify the startup phase and expose a safe reload action without deleting saves. Slow loads also offer retry; unrelated optional script resource errors do not automatically disable entry. Graphics context loss exposes the same retry path.
- Added dependency-free `tests/startup-smoke.mjs` for module parsing and startup-controller state checks; six grouped controller checks passed with mock DOM/timers during authoring. The committed Node harness and real browser/WebGL, controls, Camera Room, old-save reload, and two-client acceptance have not yet been run. No browser acceptance is claimed.
- Preserved the existing map, feature catalogs, save keys, admission, clock and multiplayer implementation. Updated entrance bulletin. Prior source remains recoverable from parent `8cc6b22d5cbd718a38faada63f721dee140d5673`. Stage A remains open; B1 world/action contracts follow baseline checks.

## 2026-12-11 — Ratlaw 3.15.1: Calendar startup repair

- Fixed the owner-reported `Cannot access 'parkWeekdays' before initialization` startup failure. `parkWeekdays` is now initialized with the early game state, before startup builds weekly schedule signs. Preserved the 3.15.0 repeating calendar, Lantern Inn, recurring events and bulletin board.
- Updated the entrance bulletin with the 3.15.1 repair note.
- Validation: embedded JavaScript syntax, a focused source-order regression assertion and `git diff --check` pass. Actual WebGL startup, browser rendering, Mac/Windows and two-client play remain unverified in this environment.


## 2026-12-11 — Ratlaw 3.15.0: Repeating park calendar and Lantern Inn

- Park time now advances independently of player travel. A full fictional day takes 60 real minutes; new calendars begin Monday at 8:00 AM, then repeat across a seven-day week. Time is saved and older saves migrate from their previous journey clock.
- Scheduled presentations now reset by recurring calendar day. The existing Lantern Trio stage is scheduled for Saturday 8 PM jazz and Sunday 10 AM gospel-style brunch, using original synthesized instrumental arrangements and the same performers/stage. This is not recorded or vocal gospel music. The physical schedule board reads weekly slots.
- Added The Lantern Inn as a procedural building/front-desk interaction. Solo visitors may rest one, two or four in-game hours or sleep until 7 AM. Personal inventory and progress are retained. Hotel time advance is blocked during co-op until the shared consent interaction exists.
- Host snapshots include calendar day and time; guests follow the host clock and event transitions. Full co-op synchronization and two-client acceptance remain open. Regular NPC day/week lives, hotel lobby/interior and distinct room encounters are not implemented by this slice.
- Validation: embedded JavaScript module syntax, focused calendar/event/snapshot source assertions and `git diff --check` pass. Live WebGL rendering, browser save migration, Mac/Windows behavior, actual two-client sync, hotel access and event audio remain unverified.


## 2026-12-11 — Ratlaw 3.14.0: Shared visit state and entrance bulletin board

- Added a physical bulletin board by the entrance with readable notes for 3.14.0 and the three preceding repairs. Add a new note to this board with each subsequent release.
- Expanded co-op beyond avatar presence: the host now publishes authoritative park time and scheduled presentation state; room discoveries are relayed after the host validates each ID against registered secret objects. Guests follow the host clock and event transitions. Each visitor still receives and saves their own discovery rewards, money, inventory and journal records.
- Multiplayer remains partial. Animal/NPC movement, weather, attraction state, most encounters, joint activities and transaction flows are not synchronized yet.
- Validation: embedded module syntax and source checks are required before publishing. No actual two-client or WebGL gameplay validation is available in this environment; Mac/Windows browser behavior remains unverified.

## 2026-12-11 — Ratlaw 3.13.5 working pass: Fireworks lights scope repair

- Fixed `lights is not defined`: fireworks no longer reference the Hanukkah-only block-scoped lights object. Their independent spark array and animation are unchanged.
- Validation: embedded-module syntax, source-level assertions and `git diff --check` pass. Live startup/event rendering, Mac/Windows and two-client play remain unverified; this browser environment has WebGL disabled.

## 2026-12-11 — Ratlaw 3.13.4 working pass: Hidden-letter startup scope fix

- Fixed `Uncaught ReferenceError: buildHiddenLettersSafe is not defined`. A missing closing brace had nested the helper inside `buildLivingWorld`, while the startup sequence called it at module scope. The builder is now module-visible; hidden letters can proceed through startup.
- Preserved 3.13.3 letter placement, world-coordinate targeting and one-time discovery rewards.
- Validation: module syntax, scope check, and `git diff --check` pass. Cloud-browser gameplay remains unverified because WebGL is disabled in its sandbox; Mac/Windows and two-client acceptance remain open.

## 2026-12-11 — Ratlaw 3.13.3 working pass: Connected routes and hidden letters

- Added paired east/west gates and sloped connecting paths at all four district joins while preserving the continuous central route. The visitor map now shows those eight connections and labels current ground, lower gallery, cavern and hilltop changes. Full internal loops, separate vertical floors and accessible alternatives remain in development.
- Fixed hidden-note targeting: attached paper objects now use world coordinates for prompts and distance checks. Placement falls back to an occupied bench when necessary. Letter setup errors are contained and logged so the optional feature cannot abort park startup. First-read field-guide rewards remain one-time.
- Validation: embedded-module syntax, `git diff --check`, and focused mocks for route topology/walkability and five world-positioned letters pass. Actual startup, browser visuals, physical path navigation, letter prompts/read/save, cross-platform direct-file opening and two-client play remain unverified. The exact startup message is pending.

## 2026-12-11 — Ratlaw 3.13.2 working pass: Expandable park-map projection

- Made the visitor-map frame derive its bounds from district widths/ranges and current exhibit, museum, amenity and landmark coordinates, with padding for the entrance and Starlight Walk. North/south expansion increases map height; wide expansion adjusts horizontal projection to fit the frame. The physical held map, detailed canvas and downloadable PDF still share one renderer.
- Detailed-map clicks now invert the exact projection used to draw the current canvas. New coordinates no longer rely on fixed canvas height/origin/scale assumptions.
- Recorded the owner's new first-priority geography direction: a huge, believable park with a clear overall zoo journey, frequent branches, loops, cross-links, alternate district entrances/exits and real connected upper/lower routes. The code change is map groundwork only. The existing physical path network is still mostly linear; no multi-level geography has been added.
- Validation: embedded-module syntax, `git diff --check`, mocked north/south and wide-expansion bounds, and projection/inverse round-trip passed. Actual map visuals, click acceptance, physical-map/PDF appearance, navigation, Mac/Windows launcher behavior and browser gameplay remain unverified; Chromium is unavailable in this environment. The two-client cooperative systems from 3.13.1 remain untested with real clients.

## 2026-12-11 — Ratlaw 3.13.1 working pass: Cooperative character presence

- Remote visitors now render the appearance choices sent by their player: skin, hair color/style, shirt, trousers and selected visible accessories. Movement and facing ease toward received updates instead of snapping. Poses are included in presence and rendered remotely.
- Added a 12-second guest-join timeout, clearer full-room and disconnect messages, and a manual rejoin path using the host room code. Corrected the capacity text to the two-visitor limit.
- Kept local inventory, credits, quests and discoveries separate. This pass does not synchronize held-item models, world systems, interactions, or purchases.
- Updated multiplayer status rows to remove the stale “postponed” state and reflect actual implementation gaps. Recorded character customization as a continuing requirement.
- Validation: embedded-module syntax, `git diff --check`, and focused mocked checks for appearance payloads, inbound style validation, and eased movement/heading passed. The browser binary is unavailable (the provided Chromium launcher points to a missing `/usr/lib/chromium/chromium`), so two-client rendering/network behavior, reconnect and single-player browser regression remain unverified. This is an un-published working pass; Ratlaw 3.13.0 remains the current published build.

## 2026-12-07 — Master design baseline (documentation only)

- Imported complete owner-provided master design; initialized six companion documents.
- Preserved source commit `88b999b03468c0f10da2974a63380c3dd5b1771e` on backup branch `backup/park-life-2.3-before-master-plan`.
- Inventory from current source: 64 wildlife exhibit entries, 30 museum entries, four sky sources and two ISS camera entries. Existing livestock, shops, missions, held items, journal and local saves unchanged.
- No gameplay phase authorized in this pass; no features added or removed, no new livestreams, no animal model changes, no new dependencies.
- Source audit only. Actual rendering, live playback, attribution, performance and save regression remain unverified. Previous mock-runtime checks are not browser acceptance tests.

## Park Life 2.3 — preceding build

- Physical held food with three bites/sips, hand-held journal with page animation, keeper model transfers and return limits, stationary conversational NPCs and connected dialogue. Earlier simulated startup and interaction checks passed; actual visual quality remains unverified.

## Earlier Park Life builds

- 2.2: crosshair prompts, quest markers, entrance quest givers and court stamps.
- 2.0–2.1: wearables, guest quests, bench use, shop expansion, procedural foreground animals, positional YouTube volume, observatory controls and spacecraft terminal.
- Living Sanctuary 1.1: repaired missing sand material; introduced ambience, visitors, farmyard, gifts and ice cream.
- Sanctuary Grounds / Living Habitats: integrated roofs, boundaries, connected courts and recessed wildlife windows; preserved original live-source catalog.

Historical entries summarize previous work and are not blanket confirmations of real-browser functionality.

## 2026-12-07 — Park Life 2.4 / Priority 1 stability

- Centralized modal input, automatic pointer release/reacquire attempt, resume fallback, keyboard navigation and close; eliminated stale drag and duplicate purchase callbacks.
- Existing shop items retained; validated catalog purchases, saved partially eaten snacks and audio preferences on original localStorage key, fixed reset clearing held food/animals and quest expressions. Added interruption guards.
- Reduced three continuous filtered-noise layer gains to 70% of prior levels; five independent sliders for existing audio categories. Preserved discrete calls and crowd/footstep sound design.
- Added directly operated, animated previous/next telescope buttons; dome remains stationary as master §40 requires. No new sky sources or models. Existing linked screen retained; fixed jumping during telescope slew.
- Added enlarged livestream player, retry and provider-error handling with original source links; no changes to configured sources. Existing ambient embedded audio muted during enlarged view.
- Preservation: unchanged wildlife/museum/sky JSON and ISS definitions; 2.3 backup remains recoverable. No new wildlife models, species, quests, dialogue trees, random encounters, or dependencies.
- QA: 18 simulated checks passed on initial 2.4 commit `4618ddd61002a22258e66c8f5cab53f9bf9946d1`; follow-up guard fix `5d8a19b6dabd6dbf8c652ec4b48d52710de28556` syntax validated. Actual browser, playback, authorization, audio mix, rendering, performance and reload testing outstanding. Priority 1 remains in development pending acceptance; remaining priorities unchanged.

## 2026-12-07 — Park Life 2.5 / Priority 2 wildlife overhaul

- Recoverable pre-change branch `backup/park-life-2.4-before-animal-overhaul`. Replaced generic foreground animal spawner with runtime registry W-001–W-064. Added 50 original articulated procedural model types; 130 instances across existing exhibits. Corrected all catalog-level penguin/marine mammal/bird/bat/reptile template mismatches, including mixed primary/secondary count bug.
- Uses Box3 placement offsets, conservative footprint fitting, bounded local travel and vertical aquatic limits. Adds individual walking/resting timing, fin/tail and head motions, jelly pulsing, perching, hovering, roosting and limb movement. Existing farmyard animal ground offset repaired. Selective environment details and subtle synthesized localized calls added. No new exhibits or real streams.
- Preserved exact original wildlife, museum, astronomy and spacecraft data; all shops, NPCs, interactions, missions, stamps and previous controls retained. Existing livestream foreground kept clear at center, no generic fish in penguin-only booths.
- 13 final mock checks passed on commit `0b8314e7da4452370d5cdc1aa610e3aeb057fe21`: all 64 entries instantiate, 130 instances/50 types, primary/secondary coverage, approximate static bounds, animation/water checks, and 5 prior gameplay regressions. Actual visual rendering, browser performance, audio listening and individual livestream validation not completed. Procedural models remain stylized and deeper wildlife behavior pending. Deployment unverified. Priority 2 implementation pass done, acceptance pending; Priority 3 not begun.

## 2026-12-07 — Park Life 2.6 / Priority 3: A Day at the Sanctuary

- Preserved recoverable backup branch `backup/park-life-2.5-before-geography`. Added forward-only, persistent 8 AM–9 PM journey clock and smooth outdoor/indoor lighting, time-aware journal, night exploration state, and arrival-triggered repeatable keeper presentations. Quick travel advances only forward; backtracking never resets time.
- Added four rest courts, eight benches (44 total), scenic Willow Bridge and 23 physical directory signs including ten mounted 'You are here' maps. Existing five-region geography retained; no exhibits relocated or removed.
- Coordinate-derived map includes 165 searchable public entries, marked destinations, optional obstacle-aware local guidance, clock/schedule, zoom, retained district quick travel, physical hands-held unfolding map and downloadable PDF brochure. Saved Full/Minimal/Immersive navigation settings, category toggles and spoken-to indicator, independent H cinematic toggle.
- Final game commit `61e6cc7550351d43eca5a8237b001ae5753d1e5c`: 27 simulated checks passed. Exact wildlife/museum/sky/registry/ISS data parity; PDF structure checked with stub JPEG. Actual desktop visual/audio/playback, PDF appearance, save reload and broader pathfinding testing pending. No new streams, dependencies or paid APIs. Existing interactive keeper experiences reused rather than adding unbuilt shows; fireworks and other attraction expansion pending. Priority 3 implementation pass complete, acceptance pending; Priority 4 not begun.

## Park Life 2.7 — Priority 4: Your Day, Your Story

- Backup `backup/park-life-2.6-before-player-overhaul`. New independent jointed player avatar, saved appearance and camera key choices, rear/front/first-person camera collision sampling with contraction/fallback, motion-based gait, seating, wave and hands-on-hips poses. Existing E/F/R/J/M/N/H controls retained.
- Five district outfit mirrors with single active 512×768 planar reflection target using pinned Three.js Reflector addon. Reflects the actual avatar and current world-space props; CSS3D livestreams are not reflected. Added $6 bouquet at Curiosity Shop and $12 canvas daypack at Outfitters. Red panda/rabbit plush and bouquet visibly carried in first/third person. Food/animal/book/map have coordinated world-space representations; hands follow selected skin/clothes. 170 map entries and 22 catalog items.
- Exact wildlife/museum/sky, runtime registry and spacecraft data parity; existing features retained. 24 mock checks passed on `9e41c36a71855e9758d1fddd9132a0ce7565044f`; final optimization `fc4fb797ae06e35a47abfd142c6e9a54c283239f` syntax checked. Actual reflection rendering, anatomy, framing, collisions, animation polish, save reload and performance not verified. No new live sources, imported media models or paid APIs. Full photography, other reflection surfaces, future physical mechanisms and attractions pending. Priority 5 not started.

## Park Life 2.8 — Under the Stars / Priority 5

Enlarged fork-mounted Meridian telescope with independent rotation/elevation, eased motion and motor cue; stationary dome. Twelve direct controls and a simulated eyepiece with projected sky, 12–180x nominal magnification, eight training targets and saved observation log. Remote camera selection no longer forces player movement or telescope movement. Red path accents and evening signage. Added Sen SpaceTV-1 as a third spacecraft source; retained four original sky and two NASA feeds, all exhibits and interactions. Final game commit `880696e2c5b61c6d5a6f4bac908d43a2b13b00c6`; 27 simulated checks passed on d3e9c9cf; final syntax and source parity checked. Real rendering, control targeting, playback and permissions pending. No new library. Priority 6 not started.

## 2.8.1 — Linked telescope direction

Owner correction: telescope rotation drives the linked livestream screen. Previous/next controls slew the telescope to the relevant virtual direction; manual rotation selects the camera for the settled azimuth sector. Previous feed remains during motion, and unchanged sectors avoid reloading. All four sky and three spacecraft configurations retained. Nine focused simulated checks passed; actual playback/rendering pending. This supersedes 2.8 independent sky-camera selection.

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

Backup `backup/park-life-3.2-before-expansion`; final game commit `ecac1ec0e913cfbd56c87a52ea9f3db030aaf9e3`. Four new habitats: W-065 Bison prairie overlook (Parks Canada/explore.org, WjxG5mHc3kg), W-066 Red-tailed hawk observation perch (Cornell Lab, afsaYKQ3vac), W-067 Giant Pacific octopus grotto (Oregon Sea Grant, mWBiD577YHQ), W-068 Honeybee observation hive (BeeStream hive entrance, CIYS0wDuqEs). Provider-published video IDs researched 2026-12-07; actual current live/embedding status unverified. OSU's separate OctoCam page reports unavailable stream; do not assume the new southern source is playing. Bee camera is exterior entrance, simulated comb is educational. Each habitat occupies an additional site in the last existing court; old placements and all original source configurations retained. Four species-specific procedural models, nine additional animals (139