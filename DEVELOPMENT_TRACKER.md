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
| 5 | Every New Animal or Astronomical Exhibit Requires a New Stream | Not started | No new exhibits authorized; require verified relevant live source before future additions. |
| 6 | Mandatory Exhibit and Livestream Consistency | Partially implemented | 2.5 replaces generic templates with named assignments for all 64 entries, including penguins, seals, manatees, otters, bats and reptiles. Mixed-camera subjects representative, not asserted exact live presence. Actual source-ID and visual verification pending. |
| 7 | Central Exhibit Registry | Partially implemented | 2.5 name-keyed runtime registry W-001 through W-064 records primary/secondary model IDs, habitat modes, counts, provider/source and unverified status. More metadata, photography, merchandise and asset IDs pending. |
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
| 19 | Species-Accurate Animal Models | Partially implemented | 50 procedural types with articulated bodies, textures, distinct silhouettes and markings. No imported rigs. Stylized anatomy, relative scale and visual quality need in-browser review. |
| 20 | Ground Contact and Habitat Boundaries | Partially implemented | 3.0 targeted z-fighting fix: habitat pocket top surfaces previously exactly coplanar with main pavilion floor. Raised solid substrates 0.045 m and moved associated model origins with them; adjusted water depth bound. Real WebGL visual inspection and broader mesh audit pending. |
| 21 | Animal Animation | Partially implemented | 2.5 individual rest/walk timing, gait, head/tail/ear/trunk motion, fin strokes, jelly pulsing, hovering, bat roost motion and reptile motion. Full behavioral animation set remains pending. |
| 22 | Species-Specific Behavior | Partially implemented | 2.5 species-specific locomotion and idle variants; climbing, social play, grooming, nesting, feeding and other deeper behaviors not complete. |
| 23 | Wildlife Intelligence and Individual Personalities | Partially implemented | 2.5 independent seeded rest/walk decisions and timing for walking animals. Named personalities, age/size/social decisions pending. |
| 24 | Naturalistic Habitats | Partially implemented | 2.5 dedicated foreground model pockets, perches/roosts, dry penguin shelves, selective reef/kelp decoration, shallow simulated alligator pool, browse vegetation and polar rock details. Full naturalistic habitat redesign pending. |
| 25 | Animal Audio | Partially implemented | 2.5 adds low-volume, intermittent synthetic local wolf/elephant/penguin and other appropriate cues while retaining district audio. Field recordings, full species coverage and listening tests pending. |
| 26 | Realistic Park Geography | Partially implemented | 2.6 retains five districts and all attractions; adds four landscaped rest courts (8 seats/benches), scenic Willow Bridge crossing, linked existing side promenades, directory signs and mounted maps. Full nonlinear geography, lakes, service roads, hills and shortcuts still pending. |
| 27 | Progression-Based Time System | Partially implemented | 2.6 persistent forward-only z-route high-water mark, 08:00–21:00, gradual clock and lighting interpolation, no idle or repeat progress; quick travel explicitly advances only forward; pagehide save. Simulated behavior checked; real-browser reload and visuals pending. |
| 28 | Suggested Daily Journey | Partially implemented | 2.6 adapts existing order to morning Wildlands, midday Aviary, afternoon Ocean, dusk Hidden Kingdom and nighttime Observatory. Future attractions not built or scheduled. |
| 29 | Arrival-Coordinated Scheduled Events | Partially implemented | 2.6 five arrival-triggered keeper presentations wrap existing animal encounters; 8 seconds of preparation only while nearby and exploring, repeatable on demand, no expiration. Full scheduled entertainment, feeding, diving and show systems pending. |
| 30 | Post-Finale Nighttime Exploration | Partially implemented | 2.6 final route milestone sets night exploration without closing park; earlier regions remain accessible and clock never reverses. Simulated backtracking checked; planned fireworks/finale attractions pending. |
| 31 | Complete Park Map Redesign | Partially implemented | 2.6 coordinate-derived illustrated map, actual exhibit locations, 165 searchable public entries, player and destination marker, optional obstacle-aware local route guidance, quick travel, schedule and zoom. Map labels/layout and route coverage require actual desktop review. |
| 32 | Physical Handheld Map | Partially implemented | 2.6 first-person map held in modeled hands with unfolding animation, interactive map panel, PDF brochure download. Six-object PDF/xref structure checked with stub JPEG, actual print/browser appearance pending. |
| 33 | Physical Navigation and Signage | Partially implemented | 2.6 23 public directory signs/boards including 10 mounted location-specific maps, plus existing signs and guides. Physical navigation and accessibility audit pending. |
| 34 | Toggleable Floating Labels | Partially implemented | 2.9.1 owner revision: overhead quest icons only, range presets and off mode; physical signs, E interaction prompt and explicit destination navigation retained. Mock checks passed; visual acceptance pending. |
| 35 | Cinematic Mode | Partially implemented | 2.6 H cinematic toggle independently hides exploration HUD and restores previous preset. Photo system not yet implemented; modal interfaces remain usable. |
| 36 | Greatly Expand the Zoo | Partially implemented | 64 existing wildlife exhibits; further expansion not yet authorized. |
| 37 | Creative Exhibit Catalog | Not started | Catalog of 60 future creative exhibits; do not treat current similar scenery as completion. |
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
| 48 | Wildlife Photograph Recognition | Partially implemented | 2.9 entity registry uses wildlife IDs, named farmyard animals, keeper ambassadors, enclosure plaques, museum groups and photo labs. Frustum, distance, projected size and opaque-mesh ray tests; actual geometric accuracy/occlusion and broader attraction/botanical/astronomy recognition pending. No baby or rare claims fabricated. |
| 49 | Wildlife Photography Submission Booths | Partially implemented | 2.9 five physical Field Photo Labs, one per district, map and proximity interaction, individual and submit-all options; photos retained. All five approaches passed simulated validity check; real placement pending. |
| 50 | Suggested Photography Rewards | Partially implemented | 2.9 globally one-time $50 species, $25 individual/enclosure/museum/attraction, $35 observed behavior; 9 challenges $150–$1,000. Atomic wallet/ledger save and duplicate/deletion protections. Values adjusted to existing economy; rarity tiers, exceptional bonus and full balancing pending. |
| 51 | Photograph Evaluation | Partially implemented | 2.9 five explained ratings based on visibility, framing, size and distance. Scenic photos allowed without a recognized subject. Actual score calibration and rarity/weather factors pending. |
| 52 | Photography Challenges | Partially implemented | 2.9 nine permanent challenges: five birds, swimming penguin, five ocean species, three cave wildlife types, five museum entries, four district species collections. Actual recorded entities/behaviors; rotating challenges and unbuilt events pending. |
| 53 | Zoological Field Journal | Partially implemented | 2.9 physical journal adds photo progress, challenges and per-discovered-type illustrated pages with highest-rated or player-selected photo; field guide uses existing exhibit facts and discovered behaviors. Scientific taxonomy/ranges/diets/conservation entries and unknown silhouettes remain pending. |
| 54 | Photography Equipment Shop | Partially implemented | 2.9 equipment available at photo labs: 6x telephoto, 0.65x wide-angle and rose strap. Free camera remains sufficient. Macro/night/tripod/filter/body upgrades pending. |
| 55 | Quest Givers Throughout the Entire Park | Partially implemented | 3.0 adds 20 roaming request visitors across existing courts and attractions, 30 total / six per district. Hidden dialogue and evening quest added; unbuilt future areas pending. |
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
| 66 | Dialogue-Triggered World Discoveries | Not started | No conversation-unlocked attractions. |
| 67 | Independent Discovery Must Remain Important | Partially implemented | Free exploration and discovery stamps; unadvertised secrets pending. |
| 68 | Dialogue-Triggered Encounter Library | Not started | Dialogue encounter library pending. |
| 69 | NPC Information Networks | Not started | NPC information networks pending. |
| 70 | Consequences Without Excessive Punishment | Not started | Social consequence system pending. |
| 71 | Technical Dialogue Implementation | Partially implemented | Scripted dialogue functions; modular branching/state architecture pending. |
| 72 | Functional Pressed Penny Machines | Partially implemented | 3.1 ten physical presses, two per district, four designs each, contextual E interaction, visible coin/crank/output models, three timed crank turns and mechanical cues. $1–$2 charged only on completion; cancellation and duplicate guards. Real browser acceptance pending. |
| 73 | Unique Penny Designs | Partially implemented | 3.1 40 numbered regional designs with copper-toned illustrated/name artwork; commemorative designs priced $2. Secret, seasonal, event-limited and future attraction designs pending. |
| 74 | Pressed Penny Album | Partially implemented | 3.1 saved album interface, empty slots, regional filters, dates, discovered machine location, map marking, completion percentage and PNG export. Regional $25 and full $100 completion rewards. Physical held album, detailed embossed artwork and visual acceptance pending. |
| 75 | Functional Shops | Partially implemented | 3.1 adds carryable sea otter plush, owl figurine, moon ornament and mug to existing district shops; existing immediate-use purchase flow and avatar props retained. More shop types and all planned merchandise pending. |
| 76 | Animal Feeding Experiences | Partially implemented | Existing farmyard approved feeding retained; additional species-specific feeding experiences not implemented in 3.1. |
| 77 | Symbolic Animal Adoption | Partially implemented | 3.1 Wildlands adoption desk offers all 136 modeled wildlife/farm individuals; saved symbolic records, existing exhibit facts and available player photos, personalized PNG certificates. Full taxonomy, conservation status and individual personality profiles pending. |
| 78 | Underwater Observation Tunnel | Not started | Underwater observation tunnel pending. |
| 79 | Butterfly Conservatory | Not started | Butterfly conservatory pending. |
| 80 | Ferris Wheel | Not started | Ferris wheel pending. |
| 81 | Swan Boats | Not started | Swan boats pending. |
| 82 | Lakeside Cafés and Restaurants | Partially implemented | Ice cream garden, picnic tables and Nocturne Café; lakeside dining pending. |
| 83 | Moonlight Garden | Not started | Moonlight garden pending. |
| 84 | Park Transportation | Not started | Park transportation pending. |
| 85 | Carnival Games | Partially implemented | Five discovery quizzes; physical carnival games pending. |
| 86 | Paint-Your-Own Pottery | Not started | Pottery pending. |
| 87 | Flower Shop | Partially implemented | 2.7 bouquet is available through existing gift shop, with first/third-person carry and reflection. Dedicated flower shop, selection and gift mechanics remain pending. |
| 88 | Wishing Fountain | Not started | Wishing fountain pending. |
| 89 | Personalized Admission Tickets | Not started | Personalized tickets pending. |
| 90 | Souvenir Photo Booths | Not started | Souvenir photo booths pending. |
| 91 | Hidden Personal Messages | Not started | Host preparation/personal messages pending. |
| 92 | Jukeboxes and Music | Not started | Jukebox/music pending. |
| 93 | Hanukkah Celebration | Not started | Configurable Hanukkah celebration pending. |
| 94 | Scheduled Entertainment | Not started | Scheduled entertainment pending. |
| 95 | Keeper Talks and Animal Presentations | Partially implemented | Five supervised keeper encounters; scheduled presentations pending. |
| 96 | Live Music | Not started | Live music pending. |
| 97 | Illuminated Fountain Shows | Not started | Fountain shows pending. |
| 98 | Evening Fireworks | Not started | Fireworks pending. |
| 99 | Employee Routines | Partially implemented | Wandering guests, staffed counters and court hosts; independent routines pending. |
| 100 | Keeper Vehicles | Not started | Keeper vehicles pending. |
| 101 | Aquarium Divers | Not started | Aquarium divers pending. |
| 102 | Ambassador Animal Encounters | Partially implemented | Five modeled keeper encounters and return thresholds; expanded ambassador encounters pending. |
| 103 | Guests as Living Characters | Partially implemented | Walking, sitting, pausing to talk; independent behavior pending. |
| 104 | Encounter System | Not started | Random encounter framework pending. |
| 105 | Cute Animal Encounters | Not started | Random cute encounters pending. |
| 106 | Funny and Heartwarming Guest Encounters | Not started | Random guest encounters pending. |
| 107 | Employee and Zookeeper Encounters | Not started | Random employee encounters pending. |
| 108 | Secret Rooms and Unexpected Locations | Not started | Secret rooms pending. |
| 109 | Interactive Environmental Quirks | Not started | Environmental quirks pending. |
| 110 | Running Jokes and Recurring Characters | Not started | Running jokes pending. |
| 111 | Romantic and Wholesome Encounters | Not started | Romantic encounters pending. |
| 112 | Rare and Unexpected Events | Not started | Rare events pending. |
| 113 | Fundamental PDF Redesign | Partially implemented | Three simple PDF souvenirs, structural test only; authentic redesign pending. |
| 114 | Admission Tickets | Not started | Admission ticket documents pending. |
| 115 | Animal Adoption Certificates | Not started | Adoption certificates pending. |
| 116 | Wildlife Field Journal | Partially implemented | Downloadable simple field guide; authentic illustrated journal pending. |
| 117 | Astronomy Observation Documents | Partially implemented | Star map keepsake PDF; accurate observation records pending. |
| 118 | Pressed Penny Collection Documents | Not started | Pressed penny documents pending. |
| 119 | Postcards | Partially implemented | Simple postcard PDF; authentic redesign pending. |
| 120 | Additional Authentic Artifacts | Not started | Additional documents pending. |
| 121 | Comprehensive Digital Scrapbook | Not started | Scrapbook pending. |
| 122 | Authentic Scrapbook Design | Not started | Scrapbook design pending. |
| 123 | Beautiful Nighttime Environment | Partially implemented | Night observatory lighting; park-wide nighttime environment pending. |
| 124 | Distinct Environmental Identities | Partially implemented | Five district themes and audio; visual refinements pending. |
| 125 | Relaxation and Scenic Exploration | Partially implemented | Benches, picnic tables and viewing; expanded relaxation pending. |
| 126 | Weather and Environmental Changes | Not started | Weather pending. |
| 127 | Balanced Gameplay Loop | Partially implemented | 3.1 adds inexpensive collectible purchases, one-time regional/full collection completion bonuses, adoption purchases and one-time social gifts. Prices chosen to fit current park economy; balancing pending. |
| 128 | Save System | Partially implemented | 3.1 save includes pennies, machine discoveries, collection awards, adoption records and gifts in existing save payload, including photo payout writes. Mock serialization passed; real reload pending. |
| 129 | Performance Optimization | Partially implemented | 2.9 JPEG width up to 1280px, 120 photos/24 MB cap, five-card gallery pagination and shutter-only recognition. Actual raycast/render latency and memory profiling pending. |
| 130 | Interface and Accessibility | Partially implemented | 2.7 appearance menu and camera shortcut choice (V/B/C/T), P poses. Broad input remapping/accessibility pending. |
| 131 | Mandatory Functional Standards | Partially implemented | 3.1 27 simulated checks passed covering startup, placement, map, quest preservation, pressing/cancel/dedup, regional payout, album/export paths, adoption, carry props, gifts and saved data. Source parity and syntax verified. |
| 132 | Mandatory Gameplay Testing | Partially implemented | 3.1 actual browser rendering, animation, export image quality, persistent reload and full collection completion playthrough pending. |
| 133 | DEVELOPMENT PRIORITY ORDER | In development | Priority 8 first collecting/economy implementation committed (3.1); additional feeding, hidden/seasonal designs, physical album and broader economy features pending. Priority 9 living world not started. |
| 134 | FINAL EXECUTION REQUIREMENTS | Partially implemented | 3.1 pre-change backup, preserved exact wildlife/museum/sky, wildlife registry and spacecraft configurations; no added dependencies or streams. |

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
