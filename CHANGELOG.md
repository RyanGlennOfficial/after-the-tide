# Changelog — After the Tide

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
