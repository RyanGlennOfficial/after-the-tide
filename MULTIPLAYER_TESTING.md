# Ratlaw Classic private rooms

## Reproduce the local browser test

Run from the Classic repository root with Node.js and npm. The browser test is opt-in. Its packages are development tools and are never loaded by the hosted game.

```sh
npm install --no-save --package-lock=false playwright@1.62.1 peer@1.0.2 stun@2.1.0 three@0.170.0
npx playwright install chromium
node tests/multiplayer-webrtc.mjs
```

Set `RATLAW_CHROMIUM` to an existing Chromium executable to use that browser. Use `--harness`, `--game` or `--phone` for a focused run. The separate dependency-free regression suite runs with `node --test tests/*-smoke.mjs`.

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

The `--phone` walkthrough opens the launcher, verifies the empty personal Contacts and Messages states, enrolls an NPC through the real conversation path, persists the authored welcome message, a pending check-in and mute preference, then opens the eight existing destinations. It returns to the phone, saves an ordinary personal schedule reminder, checks the local held prop in first and third person, and checks that X still toggles the camera grid. It renders the phone views explicitly while the rest of the test suppresses repeated 3D draws. The `--game` run also opens the phone as the connected guest and verifies the shared room remains active; it does not expose personal contacts, messages or replies to the partner. The 3.16.43 walkthrough and two-client run are not yet verified because a local Chromium executable is unavailable.

## Public-network follow-up

On two WebRTC-capable devices using separate networks and fresh test profiles, open the deployed harness and try a private room. Check both pongs and retry after leaving, then use **Copy test summary** on each client and paste both reports into the comparison panel. The comparison checks that one report is host and one guest, both attempts passed, both handshakes and data channels opened, and both clients observed an RTC state. The copied reports contain a coarse browser version, result, timing, handshake and ICE/RTC/signaling states while omitting room codes, peer IDs, addresses and raw error text. Then use Classic’s **Menu → Play together** on the two devices. Confirm both visitors can chat, agree on a stay at the Lantern Inn, reconnect and return to independent play. Save the two sanitized reports and comparison output alongside the outcome. The comparison’s network-claim line is intentionally explicit: browser evidence cannot establish that the devices used separate networks or that NAT/TURN succeeded. The local test cannot establish PeerJS Cloud availability, internet NAT traversal or TURN reachability.
