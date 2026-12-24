# Ratlaw Classic private rooms

## Reproduce the local browser test

Run from the Classic repository root with Node.js and npm. The browser test is opt-in. Its packages are development tools and are never loaded by the hosted game.

```sh
npm install --no-save --package-lock=false playwright@1.62.1 peer@1.0.2 stun@2.1.0 three@0.170.0
npx playwright install chromium
node tests/multiplayer-webrtc.mjs
```

Set `RATLAW_CHROMIUM` to an existing Chromium executable to use that browser. With no flags the script runs the harness and game. Use `--harness` or `--game` to run those individually. Run the focused `--phone` and `--garden` checks separately. The dependency-free regression suite runs with `node --test tests/*-smoke.mjs`.

## What the browser test covers

Two separate Chromium processes use fresh local storage. Playwright serves the checked-out HTML, modules, bundled PeerJS and pinned Three.js. PeerServer exchanges signaling messages over loopback. A local STUN responder returns each sender's address. The browsers negotiate native WebRTC and exchange game messages directly. No production code exposes the test controls, and no player profile, public room or external stream is needed.

1. The [room harness](multiplayer-room-harness.html) requires a hello, acknowledgement and confirmation. Each side must receive a pong. Leaving and starting a new host must work without refreshing the page or creating a game save.
2. Both clients render the first park frame, enter, skip the parking-lot sequence with Escape, interact at the admission counter with E, buy individual passes and pin different weekend shows.
3. Requiring a relay without supplying one forces a real join failure. The host must keep a free seat and the same room code. The guest must be able to cancel another attempt and immediately reconnect. An additional peer must receive a full-room response while the original pair can still chat.
4. Each game must report an open data channel, a connected peer connection, a remote avatar and a world revision. The guest cannot choose a shared wake-up time. Busy, decline, cancellation and loss of room service during a vote must leave the proposed skip uncommitted.
5. The guest attends a keeper talk while the host stays in another district. The host controls the presentation clock, and only the guest earns attendance.
6. After a one-hour stay the pair choose a wake-up for aquarium maintenance. The guest watches the diver while the host stays in another district. The test matches a live NPC reservation by ID, actor, venue and start/end minutes. While the aquarium activity is live, the host shifts the booking to a later start, then moves it to a reachable alternate venue. The guest receives the new window, venue and actor target. The guest disconnects and reconnects while that booking is active, restoring the same actor state, reservation ID, timing and venue. The host then expires bookings while the guest is away; the next reconnect must match the host’s current snapshot and cannot retain the old venue/time record.
7. A Friday night stay, a Saturday rollover and a wake-up for the host's pinned event exercise the host clock. The guest visits the Lantern Stage alone, disconnects during Saturday jazz, reconnects to the existing set and sees the musicians finish. The test checks that the stage enters its playing phase again for Sunday brunch. The guest journal must keep the Saturday title without prematurely listing Sunday.
8. After the weekend checks, the host advances the park through two virtual weeks using bounded production-sized clock steps. Six-hour snapshots are sent through the real data channel; the guest must receive all 56 revisions in order, and the recurring presentation state must match again seven days later.
9. After the host leaves, the guest can rest independently. Reload checks personal admission, ownership, wallets, reminders, separate clocks and both weekend journal entries.

The test supplies starting balances and places visitors at the counters, aquarium and stage. It checks walkable positions and the game's interaction targets at the counters and stage. Bounded clock and event steps shorten waits before midnight, show starts, show endings and the two-week drift trace. The test checks the diver’s visibility and musicians’ animation state directly. It skips subsequent 3D draws after the first frame to keep software rendering practical. Visual continuity, walking routes, audio playback, real-time performance, public-network NAT/TURN and separate-device behavior require separate checks.

The `--phone` walkthrough opens the launcher, enrolls an NPC through the real conversation path, persists a check-in and mute preference, and accepts a solo garden invitation. The fixture places the player and NPC and advances the clock to exercise arrival and completion. It also checks phone destinations, a saved reminder, the local phone prop and the camera-grid shortcut. The `--game` run opens the phone as the connected guest and verifies the shared room remains active.

## Shared garden walkthrough

Run `node tests/multiplayer-webrtc.mjs --garden`. A guest with a visitor contact proposes a plan. The host has no such contact. Check that one vote reserves nothing and that declining clears the offer. After both accept a fresh offer, compare three reservation IDs, actor state, meeting time, venue and route markers across the two browsers. The NPC must walk to its assigned place. Both players must walk to the bench with the ordinary W key and see the correct waiting and active times. Completion clears both routes and reservations and saves one relationship increase for the existing contact. Compare both players’ personal contacts, threads, check-ins and solo plans before and after. Then reverse the proposer, leave a booked visit and rejoin the room. No seats, votes or extra relationship gain should survive.

For repeatability the test disables external video frames, clears the selected visitor’s prior activity, places both players on a clear approach and aims their cameras. It runs the game clock, invitation checks and normal NPC movement in batches of 25 ms steps without editing the actor’s position. Player input runs at normal speed. After everyone arrives, the test advances to the start and end of the break. Use `--garden --realtime` to wait for the walk at 1×. Set `RATLAW_GARDEN_SCREENSHOT` to an output path prefix for the invitation and in-world arrival frames. A complete unstaged visit at normal speed and public-network play remain separate checks.

For a screenshot run the harness pauses both simulation clocks only while capturing the optional in-world frame, then waits for a fresh guest position before resuming. Software rendering in this environment previously stalled guest updates long enough to cancel a visit during capture. The ordinary walkthrough runs without this pause. For memory-constrained Linux testing we also ran Chromium through `RATLAW_CHROMIUM` with `--disable-gpu-compositing --disable-accelerated-2d-canvas --js-flags=--max-old-space-size=1024`. These options only affect the test browser.

## Public-network follow-up

Include a garden break in the two-device visit. Confirm each player sees the same time and venue, a decline leaves the room usable, both can follow the marked routes, and leaving cancels the booking for the remaining player. Keep personal messages and room codes out of test reports.

On two WebRTC-capable devices using separate networks and fresh test profiles, open the deployed harness and try a private room. Check both pongs and retry after leaving, then use **Copy test summary** on each client and paste both reports into the comparison panel. The comparison checks that one report is host and one guest, both attempts passed, both handshakes and data channels opened, and both clients observed an RTC state. The copied reports contain a coarse browser version, result, timing, handshake and ICE/RTC/signaling states while omitting room codes, peer IDs, addresses and raw error text. Then use Classic’s **Menu → Play together** on the two devices. Confirm both visitors can chat, agree on a stay at the Lantern Inn, reconnect and return to independent play. Save the two sanitized reports and comparison output alongside the outcome. The comparison’s network-claim line is intentionally explicit: browser evidence cannot establish that the devices used separate networks or that NAT/TURN succeeded. The local test cannot establish PeerJS Cloud availability, internet NAT traversal or TURN reachability.

### Local application-only garden visit

When native WebRTC/ICE is blocked in the test environment, `node tests/multiplayer-webrtc.mjs --garden-loopback --realtime` runs the existing physical garden visit through a local WebSocket test transport. Two test-only browser profiles walk using actual player controls and the NPC follows its own route at normal speed. The fixture advances the shared clock to the reserved start/end rather than imposing a long idle wait. It verifies independent votes and three real reservation seats, rejects a deliberately premature start packet, verifies normal in-window attendance and personal credit, then tests interruption, release and reconnect. No audio streams, internet signaling or WebRTC claims are part of this mode. The standard `--garden` native PeerJS path remains separate.
