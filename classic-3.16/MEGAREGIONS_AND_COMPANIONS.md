# Ratlaw — Megaregions, Companion Animals, HQ and Marine Expeditions

Owner direction, December 10, 2026 (local date). Additive companion to RESORT_TRANSPORT_AND_QUESTS.md, GAME_DESIGN.md, CURRENT_OWNER_PRIORITIES.md, DEVELOPMENT_TRACKER.md, EXHIBIT_REGISTER.md, GRAND_HOTEL_AND_LIVING_CALENDAR.md, NPC_PERSISTENT_LIVES.md, NPC_SOCIAL_SIMULATION.md, TIME_AND_WEEKLY_CALENDAR.md, DISCOVERY_SYSTEM.md, SECRET_CATALOG.md and NIGHTGLASS_AND_SEASONAL_REGISTER.md. No gameplay or testing claimed. Named major features are requirements; exact geography, names, counts, lore and individual mechanics are proposals.

## Mandatory direction
- MW-01 Giant central lake with substantial lake activities, islands and shore attractions; preserve Willow Lake and swan boats as a bay/subregion.
- MW-02 Ocean beach on one edge of Ratlaw, distinct ocean activities, coastal settlement and transportation; preserve existing World Ocean aquarium, habitats and genuine feeds.
- MW-03 Actual persistent adoptable virtual animal companions, including companion versions of zoo animals, region-specific animals and more. Preserve existing symbolic adoption records and certificates separately. Explicitly fantastical versions of unsuitable real pets; larger or aquatic species can bond and participate in suitable virtual habitats, never remove existing exhibit animals.
- MW-04 Genuinely hidden underground city whose original fictional residents believe bombs fell in the 1950s. Distinct retro culture, residents, jobs, shops, transportation, stories and optional gradual truth-reveal. No public spoilers, real attack details, religious scapegoating or copied franchise content.
- MW-05 Functional skytower with actual accessible vertical spaces, activities, views and transportation.
- MW-06 Functional fictional airport with actual passenger flights, NPC arrivals/departures and future destinations, optional player-controlled aircraft with assisted gameplay.
- MW-07 Ratlaw HQ: explorable operational headquarters, employee schedules and public services, archives, optional fictional institutional secrets. Real stream providers and private user data separate from conspiracy.
- MW-08 Dramatically expand the map's scale and scope indefinitely; each megaregion contributes activities, transportation, schedules, quests, unique items/animals and secrets; zoo remains primary anchor. Preserve all prior requirements, genuine streams, Jewish-only holiday-themed celebrations, solo/co-op, accessibility and save compatibility. Incremental implementation; not simultaneous massive rewrite.
- MW-09 Player-piloted civilian research submarine with actual fictional controls, crew, multiple missions and explorable underwater environment. Walkable interior, helm, depth/buoyancy, sonar, navigation, engineering, observation, research and communications. Authentic-feeling game abstractions, not real-world operating procedures; safe recovery, assisted controls, meaningful two-player roles and NPC assistance for solo.

## Existing foundation
Source inspection of current index.html: buildWillowLake/lakeWalkable, existing boat ride, farm pet/feed and supervised animal interactions, adoptionPanel/adoptionCertificate and adoptions save state. Existing adoption explicitly symbolic, as in GAME_DESIGN section 77; new persistent companions are additive. Preserve old certificates, models, IDs, habitats, genuine feeds, boat experiences, saved records, parking/arrival and connected routes. Current source does not establish actual pet/megaregion/submarine functionality. Reuse shared registry and world graph, legacy save migration, clock, transport and NPC frameworks.

## Central lake (L01–18)
Freshwater ring of districts, routes around and across water, bridges, ferries, shoreline access, vertical overlooks. Preserve Willow Cove. Distinct freshwater/saltwater ecology; fictional canal/watershed connection subject to geography. Safe water gameplay and return, no forced drowning or lost inventory.
| ID | Location | Activities |
|---|---|---|
| L01 | Grand Marina | Rental boats, docking, NPC skippers |
| L02 | Willow Cove | Existing swan boats and date activities |
| L03 | Sailing Club | Regattas, crew, assisted virtual sailing |
| L04 | Paddling Center | Kayaks, canoes, paddleboards, races |
| L05 | Swimming Cove | Floating platforms, beach games, lifeguards |
| L06 | Fishing Pier | Virtual catch/release, journal, contests, no farming |
| L07 | Floating Market | Boat-accessible vendors and cafe |
| L08 | Picnic Island | Trails, birds, picnics, ferries |
| L09 | Lighthouse Island | Tower, keeper schedule, historic puzzle |
| L10 | Houseboat Docks | Bookable lodging, unique encounters, rest/time advance |
| L11 | Dinner Cruise | Scheduled physical voyage, meals, music |
| L12 | Floating Stage | Concerts and boat audience, shore alternative |
| L13 | Lakeside Cabins | Overnight stays, campfires, nature |
| L14 | Submerged Observatory | Enclosed freshwater observation |
| L15 | Model Boat Pond | Remote-control boats and miniature races |
| L16 | Canal Lock Exhibit | Fictional water/transport model puzzle |
| L17 | Hidden Island Cabin | Concealed quest location |
| L18 | Deep-water Anomaly | Rare fictional silhouette, optional mystery |
Time/weather-specific activity and staff schedules, safe ride closure and practical cross-lake shortcuts. Genuine wildlife footage remains distinct.

## Ocean coast (C01–18)
| ID | Location | Activities |
|---|---|---|
| C01 | Grand Beach | Swimming, sandcastles, umbrellas, volleyball |
| C02 | Surf School | Accessible virtual surfing and instructors |
| C03 | Lifeguard Station | Safe fictional assistance quests |
| C04 | Seaside Boardwalk | Arcades, pier rides, shops, sunset gigs |
| C05 | Fishing Harbor | Boat traffic, fishing minigame, market |
| C06 | Marine Biology Center | Virtual research and observation |
| C07 | Tide-pool Trail | Simulated tide windows, no harmful collection |
| C08 | Snorkel Cove | Underwater exploration, photography |
| C09 | Dive Center | Guided fictional diving and submersibles |
| C10 | Reef Tunnel | Enclosed underwater walkway to aquarium |
| C11 | Sightseeing Pier | Scheduled wildlife trips |
| C12 | Coastal Village | Residents, marine educators, gigs, food, lodging |
| C13 | Coastal Lighthouse | Functional vertical observation and keeper |
| C14 | Seaside Theater | Rotating original performances |
| C15 | Offshore Islands | Ferry/flight, regional pets and stories |
| C16 | Floating Research Station | Research rooms, supply boats, mystery |
| C17 | Wreck Preserve | Fictional historic wreck, research vehicle observation |
| C18 | Distant Light | Rare fictional horizon anomaly |
Simulated tides/waves/weather, saltwater models, real feed verification separately, safe boundaries and rescue; no endless empty ocean. Beach pet zones, regional companions, offshore expansion sockets.

## True adoptable companions (P01–12)
P01 Adoption/rescue centers and named individuals. Stable companion ID, owner, name, model/species, traits, adoption date, home, bond, needs, equipment, permissions, save version. No real-money purchase, duplicate ownership or removal of existing display animals.
P02 Physical persistent 3D companion with species-appropriate navigation, follow, wait, recall, sit, run, swim, fly, rest, reactions, suitable carry. Not an inventory icon.
P03 Gentle virtual care, appropriate food/water/rest, grooming, enrichment and play. No offline deterioration, permanent death, forced abandonment or punitive maintenance. Safe housing during absence.
P04 Personality, preferred activities, bond, learnable tricks/commands, recognition of familiar people/pets; no farmable stat exploit or forced breeding.
P05 Walks, agility, fetch, pet-friendly cafe, photo booth, suitable boats, playdates, pet contests and optional discoveries with non-pet alternative.
P06 Collars, tags, harnesses, bandanas, safe outfits, carriers, beds, toys and bowls; compatible rigs/attachments; NPCs can own and use pets and appropriate items.
P07 Pet-friendly rooms/cabins/houseboats, daycare/boarding and suitable habitat homes for large/aquatic companions. Explicit fictional miniature/fantasy variants of nondomesticated zoo animals; do not imply real exotic pets are suitable. Active companion count tunable; safely reunite and switch.
P08 Region-specific candidates:
- Entrance: dogs, cats, rabbits, guinea pigs; farmyard: goat, sheep, miniature horse, alpaca, virtual pig.
- Wildlands: fantastical miniature elephant, giraffe, panda, bison, tiger, wolf; habitat-based companions for large species.
- Aviary: suitable virtual parrots, doves, finches, habitat owl; gardens: virtual tortoise, hedgehog, butterfly companion.
- Lake: duck, goose, swan, turtle, habitat otter; aquarium: fish, octopus, seahorse, penguin habitat companions and explicitly fantasy portable aquatic companions.
- Coast: hermit crab, shorebird, habitat seal/dolphin, dog beach; underground city: cat/dog, mechanical mascot, fictional cave critter; tower/airport: carrier-compatible animals, fictional cloudbird; Nightglass: rare fictional alien pet, impossible goldfish, animated mechanical toy.
P09 NPC companions integrated with visits, schedules, conversations, pet-related relationships and care.
P10 Co-op independent owners/inventories, shared visible animal state, consented petting/feeding, no theft or forced transfer; reconnect and safe vehicle transitions.
P11 Profile, actual companion adoption certificate distinct from symbolic, photos, journal, memory and favorite outings.
P12 Test ownership, persistence, follow/recall, care, terrain, hotel, transportation, rest, reload, two clients and preservation of legacy symbolic adoption and exhibit IDs. Research educational facts separately, no real animal care advice.

## Hidden underground city — working name Yesterday (U01–18)
Original retrofuturist fictional city whose residents' ancestors retreated underground believing a fabricated 1950s catastrophe narrative. Residents have meaningful lives, differing beliefs and ordinary humor. Optional truth investigation and surface contact, no coercion or mandatory reveal. Separate concealed geography from public underground concourse. No real attack specifics or franchise imitation.
| ID | Place | Activity |
|---|---|---|
| U01 | Concealed entrance | Fair clue routes, disguised architecture |
| U02 | Town square | Mayor, bulletin board, public schedules |
| U03 | 1950s diner | Food, original doo-wop, conversations |
| U04 | Residential neighborhood | Families, pets, private homes, daily routines |
| U05 | Apartment towers | Vertical interior access and resident stories |
| U06 | Underground railway | Actual scheduled trains |
| U07 | Artificial daylight gardens | Agriculture model, artificial sun cycle |
| U08 | School/museum | Fictional contradictory history |
| U09 | Radio station | Original broadcasts and strange messages |
| U10 | Community theater | Rotating acts |
| U11 | Mechanical workshop | Harmless replica puzzles |
| U12 | Municipal archives | Contradictory records, investigation |
| U13 | Food market | Vendors, virtual commerce, rotating goods |
| U14 | Education clinic | Fictional nonmedical activities |
| U15 | Recreation hall | Bowling, arcade, dancing, tournaments |
| U16 | Observation chamber | Concealed surface view |
| U17 | Abandoned district | Retired infrastructure, optional secrets |
| U18 | Surface liaison | Consented story-dependent travel |
Story: discover entrance, meet residents, learn local beliefs, investigate evidence, choose whether/how to share information, optional continuing relationships and excursions. Full regular NPC schedules; rare character exception, privacy, city clock, regional pets and souvenirs; undiscovered city absent from public map.

## Skytower (SK01–12)
Actual accessible vertical floors, elevators/stairs and public links, visible landmark, views reflect geography, streamed interiors. SK01 lobby/plaza; SK02 panoramic elevators; SK03 observation deck; SK04 rotating restaurant; SK05 rooftop garden and concerts; SK06 sky suites with unique encounters; SK07 glass floor observation; SK08 gondola station; SK09 meteorology center; SK10 original radio studio; SK11 fictional maintenance puzzle/museum; SK12 concealed optional observation floor. Staff/guest schedules, suitable pet access, safe boundaries, no forced falls.

## Airport (AP01–14)
Fictional functioning aviation region, actual aircraft boarding and travel with accessible assisted controls, not real-world flight instruction. AP01 terminal/tickets; AP02 baggage; AP03 gates/announcements; AP04 viewing lounge; AP05 hotel shuttle; AP06 flight museum; AP07 assisted scenic propeller plane; AP08 scheduled passenger flight; AP09 seaplane lake/coast link; AP10 helicopter tours; AP11 restoration hangar; AP12 fictional tower coordination game; AP13 mail/cargo delivery; AP14 future destinations. Separate airport transport from own-car quit. NPCs physically arrive, board and depart, luggage and schedules; co-op pilot/passenger/assistant with consent. No weaponized aircraft or real operations.

## Ratlaw HQ (HQ01–15)
Physical headquarters with public and story-authorized fictional areas. HQ01 reception; HQ02 park operations dashboard; HQ03 scheduling/booking; HQ04 conservation/education; HQ05 exhibit design; HQ06 engineering/maintenance; HQ07 performer liaison; HQ08 lost-and-found; HQ09 map planning; HQ10 staff cafeteria; HQ11 archive/library; HQ12 fictional communications studio; HQ13 meeting rooms/management; HQ14 model testing workshop; HQ15 hidden optional Nightglass records. Employees physically work, meet, eat and depart; public operations useful, no exposure of real user data, no real provider conspiracy. Preserve all previous Nightglass lore and avoid mandatory mystery progression.

## Research submarine (SM01–12)
Walkable original civilian research vessel and physical harbor/launch/docking. Fictional interactive consoles, readable status, exterior/cabin views. Game abstractions rather than actual submarine operation or real-world hazard procedures.
- SM01 Mission briefing, crew, equipment, optional tutorial, choose mission.
- SM02 Helm propulsion/heading in virtual safe bounds; assisted/autopilot and accessibility.
- SM03 Fictional depth/buoyancy control with readable simplified gauges, bounded terrain.
- SM04 Sonar: fictional ping/contacts, terrain and signal clues; visual/caption alternatives.
- SM05 Navigation: waypoints, bathymetry-style fictional map, chart objectives.
- SM06 Engineering: simulated power/condition, safe fictional diagnostic puzzles, no real-world technical instructions.
- SM07 Observation: viewport, external lights, cameras, snapshots.
- SM08 Research: fictional sample manipulator and specimen recording without harming modeled animals.
- SM09 Communications and NPC crew, mission updates and role handoff.
- SM10 Solo NPC assistance; two players split pilot/navigator/science, swap by consent; host authority and shared vessel state, independent rewards.
- SM11 Recoverable virtual malfunctions, assist/abort, safe return, save/reload/reconnect, no irreversible failure or real hazardous instruction.
- SM12 Mission variants: reef survey; freshwater lake mapping; fictional wreck photography; deep-sea species observation; recover misplaced research beacon; investigate strange sonar signal; deploy fictional scientific instrument; night dive; locate concealed research station; Nightglass anomaly. Mission chains, replay without reward farming, rare sightings not guaranteed, original fictional story. Submarine usable outside missions in safe explorable zones.
Progress: board -> brief -> depart -> descend -> navigate/observe/research -> return -> dock -> debrief/journal. Physical NPC actions and equipment; each mission uses several systems with different objectives and alternate routes.

## Additional megaregion proposals (MR01–18)
MR01 mountain resort; MR02 polar research settlement; MR03 desert observatory and archaeology campus; MR04 jungle research reserve; MR05 offshore island chain; MR06 river delta and canal town; MR07 floating village; MR08 alpine railway and lodge; MR09 grand railway terminal and sleeper trains; MR10 orbital research program (fictional); MR11 moon/Mars simulation destinations; MR12 airship/aviation museum district; MR13 giant treehouse canopy city; MR14 underground cavern gardens; MR15 art/music production campus; MR16 fictional old western town and scenic railroad; MR17 historic city neighborhood with working shops; MR18 grand expedition hub and research museum. All optional proposals; no removal of prior map. Use stable regional nodes, multiple public links where feasible, transport, vertical connections, distinct activities/pets/quests, real-browser and co-op acceptance. No empty geometry.

## Delivery
Audit and preserve existing source IDs, saves and doc history. Establish shared region/portal graph, vehicle, mission, pet/rig, time, quest and discovery registries. Vertical slices: expand existing lake; one companion from adoption to persistent follow/care; coastal pier/shore; working submarine mission and free exploration; first skytower floor and airport passenger flight; HQ public operations; hidden city entrance and lived neighborhood. Iterate without simultaneous rewrite. Use actual browser and two real clients; validate vehicle control/roles, ownership, reload, reconnect, safe return, NPC schedule and terrain, performance and feature preservation. No new gameplay inferred from this design.

## Existing-feature expansion coverage

[FEATURE_EXPANSION_CONTRACT.md](FEATURE_EXPANSION_CONTRACT.md) applies EXF-01–42 to central lake, ocean, submarine, pets, hidden city, skytower, airport, HQ and future regions. Each substantial area needs relevant penny/stamp, camera/challenge, shops/merch, quest/NPC, transport, calendar, journal and other content, with documented N/A where unsuitable. No loss of original collections or symbolic adoptions; no farmable era clones. Preserve all earlier requirements.

## Integrated megaregion bundles

[PHONE_ROOMS_AND_VR.md](PHONE_ROOMS_AND_VR.md) and [DEVELOPMENT_ROADMAP.md](DEVELOPMENT_ROADMAP.md) require relevant existing features to grow with new megaregions. Plan actual distinctive photography booths, region/era props and frames, local photo challenges, pressed pennies/stamps, NPC contacts, souvenirs that can decorate rooms, pet interactions, transport, schedules and quests as linked experiences. Apply shared action/input/ownership and world/portal interfaces before large expansion. No new gameplay claimed.
