# Ratlaw Classic private rooms

## Reproduce the local browser test

Run from the Classic repository root with Node.js and npm. The browser test is opt-in. Its packages are development tools and are never loaded by the hosted game.

```sh
npm install --no-save --package-lock=false playwright@1.62.1 peer@1.0.2 stun@2.1.0 three@0.170.0
npx playwright install chromium
node tests/multiplayer-webrtc.mjs
```

Set `RATLAW_CHROMIUM` to an existing Chromium executable to use that browser. Use `--harness` or `--game` for a focused run. The separate dependency-free regression suite runs with `node --test tests/*-smoke.mjs`.

## What the browser test covers

Two separate Chromium processes use fresh local storage. Playwright serves the checked-out HTML, modules, bundled PeerJS and pinned Three.js. PeerServer exchanges signaling messages over loopback. A local STUN responder returns each sender's address. The browsers negotiate native WebRTC and exchange game messages directly. No production code exposes the test controls, and no player profile, public room or external stream is needed.

1. The [room harness](multiplayer-room-harness.html) requires a hello, acknowledgement and confirmation. Each side must receive a pong. Leaving and starting a new host must work without refreshing the page or creating a game save.
2. Both clients render the first park frame, enter, skip the parking-lot sequence with Escape, interact at the admission counter with E, buy individual passes and pin different weekend shows.
3. Requiring a relay without supplying one forces a real join failure. The host must keep a free seat and the same room code. The guest must be able to cancel another attempt and immediately reconnect. An additional peer must receive a full-room response while the original pair can still chat.
4. Each game must report an open data channel, a connected peer connection, a remote avatar and a world revision. The guest cannot choose a shared wake-up time. Busy, decline, cancellation and loss of room service during a vote must leave the proposed skip uncommitted.
5. A one-hour stay, a Friday night stay, a Saturday rollover and a wake-up for the host's pinned event exercise the host clock. The guest goes to the Lantern Stage while the host stays at the inn. The Saturday set must advance for the pair, and only the guest earns attendance. The Sunday brunch reminder stays with the guest.
6. After the host leaves, the guest can rest independently. Reload checks personal admission, ownership, wallets, reminders and separate clocks.

The test supplies starting balances, places the visitors at the counters and stage, and advances the final minutes before midnight and the concert in bounded clock steps. It checks walkable positions and the game's own interaction target. It skips subsequent 3D draws after the first frame to keep software rendering practical. This leaves visual continuity, walking routes, audio, real-time performance and long-run drift for separate checks.

## Public-network follow-up

On two WebRTC-capable devices using separate networks and fresh test profiles, open the deployed harness and try a private room. Check both pongs and retry after leaving. Then use Classic’s **Menu → Play together** on the two devices. Confirm both visitors can chat, agree on a stay at the Lantern Inn, reconnect and return to independent play. Record browser versions, transport states and outcome. Omit room codes and addresses. The local test cannot establish PeerJS Cloud availability, internet NAT traversal or TURN reachability.
