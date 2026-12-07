# Development Tracker — After the Tide

Baseline: December 7, 2026 • Park Life 2.3 • source commit `88b999b03468c0f10da2974a63380c3dd5b1771e`.

Authority: [GAME_DESIGN.md](GAME_DESIGN.md). The owner authorizes each gameplay phase separately. This baseline is a source audit, not real-browser acceptance testing. No feature is marked Tested and functioning solely because code or simulated tests exist.

Status vocabulary: Not started; In development; Partially implemented; Implemented but untested; Tested and functioning; Blocked by a technical dependency.

| § | Requirement | Status | Evidence / remaining work |
|---|---|---|---|
| 1 | DEVELOPMENT DIRECTIVE | Implemented but untested | Master directive stored; phase-by-phase approval and documentation established. |
| 2 | ABSOLUTE FEATURE PRESERVATION REQUIREMENT | Partially implemented | 2.6 preserves exact wildlife/museum/sky, runtime animal registry and ISS configuration data; backup branch created from pre-change main. Mock regressions passed; browser acceptance pending. |
| 3 | OVERALL GAME VISION | Partially implemented | Five districts, live viewing, shops, farmyard, NPCs, astronomy; substantial expansion pending. |
| 4 | Livestreams Are a Foundational Feature | Partially implemented | All existing stream configurations preserved. 63 wildlife player configurations plus seasonal RattleCam research entry; current playback and permissions not individually verified. |
| 5 | Every New Animal or Astronomical Exhibit Requires a New Stream | Not started | No new exhibits authorized; require verified relevant live source before future additions. |
| 6 | Mandatory Exhibit and Livestream Consistency | Partially implemented | 2.5 replaces generic templates with named assignments for all 64 entries, including penguins, seals, manatees, otters, bats and reptiles. Mixed-camera subjects representative, not asserted exact live presence. Actual source-ID and visual verification pending. |
| 7 | Central Exhibit Registry | Partially implemented | 2.5 name-keyed runtime registry W-001 through W-064 records primary/secondary model IDs, habitat modes, counts, provider/source and unverified status. More metadata, photography, merchandise and asset IDs pending. |
| 8 | Creative Livestream Integration | Partially implemented | Recessed windows and booths; unconventional integrations pending. |
| 9 | Livestream Reliability | Partially implemented | 2.4 retry, enlarged player and errors retained. 2.5 source-aware simulated foreground; provider-specific live/replay status and alternatives remain pending. |
| 10 | Absolute Mouse and Control Requirements | Partially implemented | 2.4 central modal state, clears drag/keys, automatic mouse release and restore request, browser-policy resume fallback, keyboard focus and closure. Simulated checks passed; actual pointer-lock verification pending. |
| 11 | Physical Buttons Must Directly Operate Objects | Partially implemented | 2.4 previous/next physical telescope buttons depress and directly switch camera; no redundant menu. Other controls and browser visual verification pending. |
| 12 | Universal Interaction Prompts | Partially implemented | 2.4 contextual direct-button targeting and proximity/facing selection; no new universal object audit. |
| 13 | Third-Person Camera Overhaul | Implemented but untested | V cycles 3 modes; collision and actual appearance unverified. |
| 14 | Player Character Animation | Partially implemented | Procedural avatar and basic gait, seating, holding and consumption; broader animations pending. |
| 15 | Player Reflections | Not started | No verified reflection system. |
| 16 | Physical First-Person Interactions | Partially implemented | 2.4 fixes held-food reset/interruption and journal closure; physical map/camera/flowers/penny mechanisms remain pending. |
| 17 | Audio Balancing | Partially implemented | 2.4 reduces continuous noise gain by 30%; adds saved master, environment/crowds, animal calls, interface and live audio sliders. No separate music/weather/attraction channels yet; actual listening test pending. |
| 18 | Critical Animal Audit | Partially implemented | 2.5 every registered wildlife exhibit instantiates foreground models in simulation; 130 model instances across 50 procedural types; actual visual inspection and rendering failures still outstanding. |
| 19 | Species-Accurate Animal Models | Partially implemented | 50 procedural types with articulated bodies, textures, distinct silhouettes and markings. No imported rigs. Stylized anatomy, relative scale and visual quality need in-browser review. |
| 20 | Ground Contact and Habitat Boundaries | Partially implemented | 2.5 uses Three.js Box3 origin correction, yaw-conservative footprint sizing, bounded horizontal travel and water depth limits. Approximate mock bounds pass, actual animated mesh collisions/grounding not fully verified. |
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
| 34 | Toggleable Floating Labels | Partially implemented | 2.6 Full/Minimal/Immersive presets (N), saved category settings for existing content; future photo/penny/transport controls reserved; NPC new-conversation marker and destination/distance settings. Visual and category coverage pending. |
| 35 | Cinematic Mode | Partially implemented | 2.6 H cinematic toggle independently hides exploration HUD and restores previous preset. Photo system not yet implemented; modal interfaces remain usable. |
| 36 | Greatly Expand the Zoo | Partially implemented | 64 existing wildlife exhibits; further expansion not yet authorized. |
| 37 | Creative Exhibit Catalog | Not started | Catalog of 60 future creative exhibits; do not treat current similar scenery as completion. |
| 38 | Observatory Preservation | Partially implemented | Existing observatory, telescope, sky screen and spacecraft terminal preserved; playback unverified. |
| 39 | Nighttime Observatory Progression | Partially implemented | Night-themed district; arrival-coordinated opening pending. |
| 40 | Giant Physically Moving Telescope | Partially implemented | 2.4 stops dome rotation per master §40; telescope still physically rotates. Tilt, magnification, motor sounds and mechanics pending. |
| 41 | Physical Telescope Controls | Partially implemented | 2.4 physical previous/next sky-camera buttons directly rotate telescope; tilt, zoom, reset and continuous movement pending. |
| 42 | Telescope-Linked Livestream Screen | Partially implemented | Four sky sources plus two configured ISS sources; playback and expanded source research pending. |
| 43 | Functional Simulated Astronomical Viewing | Not started | No functional simulated eyepiece. |
| 44 | Astronomical Discoveries | Partially implemented | Sky camera souvenir; astronomy discovery records pending. |
| 45 | Observatory Atmosphere and Encounters | Partially implemented | Observatory environment, guests, benches and keeper; special encounters pending. |
| 46 | Default Player Camera | Not started | No gameplay photography camera. |
| 47 | Persistent Photo Gallery | Not started | No persistent photo gallery. |
| 48 | Wildlife Photograph Recognition | Not started | No entity-based photo recognition. |
| 49 | Wildlife Photography Submission Booths | Not started | No submission booths. |
| 50 | Suggested Photography Rewards | Not started | No photo reward system. |
| 51 | Photograph Evaluation | Not started | No photo evaluation. |
| 52 | Photography Challenges | Not started | No photo challenges. |
| 53 | Zoological Field Journal | Partially implemented | Six-page physical journal; species entries and photo integration pending. |
| 54 | Photography Equipment Shop | Not started | No photography equipment shop. |
| 55 | Quest Givers Throughout the Entire Park | Partially implemented | 10 quests positioned near district entrances; wider distribution pending. |
| 56 | Quest Indicators | Partially implemented | Gold markers; full state indicators and independent toggle pending. |
| 57 | Multiple Simultaneous Quests | Partially implemented | Single active quest; multiple/persistent quests pending. |
| 58 | Physical Quest Journal | Partially implemented | Physical journal; complete quest records and pinning pending. |
| 59 | Quest Examples | Partially implemented | Escort and lost doll missions; additional objective types pending. |
| 60 | Meaningful Branching Dialogue | Partially implemented | Linked follow-up dialogue; meaningful branches pending. |
| 61 | Facial Expressions and Emotional Reactions | Partially implemented | Basic frown/smile; broad emotional reactions pending. |
| 62 | Individual NPC Personalities | Partially implemented | Named staff and scripted visitors; unique recurring personalities pending. |
| 63 | Persistent Relationships and Conversation Memory | Not started | No persistent NPC disposition system. |
| 64 | Subtle Spoken-To NPC Indicators | Not started | No stable spoken-to/new-dialogue indicator. |
| 65 | Rewards for Natural Social Interaction | Partially implemented | Quest, quiz, keeper and stamp rewards; spontaneous social rewards pending. |
| 66 | Dialogue-Triggered World Discoveries | Not started | No conversation-unlocked attractions. |
| 67 | Independent Discovery Must Remain Important | Partially implemented | Free exploration and discovery stamps; unadvertised secrets pending. |
| 68 | Dialogue-Triggered Encounter Library | Not started | Dialogue encounter library pending. |
| 69 | NPC Information Networks | Not started | NPC information networks pending. |
| 70 | Consequences Without Excessive Punishment | Not started | Social consequence system pending. |
| 71 | Technical Dialogue Implementation | Partially implemented | Scripted dialogue functions; modular branching/state architecture pending. |
| 72 | Functional Pressed Penny Machines | Not started | Pressed pennies pending. |
| 73 | Unique Penny Designs | Not started | Penny designs pending. |
| 74 | Pressed Penny Album | Not started | Penny album pending. |
| 75 | Functional Shops | Partially implemented | 2.4 guards stale purchase callbacks, validates shop stock catalog, preserves partial snack in save, clears held state on reset. Purchase/consume simulated tests passed; desktop shop UI and cosmetic rendering pending. |
| 76 | Animal Feeding Experiences | Partially implemented | Farmyard approved feed, keeper encounters, reach animation; expanded feeding pending. |
| 77 | Symbolic Animal Adoption | Not started | Symbolic adoption pending. |
| 78 | Underwater Observation Tunnel | Not started | Underwater observation tunnel pending. |
| 79 | Butterfly Conservatory | Not started | Butterfly conservatory pending. |
| 80 | Ferris Wheel | Not started | Ferris wheel pending. |
| 81 | Swan Boats | Not started | Swan boats pending. |
| 82 | Lakeside Cafés and Restaurants | Partially implemented | Ice cream garden, picnic tables and Nocturne Café; lakeside dining pending. |
| 83 | Moonlight Garden | Not started | Moonlight garden pending. |
| 84 | Park Transportation | Not started | Park transportation pending. |
| 85 | Carnival Games | Partially implemented | Five discovery quizzes; physical carnival games pending. |
| 86 | Paint-Your-Own Pottery | Not started | Pottery pending. |
| 87 | Flower Shop | Not started | Flower shop pending. |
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
| 127 | Balanced Gameplay Loop | Partially implemented | Purchases, quests, stamps and quiz rewards; integrated economy pending. |
| 128 | Save System | Partially implemented | 2.6 extends original save key with route high-water, night completion, attended presentations, navigation preferences and spoken-to flags. Existing save fields preserved; browser reload and migration verification pending. |
| 129 | Performance Optimization | Partially implemented | 2.5 shared textured material cache, region-scoped model animation; browser performance and draw-call profiling pending. |
| 130 | Interface and Accessibility | Partially implemented | 2.6 saved navigation settings, N/H shortcuts, searchable map, map zoom and navigation hints. Broader accessibility/graphics remapping pending. |
| 131 | Mandatory Functional Standards | Partially implemented | 2.6 exact source/registry parity and 27 simulated runtime checks; PDF structure check. Real browser acceptance remains outstanding. |
| 132 | Mandatory Gameplay Testing | Partially implemented | 2.6 final lightweight DOM/Three.js simulation passed 27 checks across day, map, navigation, arrival events, finale, all five districts and existing interactions. No actual WebGL browser or individual stream verification available. |
| 133 | DEVELOPMENT PRIORITY ORDER | In development | Priority 1 and 2 implementation passes committed, browser acceptance pending. Priority 3 authorized: 2.6 geography/progression implementation pass committed; larger geography, remaining scheduled events and real-world acceptance pending. Priority 4 not started. |
| 134 | FINAL EXECUTION REQUIREMENTS | Partially implemented | 2.6 all source configurations and prior attractions retained, documented backup and regression evidence. No new wildlife or streams, no new dependencies. Remaining features tracked. |

## Preservation and regression gate

- [x] Snapshot source commit on `backup/park-life-2.3-before-master-plan`.
- [x] Enumerate configured wildlife, museum and sky entries from source.
- [x] Preserve game source and existing localStorage schema during documentation setup.
- [ ] Real desktop playthrough, console and performance profiling.
- [ ] Individual exhibit, species/model, sound and livestream availability/authorization audit.
- [ ] Actual interface, camera, purchase, animal, quest, PDF and save/reload regression checks.

Priorities 1–13: follow §133 in order. Priority 1 authorized; Park Life 2.4 stabilization implementation pass complete, browser acceptance pending. Priority 2 authorized; Park Life 2.5 animal overhaul implementation pass complete, actual visual and source acceptance pending. Priority 3 authorized; Park Life 2.6 geography/progression implementation pass complete, acceptance pending. Priority 4 awaits authorization. Record changes, tests, blockers and any temporary regressions in CHANGELOG.md.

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
