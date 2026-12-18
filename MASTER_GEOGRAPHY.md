# Ratlaw Master Geography

## Dev route inspection — Ratlaw 3.16.14

The DEVMENU includes an **Unlock expansion gates** control for its local memory-only test session. It temporarily reveals all non-secret closed route meshes, hides their gate barriers, and lets the tester walk the full reserved route network, including routes over water. The master map indicates this temporary mode. Normal play keeps those gates closed; ending/reloading the test session resets the override. NPC home anchors resolve into master coordinates against each actor’s stable home region. Resting guests are assigned from the actual district scene root before converting their world coordinates to that district’s local origin; this avoids misassigning a bench when master-map Z bands overlap. Legacy region bounds cover the full existing Wildlands, Hidden Kingdom and Observatory footprints. This only provides access to inspect the geography framework. Planned district terrain, attractions, transport and secret content remain staged.


The main present-day park uses a non-linear lake-centered layout. The old north–south ribbon is no longer the active geography; the Classic build remains available through version history for a future in-game time machine. Coordinates use +X east and +Z north; the map is drawn with north at the top.

## Implemented framework

- geography.js is the source for the 56 stable ws001–ws056 region IDs, all 107 L/C/U/SK/AP/HQ/SM local stop anchors, 13 district anchors, four shared shoreline anchors, route polylines, signed gates, lake/coast outlines, and the five legacy-scene offsets.
- index.html registers those locations and routes in the shared world graph, draws the master park map from the same geography, moves the five existing district scenes to their new positions, and adds the central lake shoreline, islands, bridges, public walking loop, coast boundary, parent sockets and numbered L/C/U/SK/AP/HQ/SM stop markers.
- The eastern coastline now also has a source-driven 3D reserve foundation: shaped land and water, a reserved shore edge, rocks and the signed Ocean Coast & Harbor gate. It is deliberately inaccessible until the coast package is built.
- All 18 C01–C18 Ocean Coast anchors now have visible source-linked reserve silhouettes matched to their authored type; the coast gate, traversal, tide safety, transport and activity systems remain closed.
- Walkable Central Lake anchors L03–L06, L10, L13 and L15 now have source-linked reserve frontages matched to their future roles. L01 Grand Marina has a source-linked promenade, walkable dock frontage, mooring rails, a staffed skipper stand and a future rental handoff landmark; all attraction, safety, lodging and transport packages remain staged.
- The arrival promenade and lake loop are walkable. Connections to planned districts have closed gates. Existing district content remains available through the current quick-travel controls while physical connections are migrated.
- Hidden Yesterday City, Forgotten Park, and Invisible Junction are stored in the region graph but omitted from the public map until discovered.
- This is the geography framework. The planned regions do not yet have their complete attraction, NPC, activity, transport, or terrain packages.

## District anchors

| District | Map position (x, z) | State |
|---|---:|---|
| Arrival & Visitor Exchange (arrival-exchange) | 0, -22 | open |
| Ratlaw Animal Sanctuary (sanctuary-core) | 0, 70 | open |
| The Great Aviary (great-aviary) | -189, 174 | partial |
| Great Lake Country (lake-country) | 0, 190 | partial |
| Grand Hotel & Garden Quarter (resort-gardens) | 102, 29 | planned |
| Grand Carnival & Music Grounds (grand-carnival) | -102, 29 | planned |
| Ocean Coast & Harbor (ocean-coast) | 225, 181 | planned |
| Woodland & Mountain Range (woodland-range) | -228, 281 | planned |
| Skytower & Transport Exchange (skyward-exchange) | 0, 467 | planned |
| Ratlaw Airfield (ratlaw-airfield) | -163, 487 | closed |
| The World Ocean (world-ocean) | 225, 277 | partial |
| The Hidden Kingdom (hidden-kingdom) | -228, 392 | partial |
| Celestial Observatory (celestial-observatory) | 0, 480 | partial |

## Shore route anchors

| Anchor | Map position (x, z) | Connection |
|---|---:|---|
| West Landing | -130, 270 | West shore loop and woodland approach |
| East Landing | 130, 276 | East shore loop and harbor approach |
| North Shore | 0, 373 | North shore loops and observatory approaches |
| Willow Cove | 5.6, 199.6 | Existing swan-boat dock and boardwalk |

## All 56 canonical regions

Access states currently assigned: closed 1, open 1, partial 3, planned 45, remote 3, secret 3.

| ID | Region | Map position (x, z) | Parent socket | State | Level / theme |
|---|---|---:|---|---|---|
| ws001-central-lake | Central Lake | 0, 198 | lake-country | open | shore |
| ws002-canal-quarter | Canal Quarter | -132, 270 | lake-country | planned | shore |
| ws003-river-delta | River Delta | -164, 307 | lake-country | planned | wetland |
| ws004-ocean-coast | Ocean Coast | 245, 227 | ocean-coast | planned | coast |
| ws005-offshore-archipelago | Offshore Archipelago | 373, 285 | ocean-coast | planned | island |
| ws006-mountain-resort | Mountain Resort | -351, 318 | woodland-range | planned | alpine |
| ws007-polar-station | Polar Station | -414, 423 | woodland-range | planned | polar |
| ws008-desert-oasis | Desert Oasis | -333, 438 | woodland-range | planned | desert |
| ws009-rainforest-reserve | Rainforest Reserve | -251, 204 | great-aviary | planned | canopy |
| ws010-prairie-ranch | Prairie and Ranch | -73, 122 | sanctuary-core | planned | prairie |
| ws011-wetland-sanctuary | Wetland Sanctuary | -151, 250 | lake-country | planned | wetland |
| ws012-volcanic-island | Volcanic Island | 343, 365 | ocean-coast | planned | island |
| ws013-waterfall-gorge | Waterfall Gorge | -318, 366 | woodland-range | planned | gorge |
| ws014-crystal-caverns | Crystal Caverns | -230, 353 | hidden-kingdom | partial | cavern |
| ws015-grand-hotel-campus | Grand Hotel Campus | 123, 16 | resort-gardens | planned | hotel |
| ws016-hillside-town | Hillside Town | 177, 54 | resort-gardens | planned | town |
| ws017-seaside-village | Seaside Village | 284, 184 | ocean-coast | planned | coast |
| ws018-retro-row | Retro Row | -147, -5 | grand-carnival | planned | town |
| ws019-music-village | Music Village | -95, -43 | grand-carnival | planned | music |
| ws020-grand-carnival | Grand Carnival | -129, 40 | grand-carnival | planned | midway |
| ws021-artisan-quarter | Artisan Quarter | 159, 12 | resort-gardens | planned | culture |
| ws022-museum-boulevard | Museum Boulevard | 71, 91 | sanctuary-core | planned | culture |
| ws023-market-town | Market Town | 69, -4 | resort-gardens | planned | market |
| ws024-book-village | Book Village | 193, 17 | resort-gardens | planned | culture |
| ws025-culinary-district | Culinary District | 142, -29 | resort-gardens | planned | food |
| ws026-sports-commons | Sports Commons | 82, 115 | sanctuary-core | planned | sports |
| ws027-motor-village | Motor Village | -195, 30 | grand-carnival | planned | motorsport |
| ws028-quiet-gardens | Quiet Gardens | 78, 66 | resort-gardens | planned | garden |
| ws029-film-theater-district | Film and Theater District | -141, -55 | grand-carnival | planned | culture |
| ws030-festival-commons | Festival Commons | -68, 83 | grand-carnival | planned | festival |
| ws031-canopy-settlement | Canopy Settlement | -232, 140 | great-aviary | planned | canopy |
| ws032-rooftop-city | Rooftop City | 82, 433 | skyward-exchange | planned | overlook |
| ws033-shopping-arcade | Grand Shopping Arcade | 116, 52 | resort-gardens | planned | market |
| ws034-little-town-square | Little Town Square | 44, 8 | resort-gardens | planned | town |
| ws035-toymakers-village | Toymaker’s Village | -85, -4 | grand-carnival | planned | craft |
| ws036-creative-residency | Creative Residency Campus | -53, -51 | grand-carnival | planned | culture |
| ws037-ratlaw-hq-campus | Ratlaw HQ Campus | -60, -27 | arrival-exchange | planned | operations |
| ws038-grand-railway-terminal | Grand Railway Terminal | 42, 458 | skyward-exchange | planned | transit |
| ws039-airport | Airport | -167, 498 | ratlaw-airfield | closed | terminal |
| ws040-skytower | Skytower | 18, 467 | skyward-exchange | planned | overlook |
| ws041-harbor-research-campus | Harbor Research Campus | 296, 236 | ocean-coast | planned | research |
| ws042-weather-earth-science | Weather and Earth Science | -301, 245 | woodland-range | planned | science |
| ws043-astronomy-campus | Astronomy Campus | 22, 505 | celestial-observatory | partial | science |
| ws044-spaceport | Spaceport | 68, 513 | skyward-exchange | planned | spaceport |
| ws045-orbital-station | Orbital Station | 175, 609 | ws044-spaceport | remote | orbital |
| ws046-moon-settlement | Moon Settlement | 277, 687 | ws045-orbital-station | remote | lunar |
| ws047-mars-colony | Mars Colony | 385, 642 | ws045-orbital-station | remote | martian |
| ws048-airship-port | Airship Port | -85, 467 | skyward-exchange | planned | transit |
| ws049-underground-transit-commons | Underground Transit Commons | -301, 378 | hidden-kingdom | planned | transit |
| ws050-hidden-yesterday-city | Hidden Yesterday City | -356, 385 | hidden-kingdom | secret | hidden |
| ws051-forgotten-park | Forgotten Park | -113, 157 | sanctuary-core | secret | ruins |
| ws052-time-research-archive | Time Research Archive | -48, -39 | arrival-exchange | planned | archive |
| ws053-vr-laboratory | VR Laboratory | 78, 477 | skyward-exchange | planned | simulation |
| ws054-remote-field-lodge | Remote Field Lodge | -388, 288 | woodland-range | planned | expedition |
| ws055-grand-aquarium-annex | Grand Aquarium Annex | 252, 302 | world-ocean | partial | aquarium |
| ws056-invisible-junction | Invisible Junction | -29, -60 | ws052-time-research-archive | secret | hidden |

## Central Lake local geography — L01–L18

The parent lake region is WS-001 except the canal lock exhibit (WS-002). `Partial` means the mapped walking anchor exists; the attraction activities are still planned. Willow Cove is the existing stop. Picnic and Lighthouse Islands have basic landforms and a bridge route, while their full activities remain open work.

| Code | Stop | Map position (x, z) | Parent | State | Level |
|---|---|---:|---|---|---|
| L01 | Grand Marina | 0, 190 | WS-001 | partial | shore |
| L02 | Willow Cove | 5.6, 199.6 | WS-001 | open | shore |
| L03 | Sailing Club | 56, 190 | WS-001 | partial | shore |
| L04 | Paddling Center | -51, 190 | WS-001 | partial | shore |
| L05 | Swimming Cove | 86, 200 | WS-001 | partial | shore |
| L06 | Fishing Pier | 121, 314 | WS-001 | partial | shore |
| L07 | Floating Market | 0, 236 | WS-001 | planned | water |
| L08 | Picnic Island | 46, 278 | WS-001 | partial | shore |
| L09 | Lighthouse Island | -44, 289 | WS-001 | partial | shore |
| L10 | Houseboat Docks | 120, 231 | WS-001 | partial | shore |
| L11 | Dinner Cruise | 0, 256 | WS-001 | planned | water |
| L12 | Floating Stage | 0, 330 | WS-001 | planned | water |
| L13 | Lakeside Cabins | -118, 232 | WS-001 | partial | shore |
| L14 | Submerged Observatory | 0, 270 | WS-001 | planned | underwater |
| L15 | Model Boat Pond | -124, 315 | WS-001 | partial | shore |
| L16 | Canal Lock Exhibit | -138, 270 | WS-002 | planned | shore |
| L17 | Hidden Island Cabin | 52, 287 | WS-001 | secret | hidden |
| L18 | Deep-water Anomaly | -20, 315 | WS-001 | secret | underwater |

## Ocean Coast local geography — C01–C18

The coast catalog is reserved around the eastern shoreline and harbor. All eighteen anchors are currently planned: their parent sockets and map positions exist, but the coast terrain, tides, safety boundaries, transport and activities remain unopened.

| Code | Stop | Map position (x, z) | Parent | State | Level |
|---|---|---:|---|---|---|
| C01 | Grand Beach | 225, 145 | WS-004 | planned | coast |
| C02 | Surf School | 252, 142 | WS-004 | planned | coast |
| C03 | Lifeguard Station | 280, 151 | WS-004 | planned | coast |
| C04 | Seaside Boardwalk | 315, 169 | WS-017 | planned | boardwalk |
| C05 | Fishing Harbor | 336, 204 | WS-041 | planned | harbor |
| C06 | Marine Biology Center | 320, 238 | WS-041 | planned | research |
| C07 | Tide-pool Trail | 291, 249 | WS-004 | planned | shore |
| C08 | Snorkel Cove | 272, 276 | WS-004 | planned | water |
| C09 | Dive Center | 260, 311 | WS-055 | planned | water |
| C10 | Reef Tunnel | 248, 340 | WS-055 | planned | underwater |
| C11 | Sightseeing Pier | 291, 351 | WS-017 | planned | pier |
| C12 | Coastal Village | 332, 182 | WS-017 | planned | village |
| C13 | Coastal Lighthouse | 346, 247 | WS-004 | planned | tower |
| C14 | Seaside Theater | 355, 220 | WS-017 | planned | venue |
| C15 | Offshore Islands | 390, 285 | WS-005 | planned | island |
| C16 | Floating Research Station | 354, 318 | WS-041 | planned | research |
| C17 | Wreck Preserve | 394, 343 | WS-005 | planned | underwater |
| C18 | Distant Light | 449, 241 | WS-005 | planned | horizon |

## Hidden underground city local geography — U01–U18

The concealed city is represented below the western cavern approach. U01 and U17 remain secret until discovered; the other city sockets are planned behind the hidden-city access path.

| Code | Place | Map position (x, z) | Parent | State | Level |
|---|---|---:|---|---|---|
| U01 | Concealed Entrance | -340, 402 | WS-050 | secret | entrance |
| U02 | Town Square | -357, 390 | WS-050 | planned | civic |
| U03 | 1950s Diner | -370, 370 | WS-050 | planned | commercial |
| U04 | Residential Neighborhood | -385, 360 | WS-050 | planned | residential |
| U05 | Apartment Towers | -392, 390 | WS-050 | planned | residential |
| U06 | Underground Railway | -320, 385 | WS-049 | planned | transit |
| U07 | Artificial Daylight Gardens | -342, 345 | WS-050 | planned | garden |
| U08 | School and Museum | -370, 345 | WS-050 | planned | education |
| U09 | Radio Station | -395, 375 | WS-050 | planned | studio |
| U10 | Community Theater | -402, 405 | WS-050 | planned | venue |
| U11 | Mechanical Workshop | -380, 425 | WS-050 | planned | workshop |
| U12 | Municipal Archives | -350, 430 | WS-050 | planned | archive |
| U13 | Food Market | -315, 410 | WS-049 | planned | market |
| U14 | Education Clinic | -300, 425 | WS-049 | planned | education |
| U15 | Recreation Hall | -280, 400 | WS-049 | planned | recreation |
| U16 | Observation Chamber | -335, 420 | WS-050 | planned | observation |
| U17 | Abandoned District | -410, 410 | WS-050 | secret | ruins |
| U18 | Surface Liaison | -250, 390 | WS-014 | planned | liaison |

## Skytower local geography — SK01–SK12

Skytower floors use distinct map sockets so the vertical package has a stable public footprint before its elevators, stairs and interiors are built. SK12 is concealed.

| Code | Place | Map position (x, z) | Parent | State | Level |
|---|---|---:|---|---|---|
| SK01 | Skytower Lobby and Plaza | 18, 458 | WS-040 | planned | tower |
| SK02 | Panoramic Elevators | 12, 478 | WS-040 | planned | tower |
| SK03 | Observation Deck | 18, 500 | WS-040 | planned | tower |
| SK04 | Rotating Restaurant | 31, 490 | WS-040 | planned | tower |
| SK05 | Rooftop Garden and Concerts | 25, 520 | WS-032 | planned | rooftop |
| SK06 | Sky Suites | 42, 510 | WS-032 | planned | hotel |
| SK07 | Glass Floor Observation | 18, 535 | WS-032 | planned | tower |
| SK08 | Gondola Station | 0, 470 | WS-040 | planned | transit |
| SK09 | Meteorology Center | 55, 540 | WS-043 | planned | science |
| SK10 | Original Radio Studio | 75, 520 | WS-043 | planned | studio |
| SK11 | Maintenance Puzzle Museum | 42, 550 | WS-040 | planned | workshop |
| SK12 | Concealed Observation Floor | 78, 555 | WS-043 | secret | hidden |

## Airport local geography — AP01–AP14

The airport campus is held west of the transport exchange. Every socket is planned behind the airfield gate, including the future-destination terminal.

| Code | Place | Map position (x, z) | Parent | State | Level |
|---|---|---:|---|---|---|
| AP01 | Terminal and Tickets | -190, 470 | WS-039 | planned | terminal |
| AP02 | Baggage Hall | -180, 482 | WS-039 | planned | terminal |
| AP03 | Gates and Announcements | -170, 495 | WS-039 | planned | terminal |
| AP04 | Viewing Lounge | -155, 505 | WS-039 | planned | terminal |
| AP05 | Hotel Shuttle | -145, 475 | WS-039 | planned | transit |
| AP06 | Flight Museum | -135, 490 | WS-048 | planned | museum |
| AP07 | Assisted Scenic Propeller Plane | -120, 505 | WS-039 | planned | airfield |
| AP08 | Scheduled Passenger Flight | -105, 515 | WS-039 | planned | airfield |
| AP09 | Seaplane Lake and Coast Link | -95, 485 | WS-039 | planned | airfield |
| AP10 | Helicopter Tours | -80, 500 | WS-039 | planned | airfield |
| AP11 | Restoration Hangar | -165, 530 | WS-048 | planned | hangar |
| AP12 | Tower Coordination Game | -145, 545 | WS-039 | planned | tower |
| AP13 | Mail and Cargo Delivery | -115, 545 | WS-039 | planned | logistics |
| AP14 | Future Destinations | -90, 560 | WS-048 | planned | transit |

## Ratlaw HQ local geography — HQ01–HQ15

HQ sockets cluster around the planned public operations campus. HQ15 is a hidden Nightglass records space and remains secret.

| Code | Place | Map position (x, z) | Parent | State | Level |
|---|---|---:|---|---|---|
| HQ01 | HQ Reception | -76, -22 | WS-037 | planned | public |
| HQ02 | Park Operations Dashboard | -70, -12 | WS-037 | planned | operations |
| HQ03 | Scheduling and Booking | -62, -5 | WS-037 | planned | operations |
| HQ04 | Conservation and Education | -52, -8 | WS-037 | planned | education |
| HQ05 | Exhibit Design | -45, -18 | WS-037 | planned | design |
| HQ06 | Engineering and Maintenance | -42, -30 | WS-037 | planned | workshop |
| HQ07 | Performer Liaison | -52, -38 | WS-037 | planned | operations |
| HQ08 | Lost and Found | -65, -42 | WS-037 | planned | service |
| HQ09 | Map Planning | -78, -38 | WS-037 | planned | planning |
| HQ10 | Staff Cafeteria | -88, -28 | WS-037 | planned | service |
| HQ11 | Archive and Library | -92, -16 | WS-037 | planned | archive |
| HQ12 | Communications Studio | -84, -4 | WS-037 | planned | studio |
| HQ13 | Meeting Rooms and Management | -60, -52 | WS-037 | planned | operations |
| HQ14 | Model Testing Workshop | -42, -48 | WS-037 | planned | workshop |
| HQ15 | Nightglass Records | -30, -58 | WS-037 | secret | hidden |

## Research submarine local geography — SM01–SM12

The submarine register is a physical vessel and mission package attached to the planned harbor. Its interior stations have map sockets now; launch, docking and free exploration remain closed until the vessel slice is built.

| Code | Station | Map position (x, z) | Parent | State | Level |
|---|---|---:|---|---|---|
| SM01 | Mission Briefing | 303, 235 | WS-041 | planned | vessel |
| SM02 | Helm and Propulsion | 310, 245 | WS-041 | planned | vessel |
| SM03 | Depth and Buoyancy Control | 316, 255 | WS-041 | planned | vessel |
| SM04 | Sonar | 322, 265 | WS-041 | planned | vessel |
| SM05 | Navigation | 328, 275 | WS-041 | planned | vessel |
| SM06 | Engineering | 334, 285 | WS-041 | planned | vessel |
| SM07 | Observation | 340, 295 | WS-041 | planned | vessel |
| SM08 | Research | 346, 305 | WS-041 | planned | vessel |
| SM09 | Communications | 352, 315 | WS-041 | planned | vessel |
| SM10 | Co-op Roles | 358, 325 | WS-041 | planned | vessel |
| SM11 | Recoverable Malfunctions | 364, 335 | WS-041 | planned | vessel |
| SM12 | Mission Variants | 381, 330 | WS-005 | planned | vessel |

## Coverage crosswalk for every region register

The canonical world-scale register is WS-001 through WS-056, mapped one-to-one to the 56 numbered geography nodes above. All 107 named local stops in the L/C/U/SK/AP/HQ/SM catalogs have explicit local coordinates, parent sockets and access states below. Their activities, terrain packages and complete transport links remain future district work.

| Existing design register | Parent world geography | Geographic treatment |
|---|---|---|
| L01–L18 Central Lake | WS-001, WS-002 | Shore loop, islands, floating venues, concealed cabin and deep-water discovery; WS-003 is the separate River Delta expansion |
| C01–C18 Ocean Coast | WS-004, WS-005, WS-017, WS-041, WS-055 | Eastern coast boundary, beach and boardwalk, coastal village, islands, harbor research, aquarium link |
| U01–U18 Yesterday underground city | WS-050, WS-049, WS-014 | Concealed city, public transit concourse, cavern approach |
| SK01–SK12 Skytower | WS-040, WS-032, WS-043 | Tower floors, rooftop connections and observatory-facing spaces |
| AP01–AP14 Airport | WS-039, WS-038, WS-048 | Terminal campus with railway and airship connections |
| HQ01–HQ15 Ratlaw HQ | WS-037 | Public operations campus and optional restricted story spaces |
| SM01–SM12 Research submarine | WS-041, WS-004, WS-005, WS-001 | Harbor launch, coast and island exploration, freshwater survey missions |
| P01–P12 Companion systems | Distributed by region | Companion species, homes and activities attach to compatible regions; this is a system register, not a separate district list |

The additional megaregion proposals MR01–MR18 are all covered by existing WS anchors. This crosswalk preserves their separate creative scope while avoiding duplicate districts:

| Proposal | World geography anchor(s) |
|---|---|
| MR01 Mountain resort | WS-006 Mountain Resort |
| MR02 Polar research settlement | WS-007 Polar Station |
| MR03 Desert observatory and archaeology campus | WS-008 Desert Oasis |
| MR04 Jungle research reserve | WS-009 Rainforest Reserve |
| MR05 Offshore island chain | WS-005 Offshore Archipelago |
| MR06 River delta and canal town | WS-003 River Delta, WS-002 Canal Quarter |
| MR07 Floating village | WS-002 Canal Quarter, WS-001 Central Lake |
| MR08 Alpine railway and lodge | WS-006 Mountain Resort, WS-038 Grand Railway Terminal |
| MR09 Grand railway terminal and sleeper trains | WS-038 Grand Railway Terminal |
| MR10 Orbital research program | WS-045 Orbital Station |
| MR11 Moon and Mars simulation destinations | WS-046 Moon Settlement, WS-047 Mars Colony |
| MR12 Airship and aviation museum district | WS-048 Airship Port, WS-039 Airport, WS-022 Museum Boulevard |
| MR13 Giant treehouse canopy city | WS-031 Canopy Settlement |
| MR14 Underground cavern gardens | WS-014 Crystal Caverns, WS-049 Underground Transit Commons |
| MR15 Art and music production campus | WS-036 Creative Residency Campus, WS-019 Music Village |
| MR16 Old western town and scenic railroad | WS-010 Prairie and Ranch |
| MR17 Historic city neighborhood | WS-016 Hillside Town, WS-023 Market Town, WS-034 Little Town Square |
| MR18 Expedition hub and research museum | WS-054 Remote Field Lodge, WS-022 Museum Boulevard |

The hotel’s 50 room concepts, shared hotel spaces, venue catalogs, exhibit IDs, photo booths, penny presses, minigames, time-machine eras and VR scenarios are room-, venue-, system- or content-level packages. They are not omitted: they attach to their host geography and receive local anchors as those scenes are built. The time-machine history source is WS-052; the in-game hidden interchange is WS-056.

## Route and access rules

- The Great Lake is the geographic center; the aquarium/coast is to the east, the aviary and woodland to the west, the cavern district below the western range, and the observatory and transport exchange north of the lake.
- Paths use stable IDs and shared polylines for the world graph, 3D path meshes, walking checks, and visitor map. Eight arrival/lake routes are open; expansion links are dashed on the map, with signed gates marking the main district approaches in the world.
- Remote space and simulation destinations are separate levels or transit destinations rather than open terrain. Hidden destinations remain undisclosed until a discovery record exists.
- Existing save and activity IDs continue to use the five legacy zone identifiers. zoneOffsets relocates their scenes without rewriting save records; newly built districts use the stable master-region IDs.
