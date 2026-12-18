## Ratlaw 3.16.15 · Independent world runtime · December 18, 2026

The active map is rebuilt from a new region-based world runtime in [master-world.js](master-world.js), using the 13 districts, 56 regions, 107 local stops, route network and gates in [geography.js](geography.js). It does not render the former five district shells or use their offsets to place the map. Play starts in the neutral Visitor Exchange and follows a new promenade toward the sanctuary and central lake. Legacy gameplay groups are dormant while their features are rebuilt for the new geography. Keep Classic preserved for the future in-game time-machine destination. The local memory-only `DEVMENU.` session opens every non-secret expansion route. Continue feature work against [the roadmap](DEVELOPMENT_ROADMAP.md).

**Historical proposal only. The following Willow Lake text no longer governs development.**

# Ratlaw 4 · Willow Lake production plan

[Play the preview](https://ryanglennofficial.github.io/after-the-tide/) · [Classic 3.16](https://ryanglennofficial.github.io/after-the-tide/classic-3.16/) · [Search development history](https://ryanglennofficial.github.io/after-the-tide/development/)

## What changed on December 17, 2026

The new default is a playable first district prototype, built from a blank scene. The new brief changes the layout, art direction and runtime. Earlier feature requirements remain open until their new implementations pass acceptance. Keep the zoo at the center of the visit, with enough activities for two people to spend an evening together. Every shared activity also needs a satisfying solo route.

The archive at [classic-3.16](classic-3.16) is the exact tree of [21d5afc](https://github.com/RyanGlennOfficial/after-the-tide/commit/21d5afc139e8f2f182f15cd38213cce2425ce4c6). Keep it untouched. It remains the way to access the full older park, inventory, photos, quests and prior saves. The new entry reads previous admission to waive repeat orientation. Its saves use ratlaw-willow-1 and a second local guest slot. Inventory and currency do not transfer. Keep main as the release branch. Rollback can restore the original index from that commit without erasing either save.

## How to find a commitment

* [Ledger](development/ledger.json) maps all 2,470 O and 2,147 C lines to their exact line in the archived GAME_DESIGN.md. Fields are source ID, line number, suggested review phase and original section. 4,615 normalized text matches. C-1141 and C-1171 point to revised WC-01 wording at lines 4897 and 4927. Keep optional advanced instruction and compulsory first orientation.
* [Search](https://ryanglennofficial.github.io/after-the-tide/development/) includes all 30 archived Markdown documents and all 568 commit subjects through 3.16.0. It uses [baseline](development/baseline.json) and a gzip snapshot of the corresponding lines. The snapshot stays fixed so earlier references keep working. New evidence belongs in the live tracker. Search includes confidential story spoilers and should stay outside the visitor map.
* Phase suggestions use section keywords. B3 is the default review queue. Source lines include repeated requests, examples and catalogs. Every line starts unreconciled for 4.x except explicitly revised wording. Split compound lines into children before closure. A link to an old implementation is evidence for Classic only. Keep IDs even when several map to one feature.
* [Region connections](development/regions.json) preserve all 56 WS records with source scope, proposed parent and vertical layer. These are planning links. Keep hidden transport and unreleased stops out of visitor navigation. Only active sites in wild/park.js populate the in-game map.

## Production order

The following queue takes precedence over older list order. The original [A–F gates](DEVELOPMENT_ROADMAP.md) still apply. Prototype individual later activities in the current loop while shared systems mature.

| Order | Work and dependencies | Exit check |
| --- | --- | --- |
| A · next | Profile startup on Safari, Chrome, integrated GPUs and phones. Add adaptive resolution, geometry LOD, keyboard and touch remapping, reduced motion, captions, context recovery and save export. Recheck every older letter, feed and entrance failure. | Measure frame times and peak memory across the loop. Cold start, reload, exit and restore both save generations. Complete orientation without a pointer. |
| B1 | Stabilize region, era, level, entrance, path and interaction IDs. Port the tested Classic ownership, reservation, action and migration contracts. Add asset manifests, rig sockets, streaming cells, camera sweeps and accessible route validation. Expand DEV-01–08 diagnostics and rollback. | Spawn two owners with the same display name. Migrate copies, retain collectibles and verify operator actions leave production saves unchanged. |
| B2 | Host-authoritative calendar, rest consent, weather, schedules, events, occupancy and activity state. Test both LAN and internet rooms with late joins and interrupted connections. | Both devices see the same animals, performers, seats and events. Independent photos, quest rewards and inventory survive reconnect. No forced online dependency. |
| B3.1 | Rebuild living NPCs with biographies, preferences, work and off-duty schedules, needs, conversations, possessions, worn gifts, homes, memories, recurring relationships, group outings and alternatives when a venue is unavailable. | Follow a visitor from parking through a day, a missed booking and a departure. Revisit a named employee on and off shift. |
| B3.2 | Implement the phone, contacts, camera, printable albums, map, itinerary, messages, save-aware calendar and help. Restore real gallery storage, labs, booths, photo contracts, pennies, stamps, equipment, gifts, food and commerce. | Complete a unique paid assignment twice without repeat income. Test souvenir ownership, store purchase, display, export and reload. |
| B3.3 | Shared date invitations, honest solo equivalents, cooperative and competitive games, ride seats, go-kart driving and timing, live bands, rotating shows, participation, restaurants, hotel check-in and customizable rooms. | Complete an evening from admission through dinner, a race, a concert, rest and departure. Validate alternate routes for a missed show. |
| C | Expand central freshwater Willow Lake around Willow Cove. Reserve west habitat trails, north ridge and transit, east recreation and a distinct coast via river and canals. Connect loops, elevations, public lodging, service access and hidden layers. | Prove travel out and back from every open entrance, including someone arriving alone or returning after a world update. |
| D | Finish Wildlands and the farm first, then Great Aviary, World Ocean, Hidden Kingdom and Celestial Observatory. Restore each exhibit, educational installation, quest and staffed service in its proper place. | Individually check 68 wildlife records, museum objects, nine sky views and spacecraft references against the registers. Validate camera origin, signage, species, behavior and fallback independently. |
| E | Ship one complete region at a time using the expansion queue below. | Apply FX-01–06, EXF-01–42, IX-01–20 and relevant DC, WB, FC, MG, UX, CE and WS gates. Include NPC use, progressive discovery, a date activity, accessibility, costs, performance and both player modes. |
| F | Continue tenfold growth across the catalogs. Extend prior areas with new authored encounters, rooms, expeditions, conservation stories, art, performances, seasonal events and secrets. | Count distinct playable content only. Revisit older places, maintain real sources and retest routes every release. |

## Expansion queue and constraints

1. MW-01 and WS-001–003. Connect island ferries, sailing, fishing, swimming, lake research and floating concerts to the freshwater loop. Keep a safe dock on each island.
2. MW-02 and MW-09. Build the coast, beach town, harbor, aquarium annex and offshore archipelago. A research submarine needs controls, crew, navigation, multiple missions, recovery and return. Distinguish simulation from a real underwater camera.
3. MW-03. Combine sanctuary adoption with distinct persistent companion animals, care, temperament, homes, transit limits and pet outings. Keep symbolic adoption separate. Start with animals connected to the rebuilt farm.
4. MW-05–07. Develop the Grand Hotel campus, motor village, music village, Ratlaw HQ, railway, operable Skytower and airport in dependency order. Include flights, vertical travel and public services with actual staff, tickets and routes.
5. MW-04, TM-01–06 and FX-01. Preserve Yesterday City, buried history, rare physical time machines, the playable original v13 map and era variants. Give both people a safe independent return anchor and require consent to travel together. Keep secrets invisible until discovered.
6. UX-01–08, IX and expedition registers. Connect personalized rooms and phone progress to in-park VR, remote research, spaceport, orbital station, Moon and Mars. Keep the VR attraction accessible from ordinary devices.
7. Across every district, layer varied mysteries, hidden letters, Nightglass investigations, romance, private discoveries, recurring concerts and holiday events. Jewish holiday content follows real calendar rules independently of simulation speed. Keep fictional events separate from religious observances.

## Art and gameplay acceptance

The current preview uses procedural articulated animals, textured ground, layered foliage, real-time reflections, local lighting and original synthesized music. People, animal anatomy, movement, foliage and buildings still need production art passes. First replace the reference giraffe with a professionally sculpted and skinned model, individual coat maps, eyes, facial movement, natural hoof placement, feeding contact and distance variants. Review beside its keeper at eye level, through the camera and across the lake at dawn, midday and night. Use the same quality bar for zebras, then the farm residents Maple, Biscuit, Clover, Marshmallow, Pip and Hazel. Give each habitat a credible backstage area, enrichment, shelter, sightlines and keeper access before broadening the roster.

Current evidence is limited to a browser preview. The 4.x source archive exposes 77 configured records, including external and research links. There are two physically modeled species. Stream availability, authenticity at playback time, regional restrictions and embedding permissions require ongoing review. Never present an unavailable camera as live.

## Reproduction

Serve the repository over HTTP. Run each tests/*.mjs with Node. The older startup and identity fixtures now target the archived page. The Willow suite checks the entry, time, access, award and source contracts, all archived note contents and region reachability in the proposed graph.

1. Enter, walk to Clara and use E. Open the map, mark the terrace and walk right of the desk. Confirm the gate opens and the lake is reachable. Repeat after reload.
2. Frame Acacia and a zebra on the western rail with K, then Space. Two giraffe shots yield three tokens total. After a zebra and the return to Clara, the balance is 16. Check the latest six photos in J.
3. Strike the press at center, buy the field lens, pilot a boat through six rings, complete a Skywheel turn, rest until Saturday evening and inspect a telescope source. On-demand playback requires an external broadcaster.
4. In two tabs, host and join using Same browser. Confirm separate slots, both avatars, shared time and the guest feeding request. Remote-device rooms, simultaneous rides and network recovery remain open.
5. In solo play type DEVMENU, follow a guest, use F2, then discard the test. Compare the saved journal with the pre-test checkpoint. Confirm movement on D after leaving.
