# Development Tracker — After the Tide

Baseline: December 7, 2026 • Park Life 2.3 • source commit `88b999b03468c0f10da2974a63380c3dd5b1771e`.

Authority: [GAME_DESIGN.md](GAME_DESIGN.md). The owner authorizes each gameplay phase separately. This baseline is a source audit, not real-browser acceptance testing. No feature is marked Tested and functioning solely because code or simulated tests exist.

Status vocabulary: Not started; In development; Partially implemented; Implemented but untested; Tested and functioning; Blocked by a technical dependency.

| § | Requirement | Status | Evidence / remaining work |
|---|---|---|---|
| 1 | DEVELOPMENT DIRECTIVE | Implemented but untested | Master directive stored; phase-by-phase approval and documentation established. |
| 2 | ABSOLUTE FEATURE PRESERVATION REQUIREMENT | Partially implemented | Backup branch and code inventory established; full actual-game regression remains pending. |
| 3 | OVERALL GAME VISION | Partially implemented | Five districts, live viewing, shops, farmyard, NPCs, astronomy; substantial expansion pending. |
| 4 | Livestreams Are a Foundational Feature | Partially implemented | Existing configured sources retained; individual current playback unverified. |
| 5 | Every New Animal or Astronomical Exhibit Requires a New Stream | Not started | No new exhibits authorized; require verified relevant live source before future additions. |
| 6 | Mandatory Exhibit and Livestream Consistency | Partially implemented | Current procedural templates can mismatch species; audit and repair required. |
| 7 | Central Exhibit Registry | Partially implemented | Baseline exhibit register derived from code; runtime IDs, model IDs and verification pending. |
| 8 | Creative Livestream Integration | Partially implemented | Recessed windows and booths; unconventional integrations pending. |
| 9 | Livestream Reliability | Partially implemented | Proximity loading, attribution, volume; availability, fallbacks and playback checks pending. |
| 10 | Absolute Mouse and Control Requirements | Partially implemented | Panel auto release and attempted reacquire; actual browser controls not verified. |
| 11 | Physical Buttons Must Directly Operate Objects | Partially implemented | Physical telescope console opens menu; direct physical controls outstanding. |
| 12 | Universal Interaction Prompts | Partially implemented | Crosshair prompts, nearby guide and labels; universal object coverage unverified. |
| 13 | Third-Person Camera Overhaul | Implemented but untested | V cycles 3 modes; collision and actual appearance unverified. |
| 14 | Player Character Animation | Partially implemented | Procedural avatar and basic gait, seating, holding and consumption; broader animations pending. |
| 15 | Player Reflections | Not started | No verified reflection system. |
| 16 | Physical First-Person Interactions | Partially implemented | Food, animals, journal and feeding props; physical map/camera/flowers/penny mechanisms pending. |
| 17 | Audio Balancing | Partially implemented | Synthetic district ambience, proximity audio and mute; gain balancing and independent sliders pending. |
| 18 | Critical Animal Audit | Partially implemented | Procedural models present; visible species-level audit pending. |
| 19 | Species-Accurate Animal Models | Partially implemented | Generic procedural animal models; species-accurate assets pending. |
| 20 | Ground Contact and Habitat Boundaries | Partially implemented | Enclosure geometry and constrained farmyard; contact and aquatic boundaries unverified. |
| 21 | Animal Animation | Partially implemented | Simple idle/swim/gait animations; comprehensive behavior animations pending. |
| 22 | Species-Specific Behavior | Partially implemented | Limited procedural behavior; species-specific repertoire pending. |
| 23 | Wildlife Intelligence and Individual Personalities | Partially implemented | Named farmyard animals, basic wandering; full personalities and decision-making pending. |
| 24 | Naturalistic Habitats | Partially implemented | Recessed habitat geometry and plants; richer species-appropriate habitat design pending. |
| 25 | Animal Audio | Partially implemented | Synthesized district calls; species-specific recordings/spatial mapping pending. |
| 26 | Realistic Park Geography | Partially implemented | Five connected districts, courts and paths; major geographic redesign pending. |
| 27 | Progression-Based Time System | Not started | District lighting exists, but no persistent forward-only day progression. |
| 28 | Suggested Daily Journey | Not started | Morning-to-night journey milestones pending. |
| 29 | Arrival-Coordinated Scheduled Events | Not started | Arrival-scheduled events pending. |
| 30 | Post-Finale Nighttime Exploration | Partially implemented | Free backtracking exists; finale/night persistence pending. |
| 31 | Complete Park Map Redesign | Partially implemented | Schematic map and district jumps, not geographic brochure. |
| 32 | Physical Handheld Map | Not started | Physical map and downloadable brochure pending. |
| 33 | Physical Navigation and Signage | Partially implemented | Mounted signs and court hosts; comprehensive physical wayfinding pending. |
| 34 | Toggleable Floating Labels | Partially implemented | Floating labels exist; category settings, presets and persistence pending. |
| 35 | Cinematic Mode | Not started | Cinematic HUD mode pending. |
| 36 | Greatly Expand the Zoo | Partially implemented | 64 existing wildlife exhibits; further expansion not yet authorized. |
| 37 | Creative Exhibit Catalog | Not started | Catalog of 60 future creative exhibits; do not treat current similar scenery as completion. |
| 38 | Observatory Preservation | Partially implemented | Existing observatory, telescope, sky screen and spacecraft terminal preserved; playback unverified. |
| 39 | Nighttime Observatory Progression | Partially implemented | Night-themed district; arrival-coordinated opening pending. |
| 40 | Giant Physically Moving Telescope | Partially implemented | Telescope and dome rotate; independent tilt, magnification, mechanics pending. |
| 41 | Physical Telescope Controls | Partially implemented | Console/menu switches sky source; direct buttons pending. |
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
| 75 | Functional Shops | Partially implemented | Eight shops/counters and 20 items, basic use/equip/download; physical displays and verification pending. |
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
| 128 | Save System | Partially implemented | Existing localStorage wallet, bag, equipped, completion and pet/feed counters; broader data and compatibility tests pending. |
| 129 | Performance Optimization | Partially implemented | Region visibility and feed limits; real browser profiling pending. |
| 130 | Interface and Accessibility | Partially implemented | Basic interfaces and shortcuts; graphics/audio/accessibility settings pending. |
| 131 | Mandatory Functional Standards | Partially implemented | Functional standards established; per-feature verification required. |
| 132 | Mandatory Gameplay Testing | Partially implemented | Previous mock-runtime checks only; actual desktop playthrough outstanding. |
| 133 | DEVELOPMENT PRIORITY ORDER | Implemented but untested | Priority order recorded; no gameplay phase individually authorized yet. |
| 134 | FINAL EXECUTION REQUIREMENTS | Partially implemented | Documentation baseline and preserved source; ongoing execution gates apply. |

## Preservation and regression gate

- [x] Snapshot source commit on `backup/park-life-2.3-before-master-plan`.
- [x] Enumerate configured wildlife, museum and sky entries from source.
- [x] Preserve game source and existing localStorage schema during documentation setup.
- [ ] Real desktop playthrough, console and performance profiling.
- [ ] Individual exhibit, species/model, sound and livestream availability/authorization audit.
- [ ] Actual interface, camera, purchase, animal, quest, PDF and save/reload regression checks.

Priorities 1–13: follow §133 in order; first authorized gameplay pass should address Priority 1 (preservation/stability), not broad feature additions. Record changes, tests, blockers and any temporary regressions in CHANGELOG.md.
