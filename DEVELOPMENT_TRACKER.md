# Development Tracker — After the Tide

Baseline: December 7, 2026 • Park Life 2.3 • source commit `88b999b03468c0f10da2974a63380c3dd5b1771e`.

Authority: [GAME_DESIGN.md](GAME_DESIGN.md). The owner authorizes each gameplay phase separately. This baseline is a source audit, not real-browser acceptance testing. No feature is marked Tested and functioning solely because code or simulated tests exist.

Status vocabulary: Not started; In development; Partially implemented; Implemented but untested; Tested and functioning; Blocked by a technical dependency.

| § | Requirement | Status | Evidence / remaining work |
|---|---|---|---|
| 1 | DEVELOPMENT DIRECTIVE | Implemented but untested | Master directive stored; phase-by-phase approval and documentation established. |
| 2 | ABSOLUTE FEATURE PRESERVATION REQUIREMENT | Partially implemented | 2.7 backup of 2.6 retained; exact source and registry parity verified; mock checks passed on mirror commit, subsequent small optimization syntax-checked. Browser acceptance pending. |
| 3 | OVERALL GAME VISION | Partially implemented | Five districts, live viewing, shops, farmyard, NPCs, astronomy; substantial expansion pending. |
| 4 | Livestreams Are a Foundational Feature | Partially implemented | All existing stream configurations preserved. 63 wildlife player configurations plus seasonal RattleCam research entry; current playback and permissions not individually verified. |
| 5 | Every New Animal or Astronomical Exhibit Requires a New Stream | Partially implemented | 3.3 four new habitats with distinct provider-published YouTube IDs and official/source links; current playback and embed acceptance pending. Existing 64 sources retained. |
| 6 | Mandatory Exhibit and Livestream Consistency | Partially implemented | 3.3 preserved old data/registry; four new IDs W-065–068, corresponding procedural species, facts, provider sources, photography and adoption entries. |
| 7 | Central Exhibit Registry | Partially implemented | 3.3 central registry 68 wildlife habitats, four new source-status entries. |
| 8 | Creative Livestream Integration | Partially implemented | Recessed windows and booths; unconventional integrations pending. |
| 9 | Livestream Reliability | Partially implemented | 2.4 retry, enlarged player and errors retained. 2.5 source-aware simulated foreground; provider-specific live/replay status and alternatives remain pending. |
| 10 | Absolute Mouse and Control Requirements | Partially implemented | 2.4 central modal state, clears drag/keys, automatic mouse release and restore request, browser-policy resume fallback, keyboard focus and closure. Simulated checks passed; actual pointer-lock verification pending. |
| 11 | Physical Buttons Must Directly Operate Objects | Partially implemented | 2.4 previous/next physical telescope buttons depress and directly switch camera; no redundant menu. Other controls and browser visual verification pending. |
| 12 | Universal Interaction Prompts | Partially implemented | 2.7 mirror interaction prompt and searchable destination added; existing E and physical control interactions retained. Full prompt audit pending. |
| 13 | Third-Person Camera Overhaul | Partially implemented | 2.7 rear/front/first-person cycle and configurable V/B/C/T shortcut, longer framing, sampled terrain/collider/bench obstruction avoidance with contraction and first-person fallback. Mock tests passed; full real-browser clipping coverage pending. |
| 14 | Player Character Animation | Partially implemented | 2.7 independent articulated avatar, moving upper/lower arms and legs, elbows/knees, shoes, head, customizable skin/hair/clothes, wave and hands-on-hips poses, motion-driven gait, seating, holding, eating and reaching. Camera and ride actions await their features. Stylized model and contact/animation quality require visual testing. |
| 15 | Player Reflections | Partially implemented | 2.7 five dedicated planar outfit mirrors use same avatar, equipped cosmetics and held props, including first person. One nearby 512×768 target active at a time. Three.js Reflector addon pinned to current version. Real reflection rendering/performance unverified; window, glass, water and metal reflections pending. |
| 16 | Physical First-Person Interactions | Partially implemented | 2.9 free physical digital camera with modeled hands, shutter movement/sound, zoom and capture; previous physical props retained. Actual grip/render acceptance pending. |
| 17 | Audio Balancing | Partially implemented | 2.4 reduces continuous noise gain by 30%; adds saved master, environment/crowds, animal calls, interface and live audio sliders. No separate music/weather/attraction channels yet; actual listening test pending. |
| 18 | Critical Animal Audit | Partially implemented | 2.5 every registered wildlife exhibit instantiates foreground models in simulation; 130 model instances across 50 procedural types; actual visual inspection and rendering failures still outstanding. |
| 19 | Species-Accurate Animal Models | Partially implemented | 3.3 four new stylized procedural models: bison, red-tailed hawk, giant Pacific octopus, honeybee; actual geometry fidelity pending. |
| 20 | Ground Contact and Habitat Boundaries | Partially implemented | 3.0 targeted z-fighting fix: habitat pocket top surfaces previously exactly coplanar with main pavilion floor. Raised solid substrates 0.045 m and moved associated model origins with them; adjusted water depth bound. Real WebGL visual inspection and broader mesh audit pending. |
| 21 | Animal Animation | Partially implemented | 3.2 adds intermittent head exploration, browsing posture and trunk movement without changing habitat travel bounds. Existing gait/swim animations retained; real visual check pending. |
| 22 | Species-Specific Behavior | Partially implemented | 3.2 adds modeled idle behavior variations and corresponding photographic behavior tags; not a full enrichment/feeding simulation. |
| 23 | Wildlife Intelligence and Individual Personalities | Partially implemented | 3.2 deterministic individual variation in idle behavior timing; richer wildlife intelligence pending. |
| 24 | Naturalistic Habitats | Partially implemented | 2.5 dedicated foreground model pockets, perches/roosts, dry penguin shelves, selective reef/kelp decoration, shallow simulated alligator pool, browse vegetation and polar rock details. Full naturalistic habitat redesign pending. |
| 25 | Animal Audio | Partially implemented | 2.5 adds low-volume, intermittent synthetic local wolf/elephant/penguin and other appropriate cues while retaining district audio. Field recordings, full species coverage and listening tests pending. |
| 26 | Realistic Park Geography | Partially implemented | 3.5 extends the existing Willow Bridge river east into a navigable lake, gated side promenade, dock, island and waterfront café; original path between Wildlands/Aviary retained. Real visual/collision acceptance pending. |
| 27 | Progression-Based Time System | Partially implemented | 3.7 clock capped at 8 simulated minutes/s; actual timing unverified. |
| 28 | Suggested Daily Journey | Partially implemented | 2.6 adapts existing order to morning Wildlands, midday Aviary, afternoon Ocean, dusk Hidden Kingdom and nighttime Observatory. Future attractions not built or scheduled. |
| 29 | Arrival-Coordinated Scheduled Events | Partially implemented | 2.6 five arrival-triggered keeper presentations wrap existing animal encounters; 8 seconds of preparation only while nearby and exploring, repeatable on demand, no expiration. Full scheduled entertainment, feeding, diving and show systems pending. |
| 30 | Post-Finale Nighttime Exploration | Partially implemented | 2.6 final route milestone sets night exploration without closing park; earlier regions remain accessible and clock never reverses. Simulated backtracking checked; planned fireworks/finale attractions pending. |
| 31 | Complete Park Map Redesign | Partially implemented | 3.5 Willow Lake, boardwalk, swan-boat rental and café indexed on park map; initial routing via bridge opening. Real browser navigation pending. |
| 32 | Physical Handheld Map | Partially implemented | 2.6 first-person map held in modeled hands with unfolding animation, interactive map panel, PDF brochure download. Six-object PDF/xref structure checked with stub JPEG, actual print/browser appearance pending. |
| 33 | Physical Navigation and Signage | Partially implemented | 2.6 23 public directory signs/boards including 10 mounted location-specific maps, plus existing signs and guides. Physical navigation and accessibility audit pending. |
| 34 | Toggleable Floating Labels | Partially implemented | 2.9.1 owner revision: overhead quest icons only, range presets and off mode; physical signs, E interaction prompt and explicit destination navigation retained. Mock checks passed; visual acceptance pending. |
| 35 | Cinematic Mode | Partially implemented | Cinematic and photo modes exist; actual behavior unverified. |
| 36 | Greatly Expand the Zoo | Partially implemented | 3.3 first expansion adds four habitats, nine model instances, four museum displays, four photography quests and four expansion pennies. Quality and verified source candidates prioritized; much larger species expansion pending. |
| 37 | Creative Exhibit Catalog | Partially implemented | 3.3 prairie overlook, raptor perch, octopus grotto with enrichment prop and educational comb/hive window. Integrated in spare court positions; full unconventional architecture/tunnels pending. |
| 38 | Observatory Preservation | Partially implemented | 2.8 dome, linked screen, education, spacecraft terminal and previous sources retained. |
| 39 | Nighttime Observatory Progression | Partially implemented | 2.8 dusk lighting and evening signage; staff routines pending. |
| 40 | Giant Physically Moving Telescope | Partially implemented | 2.8 larger fork-mounted telescope with eased azimuth/elevation movement, motor cue and eyepiece zoom. |
| 41 | Physical Telescope Controls | Partially implemented | 2.8.2 TURN LEFT/RIGHT and PREV/NEXT AIM physically rotate to adjacent camera stations; fine aiming retained in eyepiece. Eleven focused simulated checks passed; actual aiming and browser tests pending. |
| 42 | Telescope-Linked Livestream Screen | Partially implemented | 2.8.3 projected simulated sky and analog static during physical slew; acquisition overlay fades to selected source. Four original sky cameras and spacecraft sources preserved; actual browser playback pending. |
| 43 | Functional Simulated Astronomical Viewing | Partially implemented | 2.8 projected simulated eyepiece synchronized with actual telescope azimuth, elevation and zoom; illustrative fixed directions, not ephemeris. |
| 44 | Astronomical Discoveries | Partially implemented | 2.8 eight training targets and saved deduplicated observation journal; photography and rewards pending. |
| 45 | Observatory Atmosphere and Encounters | Partially implemented | 2.8 red path accents and mechanical status display; special encounters pending. |
| 46 | Default Player Camera | Partially implemented | 2.9 free permanent digital camera via K or inventory, 1–3x zoom, grid, Space capture, shutter animation/sound, count and modeled hands. Actual rendered WebGL JPEG path implemented; cross-origin video excluded. Mock capture only, real-browser JPEG acceptance pending. |
| 47 | Persistent Photo Gallery | Partially implemented | 2.9 IndexedDB gallery, 120-photo/24 MB limit, view/rename/favorite/delete/download JPEG, location/date/time, recognized subjects and ratings, submissions and filters by district/species/type/favorites. Mock storage reload passed; real persistence/download pending. |
| 48 | Wildlife Photograph Recognition | Partially implemented | 3.3 new wildlife identities automatically integrated into recognition, guide and adoption candidates; actual visual recognition pending. |
| 49 | Wildlife Photography Submission Booths | Partially implemented | 2.9 five physical Field Photo Labs, one per district, map and proximity interaction, individual and submit-all options; photos retained. All five approaches passed simulated validity check; real placement pending. |
| 50 | Suggested Photography Rewards | Partially implemented | 2.9 globally one-time $50 species, $25 individual/enclosure/museum/attraction, $35 observed behavior; 9 challenges $150–$1,000. Atomic wallet/ledger save and duplicate/deletion protections. Values adjusted to existing economy; rarity tiers, exceptional bonus and full balancing pending. |
| 51 | Photograph Evaluation | Partially implemented | 2.9 five explained ratings based on visibility, framing, size and distance. Scenic photos allowed without a recognized subject. Actual score calibration and rarity/weather factors pending. |
| 52 | Photography Challenges | Partially implemented | 3.3 New Horizons four-species submitted-photo challenge $200, original district goals preserved. |
| 53 | Zoological Field Journal | Partially implemented | 2.9 physical journal adds photo progress, challenges and per-discovered-type illustrated pages with highest-rated or player-selected photo; field guide uses existing exhibit facts and discovered behaviors. Scientific taxonomy/ranges/diets/conservation entries and unknown silhouettes remain pending. |
| 54 | Photography Equipment Shop | Partially implemented | 2.9 equipment available at photo labs: 6x telephoto, 0.65x wide-angle and rose strap. Free camera remains sufficient. Macro/night/tripod/filter/body upgrades pending. |
| 55 | Quest Givers Throughout the Entire Park | Partially implemented | 3.3 four additional roving photography quest visitors, one near each new habitat; 34 quests total, tested patrols. |
| 56 | Quest Indicators | Partially implemented | 3.0 only quest overhead icons: gold !, muted active diamond, gold ? ready. Existing range/off controls preserved; no other floating labels. |
| 57 | Multiple Simultaneous Quests | Partially implemented | 3.0 concurrent active quest dictionary, independent completion, persistence of found/pinned/escort progress, confirmed abandon and reaccept. Simulated simultaneous and out-of-order completion passed; actual reload and full escort walkthrough pending. |
| 58 | Physical Quest Journal | Partially implemented | 3.0 physical journal pages for active requests plus management panel, reward, giver, district, objectives, status, pin up to three, optional map marking of usual guest area and abandon. Completed count and relationship page retained; richer completed archive pending. |
| 59 | Quest Examples | Partially implemented | 3.0 seven implemented objective types: escort, lost doll, animal photograph, museum read, stamp, quiz and Moon observation. 30 requests across five districts; additional delivery, rare behavior, gift and hidden attraction missions pending. |
| 60 | Meaningful Branching Dialogue | Partially implemented | 3.0 branches for quest details, relevant sequential follow-up, directions, kindness, jokes, dismissal and apology; hidden request revealed in conversation. Existing scripted dialogue expanded, not fully unique dialogue trees. |
| 61 | Facial Expressions and Emotional Reactions | Partially implemented | 3.0 mouth and eyebrow expressions for concern, relief, gratitude, happiness, amusement, disappointment, curiosity and annoyance; reaction timers. Actual animations and facial fidelity pending. |
| 62 | Individual NPC Personalities | Partially implemented | 3.0 20 named new visitors with four personality styles; role and local context affect responses. Individual deeper backstories and full staff branching pending. |
| 63 | Persistent Relationships and Conversation Memory | Partially implemented | 3.0 stable district/name relationship keys, saved visits, bounded affinity and revealed requests; memory-aware greetings and forgiving apology branch. Gift and purchase memory not yet implemented. |
| 64 | Subtle Spoken-To NPC Indicators | Partially implemented | Owner preference 2.9.1 retained: no overhead speech or ordinary NPC indicators; 3.0 tracks conversations and disposition in journal instead. Existing quest symbols only. |
| 65 | Rewards for Natural Social Interaction | Partially implemented | 3.1 eligible visitors can offer a one-time region-specific item after positive interactions and affinity threshold; gift ledger prevents repeated payout. Wider encounter library pending. |
| 66 | Dialogue-Triggered World Discoveries | Partially implemented | Penguin photo booth exists and NPC hint is available; true conversation unlock still missing. |
| 67 | Independent Discovery Must Remain Important | Partially implemented | 3.2 five physical hidden rubber ducks, independently discoverable or hinted at in friendly conversation; persistent discoveries and one-time $3 reward. |
| 68 | Dialogue-Triggered Encounter Library | Partially implemented | 3.2 friendly guests can reveal directions to actual hidden duck props; local staff explain their current tasks. Wider encounter library pending. |
| 69 | NPC Information Networks | Not started | NPC information networks pending. |
| 70 | Consequences Without Excessive Punishment | Not started | Social consequence system pending. |
| 71 | Technical Dialogue Implementation | Partially implemented | Scripted dialogue functions; modular branching/state architecture pending. |
| 72 | Functional Pressed Penny Machines | Partially implemented | 3.1 ten physical presses, two per district, four designs each, contextual E interaction, visible coin/crank/output models, three timed crank turns and mechanical cues. $1–$2 charged only on completion; cancellation and duplicate guards. Real browser acceptance pending. |
| 73 | Unique Penny Designs | Partially implemented | 3.3 four $2 expansion commemoratives P41–P44, separate $20 completion bonus, original 40-design and district rewards retained. Actual browser interaction pending. |
| 74 | Pressed Penny Album | Partially implemented | 3.1 saved album interface, empty slots, regional filters, dates, discovered machine location, map marking, completion percentage and PNG export. Regional $25 and full $100 completion rewards. Physical held album, detailed embossed artwork and visual acceptance pending. |
| 75 | Functional Shops | Partially implemented | 3.1 adds carryable sea otter plush, owl figurine, moon ornament and mug to existing district shops; existing immediate-use purchase flow and avatar props retained. More shop types and all planned merchandise pending. |
| 76 | Animal Feeding Experiences | Partially implemented | Existing farmyard approved feeding retained; additional species-specific feeding experiences not implemented in 3.1. |
| 77 | Symbolic Animal Adoption | Partially implemented | 3.1 Wildlands adoption desk offers all 136 modeled wildlife/farm individuals; saved symbolic records, existing exhibit facts and available player photos, personalized PNG certificates. Full taxonomy, conservation status and individual personality profiles pending. |
| 78 | Underwater Observation Tunnel | Not started | Underwater observation tunnel pending. |
| 79 | Butterfly Conservatory | Not started | Butterfly conservatory pending. |
| 80 | Ferris Wheel | Partially implemented | 3.4 Lantern Wheel in Wildlands: 12 upright gondolas, 50-second full ride, $5 ticket, boarding platform, first-person camera synchronized to moving gondola, K photography, E early return and safe exit. Lights brighten at dusk. No walk-in cabin/third-person ride pose yet; actual browser ride and sightlines pending. |
| 81 | Swan Boats | Partially implemented | 3.5 three procedural swan boats (one rentable), $8 unlimited-duration rental, independent W/S propulsion and A/D steering, mouse look, wake/bobbing, K camera, E pathfinds to dock; 722 sampled return positions and focused autopilot checks passed. Direct boarding rather than walk-on animation; third-person rider and pedal animation pending. |
| 82 | Lakeside Cafés and Restaurants | Partially implemented | 3.5 Willow Café waterfront awning, two outdoor tables and four sit-able benches, string lights, toggleable synthesized original music and seven purchasable consumables including four new held food models. Enclosed dining interior, larger menu, real sound/render testing pending. |
| 83 | Moonlight Garden | Partially implemented | 3.4 small Moonlight Garden on observatory terrace with two benches, flowers, four lamps, animated wishing fountain. Koi pond/feeding, bridge, gazebo, waterfall, larger botanical garden, nocturnal wildlife/streams pending. |
| 84 | Park Transportation | Not started | Park transportation pending. |
| 85 | Carnival Games | Partially implemented | 3.6 four physical carnival booths (ring toss, basketball, claw and balloon gallery), animated canvas games, three timed skill attempts per $2 entry, claw lateral controls, actual hit/miss, inventory prizes and one-time completion per round; ring and basketball props move in the world. In-world aiming/throwing and real-browser acceptance pending. |
| 86 | Paint-Your-Own Pottery | Partially implemented | 3.6 Painted Paw Studio: five figurine designs, four individually configurable color regions, dots/stripes/plain pattern, live 2D preview, personalized names, $6 save, 40 persistent creations, downloadable PNG. Direct brush painting, 3D glazed figurines and seasonal designs pending. |
| 87 | Flower Shop | Partially implemented | 3.4 physical Petals & Lanterns flower kiosk near Moonlight Garden, sells existing $6 carryable bouquet. Display flowers and striped awning; custom arrangement and personalized gift messages pending. |
| 88 | Wishing Fountain | Partially implemented | 3.4 fountain interaction accepts private local written wish (120 characters), $1 coin toss, animated trajectory/splash cue, journal and persistent save (most recent 30). Scrapbook and real visual verification pending. |
| 89 | Personalized Admission Tickets | Not started | Personalized tickets pending. |
| 90 | Souvenir Photo Booths | Partially implemented | 3.6 two physical souvenir portrait booths (Ocean penguin and Observatory starlight), clone actual avatar with equipped cosmetics, three poses, three backdrops, three frames, optional caption, free preview and $3 saved JPEG. Existing photo storage and distinct filter, no research payout or multiplayer claim. Actual WebGL crop, visual quality and reload pending. |
| 91 | Hidden Personal Messages | Not started | Host preparation/personal messages pending. |
| 92 | Jukeboxes and Music | Not started | Jukebox/music pending. |
| 93 | Hanukkah Celebration | Not started | Configurable Hanukkah celebration pending. |
| 94 | Scheduled Entertainment | Partially implemented | 3.2 five physical daily schedule boards list actual arrival-triggered keeper presentations and recurring aquarium diver event with map destinations. Additional entertainment not implemented. |
| 95 | Keeper Talks and Animal Presentations | Partially implemented | Five supervised keeper encounters; scheduled presentations pending. |
| 96 | Live Music | Not started | Live music pending. |
| 97 | Illuminated Fountain Shows | Not started | Fountain shows pending. |
| 98 | Evening Fireworks | Not started | Fireworks pending. |
| 99 | Employee Routines | Partially implemented | 3.2 five new groundskeepers have collision-checked local routines between display approaches, sweeping/inspection gestures and props. Tasks alternate without player input and pause for conversation. More staff roles and service jobs pending. |
| 100 | Keeper Vehicles | Partially implemented | 3.2 one compact driven maintenance cart in Wildlands on checked 14 m route, waits at endpoints and yields to nearby visitors. Delivery/unloading/boarding and broader service routes pending. |
| 101 | Aquarium Divers | Partially implemented | 3.2 one recurring virtual diver in Kelp forest, 5 s arrival preparation, 32 s animated swim and tool motion, bubbles, exit and 45 s cooldown; photo recognition registered. Real visual inspection and more tank tasks pending. |
| 102 | Ambassador Animal Encounters | Partially implemented | Five modeled keeper encounters and return thresholds; expanded ambassador encounters pending. |
| 103 | Guests as Living Characters | Partially implemented | 3.2 17 existing non-quest visitors receive activity routes, camera/refreshment props and task poses; 30 quest patrols unchanged. More family, group, seating and cross-district behavior pending. |
| 104 | Encounter System | Partially implemented | 3.2 arrival-based diver cycle and persistent hidden-detail discoveries added; wider random encounter engine pending. |
| 105 | Cute Animal Encounters | Not started | Random cute encounters pending. |
| 106 | Funny and Heartwarming Guest Encounters | Not started | Random guest encounters pending. |
| 107 | Employee and Zookeeper Encounters | Not started | Random employee encounters pending. |
| 108 | Secret Rooms and Unexpected Locations | Partially implemented | 3.2 five hidden rubber duck details; actual secret rooms pending. |
| 109 | Interactive Environmental Quirks | Partially implemented | 3.2 inspectable duck props, schedule boards and animated cart; no new floating labels. |
| 110 | Running Jokes and Recurring Characters | Partially implemented | 3.2 recurring rubber-duck gag with five named variants; more recurring characters pending. |
| 111 | Romantic and Wholesome Encounters | Not started | Romantic encounters pending. |
| 112 | Rare and Unexpected Events | Not started | Rare events pending. |
| 113 | Fundamental PDF Redesign | Partially implemented | Three simple PDF souvenirs, structural test only; authentic redesign pending. |
| 114 | Admission Tickets | Not started | Admission ticket documents pending. |
| 115 | Animal Adoption Certificates | Partially implemented | 3.1 personalized PNG adoption certificate exists; authentic photo/seal/signatures pending. |
| 116 | Wildlife Field Journal | Partially implemented | Downloadable simple field guide; authentic illustrated journal pending. |
| 117 | Astronomy Observation Documents | Partially implemented | Star map keepsake PDF; accurate observation records pending. |
| 118 | Pressed Penny Collection Documents | Partially implemented | 3.1 PNG collection page export exists; authentic booklet pending. |
| 119 | Postcards | Partially implemented | Simple postcard PDF; authentic redesign pending. |
| 120 | Additional Authentic Artifacts | Not started | Additional documents pending. |
| 121 | Comprehensive Digital Scrapbook | Not started | Scrapbook pending. |
| 122 | Authentic Scrapbook Design | Not started | Scrapbook design pending. |
| 123 | Beautiful Nighttime Environment | Partially implemented | 3.2 gradual increase in existing lamp emissive intensity at dusk; broader nighttime lighting pending. |
| 124 | Distinct Environmental Identities | Partially implemented | Five district themes and audio; visual refinements pending. |
| 125 | Relaxation and Scenic Exploration | Partially implemented | Benches, picnic tables and viewing; expanded relaxation pending. |
| 126 | Weather and Environmental Changes | Not started | Weather pending. |
| 127 | Balanced Gameplay Loop | Partially implemented | 3.1 adds inexpensive collectible purchases, one-time regional/full collection completion bonuses, adoption purchases and one-time social gifts. Prices chosen to fit current park economy; balancing pending. |
| 128 | Save System | Partially implemented | 3.6 carnival best scores and play counts, pottery recipes and metadata saved in existing local save, portraits stored using existing photo IndexedDB. Simulated persistence paths verified; actual reload pending. |
| 129 | Performance Optimization | Partially implemented | 2.9 JPEG width up to 1280px, 120 photos/24 MB cap, five-card gallery pagination and shutter-only recognition. Actual raycast/render latency and memory profiling pending. |
| 130 | Interface and Accessibility | Partially implemented | 3.7 added controls reference, shortcut labels and jump; full keybinding and accessibility audit pending. |
| 131 | Mandatory Functional Standards | Partially implemented | 3.6 36 full simulated runtime checks, eight game/collection focused checks and six portrait preview/encoding focused checks passed; exact existing source parity and syntax checked. |
| 132 | Mandatory Gameplay Testing | Partially implemented | 3.6 mock runtime verifies all seven placement/approaches, four game success paths, missed shots and guards, pottery save and patterns, avatar clone/cosmetic metadata and preview/save/failed encoding. Actual WebGL, animation appearance, input timing and storage/download quality unverified. |
| 133 | DEVELOPMENT PRIORITY ORDER | Partially implemented | Superseded by Ratlaw revised 14-priority order; initial reconciliation and critical corrections underway. |
| 134 | FINAL EXECUTION REQUIREMENTS | Partially implemented | 3.6 backup branch, exact existing wildlife/museum/sky/space source and registry parity, no new dependencies, no new live animal or sky exhibits. |

## Preservation and regression gate

- [x] Snapshot source commit on `backup/park-life-2.3-before-master-plan`.
- [x] Enumerate configured wildlife, museum and sky entries from source.
- [x] Preserve game source and existing localStorage schema during documentation setup.
- [ ] Real desktop playthrough, console and performance profiling.
- [ ] Individual exhibit, species/model, sound and livestream availability/authorization audit.
- [ ] Actual interface, camera, purchase, animal, quest, PDF and save/reload regression checks.

Priorities 1–13: follow §133 in order. Priority 1 authorized; Park Life 2.4 stabilization implementation pass complete, browser acceptance pending. Priority 2 authorized; Park Life 2.5 animal overhaul implementation pass complete, actual visual and source acceptance pending. Priority 3 authorized; Park Life 2.6 geography/progression implementation pass complete, acceptance pending. Priority 4 authorized; 2.7 player/physical interaction implementation pass complete, acceptance pending. Priority 5 authorized; 2.8 observatory implementation pass committed, acceptance pending. Priority 6 awaits authorization. Record changes, tests, blockers and any temporary regressions in CHANGELOG.md.

## Priority 1 — 2.4 regression results (2026-12-07)

- Source parity: identical embedded wildlife/museum/sky JSON and ISS source definitions compared with backup; 64 wildlife entries, 30 museum entries, 4 sky and 2 ISS sources; 76 NPCs, 8 shops/counters, 20 items, 10 guest missions, 14 stamps in mock startup.
- 18 checks passed in lightweight DOM/Three.js simulation on first 2.4 commit: startup, automatic pointer request, modal input clearing, stale purchase rejection, held food, partial bite saved, exactly-once consumption, journal turn cancellation, cosmetic ownership, E close, animal transfer, keeper return, lost mission, enlarged camera frame, frame cleanup, direct sky button, stationary dome, audio controls, reset cleanup. Follow-up interrupt/legacy inventory guards passed syntax validation only.
- The real browser could not be accessed through the available unmetered route. Pointer lock, actual video playback/audio, 3D button targeting/appearance, rendering and performance remain unverified. Do not mark these as Tested and functioning based on simulation.
- Remaining Phase I audit: source identity, current availability, authorization, model/species alignment, fallback alternatives, actual autoplay and audio in browser. No new exhibit or stream added.

## Priority 2 — Park Life 2.5 regression results (2026-12-07)

- Final game commit `0b8314e7da4452370d5cdc1aa610e3aeb057fe21`. Backup 2.4 blob `7ec4ce4f0e5ad27a18e57153843ada71c4e0fe26` verified. Exact embedded wildlife, museum, sky and spacecraft configuration parity.
- 64 exhibit entries, 63 configured wildlife stream entries (one seasonal research display without embedded feed), 30 museum entries, four sky and two ISS source definitions unchanged. 130 simulated foreground models across 50 types; district counts 30 / 25 / 56 / 19. Existing 76 NPCs, 8 shops, 10 guest missions and 14 stamps unchanged.
- 13 mock-runtime checks passed: startup, registry count, model count/types, primary and secondary assignments/approximate static bounds, penguin assignments, sea nettle pulsing, marine mammals, finite animation and bounded water model origins, food, journal, keeper return, lost quest and telescope. These tests use approximate geometry and DOM/Three.js stubs, not a real rendering engine.
- Identified and repaired a mixed-species count bug that duplicated secondary animals instead of instantiating primary fur seals, snakes and badgers. Verified primary and secondary model coverage after correction.
- Representative provider subject cross-checks: Monterey Bay Aquarium, Cornell Lab, Alveus Sanctuary, Project RattleCam. These confirm habitat/subject compatibility for selected entries, not current embedded playback or permission of every ID.
- Outstanding: real WebGL rendering and frame rate, animated mesh collision/ground contact, individual camera playback/source accuracy/authorization, deeper animal behavior and audio realism. No paid API, new external dependency, or new exhibit stream. Do not mark complete. Public deployment not independently verified.

## Priority 3 — Park Life 2.6 regression results (2026-12-07)

- Backup branch `backup/park-life-2.5-before-geography`; backup blob `cccd134dfc1727337ac7821e384a881d7ea3302d`; final game commit `61e6cc7550351d43eca5a8237b001ae5753d1e5c`. Exact preserved embedded wildlife/museum/sky data, animal registry and spacecraft sources. Existing 64 exhibit entries, 130 wildlife models, 50 model types, 30 museum installations, 76 NPCs, 8 shops, 10 missions, 14 stamps and original feed configurations retained.
- 165 public searchable map entries, 23 directory signs including ten mounted static location maps, four added rest courts and existing hilltop arrival terrace, 44 benches total, five arrival-triggered keeper experiences.
- 27 final mock-runtime checks passed: startup at 8am, 64/130 counts, mounted maps, idle/forward/backtrack and saved progression, physical map opening/folding/closing, destination and route selection, navigation modes, cinematic independence, event preparation/paused departure/ready/attendance, finale and backtracking, food, journal, keeper, quest and telescope. All five district stream budgets exercised in mock runtime. Brochure PDF six-object header/xref structure passed using a stub JPEG. Actual JPEG appearance/download, real rendering, source playback, performance and controls remain unverified.
- Implemented time by forward-only longitudinal route progress, not a real-time clock; quick travel can advance this mark. Existing layout retained rather than wholesale relocation. Keeper events reuse existing interactive encounters; not new live animal feedings or entertainment shows. The night finale is a progression state, not fireworks. Future attraction categories have no current stations; map is a stylized coordinate-derived schematic, not a fully illustrated geographic brochure with all future features. No new dependencies or streams.

## Priority 4 — Park Life 2.7 regression results

- Backup branch `backup/park-life-2.6-before-player-overhaul`; original blob `1acbbf2751e4138505b429eff8e6bf07376c9b9b`. Exact embedded exhibit/museum/sky data, wildlife registry and ISS configurations match backup. No prior source removed. Final commit `fc4fb797ae06e35a47abfd142c6e9a54c283239f`.
- 24 mock runtime checks on `9e41c36a71855e9758d1fddd9132a0ce7565044f` passed: startup, preserved model/NPC counts, rear/front/first-person views, wave pose, boundary contraction, five mirrors/single active, first-person visibility restore, skin/hand consistency and saved appearance, bouquet/plush/daypack, food priority and restore, world book and page turn, map body prop, keeper carry and return, seating, telescope and progression. Final follow-up caches static bench positions, avoids repeated texture updates and resets gait on jump; syntax-checked only.
- Five mirrors at safe candidate locations, one per region: Wildlands (-11,17), Aviary (-11,237), Ocean (-11,391), Hidden Kingdom (-11,601), Observatory (-11,809); interactive approach. Map has 170 entries, catalog 22 items, 76 NPCs and 130 foreground wildlife models retained. Reflection test used a stub callback, not actual pixel output. The CSS3D livestream layer will not be captured by WebGL Reflector; no claims of window/water reflections. No photography capture, rides or penny machines in this phase. Public deployment and actual desktop graphics unverified.

## Priority 5 — 2.8 regression results

Backup: `backup/park-life-2.7-before-observatory`. Final game commit `880696e2c5b61c6d5a6f4bac908d43a2b13b00c6`. Exact original wildlife/museum/sky JSON, wildlife registry and original NASA spacecraft definitions preserved. 27 simulated checks passed on d3e9c9cf, including startup, counts, 12 controls, smooth rotation, elevation, zoom, fixed-coordinate projection, independent feed selection, log deduplication and saving, and previous food, journal, map, keeper and lost-doll interactions. Final follow-up synchronized background stars and updated plaques/signage; syntax and source parity checked. Real browser rendering, source playback and permissions, continuous hold controls, actual astronomy ephemeris, extra lunar/solar sources, staff routines, photography and special encounters remain outstanding.

## Priority 5 owner correction — 2.8.1

The telescope's actual horizontal movement determines which remote sky feed appears on its linked screen. Four virtual azimuth sectors correspond to the four preserved sky cameras. Previous/next target controls physically slew the instrument; manual rotation also changes the selected source when it settles in a different sector. Elevation and magnification refine the simulated eyepiece. The screen keeps its previous camera during movement and switches once on arrival, avoiding needless reloads. Dome/player remain stationary relative to telescope commands; spacecraft terminal independent. Commit `e9cf9049a1f5511eb790ffc44d46443ccd0682b1`; nine focused simulated tests passed, source parity and syntax checked. Actual deployed visual and playback testing pending. This supersedes any previous statement that sky camera selection is independent of telescope aim.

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


# Ratlaw continuation reconciliation — 3.7

The new owner directive in GAME_DESIGN.md supersedes conflicting legacy instructions. All 134 legacy section rows above remain in force where compatible. The table below tracks every numbered revised requirement separately (122 total). Source inspection is not actual gameplay testing; no new status implies actual visual or livestream verification. Prior owner observations of broken features override mock checks. This is an initial section-level reconciliation; individual 245/75/60 libraries and actual per-exhibit mesh/feed checks remain outstanding.

| New § | Requirement | Status | Current evidence / gap |
|---|---|---|---|
| R1 | CURRENT DEVELOPMENT STATUS | Implemented but requiring refinement | Actual 3.6 baseline inspected; 3.7 correction commit. Counts derived from source, not gameplay. |
| R2 | DEVELOPMENT RECONCILIATION | Partially implemented | Original 134 tracker rows retained and corrected where stale; this separate 122-row reconciliation. Individual encounter/exhibit concept audit still pending. |
| R3 | ABSOLUTE FEATURE PRESERVATION | Implemented but requiring refinement | Recoverable branch and exact data/registry/space-source parity; runtime regression pending. |
| R4 | Complete Sanctuary Rebranding | Implemented but requiring refinement | 3.7 replaced visible legacy branding and export filenames, preserved storage keys. Full artifact/logo and visual audit pending. |
| R5 | Intro Screen Redesign | Partially implemented | Shortened intro and removed stale counts; scenic entrance/menu/audio pending. |
| R6 | Opening Arrival Cutscene | Missing | No vehicle arrival cutscene. |
| R7 | Functional Parking Lot and Admission | Missing | No parking district or enforced admission. |
| R8 | Remove Unnecessary Words and Clarifications | Partially implemented | Removed several intrusive camera disclaimers and stale intro copy; entire text corpus still needs editorial audit. |
| R9 | Every Control Must Have a Keybinding | Partially implemented | 3.7 F1, Q, Y, O, U, Z, F11, X, bracket keys and Space jump; legacy K/G/L/P mappings retained; every attraction and modal key still needs walkthrough. |
| R10 | Simplify the HUD | Implemented but requiring refinement | 3.7 persistent bottom instruction strip replaced by controls button; key labels added. Visual check pending. |
| R11 | Absolute Mouse Handling Requirement | Untested in actual gameplay | Modal lock/unlock and resume fallback present; every interface needs browser test. |
| R12 | Jumping | Implemented but requiring refinement | 3.7 grounded vertical jump, gravity, height cap, no repeated jump, horizontal collisions retained and bent-leg pose. Focused tests only. |
| R13 | Interaction Detection Overhaul | Partially implemented | 3.7 crosshair projection, ranges, approximate collider LOS; precise mesh occlusion and crowded playtest pending. |
| R14 | Physical Buttons Must Directly Operate Objects | Partially implemented | Telescope buttons direct; penny crank, games and other equipment still use panels. |
| R15 | Exhibit Information Interaction | Implemented but requiring refinement | Physical plaque and separate liveview targets; real screen alignment/LOS untested. |
| R16 | Third-Person Camera | Untested in actual gameplay | Existing three-state view cycle, avatar and camera clearance; rides first-person only. |
| R17 | Player Reflections | Partially implemented | Five Reflector mirrors; labels/prompts removed. Placement, windows and water reflections pending. |
| R18 | Physical Held Items | Partially implemented | Food, camera, map, journal, flowers, souvenirs modeled; some equipment remains decorative. |
| R19 | Functional Equipment | Partially implemented | Camera, scope and several machines functional; binoculars and other equipment functionality missing. |
| R20 | Mandatory Geographic Redesign | Partially implemented | Five linear districts/courts, lake branch; requested complete physical remap not achieved. |
| R21 | Suggested Geographic Organization | Partially implemented | Existing five districts and Willow Lake; eight-region geography and migration pending. |
| R22 | Eliminate Visible Voids | Untested in actual gameplay | Boundary walls/trees exist; elevated void audit pending. |
| R23 | Comprehensive World Object Placement Audit | Untested in actual gameplay | Placement helpers and simulated clearance checks do not establish visual orientation or accessibility. |
| R24 | Fill Empty Areas | Partially implemented | Rest courts and lake added; meaningful empty-area audit pending. |
| R25 | Correct All Signs | Broken | Owner reports reversed signage. Full orientation audit pending. |
| R26 | Appropriate Mirror Placement | Partially implemented | Mirror sign and prompt removed; relocation to believable facilities pending. |
| R27 | Appropriate Glass Enclosures | Partially implemented | Pavilion glass planes present; enclosure geometry/reflective quality pending. |
| R28 | Complete Map Redesign | Partially implemented | Map matches some existing layouts, must follow remap. |
| R29 | Physical Handheld Map | Partially implemented | Held rig plus conventional panel remains; standalone physical reading required. |
| R30 | Repair Journal Clipping | Broken | Owner reports clipping; page/hand/camera repair pending. |
| R31 | Preserve Toggleable Navigation Labels | Partially implemented | Quest-only overhead indicators and presets; individual conversation and other category controls pending. |
| R32 | Comprehensive Animal and Mesh Regression Audit | Broken | Owner reports rendering artifacts; targeted prior substrate offset not full audit. |
| R33 | Bat Cavern | Broken | Owner reports no visible bats. Code registry/roost model is not evidence of visibility. |
| R34 | Species-Appropriate Wildlife | Partially implemented | 139 procedural model instances and varied motion reported; visual species/behavior audit pending. |
| R35 | Livestream Preservation | Untested in actual gameplay | 68 wildlife entries (67 embedded source configurations plus seasonal external link), 4 sky and 3 spacecraft configurations; exact preservation verified in source only. |
| R36 | Species and Stream Consistency | Untested in actual gameplay | Registry species association present; each feed subject/model/audio requires actual inspection. |
| R37 | Animal Stream Out-of-Order Behavior | Partially implemented | YT error flag and retry present; no verified out-of-order maintenance display and recovery. |
| R38 | Restore Spatial Livestream Audio | Broken | Owner reports audio regression. Distance formula exists, actual YT playback/volume unverified. |
| R39 | Preserve Existing Successful Audio | Partially implemented | Existing synth audio and volume controls retained; noise mix audit pending. |
| R40 | Calm Background Music | Partially implemented | Local café synthesized chords only; global background music and ducking missing. |
| R41 | Natural In-World Tutorial | Missing | No coherent optional arrival staff tutorial. |
| R42 | Staff Every Service Desk and Kiosk | Partially implemented | Some existing staff/keepers; every counter not staffed. |
| R43 | NPC Attention Behavior | Partially implemented | 3.7 non-quest visitors no longer pause simply on approach; quest approach pause narrowed. Real walking/dialogue acceptance pending. |
| R44 | Refine Branching Dialogue | Partially implemented | Branching exists; options overcrowded according to owner, rewrite pending. |
| R45 | Preserve Emotional Reactions | Partially implemented | Expressions, affinity and one-time gifts present; visual/behavior audit pending. |
| R46 | Do Not Advertise Quest Rewards in Dialogue | Partially implemented | Existing quest system may disclose rewards; dialogue audit pending. |
| R47 | Escort and Follow Quests | Partially implemented | Escort routes and save exist; unrelated dialogue blocking and follow behavior pending. |
| R48 | Quest Distribution | Partially implemented | 34 quest givers in existing districts; broader new geography distribution pending. |
| R49 | Subtle NPC Indicators | Partially implemented | Quest-only markers, spoken records; discreet configurable conversation indicators pending. |
| R50 | Organic Discoveries | Partially implemented | Physical ducks and independently existing penguin booth hints; true unlock state pending. |
| R51 | Improve Progression-Based Time | Partially implemented | 3.7 caps visible clock at 8 simulated minutes per second; monotonic high-water mark preserved. Broad periods optional pending. |
| R52 | Scheduled Attractions Must Actually Occur | Partially implemented | Five keeper encounters and diver cycle; actual presentations/music and other scheduled events missing. |
| R53 | Realistic Event Signage | Broken | Owner requests realistic schedules; existing arrival-trigger wording still present. |
| R54 | Keeper-Led Animal Presentations | Partially implemented | Keeper interactions and facts, substantial demonstrations pending. |
| R55 | Armadillo and Ambassador Animal Encounters | Partially implemented | Five existing handlers hold models with return thresholds; armadillo/further presentation missing. |
| R56 | Falconry Demonstration | Missing | No falconry demonstration. |
| R57 | Live Music | Missing | No actual live musicians; café audio is not a performance. |
| R58 | Preserve the Existing Observatory | Untested in actual gameplay | Existing observatory retained; four sky sources and spacecraft configurations unchanged. |
| R59 | Simplify Telescope Controls | Partially implemented | Direct prior/next command and bracket shortcut; station still has extra controls. |
| R60 | Correct Control Placement | Broken | Owner reports controls backward and sign obstructing; layout repair pending. |
| R61 | Physical Telescope Movement | Untested in actual gameplay | Physical slew and selected feed coupling code present. |
| R62 | Telescope Screen Transitions | Untested in actual gameplay | Animated sky/static transition code present, visual verification pending. |
| R63 | Unavailable Astronomical Streams | Missing | Astronomical image fallback not implemented. |
| R64 | Nighttime Observatory Experience | Partially implemented | Observatory terrace, lamps, training records; staff, events and astronomical fallback pending. |
| R65 | Preserve Wildlife Photography | Untested in actual gameplay | Camera, gallery and recognition implementation; real JPEG/visibility verification pending. |
| R66 | Photography Submission Booths | Partially implemented | Five photo labs and dedup ledger; staffing and real payout walkthrough pending. |
| R67 | Preserve the Physical Wildlife Journal | Partially implemented | Physical journal, photos and facts; clipping and taxonomy content gaps. |
| R68 | Pressed Penny Collecting | Partially implemented | Ten machines, 44 designs, album and PNG; physical operation/embossing and secret seasonal designs pending. |
| R69 | Achievement Booth | Missing | No staffed achievement booth. |
| R70 | Continue From Existing Willow Lake Development | Partially implemented | Willow Lake, 3 boats (one rentable), café and docking code preserved. Three rentable and third-person rides not yet implemented. |
| R71 | Complete Outstanding Date-Night Attractions | Partially implemented | Wheel, lake, garden, flower shop, carnival, pottery, portraits present; original gaps remain. |
| R72 | Wildlife Documentary Cinema | Missing | No authorized documentary cinema. |
| R73 | Expand Museum Information | Partially implemented | 34 displays, mostly short labels; substantive text/art expansion pending. |
| R74 | Continue Creative Exhibit Expansion | Partially implemented | Four additional habitats plus existing designs; 60 concept-by-concept audit and expansion pending. |
| R75 | Reconcile Original Encounter Libraries | Partially implemented | Original libraries retained; no individual concept audit completed. |
| R76 | Living Employee Routines | Partially implemented | Five groundskeepers and local routines; more staff tasks and visible supplies pending. |
| R77 | Aquarium Diver Encounters | Partially implemented | One diver cycle; wider tasks and visual verification pending. |
| R78 | Hidden Driveable Jeep | Missing | No driveable keeper Jeep. |
| R79 | Secret Monitoring Room | Missing | No secret monitoring room. |
| R80 | Functional Gag Items | Missing | Duck discoveries are not functional inventory gag items. |
| R81 | Continue Cute and Funny Encounters | Partially implemented | Five hidden duck encounters and some gifts; broad library pending. |
| R82 | Continue Secret Locations | Partially implemented | Penguin booth and duck secrets exist; other actual hidden rooms pending. |
| R83 | Encounter Technical Requirements | Partially implemented | Some stable IDs/cooldowns/discovery rewards; general encounter architecture pending. |
| R84 | Fundamental Downloadable Document Overhaul | Partially implemented | Simple existing PDFs and PNG/JPEG exports; authentic artifacts not achieved. |
| R85 | Admission Tickets | Missing | No personalized admission tickets. |
| R86 | Adoption Certificates | Partially implemented | Personalized adoption PNG exists; actual photo/seal/signatures and realistic format pending. |
| R87 | Wildlife Field Journals | Partially implemented | Physical journal and simple guide; full downloadable naturalist journal pending. |
| R88 | Astronomy Documents | Partially implemented | Star keepsake and observation records; authentic astronomy documents pending. |
| R89 | Pressed Penny Albums | Partially implemented | Numbered collector PNG export; authentic booklet art pending. |
| R90 | Postcards | Partially implemented | Simple PDF postcard; two-sided personalized photo card pending. |
| R91 | Other Downloadable Documents | Partially implemented | Some PDF/PNG/JPEG exports; full artifact overhaul pending. |
| R92 | Date Scrapbook | Missing | No date scrapbook. |
| R93 | Multiplayer Is Now an Authorized Development Priority | Missing | Authorized now; no actual second client or networking implemented. |
| R94 | Free Multiplayer Infrastructure | Blocked by a technical dependency | Free-tier research, architecture selection, potential service setup and two-client access required; no paid service authorized. |
| R95 | Private Multiplayer Rooms | Missing | No online room/networking or authoritative shared state exists; implement after multiplayer foundation. |
| R96 | Independent Players | Missing | No online room/networking or authoritative shared state exists; implement after multiplayer foundation. |
| R97 | Shared World Synchronization | Missing | No online room/networking or authoritative shared state exists; implement after multiplayer foundation. |
| R98 | Shared Arrival Experience | Missing | No online room/networking or authoritative shared state exists; implement after multiplayer foundation. |
| R99 | Player-to-Player Interactions | Missing | No online room/networking or authoritative shared state exists; implement after multiplayer foundation. |
| R100 | Mandatory Player-to-Player Gifting System | Missing | No online room/networking or authoritative shared state exists; implement after multiplayer foundation. |
| R101 | Inventory Item Exchanges | Missing | No online room/networking or authoritative shared state exists; implement after multiplayer foundation. |
| R102 | Shared Shopping and Dining | Missing | No online room/networking or authoritative shared state exists; implement after multiplayer foundation. |
| R103 | Shared Rides | Missing | No online room/networking or authoritative shared state exists; implement after multiplayer foundation. |
| R104 | Shared Photography | Missing | No online room/networking or authoritative shared state exists; implement after multiplayer foundation. |
| R105 | Two-Player Photo Booths | Missing | No online room/networking or authoritative shared state exists; implement after multiplayer foundation. |
| R106 | Cooperative Quests | Missing | No online room/networking or authoritative shared state exists; implement after multiplayer foundation. |
| R107 | Shared Discoveries and Random Encounters | Missing | No online room/networking or authoritative shared state exists; implement after multiplayer foundation. |
| R108 | Multiplayer Dialogue | Missing | No online room/networking or authoritative shared state exists; implement after multiplayer foundation. |
| R109 | Shared Morning-to-Night Progression | Missing | No online room/networking or authoritative shared state exists; implement after multiplayer foundation. |
| R110 | Shared Scheduled Events | Missing | No online room/networking or authoritative shared state exists; implement after multiplayer foundation. |
| R111 | Shared Observatory Experience | Missing | No online room/networking or authoritative shared state exists; implement after multiplayer foundation. |
| R112 | Multiplayer Communication | Missing | No online room/networking or authoritative shared state exists; implement after multiplayer foundation. |
| R113 | Shared Souvenirs and Scrapbooks | Missing | No online room/networking or authoritative shared state exists; implement after multiplayer foundation. |
| R114 | Multiplayer Save and Ownership Integrity | Missing | No online room/networking or authoritative shared state exists; implement after multiplayer foundation. |
| R115 | Reconnection and Session Recovery | Missing | No online reconnect/session recovery. |
| R116 | Reset Progress | Partially implemented | Confirmed reset exists, scope and multiplayer isolation/export pending. |
| R117 | Persistent Progress | Partially implemented | Legacy localStorage and IndexedDB retained; actual reload and additional progression fields pending. |
| R118 | Performance Optimization | Partially implemented | Lazy streams/distance animation and capped gallery; actual profiling/asset optimization pending. |
| R119 | Mandatory Actual Gameplay Testing | Blocked by a technical dependency | Local Chromium available but environment cannot resolve GitHub Pages. No live gameplay performed. Need reachable WebGL browser. |
| R120 | Mandatory Two-Client Multiplayer Testing | Blocked by a technical dependency | No multiplayer service or two actual clients configured. |
| R121 | REVISED DEVELOPMENT PRIORITY ORDER | Implemented but requiring refinement | New priority sequence appended and active; Priority 1 initial reconciliation and Priority 2 first correction increment. |
| R122 | FINAL EXECUTION DIRECTIVE | Partially implemented | Active development, docs and recovery branch; extensive remaining work. |

## Ratlaw 3.7 — first correction increment

- Backup `backup/park-life-3.6-before-ratlaw-directive`; code commit `c6d755c7abef8d556422bd620cb82c8c57b77d4d`. Original design retained; complete 122-section continuation directive appended to GAME_DESIGN.md. New order supersedes old phase order.
- Source-level rebrand to Ratlaw Animal Sanctuary, shorter intro, legacy save/IndexedDB identifiers preserved. Compact F1 controls panel; visible key labels and additional shortcuts; Space jump with gravity and crouched airborne legs, same horizontal collision barriers. Targeting now considers screen projection/range/approximate collider occlusion and actual physical plaque position, separates centered livestream interaction. Non-quest guests do not stop just because player approaches; quest pause narrowed. Clock caps at 8 simulated minutes per second. Removed mirror labels/prompts; actual relocation pending. Removed intrusive camera clarifications.
- 11 focused simulation checks passed (jump, repeat prevention, landing, seated/modal guards, projection/range/behind/wall rejection, capped clock); syntax and exact wildlife/museum/sky/registry/space-source parity checked on final commit. No full runtime regression on final 3.7 and no actual browser gameplay: local network DNS cannot resolve public GitHub Pages. No multiplayer or actual stream playback verified. Source baseline 68 wildlife, 34 museum, 4 sky, 3 spacecraft definitions; latest 3.6 reported 139 wildlife models, 105 NPCs, 44 pennies, 34 quests. Do not treat prior counts as visual verification. Continue Priority 2: journal clipping, map physical mode, signs, mirrors, bat cavern and mesh/stream issues. Priority 1 library concept reconciliation and per-exhibit verification remain open.
