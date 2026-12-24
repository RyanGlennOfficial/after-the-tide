**Dec 24 02:30 UTC — Local geography-portability acceptance milestone:** 77 regression scripts and six actual gameplay fixtures passed, including Classic save migration, physical historical stamp relocation, a sixth district, rollback with both completed and dormant unfinished quests, re-expansion and one-time reward, plus separate-client loopback reconnect/solo fallback. The test map is not published as production geography. Classic remains the main game; public WebRTC/remote streams and remaining minimum A/B2/B3 representative systems still need acceptance before Stage C.

**Dec 23 23:09 UTC — Stable wildlife routine identity (B1):** Captured the actual Classic runtime before edits (69 authored exhibits, 17 registered wildlife routine targets). Added an immutable content-ID-to-legacy-venue manifest for all 69; existing venue IDs remain byte-for-byte stable, including the two providerless coordinate-shaped historical aliases, while newly authored exhibits receive coordinate-, region- and feed-independent IDs. Actual Classic browser boot test (65811 exit 0) verified all 17 pre-change IDs and corresponding anchors, and all 69 exhibits. All 59 regression smoke scripts (74378 exit 0) passed. This proves compatibility on Classic, not relocated runtime gameplay. No physical map changes. Next: replace hard-coded five-district population loops and legacy index coupling incrementally, then actual test-only sixth-district and moved-attraction gameplay; preserve existing quest/reward IDs and saves. Stage C remains blocked pending full portability gate.

Dec 23 — First coordinated team integration verified. The real Classic browser entered a test-only sixth district via existing movement at a different elevation, stopped at a physical obstacle, found a detour, completed the new authored stamp and quest, rejected duplicate payment and reloaded the exact wallet and stable claims. Existing Classic geometry, parking, NPC/quest identities and ducks remained unchanged. Dollhouse schema v3 now retains bounded private relationships, reciprocal social needs, shared memories, consent/quiet-time and visual pair facing; actual guest-room gameplay, save recovery, return and reload passed with unchanged park wallet. All 62 combined regression scripts passed. The sixth fixture is development-only; moved historical attractions, NPC routine arrival, two-client future-region compatibility, map interface and remaining stable save aliases still require acceptance. No production map redesign; Stage C remains gated.

Dec 23 23:35 UTC — B1 portability gate: District social quest and groundskeeping population now uses authored region-ID profiles rather than fixed five-district loops. Legacy Classic quest keys and seeds remain frozen; future regions opt into explicitly authored quest slots, routines and staff; missing courts safely use region midpoint; no new duck, wish, secret or observatory activity is invented. Actual Classic browser comparison passed (session 59208 exit 0): all 19 social quest NPCs, 5 groundskeepers, 5 hidden duck IDs and positions, 17 existing wildlife routine IDs/anchors and 69 authored exhibits unchanged. All 60 regression smoke scripts passed. Physical movement bounds, region geometry/attraction relocation, new district real gameplay and two-client portability remain open; do not progress to map replacement until proven.

**Dec 23 22:32 UTC — Geography portability gate (B1):** Owner explicitly worried about fragile Classic-only systems. Audit found five-zone runtime loops, coordinate-derived fallback IDs and legacy district-index spatial coupling. Module-level five-to-six-region relocation smoke passes, preserving venue/anchor/quest/reward IDs, save/reward idempotency and host snapshot. Real playable sixth district/relocation, physical routing/collision, NPC behavior and actual two-client migration remain OPEN; Stage C blocked until proven. See mandatory portability gate in roadmap. Preserve Classic unchanged. Next B1: stable IDs with legacy compatibility, dynamic region/capability registration, development-only actual game fixture and evidence.

**Dec 23 22:18 UTC — Dollhouse neighborhood and household slice verified:** Version 2 miniature saves migrate v1; three stable homes, resident moves, rest/eat return home, roof paint, curated flower/bench placement and isolated miniature credits. The actual Classic game browser test (60257, exit 0) verified real table controls, residents and figurines moving to homes, roof/flower changes, park wallet isolation, save failure/retry, safe return and reload restoration. All 57 regression smoke scripts (19367) passed. Deeper relationships, lot building, functional objects, keepsakes, richer time/co-op and accessibility remain open. Public WebRTC and remote feeds remain unverified. No publication or map replacement.

**Dec 23 21:42 UTC — Dollhouse first local room interaction:** Inside the existing Lantern Inn footprint, a solo private guest room and physical miniature table now open through reception. Actual Classic Chromium 44419 verified room rendering, local furniture/wall movement gates, real table button interaction, resident creation, one calendar step, a miniature work action, isolated park wallet, storage failure/retry, exact reception return and reload restoration. All 57 smoke scripts also passed (80962). This is a first B1/B2/B3 slice, not the full dollhouse: resident models/visual activities, buildable lot/home, social relationships, keepsakes, richer time controls and accessibility/full co-op remain open. Existing inn exterior and park geometry preserved; no remote publication.

**Dec 23 21:08 UTC — Dollhouse foundation (not yet playable):** Began the owner-requested nested-world B1/B2 dependency with a versioned personal miniature state module and stable table/world/return IDs. Bounded resident creation, local clock modes, direct/autonomous actions, nonnegative needs, independent miniature credits, and strict owner/version/duplicate validation pass the new contract smoke. Physical player-room table, actual UI, save envelope integration, world graph anchors, content and browser gameplay remain open; this is not DH completion. No main park layout or progress was changed.

**Dec 23 20:43 UTC — Observatory interrupted-route acceptance and full regression verified:** Actual local Chromium game session 61240 exited 0. Test fixture temporarily restricted paths to fewer than three reachable guests: real start rejected atomically with all prior NPC routes and saved envelope unchanged. After restoring paths, real session started. Saved partial shift survived reload and failed retry, then restored its original three guests at exact progress; cancelling and reloading cleared the active shift without phantom totals. All 56 smoke scripts session 81837 exited 0. This is local interruption acceptance, not public WebRTC or remote stream availability. Next: retain those external gates and resume next ordered unblocked development item, without repeating identical local checks. No remote merge or publication.

**Dec 23 20:10 UTC — Observatory save-failure and retry verified:** Actual local Chromium game session 83900 exited 0. An injected storage write failure at session start, each of the three real guide actions (including completion), and cancellation left the previous saved envelope unchanged; the eyepiece displayed a clear pending-save warning and retry action. Restoring storage and retrying persisted the exact state. Reload verified one completed shift, three visitors, no duplicate totals and no active cancelled shift. Startup, save contract and visual-sync smoke checks passed. This confirms local recovery, not public WebRTC or external provider availability. Next: interrupted route acceptance and clean full regression; keep actual transport and live-provider gates distinct. No remote changes.

**Dec 23 19:32 UTC — Observatory interruption and feed-boundary local acceptance:** Actual game browser session 23152 exited 0: incorrect centered object did not advance a visitor, remote camera sector switched only after slew, synthetic overlay disclosed simulation, forced unavailable-provider fallback hid the source and muted it, and explicit scope close cancelled the shift. Leaving the district cleared feed/overlay; reload retained cancellation and unchanged totals. This was a local injected offline-provider test, not verification of remote stream availability. Next: save-failure and interrupted-route acceptance, then re-evaluate genuine WebRTC and live-provider gates.

**Dec 23 19:30 UTC — independent-client regression completed:** The local two-client WebSocket fixture exited 0 after all application-layer game assertions and cleanup (session 67240). The fixture no longer initializes PeerServer in fallback mode. This verifies independent clients and local gameplay messages, not WebRTC or live public feed connectivity. Focused visual-sync, startup, shared-room lifecycle and save-contract smoke tests passed. Next: incorrect target, actual scope-close cancellation, camera transition and unavailable-provider fallback browser test.

**Dec 23 19:15 UTC — separate-client Observatory application-layer acceptance:** Two independently launched Chromium clients with separate saves booted the actual game and used the real room/Observatory UI. A test-only loopback WebSocket transport delivered the actual game messages across clients: guest retained its index-1 private shift and separate stats, host sent exactly three bounded visual NPC records, guest could not advance/cancel the host, host cancellation cleared replicas, and host departure cleared them while the guest resumed its own staged personal shift. Every gameplay assertion logged PASS in session 80968; test cleanup did not yet exit, so no full process-pass claim. Real vendored PeerJS against a local PeerServer reached negotiation but the WebRTC data channel timed out (session 50095); private guest progress survived timeout and host returned ready. This is not a verified PeerJS/WebRTC or public two-device connection. Next: stabilize test cleanup, verify remaining save/interruption and live-feed boundaries, then re-evaluate actual transport in a suitable authorized environment. Classic and public repository unchanged.

**Dec 23 18:41 UTC — all three Observatory visitor requests verified in real browser:** Corrected the telescope slew clock mismatch; local Chromium game session 94449 exited 0. The same session staged three visitors, completed Moon, Orion Nebula and Andromeda requests using the actual UI, counted exactly one completed shift/three visitors, saved/reloaded those totals with no active shift and cancelled a fresh shift without changing totals. Earlier snapshot receive/clear, guest privacy, saved partial shift, unrelated panel and solo resume tests also passed in this run. External feeds remain blocked in the fixture; actual two independent clients/PeerJS transport is still pending. Classic layout and public repository untouched.

**Dec 23 18:37 UTC — Observatory timebase correction; full acceptance running:** Extended the actual local browser fixture from one visitor request to all three, plus exact cumulative statistics, reload, and cancellation of a fresh session. The first extended run reproduced a second-target timeout. The telescope was starting slews on wall time while its tick advances on simulation time; the start now uses the same simulation clock. Startup regression passed after this correction; the full browser rerun is still pending. All 56 smoke scripts passed before the correction, with startup/visual-schema smoke rerun afterward. No live feed, independent co-op transport, or full session completion claimed yet.

## Ratlaw Classic 3.16.54 · local Observatory acceptance checkpoint · December 23, 2026

**Dec 23 18:08 UTC — MG-142 staged shared-visit visual replica:** Host world snapshots now carry only bounded Observatory NPC identity/position/yaw and arrival/wait/return state; guest-side receive applies the visual layer, rejects stale/malformed snapshots, preserves its own personal shift, and clears visuals on host reset or room leave. The actual local Playwright game boot and real UI test passed, including visual snapshot receive/clear and private progress preservation. Dedicated snapshot smoke and six relevant syntax/network regression smokes passed. This is a staged same-browser transport fixture, *not* a real two-device PeerJS play-test or live feed test. Remaining: complete all three visitor requests in a real UI run, then two independent room clients, unusual interruptions/storage failures and feed verification. No map changes or public deployment.


B3/MG-142 local patch fixes idle visitor eligibility and fresh-session staging when an early candidate lacks a safe route; planning is atomic and can choose the next reachable visitor. Guest-role controls no longer stage, advance, cancel or clear a personal host shift; unrelated panel closure preserves a pending recovered shift. The existing map, telescope, simulated sky, linked feeds and quest handling remain in place.

Staged real Chromium test passed startup, three named visitors, centered first request, reload with exact saved progress, unrelated panel closure, guest-role read-only entry/exit, solo restaging and cancellation. This fixture deliberately arranges idle NPC schedules and blocks external feeds; it is not a full unassisted walk, live-feed test or actual two-device network session. All 55 repository smoke scripts passed. True host-to-guest visual staging synchronization, room transition interruptions, full three-request completion, recovery under storage failures, live feed and unassisted acceptance remain open. No remote publication.

Next: complete host-to-guest NPC staging synchronization and real room interruption validation, without changing personal quest/observation ownership, then test full completion and preserve telescope/feed behavior.

## Ratlaw Classic 3.16.54 · Observatory session recovery · December 23, 2026

Continue B3/MG-142 in Classic. Active telescope shifts now save requester identities, target order and progress, then restage guests when the player returns after reload. Completion, cancellation and panel close clear the active record and route guests back. Next address co-op ownership and remaining interruption cases while preserving the observatory, telescope, feeds and Classic geography. Source acceptance remains open.

## Ratlaw Classic 3.16.53 · Physical Observatory guest flow · December 23, 2026

Continue B3/MG-142 in Classic. Three named visitors now walk to clear spots around the existing telescope and return to their prior routes on completion, cancellation or panel close. Their routine simulation pauses during the session. Next carry the host session through persistence and interruption recovery, then complete co-op and gameplay acceptance. Preserve the current observatory, telescope controls, feeds and Classic geography.

## Ratlaw Classic 3.16.52 · Observatory quest connection · December 23, 2026

Continue B3/MG-142 in Classic. Host requests now use named Observatory visitors and connect an active astronomy request to its real NPC and target, so the existing quest can be turned in after the observation. Guests keep their regular routes; next add visible telescope-side guest flow and session lifecycle handling while preserving the telescope and feed behavior. Acceptance remains open.

## Ratlaw Classic 3.16.51 · Named Observatory visitors · December 23, 2026

Continue B3/MG-142 in Classic. Host sessions at the existing telescope now use three available Visitor NPCs already in the Observatory district, identify the current requester and credit them by name after a successful introduction. Guests keep their regular routes; panel requests are not yet a staged telescope-side queue. Next add visible guest flow and session lifecycle handling while preserving telescope controls, feeds and Classic geography. Co-op and acceptance remain open.

## Ratlaw Classic 3.16.50 · Observatory host-session prototype · December 23, 2026

Continue B3 with MG-142 at the existing telescope: three optional, skill-based visitor requests use the real telescope controls and simulated training sky; successful centered observations are added to the astronomy journal, and completed totals save per player. This is an unverified partial source prototype. Visible guests, schedule/arrival, save/recovery, multiplayer and the telescope/feed boundary remain open. Preserve the observatory and current streams; do not promote this to complete MG-142 or start a geography rebuild.

## Ratlaw Classic 3.16.49 · Contextual NPC conversations · December 23, 2026

Continue B3/R135 in Classic. Existing NPC-to-NPC conversations now use the shared framing layer for personality, daypart, public setting and topic while retaining their authored lines and preserving gift/place-knowledge outcomes. Tests and browser acceptance remain open; verify timing, saves, visuals and co-op before counting this channel complete. Keep Classic geography and arrival intact; Stage C remains gated.

## Ratlaw Classic 3.16.48 · Contextual call captions · December 22, 2026

Continue B3 in Classic. Calls now use the contact’s current public setting and park daypart alongside relationship and activity, with a safe public-setting fallback. Browser dialogue and save/reload acceptance have not been run. Keep call privacy, contact removal and co-op visibility open while continuing the existing dialogue-channel coverage. Preserve Classic geography, controls and arrival; Stage C remains gated.

## Ratlaw Classic 3.16.47 · Private call history · December 22, 2026

Continue B3 in Classic. The new personal Calls app lists completed captioned calls without exposing transcript content, opens the relevant contact, and allows another call. Contact removal clears the record. Both the call flow and history remain untested in browser and save/reload; verify those before widening the phone channel. Preserve Classic map, controls, arrival and saves; Stage C stays gated, and the separate-device network check stays open.

## Ratlaw Classic 3.16.46 · Captioned NPC calls · December 22, 2026

Continue B3 in Classic. A first short fictional call is wired into Contacts with captions, current activity and relationship context, quiet-hours and block/mute handling, hard schedule checks and personal-save ownership. The code has not had smoke or browser acceptance yet; verify call start/end, closing the panel, saves and co-op privacy before broadening phone dialogue. Keep the separate-device network check open. Preserve Classic geography, controls, arrival and existing saves; Stage C remains later.

## Ratlaw Classic 3.16.45 · Shared garden breaks · December 20, 2026

Continue Classic in B3. Shared garden invitations now require a separate yes from each player and a real booking by the host. A partner can participate without receiving a copy of the proposer’s contact or messages. Keep the complete normal-speed visit and separate-device network checks open. The next UX-02 slice is a short, authored in-game call tied to the same availability, relationship and privacy rules. Continue using existing venue anchors and preserve arrival, controls and personal saves. Stage C geography remains later.

## Ratlaw Classic 3.16.44 · Solo garden meet-ups · December 20, 2026

Continue B3 in Classic. A visitor contact can now propose a real garden stop during a solo visit; acceptance holds capacity, routes the NPC, marks the player's destination and records the outcome. Plans are restored only when still valid. Next, add consented co-op invitations through host authority and verify an unassisted walking/visual visit; retain the separate-device public-network test. Preserve Classic geography, arrival, controls and saves.

## Ratlaw Classic 3.16.43 · Schedule-aware NPC check-ins · December 20, 2026

Continue B3 in Classic. Personal check-ins now wait on actual NPC availability and choose an authored reply by relationship; pending requests survive reload, expire, and are cancelled on block or removal. The next communication dependency is an invitation backed by a real schedulable venue and a durable world commitment, including decline, expiry, conflict and cancellation. Rerun the phone and current two-client browser checks when Chromium is available. Keep the separate-device public-network test open and preserve the Classic map, arrival, controls, saves and host authority.

## Ratlaw Classic 3.16.42 · NPC welcome messages · December 20, 2026

Continue B3 in Classic. Contacts now produce one authored, save-local welcome message in the new Messages app, with read state, bounded history, quiet-hours notification state and block/mute/privacy rules behind it. The next dependency is an authored reply or invitation rule that checks actual NPC availability and relationship state; do not turn this into a generic chatbot or expose personal threads to co-op. Rerun the focused browser phone check when the local Chromium runtime returns, keep the public-network test open, and preserve the Classic map, arrival sequence, saves and host authority.

## Ratlaw Classic 3.16.41 · Personal NPC contacts · December 20, 2026

Continue B3 in Classic. Contacts is now a real opt-in personal app: meet a character, add them deliberately, inspect their actual relationship/schedule/activity state, and save notification, mute or block choices. The next dependency is the communication contract for threads, messages, delivery, quiet hours, decline and invitations; do not add simulated calls or texts until those personal/shared authority rules are explicit. Keep the separate-device public-network test open and preserve the Classic map, controls, arrival sequence, saves and host authority. Stage C geography remains later.

## Ratlaw Classic 3.16.40 · A working park phone · December 20, 2026

Continue B2 in Classic. A first held phone and accessible launcher connect the current map, schedule, quests, journal, bag, photos, shared visit and visitor guide through shared actions. NPC messaging, calls, notifications, peer-visible phone use and full phone navigation are still future work. Keep the separate-device public-network test open and preserve existing personal saves, game controls and parking-lot arrival. Continue B2/B3 reusable slices before Stage C geography.

## Ratlaw Classic 3.16.39 · Compare public-network reports · December 20, 2026

Stay in B2. The harness can now compare the sanitized host and guest summaries and confirm that the transport evidence is internally complete without pretending to prove separate networks or NAT/TURN. Run that comparison during the next physical-device check, then exercise **Menu → Play together** and close the audiovisual/NAT evidence. Preserve the Classic map, movement, camera, parking-lot arrival, independent saves and host authority.

## Ratlaw Classic 3.16.38 · Public-network test reporting · December 20, 2026

Stay in B2. The room harness now gives each host or guest a sanitized, copyable transport report, so the next two-device run can preserve browser versions, results and ICE/RTC evidence without retaining room codes or addresses. This prepares the manual public-network check; it does not replace it. After that check, close audiovisual/NAT evidence before any broader multiplayer or geography work. Keep the Classic map, movement, camera, parking-lot arrival and independent save path intact.

## Ratlaw Classic 3.16.37 · Two-week shared clock and event drift · December 20, 2026

Stay in B2. The local native-WebRTC run now advances the host clock through two virtual weeks using bounded production-sized time steps, sends 56 six-hour world snapshots, and verifies that the guest receives every revision and that recurring presentation states repeat after seven days. The separate-device public-network check remains next. The Classic map, movement, camera and parking-lot arrival remain in place.

## Ratlaw Classic 3.16.36 · Venue-rescheduled NPC bookings · December 19, 2026

Stay in B2. Host-authoritative NPC bookings can now move to a reachable alternate venue during a live activity. A venue move resets the booking to its travel lifecycle, and the guest receives the new venue, time and route target before and after reconnect. The next step is the separate-device public-network check, followed by long-duration drift coverage. The Classic map, movement, camera and parking-lot arrival remain in place.

## Ratlaw Classic 3.16.35 · Reservation rescheduling and reconnect recovery · December 19, 2026

Stay in B2. Host-authoritative NPC reservations now have a validated reschedule contract, and the two-browser run confirms a later start time reaches the guest during a live aquarium activity and survives reconnect. Continue with a venue-change case and the separate-device internet check. The Classic map, movement, camera and parking-lot arrival remain in place.

## Ratlaw Classic 3.16.34 · Keeper talks and reservation recovery · December 19, 2026

Stay in B2. Split-district keeper talks now follow the host clock, active NPC reservations and actor state return after reconnect, and expired host bookings clear from the guest replica. Continue with reservation changes during longer activities and the separate-device internet check. The Classic map, movement, camera and parking-lot arrival remain in place.

## Ratlaw Classic 3.16.33 · Shared performances and weekend journals · December 18, 2026

Stay in B2. Shared presentations now follow the host through a reconnect, and distinct weekend performances retain their names in personal journals. Continue with keeper talks and reservation recovery across districts. The [local two-browser checks](MULTIPLAYER_TESTING.md) leave two-device internet testing open. The Classic map and parking-lot arrival remain in place.

## Ratlaw Classic 3.16.32 · Private visits and Lantern Inn · December 18, 2026

Continue B2 in Classic. Two local browser clients verified room retries, a two-person limit, shared-time consent, weekend reminders, independent saves, a guest-only concert visit and return to solo play. Keep the public two-device check open and test the next shared activity with the visitors in different districts. See [multiplayer testing](MULTIPLAYER_TESTING.md) for what the local run covers. Preserve the existing systems and parking-lot arrival through any later geography work.

## Ratlaw Classic 3.16.31 · Diagnose room transport timeout · December 18, 2026

Continue B2 acceptance with one shared transport-diagnostics contract across the Classic room path and the room harness. Preserve the explicit distinction between a room-service peer opening and a usable data channel. Keep retry cleanup, separate saves, host-authoritative time, the Classic map and parking-lot arrival intact; require a real WebRTC-capable two-client run before expanding shared gameplay or beginning Stage C.

## Ratlaw Classic 3.16.30 · Expose WebRTC connection diagnostics · December 18, 2026

Continue the bounded B2 acceptance investigation with the room harness's underlying ICE/RTC state readout. The live harness reached PeerJS signaling on both clients, but both RTCPeerConnections stayed ICE=new and RTC=new through timeout. Treat the cloud-browser WebRTC/ICE path as the current blocker and require a real WebRTC-capable two-client check before changing the Classic room implementation. Preserve the Classic map, parking-lot arrival, separate saves, host-authoritative shared time and all existing single-player systems.

## Ratlaw Classic 3.16.29 · Isolate PeerJS room handshake diagnostics · December 18, 2026

Continue B2 multiplayer reliability with the development-only [PeerJS room harness](multiplayer-room-harness.html). Test host creation, guest dialing, data-channel opening and a two-way hello/ack before changing broader co-op behavior. Keep actual in-game two-client/native WebRTC acceptance open until the transport harness and the Classic room path both pass. Preserve the Classic map, parking-lot arrival, separate saves, host-authoritative shared time and all existing single-player systems.

## Ratlaw Classic 3.16.28 · Restore host readiness after disconnect · December 18, 2026

Continue B2 multiplayer reliability. Host rooms now return to a ready state after a partner leaves, and room-service errors cleanly expose retry controls instead of leaving a stale PeerJS object. Keep real two-client/native WebRTC acceptance open and preserve the Classic map, arrival, separate saves and host-authoritative shared time.

## Ratlaw Classic 3.16.27 · Deterministic room connection lifecycle · December 18, 2026

Continue B2 multiplayer reliability from the timed-out guest join. Room attempts now have explicit host/guest lifecycle states, bounded retry attempts and clean timeout/error cleanup. Keep actual two-client/native WebRTC acceptance open; preserve the Classic map, parking-lot arrival, separate saves, host authority and shared Lantern Inn rules.

## Ratlaw Classic 3.16.26 · Validate shared inn vote messages · December 18, 2026

Continue B2 shared-time and multiplayer reliability. Shared Lantern Inn vote messages now use a small validated contract before the host can advance the clock, preserving the separate-save and host-authority rules. The live two-tab room check reached the host but the guest join timed out; keep actual two-client and native WebRTC acceptance open. Preserve the Classic map, parking-lot arrival and single-player path.

## Ratlaw Classic 3.16.25 · Forward-valid shared world clock · December 18, 2026

Continue B2 shared time and multiplayer reliability. Host world snapshots now pass through a forward-valid clock contract before changing a guest’s calendar, preserving host authority while rejecting stale or malformed time state. Keep the Classic map and arrival sequence intact and continue B2/B3 before Stage C.

## Ratlaw Classic 3.16.24 · Anchor-backed activity targets · December 18, 2026

Continue Classic systems-first. Activity targets now consume registered venue anchors when available, with legacy point fallback for unanchored content. Keep B1–B3 ahead of Stage C and preserve the current map, models, movement, schedules, saves, single-player, shared visits and parking-lot arrival.

## Ratlaw Classic 3.16.23 · B1 runtime startup repair · December 18, 2026

Continue Classic systems-first. A missing provider ID in legacy wildlife data no longer creates a duplicate venue or spatial anchor during startup. Keep the current map, models and gameplay systems live while B1–B3 proceed; reserve the complete geography replacement for Stage C.

## Ratlaw Classic 3.16.22 · Live spatial anchor adapters · December 18, 2026

Continue Classic systems-first. Existing NPC home presence, current routine activity targets and the Lantern Stage now register through the shared spatial-anchor adapter. This does not create or move geometry and does not replace movement, activity or schedule behavior. Keep B1–B3 ahead of Stage C.

## Ratlaw Classic 3.16.21 · Stable spatial anchors · December 18, 2026

Continue Classic systems-first. The shared world graph now has stable region-bound anchor seams for the later full geography replacement; current map geometry, models, movement, camera, controls, saves, single-player, shared visits, schedules and the complete parking-lot arrival remain unchanged. Use these IDs for future entrances, venues, portals, rooms and transport stops; do not begin geometry replacement before Stage C.

## Ratlaw Classic 3.16.20 · Stable region schedule filters · December 18, 2026

Continue Ratlaw Classic from the 3.16.3 gameplay baseline. Stable world-graph region IDs now drive weekly schedule filters and labels, while the direction action retains the existing Classic zone adapter. Continue systems-first through A and B1–B3 with the current park and its full parking-lot arrival sequence intact. Keep the complete new geography as a geography-only Stage C after those system gates pass. Preserve Classic models, movement, camera, controls, saves, single-player, shared visits and all other gameplay systems; account for every catalogued and approved future region; retain the Classic geography for its Time Machine appearance. This pass changes no map geometry or gameplay systems.

## Ratlaw Classic 3.16.19 · Weekly schedule · December 18, 2026

Continue Ratlaw Classic from the 3.16.3 gameplay baseline. The map-first push is paused, while the complete new park geography remains a Stage C goal after A and B1–B3. Preserve all Classic systems and content, particularly the full parking-lot arrival sequence, models, movement, camera, saves, single-player and shared visits. Use current geography for system work. Prepare stable spatial IDs and location adapters only. The future map pass replaces geography and reconnects existing content without recreating gameplay systems; include all catalogued regions and preserve the Classic map for a later Time Machine visit.

## Classic restored · December 17, 2026

Classic 3.16.0 is again the gameplay baseline, with the current public build at 3.16.21. Preserve saves, districts as content, models, play style and features. Follow the owner-approved A–F sequence in [the roadmap](DEVELOPMENT_ROADMAP.md). Keep current geography through B. Stage C replaces the active map after shared systems are proven, while retaining the gameplay architecture and preserving the Classic map for its planned Time Machine appearance. All future feature requirements remain active.

## Physical garden-rest targets in 3.15.100

Each district now has up to two visible bench-backed garden-rest venues. Group outings can select among registered targets using the existing capacity and route checks. This improves physical readability without changing authority, persistence, or co-op semantics.

## Shared garden-rest outings in 3.15.99

Exploring-focused visitors can now coordinate a quiet garden-rest stop in every district. The activity uses real registered venues and targets, flexible schedules, capacity validation, distinct routes, bounded history and read-only co-op projection. Player invitations, broader activities, larger groups and two-client browser acceptance remain open.

## Four-person trusted outings in 3.15.98

The bounded group-outing lane now supports three or four visitors. Additional members require pairwise familiarity with the whole group, topic compatibility, same-district eligibility, distinct routes, sufficient venue capacity and all-or-nothing reservations. Five-plus groups, player invitations, guest-authoritative mutation and two-client browser acceptance remain open.

## Mirrored group-outing diagnostics in 3.15.97

The DEVMENU now exposes guest-side group-outing projections separately from host-owned outings, including activity, venue, phase and group size. This closes an observability gap without granting the guest planning or mutation authority. Two-client browser acceptance remains open.

## Co-op group-outing projection in 3.15.96

The host now includes up to three active three-person outings in the social snapshot. Guests receive bounded participant, district, activity, venue, phase and position metadata and project it read-only. Guest planning authority, guest reservations, guest relationship writes and two-client browser acceptance remain open.

## Safe group-plan persistence in 3.15.95

Three-person group plans are now saved before movement begins. Reloading converts an unfinished plan to reloaded-abandoned instead of restoring stale routes or reservations; normal completion and interruption replace the planned entry with a final outcome. Active-plan restoration, larger groups, player invitations, guest-authoritative synchronization and two-client acceptance remain open.

## Group-outing history in 3.15.94

Completed and interrupted three-person outings now persist a bounded local history with stable participants, activity, venue, minute and outcome. The diagnostic inspector exposes recent records. Active movement and reservations intentionally remain transient; larger groups, durable active plans, player invitations, guest-authoritative synchronization and two-client acceptance remain open.

## Bounded NPC group outings in 3.15.93

A completed wildlife, photography or refreshments conversation between two sufficiently familiar visitors may invite a third nearby visitor who is also familiar with both hosts. The outing remains capped at three participants and requires one district, topic compatibility, a flexible schedule window, a venue with enough capacity, distinct walkable arrival points and all reservations before any NPC is moved. Completing the outing updates shared-activity memory for each participant pair. Player gifting, larger groups, broad NPC possessions, guest-authoritative synchronization and two-client acceptance remain open.

## NPC keepsake exchanges in 3.15.92

Completed conversations between sufficiently familiar NPCs can produce a small public keepsake exchange. Items are seeded from existing role/activity context, selected by topic, transferred atomically and retained in bounded local social state. The slice remains separate from the player bag and economy, and does not claim player-to-player gifting, full item parity, or broad NPC possessions.

## Public place knowledge in 3.15.91

NPCs remember nearby public activity stops and can share relevant places during completed conversations. Players can ask for an approximate direction and distance. The host provides public place advice during co-op. Other knowledge, item exchanges and broader group plans remain open.

## Shared NPC social behavior in 3.15.90

Co-op hosts now coordinate eligible conversations and shared outings in either visitor's district. Guests see the host's social speech, positions and activity poses. Opening an NPC dialogue interrupts the host's social activity when the guest is nearby. Quest-bearing actors remain excluded from shared social behavior. Host relationship memory stays local. Broader NPC synchronization and two-client acceptance remain open.

## Shared NPC outings in 3.15.89

Some guests now act on conversations by visiting a nearby wildlife viewing point or refreshment stop together. They use real routes and venue reservations, with interruption and timeout handling. Shared activity history affects later greetings. Broader group plans, knowledge exchange and co-op synchronization remain open.

## NPC conversation memory in 3.15.88

Guests can now remember completed meetings, choose topics from shared interests and avoid recent topics. Off-duty scheduled staff and completed quest characters can join when free. Local saves retain bounded relationship records, and DEVMENU exposes them for inspection. Broader social plans, knowledge sharing, authored relationships and co-op synchronization remain open.

## Ambient guest conversations — Ratlaw 3.15.87 (partial)

Eligible nearby guests in the player or followed observer's active district can briefly stop, face one another, exchange personality- and setting-framed lines, and then resume. A nearby observer hears the current line through the ambient speech HUD; the existing bounded activity history records lifecycle events. This is a small NPC-to-NPC social slice. Persistent relationships, broad social propagation, co-op synchronization and remaining dialogue channels are still open.

## Dialogue reflects active NPC presentations — Ratlaw 3.15.67 (partial)

Keeper and stage-musician conversations now describe the event while it is active, and fall back to the NPC's current routine or idle context after it ends. Context uses runtime event state; inactive scheduled events do not change dialogue. Full cross-channel dialogue coverage and real browser acceptance remain open.

## Scheduled presentation activity evidence — Ratlaw 3.15.66 (partial)

Scheduled Keeper and Lantern Stage event activity now appears in the existing bounded NPC session history, inspector filter and diagnostic report. Start/completion/interruption records are local and ephemeral; saving full NPC lives, synchronizing history and real browser acceptance remain open.

## Keeper presentation schedule projection — Ratlaw 3.15.65 (partial)

The NPC inspector now shows the eight existing Keeper presentations by deriving schedule entries from their park-event definitions after content construction. The event runtime still controls the presentations. Next schedule work should cover actual Keeper care/work routines and other missing roles in reusable groups; complete NPC daily lives, future-district travel and browser acceptance remain open.

## Full-week schedule inspection — Ratlaw 3.15.64 (partial)

The NPC inspector now lists the selected actor's full current-week schedule projection. Coverage copy explicitly measures schedule presence rather than claiming complete daily lives, keeping the roster audit honest as templates expand.

## Live schedule cache invalidation — Ratlaw 3.15.63 (partial)

Route-patrol eligibility now refreshes when either the schedule registry or runnable-capability registry changes, as well as at a new park minute. This keeps shared templates and late-registered handlers live during the current session. It remains a cache-coherence improvement, not broader NPC schedule coverage.

## Role-based patrol schedules — Ratlaw 3.15.62 (partial)

The existing Park guide route patrol now follows a shared daily 8:00 AM–5:00 PM shift. Regular Visitors and Groundskeepers keep their existing schedule windows; active routines, quest routes and event audience movement take priority over base patrol gating. Actors retain their position and resume the same route when their next eligible shift opens. Other role schedules and complete NPC lives remain open.

## Schedule coverage by NPC role — Ratlaw 3.15.61 (partial)

The NPC schedule audit now groups current actors by role and reports how many inherit a template versus still need schedules or classification. The DEVMENU surfaces the largest open role groups, so future coverage can be added as reusable templates rather than individual records.

## Automatic NPC-role schedule matching — Ratlaw 3.15.60 (partial)

A shared schedule template can now match an NPC's existing role label in the registry. Visitor and Groundskeeper templates therefore apply to actors created by later district builders without adding schedule tags in each builder. Stable schedule-role IDs still work for explicitly scoped assignments such as the Lantern Stage performers, and actor-specific schedules retain precedence. This is schedule assignment automation for registered roles, not complete coverage of every NPC.

## Shared role-based routine schedules — Ratlaw 3.15.59 (partial)

Two existing roles now use shared schedules at runtime: Visitors plan flexible leisure from 9:00 AM–6:00 PM, and Groundskeepers run their existing sweep/inspection duties during an 8:00 AM–5:00 PM shift. Role tags select reusable templates automatically for existing and later-created actors. Activities still require their existing executable routines and local targets. This is not yet a schedule for every NPC role or complete daily life.

## Shared visitor leisure schedule — Ratlaw 3.15.58 (partial)

The regular Visitor role now inherits one shared weekly template with a flexible daily leisure window (9:00 AM–6:00 PM). The live routine planner respects that window and still selects only executable local activities using each visitor's own personality/profile weights. Existing and newly created Visitor-role actors receive the same template automatically; there is no per-actor schedule copy. This is a concrete automated schedule slice, not complete schedules for staff, performers, arrivals, meals/sleep or travel between districts.

## Selected NPC report export — Ratlaw 3.15.57 (partial)

The DEVMENU now downloads a JSON report for the selected NPC with current location, activity state, preferences, schedule projection, reservation and recent routine events. It leaves out player relationship and dialogue-context data and does not touch game saves. Use it to preserve a concrete example when an NPC appears stalled or behaves unexpectedly.

## NPC routine history — Ratlaw 3.15.56 (partial)

A bounded in-memory event trail is now shown in the DEVMENU inspector for the selected NPC. It records routine enrollment, planning choices/idle reasons, route or reservation failures, arrival, activity start/completion and recovery. This should make it easier to tell what the NPC attempted and why a routine stalled. It is session-only, not saved or co-op replicated; full schedule, dialogue, movement and social histories remain open.

## DEVMENU roster filters — Ratlaw 3.15.55 (partial)

The NPC inspector can narrow the live roster by district, activity state and whether an actor is in the player district, the followed observation district or an offscreen district. Existing search by name, role and stable ID remains. The filter is read-only and reports how many actors match; schedule execution, history and cross-district travel are not implied.

## Late-bound routine enrollment — Ratlaw 3.15.54 (partial)

Visitor routine enrollment is now re-evaluated during the existing routine tick. If a compatible target appears later in an already-built district, eligible route-based visitors there can join the shared planner without hand-editing actor profiles or copied target arrays. Newly created visitors are handled by the same path. Existing jobs, seats and routines are not replaced. This does not add runtime districts, staff shifts, cross-district travel or complete lives.

## Shared district activity targets — Ratlaw 3.15.53 (partial)

Visitor leisure planning now looks up targets from one district-level registry instead of each NPC's copied target list. Registering a venue, handler and matching target makes it available to every eligible route-based visitor in that same district on the next planning window. The old four-visitor cap is removed; actors with existing jobs, seats or routines are left alone. This does not yet move actors between districts or make them eligible for venues in other regions.

## Shared schedule templates — Ratlaw 3.15.52 (partial)

The weekly schedule registry now supports reusable role-based templates. Several NPCs can inherit one weekly pattern, explicit character schedules take precedence, and template edits flow to every matching role. The existing Lantern Trio is the first shared-template integration. This reduces repeated schedule authoring but does not yet auto-generate complete lives for every visitor, staff member or rare-event NPC. New districts still need their region, venues, handlers and actor compatibility registered. The current Lantern template still names its existing venue; generic venue replanning and cross-district schedule execution remain future integrations, so a new district is not yet automatically scheduled.

## Observed-district simulation — Ratlaw 3.15.51 (partial)

Following an NPC now builds an observation scope containing both the player's district and the followed NPC's district. The NPC life loop advances everyone in that remote district; service carts continue in both active districts, and wildlife/decor animate across the scene neighborhoods shown to the observer. The existing built district scene is made visible without moving the player. Full schedules, runtime-generated map loading and co-op NPC authority remain open.

## Personality-shaped visitor preferences — Ratlaw 3.15.50 (partial)

Eligible routine visitors across the existing five districts now receive weekday/weekend preference weights from the personality already assigned at actor creation. Four immutable profiles use the existing cheerful, curious, reserved and thoughtful labels; the first Wildlands demonstration visitor keeps the exact prior baseline. Stable actor IDs still seed each decision, so profile templates do not force identical routines. Unsupported attractions remain latent and are filtered until real venues and action handlers exist. No weekly schedule/classification was inferred, and non-visitor routines were not changed.

## Shared visitor leisure planning — Ratlaw 3.15.49 (partial)

The existing deterministic weighted activity planner and capacity-aware reservation lifecycle now serve the routine-based visitor cohort in each of the five built districts when an actor has at least two registered local routine venues. The cohort still chooses only from its locally authored targets; wildlife viewing and refreshment are runnable, while bowling, mini-golf and garden-rest weights remain dormant until compatible venues and handlers exist. The DEVMENU speed buttons and pause-only single-step control are now bound to the simulation clock. The first Wildlands visitor retains its authored dialogue variants. This adds no weekly schedule or guessed regular/transient classification. Daily lives, meals/sleep, off-park arrival/departure, cross-district travel and full host-authoritative NPC presence remain open.

# Current Owner Priorities & Development Handoff

**Updated:** 2026-12-18
**Current source candidate:** Ratlaw Classic 3.16.21 (restored 3.16.3 gameplay baseline with weekly schedule, personal reminders and Lantern Inn wake-up calls)
**Current release status:** DEVMENU schedule coverage is grouped by role, selected actors expose their full current-week schedule projection, and registration counts are distinct from full-life completion. Existing Park guide route patrols obey a shared daily shift, and same-minute patrol eligibility updates when schedule or activity-handler registries change. Schedule templates also match Visitor and Groundskeeper NPC role labels directly, so the shared constructor no longer needs schedule-specific tags for these roles. The role registry also serves routine execution, schedule coverage and the developer inspector. Other role templates and complete daily lives remain open. Owner-scoped reward claims cover quests, quizzes, stamps, hidden rooms, letters, Easter eggs, keeper hand-back encounters, penny collection completion bonuses, and photography subject/challenge payouts. 3.15.22 added capability-based venue matching; 3.15.23 separates planned capabilities from runnable venue handlers. 3.15.24 implements the approved continuous two-hour game day and approximate quarter-hour HUD in source; 3.15.25 adds deterministic registry-backed activity choice; 3.15.26 connects that planner to one existing Wildlands visitor; 3.15.27 adds a clock-aware reservation and travel-buffer lifecycle to that routine. 3.15.28 carries revisioned activity/reservation snapshots through the existing host-authoritative shared-world channel for the selected Wildlands visitor; guests follow the host-owned state and smoothed position. 3.15.49 extends that routine lifecycle to eligible route-based visitors across all five built districts. Other role routines remain unchanged; this does not provide full schedules or cross-district movement. 3.15.29 adds a reusable context-aware dialogue resolver and adapts the existing Wildlands leisure visitor’s ordinary three-line conversation to its active activity, daypart, district and personality, with the authored original line retained as fallback. This is a one-NPC dialogue slice; all other NPCs and dialogue channels remain to be integrated. 3.15.30 also routes the witnessed repeated-snacking ambient remark through the resolver, matching one of 16 authored variants to speaker personality and daypart while validating the live region/setting and observation context; the original remark remains fallback. This adds one ambient case, not complete channel coverage. 3.15.31 extends the shared context adapter to quest introductions, active/ready check-ins, and objective reminders using channel, quest phase, speaker voice, daypart, district, and current activity state; exact authored objectives and quest choices are preserved. WebGL gameplay, saves, event-duration alignment and two-client acceptance remain unverified. 3.15.32 adds contextual lead-ins to the five existing scheduled keeper presentations, selected by stable keeper identity/role, current event state, park time, district/setting and personality; all existing animal facts, choices and encounter outcomes are unchanged. Browser and two-client runtime checks remain unverified. 3.15.33 adds contextual offers and hand-back requests to the five existing keeper animal-care encounters; original fallback text and hold/return/reward behavior are preserved. 3.15.34 registers existing NPCs with a reusable population profile registry keyed by stable identity, role, home region, mobility and optional schedule. A future connected public district can query eligible existing visitors, staff and performers without rewriting their profiles; secret regions remain excluded by default. This is a spawn/population contract only, not new live actors or visible crowd spawning.

Recurring entertainment schedules now derive from each event’s declared cast, activity, venue and weekly slots. Cast commitments live in a separate actor projection and compose with shared role templates, preserving template links so later role edits continue to flow to performers. The post-build pass refreshes those entries from the complete event collection, replacing changed slots and removing stale cast assignments. Shared-template edits are checked against affected event commitments before they are accepted. Event registry refreshes now update the inspector result map at the same time, removing stale assignment records. Future districts can register event assignments once and receive inspectable performer schedules through the shared post-build projection; this does not create complete actor lives or make the schedule registry execute events.

## HIGH PRIORITY — DEVMENU owner testing console (DEV-01–08)

Owner request December 11, 2026: [DEVELOPER_TEST_MODE.md](DEVELOPER_TEST_MODE.md) is required reading and the next bounded development priority after urgent startup repairs. Deliver hidden `DEVMENU` / `DEVMENU.` activation, clearly labeled isolated test session protecting normal saves, exact calendar/day controls, generic NPC roster and actual schedule/activity inspector, lock-on spectator follow, and whole-simulation speed/pause/step controls. Integrate with current B2/B3 calendar/activity/actor contracts; prioritize usable P0 before broader NPC expansion, then incrementally add P1 scenario controls, navigation/overlays, economy/quest/event/transport/co-op diagnostics and reporting as systems become available. Public client code is not authentication: restrict mutation to isolated sandbox or deliberately opted-in private dev room under host authority; no normal-save reward leakage. Real movement and timing must accelerate together, not just HUD; no alteration of external media, actual calendar or networking. Maintain the existing A–F order except this explicit near-term testing infrastructure priority. Each future major system/district includes applicable dev tools and evidence. Keep actual browser/two-client acceptance and D00 repair active. 3.15.40 candidate implements the first partial console slice; see the implementation checkpoint below. Speed/pause/step code and source-level control checks are present in 3.15.49; live browser/WebGL behavior, full simulation visuals and two-client acceptance remain open.

**Purpose:** Carry the owner’s latest direction into future development sessions. This supplements the complete game specification; it does not replace or narrow it.

## Permanent owner directive — Ratlaw Aero is the entire game's future aesthetic (December 24, 2026)

**Controlling cross-cutting visual identity:** Ratlaw must develop into an original, full-park Frutiger Aero-inspired animal sanctuary/resort/world: bright ecological optimism, beautiful skies and water, green landscapes, distinct rounded and reflective/translucent architecture, playful original technology, and selective impossible bubbles/sky fauna. This **does not** mean every biome looks the same or that realistic animals are replaced with fantasy variants. Naturalistic wildlife, functional park spaces, atmospheric quiet areas, and fantasy showcases have different aesthetic intensities. **The Aero fantasy district, Sanctuary Gateway, Glass City, Bubble Fields, Sky Aquarium and pink Rosewater Bay are strong expressions within a larger unified park**, not the only locations affected.

The specification is [AERO_WORLD_MASTER_ROADMAP.md](AERO_WORLD_MASTER_ROADMAP.md); individually recorded planned tasks are in [AERO_WORLD_REQUIREMENTS.csv](AERO_WORLD_REQUIREMENTS.csv). The requirements are new owner direction, **not completed work**. Preserve Classic 3.16, current movement/rigs, existing content/saves/parking sequence and the dependency order below. Prototype only bounded rendering, models and physically interactive systems while in Stage B; plan the full redesigned geography at **Stage C only after existing gates**; restore the original park and apply the style through D, add complete signature areas through E, and propagate the style through F. Independent playtesting must verify actual rendered results and functionality. Prior requirements and stable IDs remain active.

## Active dependency-ordered implementation sequence

**Read [DEVELOPMENT_ROADMAP.md](DEVELOPMENT_ROADMAP.md) first for the current implementation order, then every linked register for scope.** This owner-directed sequence supersedes conflicting older priority orders, not any earlier feature, status, acceptance evidence or historical version. Keep the canonical game playable, stabilize existing blockers and build reusable world/action/save/co-op systems on the existing Classic map. Do not start the full map redesign or promote it ahead of the current systems work. The in-game VR attraction uses the same normal browser controls and region/portal interfaces; real-world headset support is not requested. Do not restart the game or defer current repairs for a speculative rewrite.

**Latest owner-approved order: A stabilize → B build reusable systems in the current park → C replace the full park geography → D complete the original park content on that geography → E expand one integrated region at a time → F continuous tenfold growth.** Stage C is a full geography replacement, not a gameplay-system rewrite. Earlier D00–D13 remain technical dependency references, not competing production passes. [WORLD_SCALE_EXPANSION.md](WORLD_SCALE_EXPANSION.md), [CATALOG_DEPTH_EXPANSION.md](CATALOG_DEPTH_EXPANSION.md) and [MINIGAMES_AND_DATE_NIGHTS.md](MINIGAMES_AND_DATE_NIGHTS.md) expand all categories, 56 regional clusters, 120 minigame and 100 date activity seeds (including retained concepts). Spread date activities and games throughout park. Regular NPCs use a dynamic park-wide venue/capability/route registry so existing musicians and visitors can use districts added later. Optional specialized engines/modules only when justified, common state and canonical game mandatory. Tenfold ambition not a literal quota, no prior content removed.

[PHONE_ROOMS_AND_VR.md](PHONE_ROOMS_AND_VR.md) records active UX-01–08: integrated graphical smartphone, actual schedule/relationship-driven NPC calls and messages, customizable persistent hotel rooms, physical display cases, a designated in-game VR venue with fictional headsets and playable virtual worlds, continuing distinct physical regional photography/portrait booths, cross-system integration and dependency order. Preserve existing physical tools, booths, photo rewards/records, room encounters and all prior requirements. Use EXF-01–42 plus IX-01–20 as the expansion coverage and integration checklist; every major addition contributes to multiple gameplay systems, not disconnected geometry. Exact app lineup, room decor, virtual-world themes and examples remain proposed; no runtime acceptance claimed.

## Owner-approved Welcome Center and lifelong tutorials

[VISITOR_WELCOME_AND_TUTORIALS.md](VISITOR_WELCOME_AND_TUTORIALS.md) specifies WC-01–06: mandatory first-visit entrance Welcome Center check-in and brief essential orientation before park access (returning visitors enter directly); optional advanced lessons, hands-on introductory mechanics including character customization, actual practice photo booth, introductory quest, penny press, complimentary keepsake and smartphone, contextual staff lessons across districts, skip/revisit and Help app. Prototype lesson system in Stage B, build physical center in C/D arrival package, extend with every new mechanic/district. New ideas are added to permanent catalogs and scheduled by dependency, not simply tacked onto implementation order. Preserve all previous requirements and R41. No gameplay claimed.

## Read these project records together

- `GAME_DESIGN.md` is the authoritative owner-approved feature specification, including the cooperative multiplayer directive and the original park, animal, attraction, and souvenir requirements.
- `DEVELOPMENT_TRACKER.md` is the current implementation and acceptance-status record. It distinguishes implemented, partial, missing, and unverified work.
- `EXHIBIT_REGISTER.md`, `ENCOUNTER_REGISTER.md`, and `ASSET_REGISTER.md` contain itemized catalogs. A catalog entry is not proof that the corresponding feature works in game.
- `CHANGELOG.md` records shipped changes by version.

At the start of each session, inspect these files and the current build. Reconcile every requirement against implementation and tracker status. Preserve the complete backlog across sessions; do not rely only on this handoff or only on the most recent changelog entry.

## Current product direction

Ratlaw is evolving into a large, multi-attraction date-night destination. The zoo and animal sanctuary remain the primary anchor and must remain a complete, rewarding experience by themselves. Future development should also make the park feel like a place two people can spend an entire evening together.

Keep planned go-karts, more live music, restaurants and dining, park transportation, gardens, games, rides, and other attractions in the geographic and multiplayer plan. Add attractions without displacing or diminishing the animal exhibits. Favor meaningful use of existing space, preserve circulation and viewing, and keep the park’s time-of-day progression coherent.

## Owner-approved map design target — complete geography replacement (sequencing clarified December 18, 2026)

The December 11 map request remains the long-term design target. The December 18 clarification changes its timing: do not make it the next priority. Develop and verify the systems on Classic through B1–B3, then rebuild the full main-park geography in Stage C. The new map replaces the active park layout as a coherent whole. It is not a permission to restart the game, replace its gameplay architecture, or recreate systems and models that already work.

The new master plan must account for every existing district and content anchor, and every approved future district, megaregion, era, expedition, companion area and in-game VR world listed in the project registers. Reconcile the complete region and feature catalogs before designing the final topology. Plan stable region/venue/anchor IDs, connected routes, branches and loops, multiple approaches, ground and elevated/below-ground layers, accessible routes, interiors, public access and secret entrances together. Keep all incomplete destinations represented in the topology as gated connections so later content can open into the existing world rather than becoming a disconnected tail. Allow a development-mode override to open those gates during testing without changing normal progression or saves.

The animal sanctuary remains the primary park anchor. The full parking-lot sequence, arrival, admission and walk into the park must remain intact, and visitors must not start inside the zoo. New geography should connect the sanctuary with the hotel, transport, lake, coast and planned attractions. The world map should show useful destinations and real elevation/routes without exposing undiscovered secrets or adding broad empty land.

During the map pass, preserve and reuse the Classic player and animal models, animations, movement, camera, controls, interactions, NPC behavior, event and calendar systems, quests, economy, save formats, rewards, single-player fallback and co-op authority. Change spatial placement, geometry, route/anchor data and narrowly scoped compatibility adapters where required to connect existing features to the redesigned world. Do not retheme or reimplement those systems as part of map construction. Keep the current Classic geography in source history and include its preserved form as a future Time Machine destination, as previously requested.

The 3.13.2 bounds and map projection work and 3.13.3 connector work remain part of the Classic historical map. They are useful historical evidence, not constraints that require the replacement map to reuse the old shape or paths.
## Owner’s latest gameplay corrections

- **Secret areas must actually be secret.** Conceal entrances and map locations before discovery. Use subtle environmental clues, hidden mechanisms, disguised entrances, or other intentional discovery methods. A building that is simply visible beside a path is not a secret. Discovery should be surprising but fair, and every secret room, hidden area, letter, and easter egg should grant a meaningful one-time collectible, unlock, or other reward.
- **Photography must not be an easy cash farm.** Audit every repeatable photo payout, multi-subject claim, challenge, and submission path. Keep photo rewards modest, prevent repeat payouts, and test ways to exploit the economy. Do not retroactively remove existing saved balances unless the owner asks.
- **Quests need different gameplay.** Do not make a set of quests that only changes the dialogue or target name. Use genuinely different objectives, such as observation, scavenger hunts, creating or customizing an item, attending a scheduled event, helping a guest, discovering a secret, or completing an optional shared activity. Explain each objective and reward clearly, and track its completion and payout rules.
- **The Camera Room needs actual streams on its screens.** Static monitor artwork or a list of links alone does not satisfy the requirement. Use configured wildlife feeds as visible in-world screen surfaces, provide a clear unavailable/retry state, and verify playback, embedding, orientation, and audio in a real browser. Do not describe unverified sources as working.
- **Multiplayer is active again.** Do not describe it as postponed. 3.14.0 adds host-authoritative park time, scheduled presentation state and shared room-discovery visibility to the existing private rooms, remote appearance and chat. This is still only a partial cooperative foundation: most animal/NPC, attraction, encounter, transaction, ride and quest systems remain unsynchronized. Personal progress/rewards remain player-owned. Do not call multiplayer finished until every relevant system is adapted and tested with two actual clients.
- **Character customization remains an upcoming requirement.** Existing skin, hair, clothing and accessory choices are a starting point. Continue expanding meaningful personal appearance choices over time, and show each player’s own selected look to their partner in multiplayer.
- **Development is ongoing.** There is no fixed two-run or two-pass limit. Continue implementation and acceptance work across sessions until the owner-approved feature list is complete. Do not stop after planning or after adding a second avatar.

## Retrofit the existing game for two real players

The goal is for two people on separate devices to experience the existing sanctuary together. Treat every current system below as an adaptation task, not as an assumed multiplayer-ready feature. For each system, record whether state is personal, shared, or cooperative, then implement and test that rule.

| Existing system | Multiplayer requirement |
|---|---|
| Private rooms and joining | Host a private two-person visit with a shareable code or invitation link, clear connection state, join failure feedback, disconnect handling, reconnection, and no public matchmaking requirement. Do not claim completion until two actual clients have been tested. |
| Player character and controls | Each player independently controls movement, camera, perspective, appearance, clothing, accessories, held items, and pose. Render the remote player’s actual customized avatar and animate it smoothly; do not substitute a generic NPC or decorative proxy. |
| Shared world simulation | Keep players, relevant animal/NPC movement, weather, progression time, scheduled presentations, open/activated shared attractions, and relevant encounter state coherent. Interpolate ordinary movement and avoid visible teleporting or contradictory states. |
| Admission and arrival | Let both players participate in the arrival and park entry. Support buying admission for both and avoid forcing the second player through an unrelated introduction. |
| Map, navigation, journal, camera, and settings | Keep each player’s tools, camera controls, settings, map view, journal, personal discoveries, and records independent unless an activity explicitly opts into sharing. |
| Animals, keepers, NPCs, dialogue, and quests | Let both players approach and interact. Prevent conflicting simultaneous dialogue. Keep private relationships and conversations personal where appropriate. Clearly define personal, shared, and cooperative quest progress and rewards. |
| Photography and photo booths | Let each player photograph the other, take group/ride/wildlife photographs, and use booths together. Include the remote player’s real appearance in the image. Preserve photo ownership and personal discovery payouts; sharing a copy must not delete the original. |
| Shops, inventory, credits, and gifts | Keep inventories and money separate. Adapt purchases for oneself or as a gift. A gift must be presented, accepted, and transferred exactly once; declines and disconnects must not lose it. Prevent duplicate purchases, items, rewards, and transfers. Preserve access to essential tools. |
| Food and dining | Support buying food and drinks for one or both, visible individual holding/eating, sitting together, and clean transaction ownership. Do not charge twice or consume another player’s item. |
| Existing rides and attractions | Let both players ride the Ferris wheel together and share a swan boat, with safe boarding and exit. Determine participation rules for carnival games, pottery, portraits, wishes, and other current attractions. Design future trains, trams, go-karts, and keeper vehicles for passengers and drivers from the start. |
| Music and scheduled events | Synchronize shared show/event state so both players can attend keeper talks, diver presentations, jazz, jukebox events, fountain shows, fireworks, and future live music. Playback from third-party streams may have provider latency; disclose and handle that honestly. |
| Observatory and wildlife streams | Synchronize telescope orientation and selected viewing state where practical, avoid conflicting commands, and preserve independent observation logs. Let both players use the Camera Room; do not promise frame-perfect synchronization of third-party feeds. |
| Secrets and discoveries | Keep undiscovered entrances and map markers hidden. Let players discover, share, or keep discoveries private by choice. Give each eligible player a defined one-time reward without duplicate payouts on reconnect. |
| Saves, ownership, and session recovery | Keep personal inventory, credits, photos, achievements, and personal quest progress separate from shared room state and shared quest progress. Reconnect without restarting the visit. Make purchases and transfers atomic where possible, validate important shared actions, and prevent one player’s reset or failure from deleting the other’s data. |
| Shared keepsakes | Offer optional joint tickets, couples’ photos, matching souvenirs, and date-night scrapbooks. Include private wishes, letters, or photos only when their owner chooses to share them. |

Prefer free infrastructure suitable for a small private game. Verify current provider requirements and limits before relying on them. Do not introduce paid services, recurring costs, privileged client credentials, or account requirements without approval. Preserve full single-player play when the network is unavailable.

## Entrance bulletin board

Every published version must add a concise, readable change note to the physical bulletin board beside the park entrance, as well as to `CHANGELOG.md`. Keep the board current and preserve earlier recent notes.

## Acceptance and reporting

Maintain item-level status in `DEVELOPMENT_TRACKER.md`. Test in a real browser where possible, and test multiplayer with two separate clients. Exercise join, movement, customized avatar appearance, relevant current interactions, transactions, gifts, shared rides/events, disconnect/reconnect, local-save isolation, and single-player fallback. Verify camera-room streams individually. Report what was actually tested and what remains unverified; never count code presence, documentation, mock data, or catalog entries as acceptance.

Continue the open attraction, exhibit, encounter, weather, map, souvenir, audio, and quality work already itemized in `GAME_DESIGN.md`, `DEVELOPMENT_TRACKER.md`, and the registers. Do not silently drop requirements or falsely mark the full game complete.


## Owner update — living NPCs and broader date-night development (December 10, 2026, owner local date)

Read [LIVING_WORLD_EXPANSION.md](LIVING_WORLD_EXPANSION.md) at the beginning of every development session alongside the records listed above. Its LW-01–LW-05 owner directives are active requirements: universal player/NPC item parity (including retroactive audit and new-item acceptance), procedurally varied generic guests, fixed intentional outfits for handcrafted quest/story/rare/hidden characters, recognizable ordinary and eccentric NPCs (including Abraham Lincoln, the Goldfish King and greasers), and a huge, playable attraction-rich long-distance date destination with the zoo as anchor. NPCs must visibly use the same items and attractions, not merely possess decorative inventory. Retain current multiplayer and preservation priorities. The register also contains proposed district, attraction, character, co-op and replayability ideas for owner review; do not confuse brainstorm candidates with individually approved or implemented features.

## Owner update — Jewish calendar and hidden conspiracy (December 10, 2026, owner local date)

Read [NIGHTGLASS_AND_SEASONAL_REGISTER.md](NIGHTGLASS_AND_SEASONAL_REGISTER.md) every development session. SC-01–SC-04 are active owner requirements: exclusively Jewish holiday-themed seasonal content (neutral weather/seasons allowed); extensive genuinely hidden, rewarding secrets and Easter eggs; an optional dark fictional park conspiracy; and an X-Files-inspired alien investigation quest with functional flashlights and two original believer/skeptic detectives with fixed outfits. Preserve existing flashlight/camera, real livestreams, solo/co-op and NPC item parity. No non-Jewish holiday events. The proposed Project Nightglass narrative, character names, clues, equipment and festival catalog are creative candidates; retain and refine without claiming implementation.

## Owner-reported blocker — hidden-letter startup error (December 11, 2026)

The owner supplied the exact error: `Uncaught ReferenceError: buildHiddenLettersSafe is not defined`. The cause was a missing closing brace after `buildLivingWorld`: the hidden-letter helpers (and adjacent builders) were accidentally nested inside that function, while startup called them at module scope. Ratlaw 3.13.4 moves the function boundary to the end of district population, making `buildHiddenLettersSafe` and `buildSecretRooms` visible to startup. Ratlaw 3.13.3's world-coordinate targeting, five-district fallback placement and per-letter reward handling remain. The cloud browser separately reports WebGL disabled in its sandbox; real startup, prompts, reading and save reload still need testing in a WebGL-enabled desktop browser.

## Owner-reported blocker — undefined fireworks lights (December 11, 2026)

The owner reports `lights is not defined` after the hidden-letter scope repair. Ratlaw 3.13.5 removes the invalid `lights` shorthand from the fireworks event record; `lights` is created only inside the Hanukkah-season block and is used by that event alone. Fireworks still retain their own spark meshes and animation. Embedded-module syntax and source-level checks pass; live event startup and seasonal rendering remain unverified in a WebGL-enabled browser.

## Owner update — autonomous NPC social simulation (December 10, 2026, owner local date)

Read [NPC_SOCIAL_SIMULATION.md](NPC_SOCIAL_SIMULATION.md) each session. NS-01–NS-03 require autonomous NPC-to-NPC conversations among both handcrafted and procedural characters (all pairing types), integrated personality attributes, items and outfits influencing interactions, and living behavior independent of the player. Extend existing dialogue, routines, relationships and NPC information networks; preserve all player/NPC interactions, item parity, authored wardrobes, solo and coherent co-op. Detailed stat values, needs, rumor and social activity mechanics in the register are proposed designs, not shipped features.

## Owner update — repeating park calendar and hotel (December 11, 2026)

The park needs a repeating 24-hour day/night cycle lasting about one real hour, a repeating seven-day week, and weekday/time-specific events. Regular recurring characters need persistent physical daily and weekly routines: travel to work and performances, eat, use rides, rest and sleep at the hotel; rare one-off visitors are exempt. Schedules must be visible in behavior and adapt to co-op. The hotel should contain many distinct rooms with meaningful, unique encounters and a way to rest and advance the shared calendar safely. Example programming: Saturday at 8 PM jazz; Sunday at 10 AM brunch gospel. Preserve the sanctuary as the central attraction within a much larger date-night park.

Ratlaw 3.15.0 is a first calendar slice: the clock runs independently of player travel, saves a Monday-start repeating week, recurs registered events, sets the existing Lantern Stage for Saturday jazz/Sunday original gospel-style instrumental brunch, and adds solo rest choices at a procedural Lantern Inn front desk. It does not implement universal NPC schedules, the full hotel/interior/room catalog, a co-op rest-consent flow, or full simulation synchronization. These remain open and must not be marked accepted without browser and two-client testing.


## Owner-reported blocker — calendar startup temporal-dead-zone error (December 11, 2026)

The owner reports `Cannot access 'parkWeekdays' before initialization`. Ratlaw 3.15.1 initializes the weekday list beside early calendar state, before `buildScheduledExperiences()` renders weekly schedule signs. The code-order regression assertion and module syntax pass; a WebGL-enabled runtime startup check remains open.

## Owner directive — hundreds of secrets and continuing expansion

Read [SECRET_CATALOG.md](SECRET_CATALOG.md) and [DISCOVERY_SYSTEM.md](DISCOVERY_SYSTEM.md) each development session. Owner approved hundreds of genuine secrets and a reusable framework for indefinitely adding more. The 300 numbered RS-001–300 concepts are an initial planned catalog supplementing all previous encounter and Nightglass entries. Individual names, mechanics and rewards are creative implementation candidates; never claim they are already playable. Preserve all earlier requirements and historical IDs. Fix and verify current hidden letters first, then build a validated extensible discovery registry and incrementally populate it. Add new secrets alongside future attractions, districts, items and NPCs without a fixed upper limit; keep undiscovered secrets and global count hidden from players. Maintain item-level status and browser/solo/co-op acceptance evidence.

## Owner directive — repeating day/night and weekly calendar, hotel

Read [TIME_AND_WEEKLY_CALENDAR.md](TIME_AND_WEEKLY_CALENDAR.md) each development session. TC-01–06 are active: continuous approximately one-real-hour simulated days and weekdays/weeks, day/night-exclusive content, rotating weekly performers/keepers/rides/operations (Saturday 8 PM jazz, Sunday 10 AM gospel-style brunch as examples), physical hotel with intentional time advance, migration preserving existing content, and shared solo/co-op scheduling. This supersedes only geographic clock dependency and permanent finale, not earlier features, lighting, events or preservation rules. Fix and verify active blockers; integrate existing jazz/keeper/diver/weather/fountain/fireworks and Hanukkah instead of replacing. Proposed rates, venue names, lineups, exact mechanics and schedule times remain tunable. Jewish-only holiday-themed seasonal policy remains in force. No gameplay is claimed by this note.

## Owner expansion — massive living calendar, distinctive hotel rooms and wildlife presentations

Read [GRAND_HOTEL_AND_LIVING_CALENDAR.md](GRAND_HOTEL_AND_LIVING_CALENDAR.md) alongside TIME_AND_WEEKLY_CALENDAR.md and all prior records. LV-01–05 extend the active owner direction: every hotel room has a meaningful unique encounter/interaction; species-appropriate rotating wildlife demonstrations; a large living calendar with venue, staff, guest and time-specific operations; indefinitely extensible content; actual solo/co-op acceptance. The 50 room concepts, 136 presentation formats tied to W-001–068, 20 hotel services, 12 venue programs, 28 weekly event slots and 32 rotating encounters are detailed planned examples, not a fixed ceiling or gameplay acceptance. Preserve all original content and existing clock migration/hidden letter blockers. Individual names, schedules, mechanics, counts and rewards are proposed refinements.

## Owner directive — persistent NPC lives, availability, and departures

Read [NPC_PERSISTENT_LIVES.md](NPC_PERSISTENT_LIVES.md). PL-01–07 are mandatory: all regular authored/procedural NPCs have full schedules during their visits; actual sleeping/eating/rides/naps/work and off-duty lives; rare genuinely event-only Easter egg exceptions; day/night/24-7/weekend/weekday/multi-day availability; real parking-lot arrival, boarding and driving departures; rare helicopter pickup and cartoon bottomless-pit exit/return; shared clock, NPC identity and save/co-op continuity. Preserve all prior requirements. Exact named schedule examples and additional comedic exits remain proposed.

## Owner directive — resort-scale transport, car departure and quests

Read [RESORT_TRANSPORT_AND_QUESTS.md](RESORT_TRANSPORT_AND_QUESTS.md). RX-01–06 are active: own-car interaction saves and plays a departure animation before quitting active play (browser-safe title screen); player-controlled and scheduled passenger transit including trams; substantially more diverse quests; continually expanding connected multi-level map with zoo as anchor; NPC/item/calendar/co-op integration; merge-safe preservation of previous requirements. Proposed 25 transport concepts, 25 map district concepts (including existing anchors/reserves) and 100 additional QX quests are initial backlog, not shipped gameplay or fixed ceilings. Preserve earlier requirements, map/letter blockers, parking/arrival and all current content. Fetch latest main and merge rather than overwriting newer documentation; verify historical IDs/headings before release.

## Owner directive — megaregions, pets, expeditions and time travel

Read [MEGAREGIONS_AND_COMPANIONS.md](MEGAREGIONS_AND_COMPANIONS.md), [EXPEDITION_PROGRAM.md](EXPEDITION_PROGRAM.md), and [TIME_MACHINE_AND_ERA_LAYERS.md](TIME_MACHINE_AND_ERA_LAYERS.md). MW-01–09 and TM-01–06 are active owner requirements: giant central lake, ocean beach/coast, actual persistent adoptable companions including zoo/regional animals, hidden 1950s-belief underground city, skytower, airport, Ratlaw HQ, controllable multi-station research submarine with missions, and a rare physical time machine gating the same district in another period. Time anomalies should subtly explain greasers, Abraham Lincoln and other anachronistic figures; preserve their existing appearances and encounters. Expand the world and expedition programs indefinitely; EP-SYS-01–03 and 42 expedition concepts (including submarine) describe the proposed reusable simulation architecture. Names, eras, other expedition concepts, exact routes and individual mechanics are proposals; no gameplay acceptance. Preserve all previous catalogs, calendar and hotel, NPC schedules, transportation, quests, secrets, symbolic adoptions, actual streams, Jewish-only holiday celebrations, solo/co-op and saves. Source-level 3.15.0 calendar progress is a first slice only, not completion. Always read the full master design and linked registers; NEVER write a tool-truncated file back. Validate requirement IDs and headings against the prior commit and current remote before publishing.

## Owner directive — legacy Version 13 time capsule and universal feature expansion

Read [FEATURE_EXPANSION_CONTRACT.md](FEATURE_EXPANSION_CONTRACT.md). FX-01–06 are active owner requirements: one rare time machine recreates the original Version 13 map as a historical playable era (working reference Ratlaw 3.13.0 commit cccd237e27a11e25500ae6516c9ddd07e1ba5e2e; exact version subject to owner confirmation), and every substantial new region/era/attraction expands applicable existing systems alongside it. EXF-01–42 is the required applicability/coverage checklist for pennies, photography, stamps, souvenirs, quests, NPCs, real streams, rides, pets, menus, maps, journals, saves, calendar, co-op and other systems. Convert fixed-five-district logic to extensible stable IDs, preserve all old sets, rewards and progress; never revoke prior completion or farm rewards across era clones. No old bugs or separate canonical game; use modern runtime and historical map manifest. Keep all earlier requirements, current gameplay and latest tracker status. No new gameplay claimed. Never overwrite with truncated or stale documentation.

## Stage A implementation update — 3.15.2

Startup now gates entry on first 3D render and offers phase-specific diagnostics/safe reload. The repository startup smoke harness passes. The canonical site was opened in a real browser, where the cloud browser reports WebGL disabled; the diagnostic/retry screen works, but 3D startup, controls, old-save reload, Camera Room and two real clients remain unverified. Stage A is still open.

## B1 implementation update — 3.15.3

Added the first shared spatial contract as `world-graph.js`: stable region/era/level IDs, public or secret access, bounds, route links, accessible-route lookup, and registry validation. The existing five districts retain their legacy numeric indices and are registered with their current west/east ramps. A synthetic future-region test confirms a sixth region can join the graph without modifying the legacy district list. This does not yet implement full scene streaming, portal transitions, NPC venue routing, or the rest of D01/D02. Continue the D00 browser acceptance lane as a WebGL-enabled browser becomes available, then finish B1 action/identity/save interfaces in dependency order.


## B1 route accessibility status — 3.15.4

The current eight district ramp paths are tagged `unverified` for accessibility until their grades and approaches are checked; accessible-only route lookups will not claim them as accessible. Synthetic accessible route behavior is covered by the graph smoke check.

## B1 shared action update — 3.15.5

The existing desktop E interaction now routes through `action-registry.js` as the stable `world.interact` action. Its current target-selection and gameplay handler remain intact; contextual ownership is declared at dispatch. Phone and in-game simulation sources are accepted by the shared registry contract but their runtime adapters are not yet implemented. Continue the D00 browser acceptance lane and expand the action/identity/save contracts in dependency order.


## B1 versioned save compatibility release — 3.15.6

The existing local save key now accepts its legacy flat payload and writes a `ratlaw.save` schema-1 envelope on the next ordinary save. The adapter preserves the payload intact, and blocks writes when the stored record is malformed, unrecognized, or from a newer schema. This does not yet split personal/shared ownership, migrate stable item/reward identities, or provide cloud/shared multiplayer persistence. Source-level round-trip checks pass; browser reload and two-client verification remain open. Continue D00 acceptance and B1 identity/ownership/save integration in dependency order; do not reset or replace player saves.


## B1 save payload validation release — 3.15.7

The save adapter now requires the legacy game’s existing finite, nonnegative wallet field for both flat saves and schema-1 envelopes. Invalid, missing, nonnumeric, negative, and newer-schema records are blocked from overwrite. The payload remains intact. The canonical 3.15.7 page title and startup diagnostic were checked in browser, but WebGL is disabled there. Save/reload gameplay and two-client ownership tests remain open; continue the D00 acceptance lane alongside B1 identity, state ownership and save integration.


## B1 player identity and save ownership release — 3.15.8

`identity-contract.js` adds stable player IDs, actor/item identity registration, and validated personal/shared/cooperative/contextual ownership references. The current local player is registered under a `player.*` ID; that ID and its personal owner reference are stored in the existing save envelope on the next ordinary save and passed into desktop `world.interact` context. Identity-free legacy flat saves and 3.15.6–3.15.7 envelopes remain readable. This is not account authentication, cross-device sync, shared-room ownership, or NPC venue routing. NPC identity and legacy-ledger migration have source-level tests; the 3.15.9 page and actual NPC browser behavior still need verification. WebGL gameplay, save/reload and two-client tests remain open.


## Startup cache regression and hotfix — 3.15.9 / 3.15.10

The actual 3.15.9 browser check found a cached `identity-contract.js` without the new `createNpcIdentity` export, which prevented the game module from starting. Candidate 3.15.10 versions that module URL consistently in `index.html` and `save-contract.js` to force a fresh module fetch. Keep 3.15.9 documented as a published startup regression, and verify 3.15.10 in the browser before marking the startup issue fixed. No player save data was modified by the failed startup.


## B1 owner-scoped inventory migration — 3.15.11 candidate

The existing count-based `bag` now gains a deterministic stack snapshot in the versioned save envelope. Each item stack carries its unchanged legacy item ID, exact quantity, stable stack ID, and personal player owner ID; current gameplay still reads the same bag shape. Identity-free and pre-inventory envelopes remain readable and gain the stack snapshot only on a normal save. The special photo-research payout writer now uses the same envelope so it cannot demote the save format. This does not add item transfers, shared inventory, transactions, or a cloud save. The public 3.15.11 browser reaches the WebGL context diagnostic without the previous module import error; inventory save/reload and two-client tests remain open.

## B1 owner-scoped quest and activity progress — 3.15.12

The save envelope now mirrors the existing stable completion IDs and active journal quest IDs into a deterministic owner-scoped progress snapshot. Completion flags include stamps, secrets and other existing activity progress; no mixed `completed` keys were reinterpreted as quest reward claims. Active quest objective state remains keyed by the existing quest IDs. The exact legacy maps stay in the game payload and are checked against the snapshot when loading; legacy flat saves and earlier schema-1 envelopes remain readable and migrate only on a subsequent normal save. This is save ownership metadata and integrity checking, not a new quest/reward flow, reward deduplication ledger, cross-device sync or shared co-op authority. Browser gameplay/save reload and two-client acceptance remain open due to the WebGL limitation.

## B1 idempotent quest payout transaction — 3.15.13

Added the `reward-transaction.js` contract for explicit, stable quest reward IDs and owner-scoped claim records. The existing quest completion path now calculates currency and optional item rewards as a single transaction result; a committed quest claim can only be applied once, while an interrupted completion can be reconciled without paying twice. The old `completed[id]` map remains intact and continues to gate existing quests. Both the normal save writer and the photo payout writer preserve the new `rewardClaims` map. Older saves remain compatible and do not infer claims from historical completion flags. This is local player quest payout protection only; photography claims still use their existing `photoLedger`, and shared co-op reward authority, disconnect races and live browser payout/reload tests remain open.


## 3.15.14 quest completion startup hotfix

The first live browser check of 3.15.13 found a cut-off `finishQuest` reward message that prevented the game module from parsing. The complete completion path and one-time owner-scoped reward transaction have been restored; the entrance bulletin records both the 3.15.13 feature and this hotfix, and the 3.15.13 failure remains in release history. The targeted function syntax check passed. GitHub Pages deployment succeeded, and the live page loaded 3.15.14 and progressed past JavaScript parsing to renderer initialization; this browser then reported `Error creating WebGL context`, so gameplay could not start here. Quest payout, save/reload, photography regression and two-client behavior remain untested in WebGL-capable clients.

## 3.15.15 Discovery Challenge reward transaction

The five existing district quiz IDs (`quiz-0`–`quiz-4`) now issue stable `activity.<quiz-id>.reward` claims through `reward-transaction.js`. Correct answers commit wallet, district item, claim and the existing completion flag together; a matching pre-existing claim reconciles completion without paying twice, and claim conflicts leave progress untouched. Wrong answers, reward values, existing IDs and historical completion flags remain unchanged; old flags are not retroactively treated as claims. Reward transaction smoke coverage includes the activity claim namespace. Browser quiz play, existing-save reconciliation and two-client co-op remain untested in a WebGL-capable browser. D00 remains active; next validate reward/save flows in a supported browser and continue auditing other one-time award paths.

## 3.15.16 discovery stamp reward transaction

Existing first-time stamp IDs retain their `completed` keys and $2 payout, now recorded as `stamp.<stamp-id>.reward` claims owned by the current player. Wallet and claim update together before the original completion flag is saved. If a claim exists while the completion flag is absent, the flag is reconciled without another payout; conflicts leave the stamp incomplete and unchanged. Historical completion flags are not inferred as claims. The reward transaction smoke suite now covers zero-item currency claims and duplicate stamp claims. Actual stamp play, old-save reconciliation, save/reload and two-client behavior remain untested in WebGL-capable clients. D00 remains active; next continue live acceptance when a WebGL browser is available and audit the remaining one-time award paths.
## 3.15.17 discovery reward transactions

First-time discoveries for hidden rooms, letters and the existing rubber-duck Easter eggs now use stable discovery.<id>.reward owner-scoped claims. Existing reward amounts and items remain unchanged: a room grants $1 and its existing keepsake, a letter grants the field guide, and a duck grants its pin. The claim, wallet, inventory and discovery journal metadata are saved together. Existing saved discovery flags are not retroactively paid; a matching claim restores missing journal metadata without a duplicate payout, while a conflicting claim leaves new progress unchanged. Shared discovery visibility remains separate from each player’s personal reward ownership.

The existing five walk-in rooms remain in place; the broader secret-location catalog and hidden-area acceptance are still open. Validation: embedded module syntax and focused reward-claim smoke checks pass. The live site displays the new version, but the cloud browser fails to create a WebGL context, so room/letter/Easter-egg play, save/reload and two-client co-op are untested. D00 remains active. Next priority: test in a WebGL-capable browser, then continue auditing remaining one-time awards.
 

## Ratlaw 3.15.18 — source boundary repair

The canonical page now ends at its first complete HTML document boundary; stale text outside the document was removed and a startup smoke assertion prevents its return. This does not alter park behavior, save data, prior builds or the approved feature backlog. Gameplay and two-client acceptance are still open because the cloud browser cannot create a WebGL context.


## Ratlaw 3.15.19 — keeper encounter payout integrity

The five original ambassador encounters now route their existing first-completion $3 and badge reward through the owner-scoped reward ledger. Stable encounter claim IDs prevent duplicate payouts and allow the pre-existing completion record to be reconciled from a matching claim. Existing completed encounters are not paid retroactively, and keeper return behavior remains in place. Browser encounter play, save/reload and two-client verification remain open under D00.


## Ratlaw 3.15.20 — penny completion bonus integrity

The original pressed-penny designs and regional ($25), original-set ($100), and expansion-set ($20) bonuses remain unchanged. Each completion bonus now uses its own personal reward claim. Existing saved `pennyAwards` flags stay intact, with no retroactive payouts; duplicate claims can restore a missing flag without paying twice. Browser and two-client acceptance remain open.


## Ratlaw 3.15.21 — photography reward integrity

The existing one-time wildlife subject, behavior, enclosure, museum/attraction, and challenge rewards now share the owner-scoped claim contract. Existing `photoLedger` keys remain intact and continue to control gallery progress; old flags suppress retroactive payouts. Claim conflicts grant no payout and are reported. The current reward amounts, subjects, challenge goals, submission booths, and no-farm requirement are preserved. Actual browser photo submission, save/reload, and two-client checks remain outstanding.

## Owner clarification — future-compatible content and NPC preferences

[FORWARD_COMPATIBLE_CONTENT.md](FORWARD_COMPATIBLE_CONTENT.md) (FC-01–05) is mandatory. All systems must function before future content is implemented, including empty registries. Author NPC preferences for existing and planned activities now, e.g. Eddie prefers bowling 50% of eligible leisure selections weekdays / 90% weekends when all weighted choices are available. Keep latent weights, filter currently executable activities, normalize by category, select venue, safely fall back if none. Adding bowling later automatically enables that preference without changing the actor. Extend current venue registry in B1, shared decisions in B2, weighted scheduling and fallback in B3. Test absent/one/many and future activation; no mass content or full map redesign prematurely. No new runtime implementation claimed.

## Owner-approved slower time and HUD (TC-07)

[TIME_AND_WEEKLY_CALENDAR.md](TIME_AND_WEEKLY_CALENDAR.md) supersedes the 60-real-minute day with a 120-real-minute default and a quarter-hour HUD (exact underlying time continuous, precise detail available). Five real minutes per game hour; retain intentional hotel skips, existing save timestamps, synchronized shared clock, real calendar and real stream independence. Implement/test in B2 calendar work; no runtime change claimed by this documentation pass.


## Implementation update — 3.15.23

The venue registry now separates declared future activity capabilities from runnable instances. The existing Lantern Stage has an enabled handler/asset binding; planned bowling, mini-golf, wildlife-watching and garden-rest IDs can be referenced by a validated profile without creating placeholder gameplay. In 22 synthetic checks, the Eddie example’s documented weights remain latent while venues/handlers are absent, then the connected bowling venue becomes eligible only after a runnable handler and required asset are registered. This does not implement probabilistic scheduling, safe fallbacks, reservation/travel, or a runtime Eddie actor. Browser game startup and two-client acceptance remain blocked by WebGL initialization.

The approved clock target remains 120 active real minutes per game day with exact continuous time and a 15-minute HUD. The current source is still about 60 real minutes per game day at 60 fps; 3.15.23 does not change it. Implement the clock rate/display adapter in B2 next, preserving saved times and existing exact event starts.


## Implementation update — 3.15.24

The game clock now advances at the approved rate of five real seconds per simulated minute; the displayed HUD time is rounded down to a marked approximate 15-minute interval. Internal calendar time, event-start comparisons and saved values remain continuous. This is a source-level implementation, not browser-accepted tuning: the available browser cannot create a WebGL context, and live show elapsed timers still use real seconds pending schedule-duration testing.

Eddie is an illustrative example for future-compatible preferences, not a required actor and not hard-coded into the game. The same dormant preference profile framework is intended for any NPC who can exist before a preferred activity is built.


## B2 reservation and travel-buffer lifecycle — 3.15.27

The selected Wildlands visitor now reserves the chosen venue against its capacity before traveling. The reservation estimate uses the shared calendar rate and the actor’s current route distance/speed, includes a two-game-minute arrival buffer, checks venue opening at the reserved start, and can search flexible slots for up to twenty game minutes in five-minute steps. Arrival, activity start, completion, cancellation/release and expiry are explicit states. Existing route movement and props execute the same selected activity. The reusable service can export/apply revisioned snapshots, but the game’s host/guest network message does not yet carry NPC or reservation state. No live browser movement, persisted reservation or two-client acceptance is claimed.

## B2 existing routine planner adapter — 3.15.26

One existing Wildlands visitor now makes a seeded choice at a one-game-hour boundary from registered wildlife-viewing and shop-refreshment targets. The adapter reuses stable NPC identity, route movement, camera/drink props and safe idle/retry behavior. The generic profile also retains latent bowling, mini-golf and garden-rest preferences; Eddie remains illustrative only. Other NPC routines are unchanged. This narrow slice is not persisted, host-authoritative, cross-district or browser-tested; reservations and travel buffers remain next.

## B2 deterministic future-compatible activity decisions — 3.15.25

The planner now filters an actor’s authored interests against runnable venue/handler/route eligibility before selecting. Relative weekday/weekend weights are normalized by activity category, then a venue is selected separately; multiple same-category venues do not amplify that category. Shared world seed, actor ID and planning-window ID reproduce the same result across clients with matching registry state. Missing future content stays dormant, invalid profile references are diagnosed, and zero eligible choices safely return idle. This is a contract-level foundation only: existing NPCs do not yet use it in their routines, and movement, reservations, travel, persistence and live two-client synchronization remain open. Keep the illustrative Eddie profile non-required.


## Owner addition — contextual NPC dialogue and living district populations

As Ratlaw expands, every developed district and attraction area must receive an appropriate living NPC population, using reusable identities/profiles/spawning/schedules and allowing existing NPCs to use future districts. Every NPC dialogue channel must respect the speaker's current activity, personality/voice, time/day, setting, relationships/memory, events and knowledge/secrecy context. See binding LW-06/LW-07 in `LIVING_WORLD_EXPANSION.md`, NS-04/NS-05 in `NPC_SOCIAL_SIMULATION.md`, the master directive in `GAME_DESIGN.md`, and B3/D/E placement in `DEVELOPMENT_ROADMAP.md`. These are backlog requirements, not implemented features; the B2 host/guest visitor-state slice and its real-client verification remain ahead in the current dependency order. No fixed global NPC-count quota is introduced.

## Expanded district completion and living-world behavior

[DISTRICT_COMPLETION_AND_WORLD_BEHAVIOR.md](DISTRICT_COMPLETION_AND_WORLD_BEHAVIOR.md) adds 24 district quality/operations checks and 16 overall consistency/behavior checks at the owner's request. Follow existing A–F order, prototype shared contracts in B, design connected and operational master geography in C, apply all relevant DC/WB plus existing EXF/UX/IX/MG/DN/FC/NS/WC and other catalog checks with every substantial D/E/F district package. Prioritize functioning world state, meaningful physical actions and lifecycles, consistent NPC behavior and offscreen continuity, coherent service availability, repeat visits, fair economy, safe recovery, solo/co-op, and actual acceptance. No new compulsory survival meters or rigid quotas; examples are proposed implementation defaults. No gameplay changed.

## Implementation update — 3.15.29 contextual dialogue foundation

A reusable deterministic resolver now adapts three ordinary conversation lines for one profile-enabled Wildlands visitor using activity/state, daypart, region/setting and personality, while preserving each original line as fallback. This is a limited B3 slice, not completion of the owner directive: other NPCs and ambient, quest, social, NPC-to-NPC, scheduled and phone dialogue still need contextual coverage, and district populations remain unimplemented. Browser gameplay and two-client acceptance are open.


## Implementation update — 3.15.30 contextual ambient dialogue

The ambient repeated-snacking concern now uses the shared NPC dialogue resolver. It selects among authored daypart/personality variants only when the observation state, current region/setting and concerned mood match, retaining the original remark as fallback. This extends one ambient case across eligible visitors; broad ambient coverage, other channels and district population remain open.


## Implementation update — 3.15.31 contextual quest dialogue

Quest introductions, request-detail replies, progress check-ins and reminders now use the shared context resolver. It distinguishes the quest channel and available/active/ready phase, adapts authored framing to personality and daypart, and adds a short line about current activity and district. Objective instructions, choice labels, reward handling and quest progression remain unchanged; original text is the safe fallback. This is another B3 slice, not complete NPC dialogue coverage or district population.

## Implementation update — 3.15.32 contextual keeper presentations

The five existing keeper presentation fact panels now include a brief lead-in selected through the shared deterministic NPC dialogue resolver. It reflects keeper identity/role and personality, current show state, park daypart, district and setting; all existing animal fact text, attendance, rewards, choices and schedules are unchanged. The 16-suite smoke set and focused context checks pass. Actual browser/WebGL play, saved reload and two-client dialogue remain unverified. R135 remains partial and the district population/spawn contract R136 is still not started.

## Implementation update — 3.15.33 contextual keeper encounters

The five existing ambassador encounters now resolve the keeper’s hold offer and held-animal hand-back request through the shared NPC dialogue resolver. Authored variations reflect keeper identity/role and personality, encounter phase, current park daypart and district/setting. Original text remains the safe fallback; animal handling, R-key return, first-completion $3 and badge reward, saved completion IDs and encounter interactions are unchanged. All 17 repository smoke suites and targeted syntax/diff checks pass. WebGL play, save reload and two-client behavior remain unverified. R135 remains partial and R136 is not started.

## Implementation update — 3.15.34 future-ready NPC population registry

Added `npc-population.js`, a shared B3 registry for stable NPC identities, role capabilities, original home region, public-connected mobility, era access and optional weekly availability. Every existing person created by the park actor builder registers once and is checked against its current home district. When a later public region and route enter the shared world graph, existing compatible profiles become queryable there without changing their authored identity. Role-filtered planning and caller-supplied duplicate exclusion are supported; secret regions are denied unless explicitly authorized. This does not spawn new visible actors, add district geometry, implement travel, change saves or claim the completed LW-06/NS-05 population system. All 18 repository smoke suites and syntax/diff checks pass; browser/co-op acceptance remains open.

## B3 implementation update — 3.15.35 bounded NPC presence

The 3.15.34 population profile registry now has a companion presence lifecycle. Existing park-built NPCs are recorded at stable home spawn anchors based on their authored starting positions; anchor bounds, optional role filters, capacity and profile schedule/route/era/secret rules are checked. Reserve/arrive/release and atomic logical transfer are available, and revisioned snapshots reject stale, duplicate, over-capacity or unauthorized presence without partial mutation. This does not yet move a visible NPC across district geometry, save its current location, establish crowd density policy or synchronize presence through multiplayer. R136/LW-06/NS-05 remain partial. Next: connect route-following and host-owned presence to an actual cross-district actor test; continue R135 all-NPC/all-channel contextual dialogue.


## Owner-reported 3.15.35 startup regression and 3.15.36 repair candidate

The owner supplied a real browser screenshot showing `NPC spawn anchor must lie within its region bounds` during park-attraction construction. The existing arrival attendants and guests are authored in front of the Wildlands graph bounds (z=-41 through -4.4; the old region began at z=0). The 3.15.36 candidate extends the Wildlands graph region to z=-48, keeps all actors in their existing physical positions, and adds a bounds regression check. Do not claim verified until a deployed build starts in the owner’s browser.


## Owner follow-up — remaining Wildlands spawn boundary (December 11, 2026)

The 3.15.36 site still fails startup: the owner’s second screenshot identifies the ride attendant `npc.wildlands.1844.ellie.rye-ride-attendant` at `(17.8, 200.4)`, just beyond the Wildlands graph maximum z=196. The 3.15.37 correction sets an explicit graph-only maximum z=208 while retaining physical district bounds, actor placement and saves. It adds exact-point graph and bounded-presence regression checks. Do not claim the park starts until the owner’s WebGL-capable browser confirms it.


## Ratlaw 3.15.38 — ordinary dialogue context foundation

All current NPCs that use the existing conversation panel now receive a context-sensitive frame whenever an authored contextual variant does not match. Greetings, local advice, social replies and quest-related speech reflect the current park time, registered live region/setting, activity state and a stable personality. The original authored sentence remains exact, and specific contextual variants keep precedence. Newly built actors using the existing NPC factory inherit a stable personality; dialogue region lookup uses the shared graph so later registered districts can be recognized by physical bounds. This is not yet full LW-07/R135 coverage: ambient dialogue outside the existing snack observation, NPC-to-NPC conversation, phone, weather/event/memory and hidden-knowledge eligibility remain open. The 3.15.37 startup correction is still pending owner-browser confirmation because the cloud browser cannot create a WebGL context. Twenty repository smoke suites, syntax checks and diff checks pass; real in-world and two-client dialogue remain untested.


## Implementation checkpoint — DEVMENU 3.15.40 candidate

The candidate adds hidden buffered activation, an explicit memory-only session and guards against normal save/photo/network writes, forward-only precise calendar/event skips, a read-only view of existing NPC runtime data and same-scene follow camera. This does not yet implement full simulation speed/pause/step, a separate save namespace, backward-time restore, complete schedules or P1 diagnostics. All 22 repository smoke suites pass; live gameplay/startup and two-client behavior remain unverified. Next: implement whole-world simulation scaling and bounded stepping using actual actor movement and timers, then verify in browser with the normal save preserved.


## Implementation checkpoint — DEVMENU movement input (3.15.41 candidate)

Fixed the recognizer consuming the initial `D` key while checking for `DEVMENU`: the first key now goes straight through normal input and starts only a non-consuming prefix timer. Remaining sequence characters are buffered as before. A behavior-level regression assertion passes against the actual embedded capture handler. Browser gameplay input remains untested while WebGL initialization is unavailable.


## Implementation checkpoint — DEVMENU NPC follow controls (3.15.42 candidate)

Replaced the follow view’s invalid dependency on player movement bounds. The developer spectator now loads the followed NPC’s existing district visibility, masks then restores meshes that occlude the third-person camera, and restores the previous district visibility when exiting follow. Arrow keys cycle through live registered NPCs; `V` changes perspective, also available as an inspector button. The active target and controls appear onscreen, and no player movement or interaction is issued by follow. All 22 smoke suites pass; live camera quality remains untested because WebGL is unavailable. Next P0 console priority remains real whole-simulation speed/pause/step. Broader regular NPC lives and schedules remain required under PL-01–07; the currently limited route routines are not the completed design.


## Implementation checkpoint — DEVMENU simulation speed (3.15.43 candidate)

The offline developer session now includes pause, 0.25×, 0.5×, 1×, 2×, 5× and 10× rates plus a single 25 ms step while paused. Bounded substeps drive park time, player and loaded-district NPC movement, routines, event activity and supported local timers. Interface response, streams and network services stay on real time; multiplayer cannot enter the local test session. This remains a partial testing tool: offscreen NPC schedules are not simulated as full lives, co-op speed controls are absent, and legacy animation/timer behavior still needs an in-world audit. All 23 repository smoke suites and source checks pass; WebGL gameplay and two-client acceptance remain unverified. The 3.15.43 source repair is published and reaches graphics initialization; this browser cannot create WebGL. The reusable coarse offscreen route adapter is now implemented in 3.15.45; complete authored schedules, stats and live route/camera acceptance remain open.



## Release recovery — Ratlaw 3.15.44 rollback (December 11, 2026)

The 3.15.44 route-motion candidate failed in the live browser before park entry with `Unexpected identifier 'waiting'`. Investigation traced this to a truncated rewrite of the large inline `index.html`; the exact pre-change game blob has been restored. The routine-motion change and new entrance board are not in the recovered build. Recheck the restored 3.15.43 deployment, then continue development without reconstructing the full HTML from a truncated fetch response.


## Startup recovery — Ratlaw 3.15.43

The rollback blob itself still contained a literal truncation marker inside the inline module. The missing source span has now been recovered from the intact 3.15.42 ancestor while preserving the 3.15.43 DEVMENU code around it. Pages deployment succeeded and the live page reaches graphics initialization; the available browser cannot create a WebGL context. Continue DEVMENU P0 acceptance and follow-camera investigation with actual in-world testing still open.


## Offscreen NPC continuity — Ratlaw 3.15.45

Existing authored NPC routes and their linked routine selection/timers now continue in single-player while the player is in another built district. Offscreen movement advances on a bounded 0.25 simulated-second cadence; the NPC under DEVMENU follow advances at the regular simulation step. Player-escort quest actors are left in place until the player returns. Shared multiplayer disables this offscreen simulation to avoid unsynchronized guest state. This is route continuity only: it does not add a weekly schedule, cross-district route, sleep/meal/arrival/departure simulation, new actor preference, or full NPC life. Real gameplay, camera quality, save/reload and two-client behavior remain unverified.


## Weekly NPC schedule registry — Ratlaw 3.15.46 (partial)

A reusable `npc-schedule.js` contract now stores stable actor-linked weekly activity intent, validates weekday/time/duration and hard-commitment overlap, supports optional runnable-activity fallback assessment, and exposes bounded current/next/today/week inspection. The DEVMENU reads this registry against the park's absolute fictional minute. No current NPC schedule is registered, no actor is moved by this module, and no schedule execution, full living routine, cross-district travel, or co-op synchronization is claimed. Existing route/routine behavior and all requirements remain.


## Existing recurring performer schedules — Ratlaw 3.15.47 (partial)

The three already-authored Lantern Stage musicians now register the Saturday jazz and Sunday gospel-style brunch windows that already exist in the venue/event calendar. The DEVMENU resolves the schedule against the park clock and checks whether the referenced activity capability is runnable. Existing event logic remains responsible for performance timing/animation; the schedule registry is not an executor. No additional activities or schedule behavior have been invented. Every other NPC still needs appropriate authored weekly life data, and full schedule-driven behavior, cross-district travel, persistence and multiplayer authority remain open.


## NPC observation and schedule coverage audit — Ratlaw 3.15.48 (partial)

Following an NPC now treats that character's district as actively observed: the whole district group is shown, every NPC there updates at the normal local simulation cadence, and the district's ordinary performance animations can advance. Other districts retain bounded coarse updates, and the player avatar remains at the player's actual position. DEVMENU also audits the current actor roster using only registered schedules and explicit classifications; it reports missing schedules, unclassified actors and unverified rare-event lifecycles without inferring exceptions. All full-life, roster coverage, save/co-op and browser acceptance requirements remain open.


## Flexible schedule intent in recurring activity selection — 3.15.81

An active flexible schedule entry now adds a priority-scaled preference to the shared deterministic visitor activity planner. The planned activity still must be runnable and have a compatible local venue; other profile interests remain eligible and become the safe fallback when the scheduled category has no local opportunity. This applies through reusable schedule resolution and the existing routine adapter rather than actor-specific logic. Hard commitments retain their current behavior. Full daily-life coverage, broader role routines, persistent history and browser gameplay acceptance remain outstanding.


## Live schedule and opportunity revisions — 3.15.82

Waiting planner-backed visitors now reconsider when schedule/template data, runnable handlers or local activity targets change, without waiting for a new park hour. The activity-target registry exposes its revision; the runtime combines it with schedule and capability revisions in a stable planning-window key. When a routine activity ends, its reservation is completed and cleared before the next planning attempt, including across an intervening registry update. Actors already travelling/working finish their current activity first. Full lives, broad schedule coverage, persistence and browser acceptance remain open.


## Scheduled activity identity in routine history — 3.15.83

Non-profile routines now retain the active registry schedule activity in their bounded history and developer inspection. Concrete task names such as sweep/inspect remain distinct, so scheduled intent and visible routine action can be compared without inventing tasks. The schedule identity clears when its window is inactive or its schedule has been removed. This is observability and routine data integrity, not broader schedule coverage or full-life simulation.

## Hard-shift routine movement — 3.15.84

Generic non-profile staff routes now obey hard schedule windows in loaded and coarse offscreen movement. Groundskeepers retain their route and location while off shift, then continue when eligible again. An active work action finishes naturally, while flexible visitor routines are unaffected. The existing cached schedule/handler revision check handles shift boundaries and same-minute updates. This does not add schedules for uncovered roles or complete NPC lives.

## Schedule-selected generic routine targets — 3.15.85

Generic routine actors now prefer registered local targets matching their active schedule activity and keep their existing targets as fallback when no local match exists. Groundskeepers use work-labeled targets during their shared hard shift. This lets future schedule-backed tasks use the same adapter without per-NPC targeting code; broader role coverage and full lives remain open.

## Keeper care-round patrols — Ratlaw 3.15.86 (partial)

Keeper-role actors now inherit one shared daytime care-round activity. Static Keepers with enough clear points nearby receive a compact route in their own district; event-assigned presenters pause for the existing show, and animal-station handlers are excluded. The activity is reflected in dialogue context. This improves visible role life without claiming full care behavior, universal schedules, or a complete daily routine.

**Dec 24 — Owner clarification:** full Sims 4-style Dollhouse life simulation, not a miniature walk-around. [DOLLHOUSE_LIFE_SIMULATION.md](DOLLHOUSE_LIFE_SIMULATION.md) is binding. Existing physical world/character movement is only the foundation. No implementation/completion claim for expanded requirements.
