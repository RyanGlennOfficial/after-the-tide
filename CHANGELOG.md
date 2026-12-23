## Ratlaw Classic 3.16.50 · Observatory host-session prototype · December 23, 2026

Added an optional guided host session to the existing physical observatory telescope. Three authored visitor requests ask players to center specific objects in the existing simulated training sky. A correct introduction adds a new observation to the astronomy journal; completed session and visitor totals are saved. The normal telescope controls and connected remote sky screens remain in place.

This is a partial MG-142 source slice, not a complete host role. No smoke or browser acceptance was run. Visible guest NPCs, schedules, interruption/save recovery, multiplayer operation and the live telescope/feed boundary still need acceptance.

## Ratlaw Classic 3.16.49 · Contextual NPC conversations · December 23, 2026

Existing NPC-to-NPC conversations now frame each speaker’s authored line with their personality, park daypart, current public setting and conversation topic. The original line is preserved. Gift offers and place-knowledge exchanges keep their existing authored wording and outcomes.

This source slice has not had smoke or browser acceptance. Conversation timing, visuals, save persistence and co-op behavior remain open.

## Ratlaw Classic 3.16.48 · Contextual call captions · December 22, 2026

Captioned call dialogue now reflects the contact’s current public setting and park daypart, as well as the relationship. If the context is incomplete, the call uses a safe general setting. The source change adds context to the existing call service without exposing secret regions or changing park geography.

Browser gameplay and dialogue acceptance remain unverified; no tests were run for this slice.

## Ratlaw Classic 3.16.47 · Private call history · December 22, 2026

Added a **Calls** app to the personal phone. It lists completed captioned calls by contact and park time, opens a contact, and lets the player call again. The record contains no transcript preview and remains in that player’s save; removing a contact clears their record.

This source change has not had repository smoke or browser acceptance. Keep call-history privacy, removal, save/reload and co-op behavior open for review.

## Ratlaw Classic 3.16.46 · Captioned NPC calls · December 22, 2026

Contacts now have an in-game **Call** action. The fictional, captioned exchange is available only when the contact is unblocked, unmuted, outside quiet hours, present and free of a conflicting hard commitment or active busy state. The call uses the current relationship and activity context, stays inside the personal save, and never uses device telephony or sends data outside Ratlaw. Ending or closing the call clears the active session; removing the contact clears its saved call history.

The source integration is in place. Repository smoke tests and browser gameplay were not run for this slice; call behavior, save recovery and single-player/co-op acceptance remain unverified. Keep personal calls private, retain Classic geography and arrival, and leave the separate-device public-network check open.

## Ratlaw Classic 3.16.45 · Shared garden breaks · December 20, 2026

Either player can propose a garden break from an available visitor’s Messages thread. Open **Visit together** to review the place and time. Both players must agree before the host reserves three spots and marks the routes. At the bench, the navigation display shows when the break starts and how long to stay.

The partner can join without adding the visitor. Each participant who already has the visitor in Contacts can gain one relationship point on completion, up to the existing limit. Personal threads stay private. Either player can cancel. Leaving the room clears the plan, so reconnecting requires a fresh invitation. Solo invitations still save and recover separately.

## Ratlaw Classic 3.16.44 · Solo garden meet-ups · December 20, 2026

Ask an available visitor contact about a quiet garden break. An accepted invitation holds space for both visitors, sends the NPC toward the registered venue and marks your route. You can decline or cancel; missed or interrupted meetings release their reservations. A completed break improves the relationship once, and saved plans are rechecked when the game reloads.

This first invitation is available during solo visits. Joining a co-op room cancels an active solo plan; co-op invitations remain future work. All 54 smoke tests, the staged phone walkthrough and the local two-client game regression passed. Unassisted walking and the separate-device public-network test remain open.

## Ratlaw Classic 3.16.43 · Schedule-aware NPC check-ins · December 20, 2026

Send a friendly authored check-in through a personal message thread. The recipient responds once available, with wording informed by the relationship; pending requests survive reload, expire if unanswered, and are cancelled when a contact is blocked or removed. Quiet-hours controls are now available, and blocking preserves existing conversation history across reloads.

All 52 smoke tests pass. The updated phone browser walkthrough and this build's local two-client regression remain unrun because Chromium is unavailable. Invitations and calls are not yet implemented.

## Ratlaw Classic 3.16.40 · A working park phone · December 20, 2026

The first Ratlaw phone is available from the bottom toolbar or X while exploring. Its launcher opens the existing map, schedule, quests, physical journal, bag, photo gallery, private visit and visitor guide. Each destination uses the current game tool and offers a return to the phone; the phone shows the park's live time and current district. A held phone appears in first- and third-person views. X continues to toggle the camera grid while photographing.

All 49 smoke tests, a focused Chromium phone walkthrough and the local two-client game regression passed. The latter includes a guest opening the phone while connected and the independent save reloads. This is the first phone slice: NPC calls/messages, notifications, persistent phone preferences, and a phone visible to the other player remain future work. The existing two-device public-network acceptance remains open.

## Ratlaw Classic 3.16.39 · Compare public-network reports · December 20, 2026

The development-only room harness now accepts the two copied sanitized client reports and compares the bounded host/guest transport evidence. It checks that one report is host and one guest, both attempts passed, both handshakes and data channels opened, and both clients observed an RTC state. The comparison still marks separate networks and NAT/TURN success as unproven.

All 48 dependency-free smoke tests and the focused two-client harness run pass, including the report parser and comparison UI. This remains preparation for the physical-device test; no multiplayer gameplay or map behavior changed.

## Ratlaw Classic 3.16.38 · Public-network test reporting · December 20, 2026

The development-only room harness now produces a copyable, privacy-limited report for each host or guest attempt. It records a coarse browser version, role, result, timing, handshake, PeerJS service, data-channel and ICE/RTC/signaling states, plus the bounded diagnosis. Room codes, peer IDs and network addresses are excluded, and the report explicitly says that separate networks and NAT/TURN success are not measured by the browser.

The harness now instructs the two-device follow-up to save one report from each client. All 48 dependency-free smoke tests and the focused two-client harness run pass; this remains test infrastructure and does not claim public-network acceptance.

## Ratlaw Classic 3.16.37 · Two-week shared clock and event drift · December 20, 2026

The native two-browser acceptance run now advances the host through two virtual weeks with the same bounded clock increments used by the game, publishes 56 six-hour world snapshots, and verifies that the guest receives every revision in order. Recurring presentation state is compared across a seven-day repeat, while final personal save/reload checks remain intact.

All 47 smoke tests and the full local native-WebRTC run passed. This confirms local long-duration clock and event continuity; separate devices, public networks, audiovisual playback and real-world NAT/TURN behavior remain open.

## Ratlaw Classic 3.16.36 · Venue-rescheduled NPC bookings · December 19, 2026

Changing an active reservation’s venue now returns it to the reserved/travel lifecycle, clearing prior arrival and start markers. This lets the host safely retarget an NPC rather than leaving the new destination paired with an already-active booking.

The two-browser acceptance run shifts a booking later, moves it to a reachable alternate venue during the aquarium demonstration, verifies the guest receives the new venue, timing and actor target, then reconnects and restores that state. After host expiry, the guest must adopt the host’s current reservation snapshot and cannot retain the old venue/time record. All 47 smoke tests and the full native-WebRTC run passed.

The deployed page now requests the changed reservation module with a 3.16.36 cache key. Separate devices, public networks, audiovisual playback and long-duration drift remain open.

## Ratlaw Classic 3.16.35 · Reservation rescheduling and reconnect recovery · December 19, 2026

Activity reservations now expose a validated reschedule operation. It preserves the stable reservation ID and duration when shifting a booking, rejects destination capacity conflicts, and can change the venue and start window without losing the host's authoritative record.

The local two-client run shifts an NPC booking to a later start while the aquarium demonstration is live. The guest receives the changed time, disconnects, reconnects to the same room and restores the changed reservation and actor timing. All 47 smoke tests and the full native-WebRTC run passed.

Public signaling, cross-network connectivity, audiovisual playback and long-duration drift remain unverified. The next B2 case is a venue change during an active activity.

## Ratlaw Classic 3.16.34 · Keeper talks and reservation recovery · December 19, 2026

The two-client acceptance run now covers a keeper presentation with the host and guest in different districts. The host controls the presentation clock, and only the visitor who attends receives the personal attendance record.

An active NPC reservation and its actor state return to the guest after a same-code reconnect. If the host expires the booking while the guest is away, the reconnect clears the guest’s stale reservation replica and leaves the room ready for new capacity.

All 47 smoke tests and the local native-WebRTC two-browser run passed. Public signaling, cross-network connectivity, real-time audiovisual playback and long-duration drift remain unverified.

## Ratlaw Classic 3.16.33 · Shared performances and weekend journals · December 18, 2026

A guest who rejoins a concert picks up at the host’s current point in the set. The musicians pack up when the set ends and take the stage for the next performance. The aquarium diver disappears for both visitors when the demonstration ends.

Saturday jazz and Sunday brunch now have separate personal attendance records. The journal and scrapbook use the program that was attended. Older records that identify only a week retain a venue entry without guessing the act.

All 47 smoke tests and the [local two-browser WebRTC test](MULTIPLAYER_TESTING.md) passed. Public signaling, cross-network connectivity, continuous graphics and audio remain unverified.

## Ratlaw Classic 3.16.32 · Private visits and Lantern Inn · December 18, 2026

A guest can cancel a stalled join and retry with the room code still filled in. Failed attempts no longer occupy the second seat indefinitely. The host can keep the same room open for a returning partner. Leaving during a Lantern Inn vote cancels the proposed skip. Shared clock snapshots now stay within the current day in the final seconds before midnight.

At the Lantern Stage, the concert clock now runs when either visitor is nearby. Only the attendee gets credit. A guest can listen to a running performance while the host handles early starts and encores.

The [browser test](MULTIPLAYER_TESTING.md) runs two isolated Chromium clients through admission, room recovery, chat, shared rests, rollover and personal save reloads. The development harness now waits for two-way confirmation and can restart after departure. Public signaling and connections across separate networks remain unverified.

## Ratlaw Classic 3.16.31 · Diagnose room transport timeout · December 18, 2026

Added a bounded shared-room transport-diagnostics contract and wired it into both the development harness and the Classic guest timeout path. The room flow now distinguishes an ICE negotiation that never starts from an active negotiation, a failed negotiation, and a normal data-channel timeout; the diagnosis is computed before cleanup so retry still returns to a clean room-entry state. The harness and Classic path now use the same normalized evidence rather than maintaining separate interpretations.

Validation: diagnostic-contract, harness, room-lifecycle, shared-inn, shared-clock, activity-target, world-graph, venue-registry and spatial-anchor smoke checks pass. This does not bypass or claim to solve the current WebRTC environment blocker; no map, save, reward, authority or single-player behavior changed.

## Ratlaw Classic 3.16.30 · Expose WebRTC connection diagnostics · December 18, 2026

Extended the development-only multiplayer room harness to observe the PeerJS data connection's underlying `RTCPeerConnection` when available. The readout and bounded event log now expose ICE connection, RTC connection, signaling and ICE gathering states, so a stalled data channel can be classified without guessing from the game UI. The prior harness run reached peer-open and dialing on both clients but never opened the data channel; this slice makes that transport state explicit. Live 3.16.30 verification now records ICE=new, RTC=new, signaling=stable and gathering=new on both sides until data-channel-timeout, so the current cloud-browser result is an environment-level WebRTC/ICE blocker rather than a room-code or game-panel diagnosis.

Validation: inline harness syntax, harness marker smoke, room lifecycle, shared-inn, shared-clock, activity-target, world-graph, venue-registry and spatial-anchor smoke checks pass. This remains diagnostic infrastructure; no game save, reward, world, map or authority behavior changed, and in-game two-client acceptance remains open.

## Ratlaw Classic 3.16.29 · Add PeerJS room diagnostic harness · December 18, 2026

Added a development-only `multiplayer-room-harness.html` that isolates the private-room transport path from the Classic arrival and park UI. Separate host and guest controls report PeerJS service readiness, data-channel opening, explicit timeout/error/close outcomes and a two-way hello/ack handshake. The latest host code can be shared between same-origin test tabs through a bounded local-storage record; no game save, reward or world state is touched.

Validation: the harness inline script syntax, marker smoke test, room lifecycle, shared-inn, shared-clock, activity-target, world-graph, venue-registry and spatial-anchor smoke checks pass. The harness is diagnostic infrastructure only; in-game two-client/native WebRTC acceptance remains open until the transport and game path are verified with two actual clients.

## Ratlaw Classic 3.16.28 · Restore host readiness after disconnect · December 18, 2026

A host that loses a guest now returns to a clean ready-to-host lifecycle, while PeerJS service errors tear down stale room state and expose the existing room-entry/retry controls. This closes the host-side half of the bounded B2 connection-retry slice without changing shared authority, saves, the Lantern Inn contract or the Classic map.

## Ratlaw Classic 3.16.27 · Deterministic room connection lifecycle · December 18, 2026

The multiplayer room attempt now tracks host/guest startup, signaling readiness, data-channel connection, timeout, failure and retry states through a small validated state machine. Guests distinguish room-service readiness from host contact, and a stalled join now exits cleanly with an actionable retry message. This improves diagnostics and cleanup without changing authority, saves, the shared clock, the Lantern Inn vote contract or the Classic map.

## Ratlaw Classic 3.16.26 · Validate shared inn vote messages · December 18, 2026

The Lantern Inn’s host-authoritative offer, accept, cancel and busy messages now pass through a strict shared-inn wire contract. UUIDs, future-time payloads and known actions are required; extra fields are discarded and malformed messages are ignored before they can affect the shared clock. The two-client PeerJS join remains an open acceptance item. No map geometry or single-player behavior changed.

## Ratlaw Classic 3.16.25 · Forward-valid shared world clock · December 18, 2026

B2 now has a reusable shared-world-clock contract for co-op snapshots. Guests accept only newer revisions with valid day/minute values and non-decreasing absolute time, while a newly joined room can establish a fresh host clock. Stale or malformed snapshots are ignored. No map geometry or single-player behavior changed; two-client acceptance remains open.

## Ratlaw Classic 3.16.24 · Anchor-backed activity targets · December 18, 2026

The shared activity-target registry now records each linked venue anchor and resolves its registered [x,z] location as authoritative, while unanchored legacy targets retain their existing points. NPC routines, knowledge and direction consumers continue using the same target interface. No map geometry or gameplay behavior changed; browser/WebGL/two-client acceptance remains open.

## Ratlaw Classic 3.16.23 · B1 runtime startup repair · December 18, 2026

The live anchor pass now gives wildlife activity targets deterministic fallback keys when a legacy exhibit has no provider ID. Existing provider-backed IDs remain unchanged, and the current Classic positions and activity behavior are preserved. No map geometry changed; browser/WebGL/two-client acceptance remains open.

## Ratlaw Classic 3.16.22 · Live spatial anchor adapters · December 18, 2026

The Classic runtime now adapts existing NPC home spawns, routine activity targets and the Lantern Stage to stable world-graph anchors. Venue records carry those anchor IDs, while the adapter is idempotent and rejects conflicting re-registration. This is a B1 systems seam only: no map geometry, models, movement, schedules or activity behavior changed. Browser/WebGL/two-client acceptance remains open.

## Ratlaw Classic 3.16.21 · Stable spatial anchors · December 18, 2026

The shared world graph now supports stable, region-bound anchors with level, access and accessibility metadata, deterministic coordinate lookup, nearest-anchor resolution and anchor-to-anchor route seams. Venues may optionally reference an anchor without changing current geometry or activity behavior. Classic remains the live map; this is a forward-compatible B1 spatial contract.

## Ratlaw Classic 3.16.20 · Stable region schedule filters · December 18, 2026

Weekly schedules now filter and label shows by stable world-graph region IDs. Current Classic districts keep their existing directions and layout. Reminder IDs, personal saves, calendar behavior, gameplay systems and map geometry are unchanged.

## Ratlaw Classic 3.16.19 · Weekly schedule · December 18, 2026

Returned to Classic 3.16.3 with the original park, car arrival, farm portraits, Camera Room repairs, Welcome Center, photo save fixes, Wildlands walk and shared Lantern Inn stays. The map experiment remains in Git history. Added a seven-day schedule in Menu and at the district boards. Choose a show for directions or a personal reminder. Bring that reminder to the Lantern Inn for a wake-up call.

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


## Ratlaw 3.7 — first correction increment

- Backup `backup/park-life-3.6-before-ratlaw-directive`; code commit `c6d755c7abef8d556422bd620cb82c8c57b77d4d`. Original design retained; complete 122-section continuation directive appended to GAME_DESIGN.md. New order supersedes old phase order.
- Source-level rebrand to Ratlaw Animal Sanctuary, shorter intro, legacy save/IndexedDB identifiers preserved. Compact F1 controls panel; visible key labels and additional shortcuts; Space jump with gravity and crouched airborne legs, same horizontal collision barriers. Targeting now considers screen projection/range/approximate collider occlusion and actual physical plaque position, separates centered livestream interaction. Non-quest guests do not stop just because player approaches; quest pause narrowed. Clock caps at 8 simulated minutes per second. Removed mirror labels/prompts; actual relocation pending. Removed intrusive camera clarifications.
- 11 focused simulation checks passed (jump, repeat prevention, landing, seated/modal guards, projection/range/behind/wall rejection, capped clock); syntax and exact wildlife/museum/sky/registry/space-source parity checked on final commit. No full runtime regression on final 3.7 and no actual browser gameplay: local network DNS cannot resolve public GitHub Pages. No multiplayer or actual stream playback verified. Source baseline 68 wildlife, 34 museum, 4 sky, 3 spacecraft definitions; latest 3.6 reported 139 wildlife models, 105 NPCs, 44 pennies, 34 quests. Do not treat prior counts as visual verification. Continue Priority 2: journal clipping, map physical mode, signs, mirrors, bat cavern and mesh/stream issues. Priority 1 library concept reconciliation and per-exhibit verification remain open.


## Ratlaw 3.7.5 — iterative playtest refinements

- Final code commit `81b1c2e2598652179133a6472769fc33da0862ac`. Owner requested repeat grounded jumps while Space is held, photographs that include the actual visible wildlife stream, moderate interaction tolerances, and repeated use of shops and booths. Changes committed incrementally through 3.7.1–3.7.5; original data, registry, sky and spacecraft source parity verified against `backup/park-life-3.6-before-ratlaw-directive`.
- Hold Space repeats only on landing; release stops after landing. Camera shutter unchanged. Six focused checks passed. Live photo capture uses opt-in browser current-tab sharing, verifies exact origin and per-tab capture handle, rejects other tabs/desktop, crops centered visible feed, stores JPEG with provider metadata in existing gallery. Permission required, no direct iframe access, no claim of verified animal recognition, no research payout. Seven focused tab identity/crop/reward checks passed; actual browser permission, playback and image capture untested.
- Interaction profile now uses a middle-ground tolerance by object size: person/handler 4.4 m, benches/animals 3.6 m, ordinary services 4.7 m, small controls 3.7 m with tighter aim; plaque/liveview separately targetable. Nine focused checks passed. Counter target samples use physical booth fronts and width rather than only standing waypoint; applies to shop kiosks, photo labs, adoption, penny presses, florist, café, carnival, pottery, portraits and farmyard feed counter. Repeat purchase/keep shopping actions, active round cancellation and reset, pottery draft cleanup, coin/crank reset, stale action protection. Five target geometry and fourteen lifecycle checks passed, including four purchases at one counter, cancelled/completed game replay and multiple pottery saves. Intended single collectible/reward guards retained.
- Held journal/map repositioned, journal pages flattened, separate depth rendering pass with camera-layer restoration, viewport sizing, odd final page fallback, physical map default with detailed map toggle. Signs have correctly oriented reverse faces with reversed directional arrows. Removed redundant coplanar water-habitat floor tile and shifted land substrate top slightly; three bat roost habitats move forward and receive subtle material fill. Five focused reading-render checks passed. These are source-level corrections, not actual visual acceptance. Mirror relocation, comprehensive sign/mesh audit and audio/stream testing remain outstanding.
- No new streams or dependencies. Actual browser playtest, camera capture, visual alignment, storage reload and deployment unverified. Priority 2 remains open.


## Ratlaw 3.7.6 — startup hotfix

Owner reported `Cannot access 'hemi' before initialization` in 3.7.5. Confirmed temporal dead zone: initPhysical/initJourneyMap called readingLayer before the later `const hemi, sun` declaration. Removed lighting access from rig traversal and enabled the reading layer on each light immediately after creation. Game commit `86806b2445c6301ba8faf9833319853912006c77`. Syntax and focused early-initialization checks passed, plus full mocked module initialization, light/rig layer masks, entering the park, frame processing in all five districts, prior model/museum counts, and render-layer restoration (7 full-module checks). Real browser startup and rendered pixels still require owner retest. No other gameplay or source changes in this hotfix. Priority 2 remains open; mirror relocation, observatory controls, audio, unavailable-stream states and actual visual verification pending.


## Ratlaw 3.7.7 — Quiet Connections

Owner confirmed 3.7.6 working. Backup `backup/ratlaw-3.7.6-working-startup`; 3.7.7 game commit `57c56a7fd91e34ead8026624663db616ab81ae0d`. Five visitor washrooms replace freestanding mirrors; two physical telescope buttons, sign moved aside, elevation and heading change with camera selection. YouTube error/ended/stall fallback with retry, two prioritized nearby audio feeds and combined volume cap, quieter continuous ambient noise. Sky fallback is explicitly illustrated, not live. 18 full mock checks and 11 focused audio checks reported passed. Actual rendering, stream audio and Twitch outage detection remain unverified.

## Ratlaw 3.7.8 — Camera & Collector's Bag

Game commit `ae003e72904209a17498a78209ea9fa585c62f1d`. Owner requested clear camera control, first-use live-photo prompt, and visual inventory. Camera · K now in bottom controls; camera toolbar wraps at narrow sizes. First open prompts for explicit browser sharing of this specific game tab; retry via toolbar or attempted feed shutter, approved session persists while camera is put away, visible stop-sharing button, capture stopped on pagehide. No recording or upload. Current-tab identity verification retained. Visual bag has original locally drawn item illustrations for every catalog item, quantities, six equipment slots, selected item detail/action, five collection shortcuts and always-available camera. Existing inventory/save model retained. 50 focused checks passed (40 illustration paths and ten inventory/UI/permission-state checks), syntax and original camera/registry source parity checked. Real browser permission, rendered artwork and full 3.7.8 startup still unverified. No added dependencies. Priority 2 remains open.


## Ratlaw 3.8 — Sanctuary in Concert

- Backup `backup/ratlaw-3.7.8-before-presentations`; final game commit `82009e0d31ca539903680ca276959e682af680ef`. Incremental work toward revised Priorities 7–8, chosen to address owner-reported absent presentations and excessive dialogue options while preserving existing working single-player systems. Priority 2 actual visual/audio acceptance and Priorities 3–6 remain outstanding.
- Ten scheduled activities: five existing ambassador encounters, three additional keeper talks at existing elephant/giraffe/penguin habitats, the existing aquarium diver, and Lantern Trio evening jazz. Actual times derived from existing progression clock and rounded down to reachable five-minute intervals; jazz uses walkable entrance coordinate. Events start when clock reaches advertised time even when player is absent, end after defined real-play durations, and permit optional encore on request once due. Printed physical district schedule boards, map directions, presentation facts, keeper gestures and browse/fish props; journal attendance deduplicated. No claim that virtual keepers interact with live-feed animals. Actual habitat feeding behavior, butterfly release, falconry, audible keeper narration and further events remain pending.
- Jazz: original procedural stage on observatory terrace, three musicians, modeled keyboard/upright bass/saxophone-inspired instrument, lanterns, two benches, animated playing and original synthesized instrumental chord/melody patterns. Audio attenuates over 24 m and ducks when a nearby wildlife stream plays. Eligible ordinary guests may route to audience spots and restore their patrols afterward. Real instruments/audio quality and crowd movement not visually verified.
- NPC dialogue revised to short contextual branches, generally <=4 response buttons (excluding generic Close). Quest help, hints and completion remain accessible; upfront pay/reward disclosure removed from conversation choices; affinity, humor, apology, dismissal, gifts, secret hints and contextual follow-ups preserved. Previously met ordinary visitors show status only in the E prompt, no new floating labels.
- 25 full mocked module/runtime checks passed before final timing and crowd/audio refinements; nine focused checks passed for timing (sampled across whole route), guest route/restoration, original synthesized note scheduling, dedup, ducking, distance and mute. Final syntax and exact wildlife/museum/sky/space source and registry parity passed. Public deployment and final full real-browser gameplay/audio are not yet verified. New NPC count 111 in mocked runtime (105 existing plus 6). Existing 68 habitats, 139 modeled exhibit animals, 34 museum displays, 44 pennies and 34 quests preserved.


## Ratlaw 3.9.1 — Welcome to Ratlaw / Friendly Faces

- Final game commit `5654fc696402205bb2e2c0393d7661c96d7a2989`; rollback `backup/ratlaw-3.8-before-arrival`. Owner requested food-related facial/world reactions, unsolicited NPC check-ins, staff at every kiosk, removal of directory signs, correct bench orientation and audible jazz with advertised times. Owner also authorized geographic expansion when useful, preferring existing open space first.
- Eating/drinking animates a temporary smile on the actual player avatar (9 seconds per bite/sip, 15 seconds at completion). Three completed solid snacks in 150 seconds may cause a nearby ordinary visitor who witnessed at least two to ask whether the player feels alright, without initiating an E interaction. No shaming, health penalty or forced modal. Witness expiry, distance/visibility checks and cooldowns keep it occasional. Ambient dialogue uses a temporary named subtitle and facial/attention reaction, not another overhead marker.
- All 56 enumerated visitor service counters assigned NPC attendants in simulated runtime, including shops, quizzes, photo labs, adoption, pennies, carnival, pottery, portraits, stamps, rides and admission. Staff have small work gestures and open the associated service when approached; original service interactions remain. Actual staff mesh positions and animation require visual playtest. Removed physical park/court directory sign creation and map-directory boards, along with associated interactions; retain entrance, shop, exhibit and schedule signs and handheld map.
- Added parking forecourt in negative-Z area (new land rather than displacing existing exhibits), seven parked cars plus player vehicle, parking bays, pedestrian path, landscaping, entrance guide, three arriving guests and staffed admission window. Short skippable arrival camera sequence; $5 game-credit day pass opens gate and enables quick travel. Legacy saves grandfathered into complimentary entry; normal new visit requires pass. Admission included in normal and photo-ledger saves. Basic pass display; personalized/downloadable ticket, complete entrance menu and wider remap remain pending. Map includes parking area and gate; existing district geography retained. New parking layout and arrival sequence are provisional and not visually verified.
- Bench facing now uses composed world transform of local forward (rather than local rotation alone); applied to player sitting/standing, seated NPCs, body yaw and camera obstacle checks. Corrects nested parent rotation. Jazz physical sign and E interaction show scheduled 8:40 PM; show length 180 seconds of nearby play, no silent expiry while player distant, on-demand listen/encore also before showtime. Explicit audio gesture resumes audio context, unmutes if requested, separate Music volume, stronger 38 m distance attenuation and stream ducking. Actual audible playback not verified; synthesized instrumental remains, no copyrighted recordings.
- Full mocked runtime passed 19 checks: module startup, directory removal, arrival start/finish, gate and travel lock, purchase/save/de-duplication, park entry, nested bench facing and stand, smile and expiration, witnessed comment and expiration, all 56 service attendants, preserved wildlife/museum counts and frames in all five districts. Seven focused jazz tests exercised actual oscillator scheduling through mocked WebAudio nodes, independent Music slider, range, mute, explicit resume/encore and gain restoration. Final small staff/map refinement syntax checked. Original wildlife/museum/sky/space/registry source parity verified before final presentation-only refinement. 169 NPCs and 52 benches in mock runtime. Real-browser visuals, audio, input, actual admission route and saved reload still unverified. Next: prioritize unoccupied spaces and only expand district bounds where needed for attractions; larger remap and genuine multiplayer remain open.


## Ratlaw 3.10 — Starlight Loop

- Game commit `5e85f2ac61a130b7e38d376b31b8a0c2cf06880e`; rollback `backup/ratlaw-3.9.1-before-observatory-loop`. Nine sky camera configurations: preserved four existing sources, added ALMA/Atacama `BVKRAzTSnB0`, Kiso ` _HZDjlfTuvQ` (without leading space), Kozushima `K00ZtM98fHs`, Fukushima `3hTVC5mhzZ0`, Reykjavík `6xOnr8Ukeb0`. Source listing evidence: provider YouTube watch pages, ALMA observatory website, University of Tokyo Kiso status page, Kozushima provider-linked camera listing. Actual embedding/playback remains unverified. No new wildlife or spacecraft source changes. Console moved to approach side with intended telescope/screen sightlines and numbered camera selection; all nine elevation/azimuth sectors selectable and wrapping. Real sightlines unverified.
- Starlight Walk: physical west-side raised return promenade, opening in north observatory boundary, continuous gentle descent to existing parking forecourt; map expanded horizontally with route, parking and exit entries, navigation support and unchanged admission gate. Existing linear districts not yet folded into a compact circular geography; return path approximately 1 km and may be long in gameplay. 4,045 sampled points passed isolated route geometry check (without full actual-world colliders); seven route/height/admission checks, three camera cycling checks, JavaScript syntax, original data parity passed. Full module startup, actual route clearance, rendering and published deployment remain unverified.
- Owner layout addendum appended to master design: during remapping, enclose unneeded inter-tank gaps after individually auditing circulation, viewing and attraction potential. Prefer meaningful use of existing open areas before expansion; do not wall off active paths, signage or exhibits. This aquarium interior audit remains pending.


## Ratlaw 3.10.1 — Encore & Access

- Owner requests: louder jazz, physical instrument set-down and departure after the performance, no inaccessible items/objects behind walls, use open space before expanding. Backup `backup/ratlaw-3.10-before-accessibility-and-jazz`; final game commit `364852238150c37e849db4b9f66217276c10414d`. Jazz synthesis gain increased from 1.5 to 2.8 before attenuation, radius 38 to 48 m, live-feed ducking less aggressive; master/music/mute controls retained. Musicians lower instruments over 1.3 seconds, leave stage instruments behind, descend the stage and follow collision-checked exit/rest paths. Encore resets stage positions and instruments. Stage and daily schedule retain advertised performance time. Actual sound level and visible movement remain unverified.
- New attraction placement requires a walkable route from a district public path. Counter map destinations favor actual front-side unobstructed approaches; benches use checked forward/side exits and two fountain benches rotated away from the basin. No further expansion in this pass. All 88 amenity locations had a sampled walkable approach in the initial full mock audit (admission/lakeside special geography checked by valid position rather than full route). Six blocked forward bench approaches identified. Final full mock confirms all 52 bench sit/stand cycles and all 39 physical counter fronts have valid unobstructed approaches, 56 staffed amenities, three musicians leaving stage and restoring instruments on encore, module startup, and no directory amenities. Exact wildlife, nine sky, museum and spacecraft source parity verified against 3.10. Individual mesh intersections, every loose item, actual pixels, real audio and entire-world navigation remain unverified; aquarium gap audit and broader remap pending.


## Ratlaw 3.11.0 — Evening at Ratlaw

- Added a personalized, branded admission ticket preview and downloadable PNG, saved with the admission record.
- Added seasonal Hanukkah Festival of Lights gathering plus scheduled Moonlight Garden fountain show and fireworks finale. The events use modeled effects, map/schedule integration, journal attendance and original synthesized cues.
- Multiplayer/co-op remain postponed under the current single-player scope. Full directive audit is not complete; see `DEVELOPMENT_TRACKER.md` for implemented, partial and outstanding work.


### 3.11.1 — Hidden rooms

- Added five walk-in themed rooms, collision enclosures and stable journal/reward discoveries.
- Added a fictional-monitor camera-room interaction that links to existing configured public wildlife feeds.
- Added a journal page for recent hidden finds and corrected duck-sighting totals to exclude letters and rooms.
- Corrected the entry frame so its door leaf does not block the opening.
- Kept the original single-player scope.


### 3.12.0 — Visit keepsakes, gardens and weather

- Added a print-ready downloadable visit scrapbook with saved discoveries, requests, presentations, wishes and selected saved photos.
- Added saved custom bouquet choices and a matching hand-held 3D arrangement.
- Added a timed Wildlands rain shower, animated rain, weather HUD, subtle overcast fog, synthesized water cues and a post-shower rainbow.
- Discovered hidden rooms now appear in map search and map artwork; undiscovered rooms remain hidden.


### 3.13.0 — Shared Visits, Secrets and Date-Night Direction

- Added `CURRENT_OWNER_PRIORITIES.md` so future development sessions have a durable, itemized handoff for the latest owner direction and multiplayer retrofit requirements.

- Reopened multiplayer development with two-person private rooms, peer-to-peer player-position sync and text chat.
- Added four configured wildlife feeds to the physical camera-room monitors while visitors are inside.
- Made undiscovered secret-room buildings stay hidden until approached and added one-time keepsakes to secret rooms, letters and rubber-duck easter eggs.
- Reduced repeatable photo-collection cash rewards and added distinct pause, wish and secret-finding quest objectives.
- Recorded the owner’s direction: Ratlaw is becoming a broad date-night attraction destination, with the zoo remaining its primary anchor.
- Online behavior, actual streams, visuals and audio still need two-client and browser acceptance.

## 2026-12-11 UTC — Ratlaw 3.15.12: Owner-scoped quest and activity progress

- Added a deterministic `ratlaw.progress` snapshot alongside the unchanged legacy `completed` and `questStates` maps. Every existing completion key (stamps, secrets, missions and other activity state) and each active quest key is tagged to the save owner; quest state keeps its existing IDs and objective data.
- Save decoding verifies both projections and rejects owner or progress mismatches. Legacy flat saves and earlier schema-1 envelopes remain readable and add progress metadata only after a normal save. No reward-claim semantics were inferred from the mixed completion map.
- Validation: progress, save, inventory, identity, action, world-graph and startup smoke suites; module syntax, embedded game module syntax and diff checks pass. Canonical browser verification and real two-client play are still required; this cloud browser cannot create the WebGL context, so gameplay and save/reload were not tested.

## 2026-12-11 UTC — Ratlaw 3.15.13: One-time quest reward claims

- Added explicit owner-scoped reward claim IDs and an idempotent transaction for quest currency and optional item payouts. The existing quest completion and mixed activity-completion IDs remain preserved; historical completion flags are not mistaken for payout records.
- Added a deterministic reward ledger snapshot to the save envelope. Legacy saves and prior envelopes without reward metadata remain compatible; normal save writes migrate them. Both the ordinary save and direct photo payout save preserve the quest reward ledger.
- Validation: reward, save, progress, inventory, identity, action, world-graph and startup smoke suites; module syntax, embedded game module syntax and diff checks pass. The public page still cannot be played in this cloud browser because it cannot create a WebGL context. Quest payout/reload, photo payout regression and two-client behavior remain unverified.


## 3.15.14 quest completion startup hotfix

The first live browser check of 3.15.13 found a cut-off `finishQuest` reward message that prevented the game module from parsing. The complete completion path and one-time owner-scoped reward transaction have been restored; the entrance bulletin records both the 3.15.13 feature and this hotfix, and the 3.15.13 failure remains in release history. The targeted function syntax check passed. GitHub Pages deployment succeeded, and the live page loaded 3.15.14 and progressed past JavaScript parsing to renderer initialization; this browser then reported `Error creating WebGL context`, so gameplay could not start here. Quest payout, save/reload, photography regression and two-client behavior remain untested in WebGL-capable clients.

## 3.15.15 Discovery Challenge reward transaction

The five existing district quiz IDs (`quiz-0`–`quiz-4`) now issue stable `activity.<quiz-id>.reward` claims through `reward-transaction.js`. Correct answers commit wallet, district item, claim and the existing completion flag together; a matching pre-existing claim reconciles completion without paying twice, and claim conflicts leave progress untouched. Wrong answers, reward values, existing IDs and historical completion flags remain unchanged; old flags are not retroactively treated as claims. Reward transaction smoke coverage includes the activity claim namespace. Browser quiz play, existing-save reconciliation and two-client co-op remain untested in a WebGL-capable browser. D00 remains active; next validate reward/save flows in a supported browser and continue auditing other one-time award paths.

## 3.15.16 discovery stamp reward transaction

Existing first-time stamp IDs retain their `completed` keys and $2 payout, now recorded as `stamp.<stamp-id>.reward` claims owned by the current player. Wallet and claim update together before the original completion flag is saved. If a claim exists while the completion flag is absent, the flag is reconciled without another payout; conflicts leave the stamp incomplete and unchanged. Historical completion flags are not inferred as claims. The reward transaction smoke suite now covers zero-item currency claims and duplicate stamp claims. Actual stamp play, old-save reconciliation, save/reload and two-client behavior remain untested in WebGL-capable clients. D00 remains active; next continue live acceptance when a WebGL browser is available and audit the remaining one-time award paths.
## 2026-12-11 UTC — Ratlaw 3.15.17: One-time discovery reward claims

- Routed first-time hidden-room, letter and rubber-duck Easter-egg rewards through the existing owner-scoped reward ledger. Room rewards retain $1 plus the existing keepsake; letters retain the field guide; duck discoveries retain their pin.
- Kept all existing discovery IDs, shared multiplayer discovery visibility, journal records and legacy completed discoveries. Previously saved discoveries do not receive retroactive payouts; a matching claim can restore missing discovery metadata without paying twice. Claim conflicts leave new discovery progress unchanged.
- Updated the entrance bulletin board and test coverage for the discovery claim namespace.
- Validation: embedded module syntax and focused reward-claim smoke checks pass. The live site displays 3.15.17; park startup is blocked in the cloud browser by "Error creating WebGL context." Gameplay, save/reload, supported-browser rendering and two-client acceptance remain untested. D00 stays active; next priority is supported-browser acceptance and the remaining one-time award audit.


## 2026-12-11 UTC — Ratlaw 3.15.18: HTML document boundary cleanup

- Removed stale source text appended after the complete document. The browser had parsed that fragment as page text; it was outside the executable module and was not active gameplay code.
- Kept the live game module, existing feature content, saved progress and all historical commits intact. Added a startup smoke assertion to keep the document boundary clean.
- Validation: source boundary assertion and embedded-module syntax pass. The cloud browser displays the 3.15.18 entry page but cannot create a WebGL context. Actual park play and two-client acceptance remain untested.


## 2026-12-11 UTC — Ratlaw 3.15.19: Ambassador reward claims

- Routed all five existing keeper hand-back rewards through owner-scoped one-time claims while preserving the $3 and badge reward, keeper return behavior, IDs, and historical completion records.
- Matching prior claims reconcile a missing completion flag without a duplicate payout. Conflicting claims leave the encounter incomplete and grant nothing. Previously completed encounters are not paid retroactively.
- Extended reward-transaction smoke coverage for the keeper claim and repeat claim.
- Validation: reward-transaction smoke test, changed-function syntax check, and full embedded-module parsing pass. GitHub Pages run #391 completed successfully for the 3.15.19 source commit; the live page shows the 3.15.19 title and intro, then reports `Error creating WebGL context`. Gameplay, save/reload, keeper interaction, and two-client acceptance remain untested.


## 2026-12-11 UTC — Ratlaw 3.15.20: Penny collection reward claims

- Routed the original regional $25, original-set $100, and expansion-set $20 pressed-penny bonuses through separate owner-scoped reward claims. Penny designs, prices, IDs, collector records, and amounts are unchanged.
- Existing `pennyAwards` flags remain the compatibility gate and are not converted into retroactive claims. Matching claim records restore missing flags without another payout; conflicting claims grant no additional bonus.
- Added reward smoke coverage for each bonus namespace and repeated claims; the smoke suite and full embedded module syntax check pass. GitHub Pages run #398 succeeded and the canonical page serves 3.15.20. This cloud browser cannot create a WebGL context, so penny play, old-save behavior, and two-client acceptance remain untested.


## 2026-12-11 UTC — Ratlaw 3.15.21: Photography reward claims

- Routed existing eligible photo-subject and challenge payouts through the shared owner-scoped reward transaction. Claim IDs are deterministically encoded from the old photo-ledger keys, including legacy behavior keys with spaces.
- Preserved existing subject/challenge IDs, payout amounts, the personal `photoLedger`, saved progress, and gallery records. Existing ledger flags do not pay retroactively; matching claims restore absent legacy markers without paying twice. Conflicts skip only the mismatched claim and surface a notice.
- Photo rewards are staged in two dependent batches so challenges evaluate the successfully recognized subject ledger; the existing localStorage save remains the commit point, with no in-memory state applied when the save fails.
- Photo smoke checks and the embedded game module syntax check pass. GitHub Pages run #406 succeeded and the canonical page serves 3.15.21; module imports reach renderer initialization. The cloud browser reports `GL_VENDOR = Disabled` and cannot create a WebGL context, so live submission, old-save persistence, exploit resistance, and two-client acceptance remain untested.


## 2026-12-11 — Ratlaw 3.15.22: Capability-based venue registry

- Added a reusable region-graph-backed venue registry for stable venue IDs, actor capability/equipment matching, weekly opening windows, era/access boundaries, preference ranking and route eligibility.
- Registered the existing Lantern Stage and resolve the trio through the same capability matcher for its Saturday and Sunday event windows. A synthetic newly added connected region demonstrates that an existing musician profile can find a compatible future stage without modifying the musician’s original definition.
- Physical cross-district travel, time buffers, capacity reservations, actor replanning and performance lifecycle at future venues remain unimplemented. No current event schedule or actor route changed.
- Focused Node smoke tests: 10 passed. Browser gameplay and two-client acceptance remain open because the available browser cannot create a WebGL context. D00 remains active.


## 2026-12-11 — Ratlaw 3.15.23: Planned activity capability contracts

- Extended the existing venue registry to distinguish declared semantic capabilities from runnable content. Profiles can retain valid future activity weights and catalog references without venues; unknown capability IDs and malformed weights are diagnosed.
- Venue matching now requires an enabled activity handler and required asset tags as well as capability/equipment fit, operating hours, era/access and a reachable shared-graph route. Lantern Stage is attached to the existing event implementation, preserving its Saturday and Sunday performance windows.
- Added a synthetic Eddie profile with the documented weekday/weekend bowling preference and other approved activity weights. It validates while those future activities remain dormant. No weighted scheduler, fallback behavior, new bowling venue or Eddie runtime behavior is claimed.
- 22 focused Node smoke checks pass. Browser play, save/reload and two-client state remain unverified because WebGL initialization is unavailable.
- Source audit found current clock pace is 0.4 game-minute per active real second (about a 60-minute game day at 60 fps), short of the approved 120-minute day. This release leaves clock behavior unchanged; B2 clock pacing is next.


## 2026-12-11 — Ratlaw 3.15.24: Two-hour park clock

- Set the continuous park calendar rate to 0.2 simulated minute per active real second (five real minutes per game hour; 120 real minutes per full in-game day under normal active frame pacing). The existing long-frame cap and host-only clock authority remain.
- The normal HUD now displays an approximate time rounded down to 15-minute marks. Exact calendar values still drive event starts and saves, with an exact reading in its accessible label/title and existing schedule details.
- Existing show elapsed timers remain real-time and are not reinterpreted as simulated minutes in this slice; event duration, presentation timing, weather, hotel rest, reconnect and shared two-client acceptance remain open.
- Eddie remains a documented illustrative profile only, not a required in-game NPC. FC preferences are generic and may apply to any NPC.
- 16 calendar-contract smoke checks pass. The canonical page serves this version but the available browser cannot create a WebGL context, so actual time progression, saves and two-client behavior are untested.


## Ratlaw 3.15.28 — Host-authoritative visitor activity snapshots

- The existing shared-world channel now carries a validated revisioned activity record for the selected Wildlands visitor and the active reservation ledger snapshot. Guests apply host-owned activity, target, timing and reservation state, pause their local planner for that actor, and interpolate the actor's position and heading between snapshots.
- Multiplayer exit resets guest-controlled routine and reservation state to prevent stale local reservations from affecting later offline/host play. Other NPC routines, personal rewards/saves, and existing world fields are preserved.
- Added a standalone snapshot contract with bounded actor counts, stable-reference validation, atomic rejection of malformed/stale snapshots, and focused smoke coverage. No save migration.
- Full repository smoke suites, startup/module syntax checks and whitespace checks pass. Canonical browser/WebGL movement and two-client behavior are not verified; this cloud environment cannot create a WebGL context.


## Owner backlog addition — NPC dialogue context and district populations (2026-12-11)

- Added permanent owner requirements LW-06/07 and NS-04/05: context-responsive dialogue across all NPC communication channels and appropriate living NPC populations in every developed district/attraction area. The entrance bulletin now identifies these as future roadmap scope, not shipped gameplay.
- Scheduled reusable context and population foundations in Stage B3 and district-specific population/dialogue registration in Stages D/E. Added tracker rows R135/R136 and cross-references in the master design and handoff.
- Backlog documentation only; no runtime behavior or acceptance is claimed. Existing NPC identities, authored dialogue, historical records and the full prior feature list remain preserved.


## Ratlaw 3.15.29 — Context-aware visitor dialogue foundation

- Added a reusable deterministic NPC dialogue-line resolver. It filters authored lines against live actor/activity, activity state, daypart, region/setting, personality, mood, relationship and quest context, resolves ties deterministically, and preserves the existing authored line as fallback. Candidate IDs, context keys and size limits are validated.
- Adapted the three ordinary conversation lines for one existing Wildlands leisure visitor with context-fit lines for wildlife-watching, refreshment and travel; opening variants reflect the visitor’s personality. Existing lines and all other NPC/dialogue channels remain intact.
- The broader requirement remains open: every NPC and all ambient, player, quest, encounter, NPC-to-NPC, scheduled and phone dialogue still need context-aware coverage. No district population system was added in this release.
- Focused dialogue-context tests, full smoke suites, startup/module syntax and diff checks pass. Actual WebGL dialogue, save/reload and two-client consistency remain untested because this environment cannot provide a WebGL-capable browser.


## Ratlaw 3.15.30 — Contextual ambient dialogue slice

- Routed the existing repeated-snacking visitor remark through the shared deterministic dialogue resolver. Sixteen authored variants reflect speaker personality and time of day and are eligible only for the observed-snacking state, concerned reaction, and current park region/setting. The original remark remains the fallback; snack triggers, rewards, saves and progression are unchanged.
- Added contextual ambient-selection and mismatch-fallback checks. All 15 repository smoke suites, startup/module syntax and whitespace checks pass.
- This is one ambient dialogue case, not completion of context-sensitive dialogue across NPCs and channels. Actual WebGL dialogue and two-client consistency remain untested.


## Ratlaw 3.15.31 — Context-aware quest dialogue slice

- Extended the shared NPC context contract with actor role, dialogue channel and quest type. Quest introductions, active/ready check-ins, and request detail/reminder replies now select authored framing using quest phase, personality, daypart, district and current activity state. The NPC state context also retains setting/venue, mood and affinity information.
- Kept exact quest objectives, hints, choice labels, reward handling and progression outcomes unchanged; original authored lines remain the fallback. Added quest-context and safe-phase-fallback checks.
- All 15 repository smoke suites and syntax/diff checks pass. Actual WebGL conversation, save/reload and two-client quest behavior remain untested; this does not complete all-NPC/all-channel dialogue or district populations.

## Ratlaw 3.15.32 — Contextual keeper presentation dialogue

- The five existing scheduled keeper presentations now add a short authored lead-in before each existing animal fact. The shared deterministic dialogue resolver selects it by stable keeper identity and role, scheduled-presentation channel/event, current show state, park daypart, district/setting and keeper personality. Existing educational facts, timing, choices, rewards and attendance behavior are unchanged; unsupported context falls back to no added framing.
- Added a focused presentation-context smoke test. Full repository smoke tests, embedded/module syntax and diff checks are recorded below after validation. Browser gameplay and two-client presentation dialogue remain unverified in a WebGL-capable environment.

## Ratlaw 3.15.33 — Contextual keeper encounter dialogue

- Keeper offers and held-animal hand-back requests for the five existing ambassador encounters now use the shared deterministic dialogue context resolver. The keeper’s authored voice, encounter phase, park daypart, district/setting and stable identity determine the line; the original text remains fallback.
- Kept the existing animal-holding constraints, controls, keeper identities, personal completion flags and one-time $3 plus badge reward path unchanged. No encounter trigger, save format or reward was added.
- All 17 repository smoke suites, NPC dialogue module syntax checks and `git diff --check` pass. The live page reaches the established WebGL context limitation in this browser, so keeper interaction, saved reload and two-client behavior remain untested.

## Ratlaw 3.15.34 — Future-ready NPC population registry

- Added a reusable NPC population registry over the shared world graph. Existing stable actors register with their home region, compatible visit/work/performance roles, public-connected mobility, era access and optional weekly windows. Once a connected public district is registered later, its role query can discover previously authored compatible actors without changing their definitions. Default secret-region filtering protects hidden content; callers can exclude actors already present to avoid duplicate assignment.
- Connected registration and a current-home eligibility check to the existing NPC construction path. This is the B3 profile/eligibility contract only; no actors are newly spawned, no district is added, and cross-district movement, saved presence, visual population density and two-client authority remain unimplemented.
- All 18 repository smoke suites, population/dialogue module syntax checks, startup parsing and `git diff --check` pass. The live browser continues to report its WebGL context limitation, so in-world population and two-client behavior remain untested.


## Ratlaw 3.15.37 — Wildlands ride-attendant spawn boundary follow-up

- Follow-up to 3.15.36 after the owner’s second browser report identified the ride attendant at `(17.8, 200.4)`, beyond the existing Wildlands graph maximum of z=196. Expanded only the Wildlands graph maximum to z=208; the physical district extent, authored actor positions, identities, saves, and other districts remain unchanged.
- Added an exact-coordinate world-boundary regression and an NPC-presence lifecycle check for the reported ride-attendant anchor, alongside startup source assertions.
- All 19 repository smoke suites, module syntax, startup parsing and `git diff --check` pass. The canonical page now serves 3.15.37. The cloud browser still cannot create a WebGL context, so startup past scene construction and the owner-reported anchor cannot be verified there; owner-browser confirmation remains outstanding.


## Ratlaw 3.15.38 — Context-aware dialogue for the current NPC roster

- Added a reusable, deterministic dialogue framing module. The ordinary conversation panel applies it across the existing NPC roster and its greeting, local-advice, social-response and quest speech when no authored context-specific line already fits. The frame reflects time of day, the actor’s live registered region/visible setting, current activity state and stable character personality; authored lines remain exact and character-specific variants retain precedence.
- Dialogue location now resolves against registered world-region bounds, so an actor’s context can follow a future region registration instead of remaining tied to its authored home district. Travel dialogue describes the current action without naming an undiscovered destination. NPC personality is fixed when the character is constructed, keeping their voice stable across future movement.
- This does not complete every dialogue channel: ambient exchanges beyond the existing snack case, NPC-to-NPC talk, phone communications, weather/event memory and broad secret-knowledge checks remain open. The NPC population registry also does not yet create district populations.
- All 20 repository smoke suites, inline startup syntax, module syntax and `git diff --check` pass. Real WebGL play, the 3.15.37 startup repair in the owner’s browser and two-client conversation synchronization remain unverified.
## Ratlaw Classic 3.16.41 · Personal NPC contacts · December 20, 2026

The phone now has a personal Contacts app. After meeting an ordinary NPC, the player can choose to add that character, inspect live relationship/schedule/activity information, and persist notification, mute or block preferences. The contact book is bounded, stable-ID based and save-compatible; malformed old contact rows are ignored without discarding the rest of the save.

The focused phone walkthrough passes enrollment, detail rendering, mute persistence and the existing phone/camera navigation. Calls, messages and invitations are not claimed yet, and the separate-device public-network check remains open.

## Ratlaw Classic 3.16.40 · A working park phone · December 20, 2026
## Ratlaw Classic 3.16.42 · NPC welcome messages · December 20, 2026

Adding a met NPC to Contacts now creates one authored welcome message in a personal Messages app. Threads are bounded and save-compatible, with stable IDs, read tracking, quiet-hours notification states, mute/block/privacy rules and malformed-history recovery. The message contract never calls an external service or fabricates an NPC reply.

Standalone messaging and startup checks pass. The focused browser rerun is pending because the local Chromium executable is temporarily unavailable. Calls, invitations, schedule-linked replies and the separate-device public-network test remain open.

## Ratlaw Classic 3.16.41 · Personal NPC contacts · December 20, 2026
