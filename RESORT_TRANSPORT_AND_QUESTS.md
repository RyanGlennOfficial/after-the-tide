# Ratlaw — Resort Scale, Transportation, Departure & Quest Expansion

Owner direction, December 10, 2026 (local date). Read with GAME_DESIGN.md, CURRENT_OWNER_PRIORITIES.md, DEVELOPMENT_TRACKER.md, LIVING_WORLD_EXPANSION.md, TIME_AND_WEEKLY_CALENDAR.md, GRAND_HOTEL_AND_LIVING_CALENDAR.md, NPC_PERSISTENT_LIVES.md, NPC_SOCIAL_SIMULATION.md, DISCOVERY_SYSTEM.md, SECRET_CATALOG.md and NIGHTGLASS_AND_SEASONAL_REGISTER.md. This is a planned expansion, not gameplay implementation. Preserve all existing content and historical requirements; exact names, routes, quantities, quest details and additional vehicle types are proposals for refinement.

## Mandatory owner requirements (RX-01–06)
- RX-01 Own-car exit ends visit: on interacting with player's own parked car, confirm intentional departure, save, animate getting in and driving out of park, then quit the active game. Browser-safe return to main menu/title screen rather than attempting to forcibly close a user-opened tab; optional explicit close where supported. Preserve progress and provide resume/re-entry. In co-op, one can leave without forcing the other out; optional mutually agreed shared ride/departure. Never make ordinary NPC cars or other transportation unexpectedly quit the game.
- RX-02 Comprehensive park transportation, both player-controlled and autonomous/scheduled passenger modes (tram specifically required). Transportation is actual physical gameplay and useful geographic connections, with NPC usage, shared item/vehicle compatibility, schedules, stops, accessible paths and safe boarding/exit. Preserve current rides, swan boats, arrival forecourt and parking, and integrate existing return trail/connected cross-district links.
- RX-03 Substantially expand quests of all kinds, not just repetitive collection or escort. Use reusable extensible quest system with varied mechanics, scopes, contextual NPC and time availability, meaningful outcomes, story arcs, optional challenges, solo/co-op, and persistent progress. Hundreds over time; initial QX-001–100 concepts below supplement existing quest and secret registers. Individual concepts proposed.
- RX-04 Continue increasing scope and scale of map and future expansion capability: a branching interconnected resort with multiple entrances/exits per district, horizontal/vertical exploration, surface/underground/raised/water and interior spaces, practical transit network, room for new districts and routes. Zoo is primary anchor; never shrink or displace habitats or remove earlier features. Build populated meaningful geography, not empty sprawl.
- RX-05 All new attractions/districts/vehicles/quests integrate NPC schedules/roles, day/week calendar, secrets, player/NPC item parity, inventory, rewards, save and shared-room authority; no forced co-op, no unapproved paid service.
- RX-06 Preserve requirements and old builds with merge-safe documentation and regression checks. Before publishing, fetch latest main for all affected docs, compare stable requirement IDs/headings and linked registers against pre-update and current remote, merge additions rather than overwrite from stale snapshots. Preserve historical versions and existing implemented features. If conflict, stop and re-read/reconcile. No claiming actual gameplay from this catalog.

## Existing foundation (source audit)
index.html currently has buildArrival(), parkingCar(), beginArrival(), arrivalTick(), finishArrival(), admission pass, physical forecourt, return trail, district links and actual boat/Ferris wheel ride logic; reuse rather than replace. Current saveLife() uses legacy localStorage identifier; preserve compatibility and existing quests/relationships/rewards. Current quest functions include jobTitle/buildSocialQuests/serialQuests/restoreQuests/questReady/questHint/startQuest/finishQuest/questTick and 3 pinned requests; preserve prior quest IDs and quiet UI. No verified car departure feature or broad transit system inferred from these functions.

## Exit cinematic and return
Flow: own vehicle interaction -> confirmation (save and leave / cancel) -> safely finish/cancel any pending ride, item transaction, camera, held animal or other modal -> save and confirm success -> animated entry, camera follows vehicle out of parking bay onto road and beyond park -> fade -> optional visit recap -> title screen. If saving fails, notify and allow retry or explicit exit without save; no silent loss. Offer reduced-motion/skip after save. Save checkpoint on exit with day/week, location policy, room/booking, quests, relationships, photos (existing storage), admission, inventory and one-time reward ledger. On next visit use existing arrival cinematic or resume safe checkpoint per player choice; avoid duplicate charges, duplicated vehicle or reward. Host departure in multiplayer must safely hand over authority or clearly end shared session only if unavoidable while preserving partner's independent save and solo continuation; guest exit must not end host game. Explicit mutually accepted shared departure. No forced close of a normal browser tab.

## Transportation catalog (proposed)
| ID | Mode | Control | Use |
|---|---|---|---|
| TR-01 | Park tram | Scheduled passenger | High-frequency central spine plus looping routes, physical stops |
| TR-02 | Scenic railway | Scheduled passenger | Outer perimeter, multiple stations, day/night views |
| TR-03 | Monorail | Automated | Elevated cross-district express |
| TR-04 | Cable car / gondola | Automated | Aerial links across valley/lake, scenery |
| TR-05 | River ferry | Scheduled passenger | Cross-water shortcut and scenic route |
| TR-06 | Hotel shuttle | Scheduled passenger | Parking-hotel-zoo connection, luggage |
| TR-07 | Double-decker bus | Scheduled passenger | Guided sightseeing route |
| TR-08 | Underground railway | Scheduled passenger | Public subterranean routes and optional separately hidden spur |
| TR-09 | Funicular | Automated | Hillside vertical transit |
| TR-10 | Observation elevators | Automated | Hotel, observatory, elevated plazas, accessible alternate |
| TR-11 | Safari vehicle | Guided passenger | Safe modeled wildlife tour, no habitat intrusion |
| TR-12 | Bicycle | Player/NPC control | Park bike paths, rental and return |
| TR-13 | Tandem bicycle | Shared control/solo alternate | Date activity, consent-based boarding |
| TR-14 | Golf cart | Player/NPC control | Designated resort roads, low-speed |
| TR-15 | Pedal boat | Player/NPC control | Preserve and expand existing swan boats |
| TR-16 | Kayak | Player/NPC control | Marked safe water routes |
| TR-17 | Canoe | Solo/co-op control | Shared lake/river activity |
| TR-18 | Go-kart | Player/NPC control | Dedicated race circuit, no pedestrian traffic |
| TR-19 | Electric scooter | Player/NPC control | Designated paths, safe limits |
| TR-20 | Horseback ride | Guided/player control as appropriate | Simulated supervised route, welfare-sensitive design |
| TR-21 | Pedal rail cart | Player/co-op control | Dedicated fictional recreational track |
| TR-22 | Small sailing boat | Player/NPC control | Safe lake course, accessible controls |
| TR-23 | Remote-control boat | Player/NPC control | Recreational model pond, not transit |
| TR-24 | Personal arrival car | Cinematic / designated parking | Entry and end-of-visit sequence; distinguish from rentals |
| TR-25 | Park maintenance vehicle | NPC / authorized player activity | Staff operations on service routes, no public shortcut requirement |

Transit registry: stable mode, vehicle, route, stop and trip IDs; polyline/spline plus elevation, route topology, stop dwell, schedule, capacity, seat ownership, travel times, vehicle physics/animations, controls and camera, operating windows, weather, collision/pedestrian safety, fares (virtual and optional, no mandatory real purchase), accessibility, NPC reservation/boarding/exit, solo/co-op. Scheduled vehicles actually move even without player boarding; wait at stop, signal destination, board, sit/stand safely, ride with view, choose next stop, disembark; emergency return/cancel safe. Player vehicles have mount, controls, brake, parking/docking, collision bounds, safe recovery, rental state, passenger consent and NPC driving. Respect ride closure, finish route safely, never strand or trap players. Shared room authority for vehicle state, occupants and trips, independent payment/inventory; safe reconnect. Public timetable and route map, secret routes hidden until discovery. Avoid duplicate fares/rewards and arbitrary teleports. Ordinary cars in parking remain non-quit NPC vehicles; use own-car interaction only.

## Geography: proposed expandable resort districts and vertical strata
Build a connected graph of districts and interior portals rather than a single corridor. Existing Wildlands, Great Aviary, World Ocean, Hidden Kingdom, Observatory and Willow Lake remain anchors. Each new district has at least two planned public connections where feasible, a transit node or access path, a service path as appropriate, a distinctive landmark, public rest/food/activities, meaningful NPC schedules and optional secrets. Reserve boundary expansion sockets with geometry/height/path interfaces; maintain pedestrian accessibility and sightlines. No need to implement everything in one build.

| ID | District / expansion | Signature experiences |
|---|---|---|
| GX-01 | Grand entrance & transport exchange | Arrival road, parking, tram/bus stops, admission, visitor services, bulletin board, departure |
| GX-02 | Wildlands extensions | Existing zoo anchor; overlooks, elevated canopy, conservation center |
| GX-03 | Aviary and botanical conservatory | Existing aviary, greenhouse, treehouses, garden paths |
| GX-04 | Ocean waterfront | Existing aquarium, public underwater tunnels, marine science, pier |
| GX-05 | Hidden Kingdom extensions | Existing nocturnal/reptile exhibits, public caves, safe low-light routes |
| GX-06 | Celestial Observatory hill | Existing observatory, rooftop astronomy, funicular, scenic walkway |
| GX-07 | Willow Lake & riverfront | Existing lake, boat rentals, ferry, islands, fishing simulation |
| GX-08 | Lantern Grand Hotel quarter | 50 proposed rooms, ballroom, rooftop, restaurants, transport node |
| GX-09 | Retro Row | Diner, drive-in, roller rink, jukebox, bowling, vintage arcade |
| GX-10 | Carnival boardwalk | Wheel, coasters, carousel, midway games, lights, live shows |
| GX-11 | Motorsport park | Go-karts, model garage, time trials, spectator seating |
| GX-12 | Music village | Listening rooms, instrument shop, studios, record store, performance plazas |
| GX-13 | Curiosity village | Magic, antique shops, tiny museums, puzzle theater |
| GX-14 | Artisans' market | Pottery, painting, jewelry, crafts, rotating vendors |
| GX-15 | Adventure woods | Trails, treehouses, safe zip lines, campsites, night walks |
| GX-16 | Glass gardens | Botanical greenhouses, butterfly garden, hedge maze, picnic areas |
| GX-17 | Museum campus | Natural history, park archives, science exhibits, rotating galleries |
| GX-18 | Water adventure park | Gentle water rides, paddling, scenic river, safe virtual water play |
| GX-19 | Sports and recreation green | Mini golf, lawn games, chess, courts, tournaments |
| GX-20 | Hillside village | Shops, cafes, stepped plazas, public terraces, accessible ramps/funicular |
| GX-21 | Rooftop district | Connected terraces, skyline garden, rooftop cinema and music |
| GX-22 | Underground public concourse | Transit, museum extensions, safe tunnels, sheltered routes |
| GX-23 | Forgotten Park | Concealed retired infrastructure and optional secret lore, no map spoilers |
| GX-24 | Seasonal garden and event commons | Jewish holiday-themed programming only, neutral nature/market activities year-round |
| GX-25 | Future expansion reserve | Planned connection sockets for new areas, not empty playable wasteland |

Vertical layers: below-ground public concourse and caves; ground-level zoo/streets/lake; mezzanine aquarium walkways and hotel floors; canopy bridges and elevated rails; rooftops/observation decks; aerial scenic transit. Underwater viewpoints are safe enclosed passages/fictional simulation, not uncontrolled real diving. Interweave routes via bridges, stairs, ramps, lifts, tunnels, ferries, rail and aerial links; no mandatory backtracking or linear gate. Include accessible route alternatives, navigation and physical maps with floor selection and transit layers, clear public wayfinding, secret floors/paths excluded until discovered. Existing geographical coordinates need migration adapter: stable anchors/district IDs and transform rather than brittle global positions. Preserve saves, props, collision bounds, spawn, camera, hidden letter anchors and real streams. Use chunked streaming, culling, local/high-fidelity NPC simulation, offscreen coarse state, resource budgets; test on ordinary desktop browsers, no assumption every district loaded simultaneously.

## Quest framework
Quest definition: stable quest ID/version, giver or world trigger, personal/shared scope, prerequisites (time/day, role, discoveries, relationship, items), ordered/branching objective graph, actual progress event predicates, target/venue availability, dialogue outcomes, optional paths, fail/retry/abandon/return, ownership, rewards/ledger, spoiler visibility, dependencies, accessibility and acceptance evidence. Objective primitives include find/inspect, deliver, interview, escort, observe, photograph, collect, craft, solve, perform, race, compete, cooperate, schedule/attend, return, trade, restore/repair simulated props, choose/dialogue, multi-step evidence, transport and relationship. Support incidental microquests, repeatable activities with limited rewards, character arcs, multi-visit chains, daily/weekly requests, rare quests, major mysteries, co-op and solo alternatives. Do not advertise reward in initial dialogue where older owner requirement says not to; no forced gameplay or quest timers punishing relaxing dates. Giver departures preserve progress and alternate contact/next window. Journal retains active/completed/abandoned history, up to existing three pinned unless owner changes; no secret global total. Individual and shared milestones separate; avoid duplicate completion/rewards, retroactive accidental completion unless intended. NPCs act on plans and quest outcomes, no quest giver clones. Validate reachability, prerequisites/cycles, scheduling, reward and actual progress.

## Initial 100 additional quest concepts (QX-001–100)
All planned concepts, not implemented. Cross-link overlapping previous quests and secrets rather than deleting or double counting. Specify exact rewards, dialogue, location, schedule and status per entry before implementation; no default cash farming. Original/authorized assets, animal welfare and educational review where applicable, Jewish-only holiday policy, safe solo/co-op alternatives.

### Wildlife and conservation

| ID | Quest | Objective |
|---|---|---|
| QX-001 | Keeper's checklist | Help a keeper match replica care tools to the day's duties |
| QX-002 | Morning bird count | Join a guided virtual observation walk and log three bird silhouettes |
| QX-003 | Elephant enrichment | Assemble a safe virtual enrichment demonstration with a keeper |
| QX-004 | Giraffe browse sketch | Draw or photograph modeled browsing behavior |
| QX-005 | Panda habitat puzzle | Arrange a replica bamboo habitat model |
| QX-006 | Wolf tracks | Identify illustrated tracks on a guided dusk walk |
| QX-007 | Reef restoration | Place model corals into a virtual restoration exhibit |
| QX-008 | Otter observation | Record simulated behavior without disturbing animals |
| QX-009 | Bat ecology | Compare silhouettes on a guided nocturnal route |
| QX-010 | Conservation corridor | Connect habitat tiles to make a viable model corridor |

### Mystery and investigation

| ID | Quest | Objective |
|---|---|---|
| QX-011 | The missing guestbook | Interview hotel staff and reconstruct where a fictional guestbook went |
| QX-012 | A broadcast after midnight | Tune an original fictional signal and compare fragments |
| QX-013 | The wrong room number | Compare hotel records and an anomalous key tag |
| QX-014 | The misplaced painting | Investigate a harmless gallery mix-up through witness interviews |
| QX-015 | Two identical tickets | Establish a fictional timeline from dated artifacts |
| QX-016 | The forgotten station | Find evidence of a retired railway route |
| QX-017 | An impossible shadow | Use a flashlight and safe optical models to investigate |
| QX-018 | The photographer's negative | Compare simulated photographs with an archive |
| QX-019 | The silent witness | Follow a fictional mechanical mascot's movement to a clue |
| QX-020 | The Nightglass connection | Link several existing case leads without prematurely exposing secrets |

### Social and friendship

| ID | Quest | Objective |
|---|---|---|
| QX-021 | A table for three | Help two visitors find a mutually available lunch spot |
| QX-022 | The reunion | Introduce two recurring NPCs who remember a prior meeting |
| QX-023 | A friendly rivalry | Mediate a playful mini-golf competition |
| QX-024 | The anxious first visit | Accompany an NPC on a short accessible park tour |
| QX-025 | A musician's day off | Invite a performer to a recreational activity between commitments |
| QX-026 | The collector's exchange | Arrange a fair NPC souvenir exchange |
| QX-027 | A forgotten birthday | Help an NPC prepare a year-round personal surprise, not a holiday event |
| QX-028 | The lost conversation | Reconnect two NPCs after a misunderstood harmless remark |
| QX-029 | The quiet visitor | Join an optional bench conversation or respect their wish for solitude |
| QX-030 | The returning friend | Plan a future public meeting with a recurring character |

### Music and entertainment

| ID | Quest | Objective |
|---|---|---|
| QX-031 | Soundcheck | Help place virtual microphone and instrument props on marked stage positions |
| QX-032 | The missing guitar pick | Locate a musician's spare pick and return it |
| QX-033 | A harmony for two | Play an original rhythm or harmony sequence with solo alternate |
| QX-034 | The songwriter's notebook | Arrange original lyric fragments into an optional verse |
| QX-035 | The guest band | Escort arriving performers from parking to hotel or stage |
| QX-036 | The setlist puzzle | Reconstruct a fictional performance setlist from clues |
| QX-037 | The empty dance floor | Join a dance lesson and invite NPCs who accept |
| QX-038 | The encore request | Ask an available performer for an original encore |
| QX-039 | A traveling magician | Assist with harmless theater prop setup |
| QX-040 | The late-night recording | Capture an authorized original fictional audio souvenir |

### Sports and competitive play

| ID | Quest | Objective |
|---|---|---|
| QX-041 | Kart circuit passport | Complete distinct safe kart time trials |
| QX-042 | Bowling doubles | Play with partner or NPC substitute |
| QX-043 | Mini-golf challenge | Complete varied holes with accessible alternate |
| QX-044 | The arcade rematch | Compete against a recurring NPC in an original cabinet game |
| QX-045 | Tandem trail | Ride a shared route or solo version |
| QX-046 | Skee-ball sampler | Complete different target challenges without repetitive cash |
| QX-047 | The chess regular | Solve a rotating chess puzzle or friendly match |
| QX-048 | Table tennis afternoon | Play a timed match with an NPC or partner |
| QX-049 | The lake race | Navigate a safe virtual marked boat course |
| QX-050 | The park cup | Participate in several different games across a week |

### Exploration and transportation

| ID | Quest | Objective |
|---|---|---|
| QX-051 | The tram circuit | Ride multiple public tram routes and collect route impressions |
| QX-052 | A railway history tour | Visit stations and match archival plaques |
| QX-053 | The rooftop route | Locate public elevated links and photograph a view |
| QX-054 | The lost delivery | Carry a fictional package to a reachable authorized counter |
| QX-055 | The bridge survey | Inspect public crossing markers with an NPC engineer |
| QX-056 | The garden maze | Find distinct landmarks without relying on hidden spoilers |
| QX-057 | The lake crossing | Use a ferry and return by another public mode |
| QX-058 | The cable car panorama | Take a scenic photograph from an eligible cabin |
| QX-059 | A route for everyone | Discover an accessible alternative to a steep path |
| QX-060 | The forgotten junction | Use clues to find a concealed fictional transit spur |

### Hotel and hospitality

| ID | Quest | Objective |
|---|---|---|
| QX-061 | The guest's luggage | Help the bellhop identify tagged fictional luggage |
| QX-062 | A breakfast order | Prepare a virtual meal with the chef |
| QX-063 | The room service mix-up | Match orders to authorized destinations without entering private rooms |
| QX-064 | A balcony bouquet | Create a floral arrangement for an assigned room |
| QX-065 | The pianist's request | Help select an authorized original lounge piece |
| QX-066 | The lost room key | Return a fictional key tag to the front desk |
| QX-067 | The concierge's challenge | Plan a short public itinerary with enough travel time |
| QX-068 | A hotel history walk | Identify old photographs in public hallways |
| QX-069 | The late arrival | Guide a visiting guest from the forecourt to reception |
| QX-070 | The ballroom rehearsal | Assist with a dance or stage rehearsal |

### Art, food and collecting

| ID | Quest | Objective |
|---|---|---|
| QX-071 | The ceramic pattern | Paint a distinct pottery design |
| QX-072 | The botanical print | Match decorative leaf shapes at a workshop |
| QX-073 | A souvenir for a friend | Craft or choose a gift with consent |
| QX-074 | The recipe card | Recreate a fictional diner dish in a simple minigame |
| QX-075 | The portrait sitting | Create an original avatar portrait with optional NPC subject |
| QX-076 | The stamp trail | Find designated public stamp stations |
| QX-077 | The record collector | Compare original album artwork and find a rare fictional pressing |
| QX-078 | The flower market | Arrange a bouquet from available colors |
| QX-079 | The antique label | Match fictional historical objects to provenance cards |
| QX-080 | The scrapbook spread | Assemble selected visit memories with optional sharing |

### Comedy and strange occurrences

| ID | Quest | Objective |
|---|---|---|
| QX-081 | The Pigeon Lawyer's case | Solve a ridiculous disagreement over a replica sandwich |
| QX-082 | A royal audience | Help the Goldfish King prepare an absurd speech |
| QX-083 | The tiny mayor | Find the paperwork for a nonexistent fictional office |
| QX-084 | The traveling rubber chicken | Trace a toy's appearances through NPC sightings |
| QX-085 | The missing applause | Locate a malfunctioning theatrical applause prop |
| QX-086 | The cardboard guest | Investigate an absurd staged cardboard double |
| QX-087 | The world's slowest race | Commentate a toy-snail race with an NPC |
| QX-088 | A pit vacation | Hear the returned cartoon pit character's impossible vacation story |
| QX-089 | The helicopter passenger | Observe a rare pickup and ask a witness about it |
| QX-090 | The time travel receipt | Compare impossible fictional dates with a humorous character |

### Romantic, cooperative and multi-visit

| ID | Quest | Objective |
|---|---|---|
| QX-091 | A sunset for two | Choose a scenic spot and take an optional shared portrait |
| QX-092 | The surprise letter | Create and discover a consented private note |
| QX-093 | The picnic itinerary | Gather a picnic and choose a reachable scenic area |
| QX-094 | The paired lanterns | Solve an optional shared light puzzle or solo alternate |
| QX-095 | A song for the evening | Choose an original authorized tune and dance or listen |
| QX-096 | The anniversary scrapbook | Opt in to assemble past shared memories |
| QX-097 | The two-person mystery | Combine independent clues with consented sharing and solo alternative |
| QX-098 | The matching souvenirs | Craft independent matching items |
| QX-099 | The week-long friendship | Maintain a recurring NPC relationship across several visits |
| QX-100 | The resort passport | Try varied public activities over multiple days without mandatory total secret discovery |

## Scale and future direction
- Add attractions by meaningful activity loops: rides, arcade, puzzles, crafts, music, sports, museums, wildlife, scenic relaxation, hotel, transportation, social and story; every new venue integrates a schedule, NPC activity, quests and optional secrets.
- Distinct moods and districts, shortcuts and multiple entrances, discoverable connections, indoor rainy-day alternatives, day/night operations, accessible routes, density rather than enormous empty distances. Provide public and private itineraries and visit recap without forcing objective completion.
- Use a versioned world graph, district manifests, modular interiors, asset registry, shared transit/quest definitions, automated validation and status ledgers. Incremental vertical slices; do not begin simultaneous massive rewrite. Prioritize existing blockers, continuous clock, connected geography and real multiplayer; preserve working single-player.
- Release acceptance: own-car departure/save/reentry and skipped cinematic; two clients one leaves/ both leave; scheduled tram actually boards/runs/exits; one controllable vehicle plus NPC use; accessible cross-district and vertical connections; varied quest types and persistence through departure and rest; no duplicate reward; existing feature and documentation preservation. Real browser and two actual clients, mocks supplemental. Future QX-101+ and GX/TR IDs never recycled.

## Megaregion, expedition and era layer extension

[MEGAREGIONS_AND_COMPANIONS.md](MEGAREGIONS_AND_COMPANIONS.md), [EXPEDITION_PROGRAM.md](EXPEDITION_PROGRAM.md), and [TIME_MACHINE_AND_ERA_LAYERS.md](TIME_MACHINE_AND_ERA_LAYERS.md) extend RX requirements with mandatory lake, coast, actual companions, concealed city, tower, airport, HQ, research submarine and alternate-period district portals. Proposed 42 expedition programs and 16 era-layer candidates supplement QX/GX/TR catalogs. New region/era/vehicle IDs remain stable and preserve original content. Submarine is actual player-controlled mission gameplay with fictional station controls, not a scripted ride.

## Universal feature expansion contract

[FEATURE_EXPANSION_CONTRACT.md](FEATURE_EXPANSION_CONTRACT.md) requires new districts, transport, quests, eras and attractions to expand applicable existing systems (EXF-01–42). Use stable registry IDs instead of fixed zone arrays; preserve previous collectibles, photo sets, stamps, quests, maps, inventories and rewards. Record per-region coverage and actual evidence. Legacy 3.13 map time capsule is additive.

## B1 runtime implementation note — 3.15.4

`world-graph.js` now provides an additive stable-ID registry for the five existing districts and their existing ramp paths, whose accessibility is unverified pending physical checks, with region bounds, era/level IDs, secret/public access, route lookup and validation. Numeric zone indices and save data are preserved. Full physical geography, portal transitions, extra regions, layered scene routing, transportation and dynamic NPC venue routing remain open; the registry foundation is not acceptance for those features.

## Integrated region packages and dependency sequence

[DEVELOPMENT_ROADMAP.md](DEVELOPMENT_ROADMAP.md) is the active implementation order. Apply [PHONE_ROOMS_AND_VR.md](PHONE_ROOMS_AND_VR.md) UX/IX and existing EXF coverage to each substantial expansion: distinct physical photo booths, photo challenges, souvenirs, quests, NPC contacts, transport/phone calendar, room displays and other applicable systems. Use shared controls/input and state for the fictional in-game VR venue; no disconnected showcase content or lost prior features.

## Integrated district production and dynamic activity routes

[DEVELOPMENT_ROADMAP.md](DEVELOPMENT_ROADMAP.md) active A–F order controls. [WORLD_SCALE_EXPANSION.md](WORLD_SCALE_EXPANSION.md), [CATALOG_DEPTH_EXPANSION.md](CATALOG_DEPTH_EXPANSION.md), [MINIGAMES_AND_DATE_NIGHTS.md](MINIGAMES_AND_DATE_NIGHTS.md) extend geography, all catalog families, minigames and dates. Shared transport graph and capability registries permit earlier NPCs, quests and activities to use new compatible venues; preserve authored restrictions, routes, old IDs and actual tests. One integrated district at a time, reusable new mechanics, not world-wide retrofits.


## Owner extension — persistent drivable own car and fishing

See [FISHING_VEHICLES_AND_CUSTOMIZATION.md](FISHING_VEHICLES_AND_CUSTOMIZATION.md) (FISH-01–07, CAR-01–10, CUSTOM-01–05). Retain RX-01 intentional own-car exit and existing arrival/parking; add physical owned car, entry/drive/park/exit, garage and extensive visible exterior/interior customization including hood ornaments and dashboard objects, accessible safe roads and protected ownership/recovery. GX-07 fishing is actual permitted shoreline casting/reeling/catch-and-release using world gear, water/time/species and journal, not a menu-only experience. Keep existing camera/arcade fishing distinct. These are planned gameplay requirements with actual browser/co-op and portability acceptance, not implementation claims.
