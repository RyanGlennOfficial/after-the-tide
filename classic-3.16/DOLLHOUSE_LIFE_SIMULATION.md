# Ratlaw — Dollhouse Life Simulation

Owner addition, December 22, 2026. This is an additive feature register for the canonical Classic Ratlaw build. It does not replace the park, the player’s room, the existing room/decor system, any attraction, any NPC, any minigame, any save, or any prior requirement. The dollhouse is a physical table in the player’s personal room that opens a fully playable miniature life-simulation layer using Ratlaw’s shared systems.

The intended experience is a warm, deep, replayable “game inside the game”: the player designs tiny residents, gives them homes and lives, watches them use miniature versions of the park, intervenes when desired, and carries meaningful dollhouse history forward. It should feel like a complete dollhouse world rather than a single menu, a static model, or a short novelty interaction.

No runtime implementation or acceptance is claimed by this document.

## 1. Stable feature identity and design principles

| ID | Requirement |
|---|---|
| DH-00 | A real, visible, interactable dollhouse table exists in the player’s personal room. |
| DH-01 | Interacting with the table enters the dollhouse simulation through a safe nested-world transition and returns the player to the same room/table anchor. |
| DH-02 | The dollhouse is persistent, saveable, inspectable, and independently bounded from the main park while using shared contracts. |
| DH-03 | Players can create, customize, manage, and observe multiple miniature residents and households. |
| DH-04 | Miniature residents can live autonomous lives or receive direct player instructions. |
| DH-05 | The miniature world contains tiny, functional versions of relevant Ratlaw park places, activities, objects, jobs, relationships, attractions, and rewards. |
| DH-06 | The feature supports solo play first and is designed for explicit, consent-based co-op participation without merging personal saves. |
| DH-07 | The feature remains optional, cozy, accessible, and non-punitive. Players can pause, slow, accelerate, inspect, intervene, or leave safely. |
| DH-08 | Existing room, park, item, ownership, action, calendar, NPC, quest, collection, and accessibility systems remain authoritative where the dollhouse uses them. |
| DH-09 | The dollhouse is expandable by content packages. New park districts and systems can gain miniature counterparts without rewriting the simulation core. |
| DH-10 | No real external phone calls, external accounts, paid services, mandatory survival mechanics, or separate public game deployment are required. |

### Design tone

The dollhouse should combine the intimacy of a cherished physical model with the expressive depth of a life simulator. Its scale is deliberately miniature, but its lives should not be shallow. Tiny residents can have homes, routines, jobs, friendships, romances, family histories, ambitions, disagreements, celebrations, and memories. The player can let the world run like an aquarium, actively direct a household, stage stories, or alternate between both modes.

The feature should be charming without becoming disposable. Small animations, visible props, readable reactions, miniature sound design, room lighting, weather, seasonal decoration, and tiny versions of recognizable Ratlaw landmarks should communicate that the table is alive.

## 2. Physical player-room integration

### DH-ROOM — The table as a real room object

The table is a physical furnishing in the player’s personal room, using the existing room shell, placement, ownership, privacy, collision, display, and furniture contracts.

Required behavior:

- Stable object ID: \`room.dollhouse-table\`.
- Stable nested-world ID: \`sim.dollhouse.ratlaw\`.
- Stable return anchor: \`room.dollhouse-table.player-anchor\`.
- Visible tabletop, legs, miniature buildings, tiny paths, removable/expandable sections, lights, signs, props, and residents.
- A readable interaction prompt such as “Play with Dollhouse,” with an accessible equivalent.
- Approach, interact, cancel, enter, pause, resume, and exit using the shared semantic action service.
- Entering does not move, consume, sell, or duplicate any room item.
- The table cannot block the room’s bed, door, bathroom, storage, display case, pet station, or other required route.
- Players can move or rotate the table only through the normal room placement system after safely exiting the simulation.
- The table’s physical size, collision, lighting, and camera framing remain comfortable in first-person and third-person views.
- The table supports inspectable plaques, labels, tiny signage, and a physical control drawer or miniature binder for help and save information.
- The player can decorate the table area with approved room items without breaking the dollhouse interaction anchor.

### DH-ROOM-02 — Unlocking and presentation

The exact acquisition path remains tunable, but the table should be earned or introduced through a small in-world moment rather than appearing as an unexplained menu. Possible routes include:

- A miniature maker, model-builder, or hotel staff member offers the table after a park discovery.
- The player finds a covered model table in a room encounter and completes a gentle setup interaction.
- The table is delivered as a room furnishing after a first major park milestone.
- A hidden model room or park-model encounter foreshadows it without requiring the player to find a secret to use it.

Unlocking must not lock out players who miss a secret, and the table must not reveal unrelated secrets merely because it exists.

### DH-ROOM-03 — Physical presentation states

The table has at least these presentation states:

1. Dormant: normal model with ambient light and tiny residents in low-cost idle states.
2. Available: nearby interaction prompt and subtle lamp/scene cue.
3. Entering: camera and player transition safely to the simulation.
4. Active: physical avatar is represented by a miniature viewpoint or a safe authored observer state.
5. Paused: world visibly freezes or enters a clearly marked paused display.
6. Exiting: simulation state commits, camera returns to the table, and player control is restored.
7. Unavailable/recovering: a clear message and safe return path if a scene, save, or content package cannot load.

No failure may strand the player inside the model or damage the main-room save.

## 3. Nested simulation architecture

The dollhouse is a nested Ratlaw venue, not a second unrelated game.

### DH-SYS-01 — Shared services

The simulation reuses or adapts:

- Semantic action/input registry.
- World, region, level, anchor, portal, and safe-return graph.
- Player and NPC identity services.
- Asset and animation registry.
- Item, inventory, ownership, economy, and permission services.
- Shared clock and calendar adapters.
- Schedule, routine, reservation, venue-capability, and route services.
- Relationship, conversation, memory, knowledge, and consent systems.
- Quest, discovery, secret, one-time reward, and journal contracts.
- Camera, photography, gallery, scrapbook, and display ownership contracts.
- Room placement, furniture, storage, and privacy contracts.
- Save migration, bounded history, export/recovery, and co-op authority contracts.
- Accessibility, input remapping, captions, reduced motion, and readable UI conventions.

The dollhouse may use specialized miniature presentation and simulation adapters, but it must not duplicate the authoritative business rules unnecessarily.

### DH-SYS-02 — Simulation scope

The dollhouse has its own stable scope:

- Simulation ID.
- Dollhouse save namespace.
- Miniature world revision.
- Resident, household, lot, object, relationship, job, aspiration, event, collection, and history IDs.
- Local clock mode and relation to the park clock.
- Content manifest and enabled miniature packs.
- Personal/shared state ownership.
- Active scene and camera mode.
- Pending save/migration status.
- Simulation performance budget and population cap.

The main park and dollhouse may exchange explicitly defined references, such as an unlocked miniature attraction, a player-earned decor item, or an authored cameo. They do not silently share arbitrary mutable state.

### DH-SYS-03 — Time modes

Players can choose a time mode per dollhouse save:

- Park-linked: miniature time follows the main park’s shared clock at a bounded conversion.
- Independent live: dollhouse advances while actively open and pauses when closed.
- Calendar-step: player advances by hour, day, or event step.
- Paused: no autonomous simulation.
- Story mode: selected scripted scenes advance only when the player confirms.

Time controls must be clear. Closing the dollhouse never secretly advances a large amount of time or causes catastrophic outcomes. Offscreen simulation uses bounded summaries rather than rendering every tiny resident continuously.

### DH-SYS-04 — Simulation quality levels

The simulation supports:

- Full fidelity for the active household/lot.
- Neighborhood fidelity for nearby lots and visible residents.
- Coarse life summaries for distant households.
- Dormant/off-map state for archived or disabled households.
- Deterministic seeded outcomes for repeatable saves and debugging.
- A performance budget for maximum active residents, animals, objects, effects, and route calculations.

The player can inspect what is simulated and what is summarized. Coarse simulation cannot create impossible duplicates, lost babies, unowned unique items, broken relationships, or unresolvable schedules.

## 4. Dollhouse world structure

### DH-WORLD-01 — Tabletop geography

The initial table should support a recognizable miniature Ratlaw world, with expansion sockets rather than a flat menu.

Core zones:

- Dollhouse entrance and welcome plaza.
- Miniature central lake or water feature.
- Tiny zoo and aquarium exhibit cluster.
- Wildlife trails and viewing shelters.
- Miniature aquarium tunnel.
- Miniature observatory and telescope.
- Miniature hotel or apartment row.
- Tiny café, restaurant, flower shop, pottery studio, and curiosity/souvenir shop.
- Miniature carnival/game area.
- Miniature music stage.
- Miniature garden and scenic rest space.
- Tiny transport stop, parking area, and road loop.
- Small residential neighborhood with buildable lots.
- Community square for festivals, markets, gatherings, and player-authored events.
- Expansion sockets for future coast, airport, lake island, submarine dock, hidden city, historical layers, expeditions, VR, and other Ratlaw regions.

The model should communicate the whole park without requiring every full-size district to be loaded at once. It can use nested scenes, portals, fold-out table leaves, miniature transit, or authored camera transitions while preserving geographic and route coherence.

### DH-WORLD-02 — Tiny park feature parity

Every relevant existing or future park feature should be assessed for a miniature counterpart. “Miniature counterpart” does not always mean a literal one-to-one replica; it means the dollhouse resident has a real, meaningful way to use, visit, observe, or be affected by the feature.

| Park system | Dollhouse counterpart |
|---|---|
| Wildlife exhibits | Tiny exhibits with resident visit, keeper work, education, viewing, care, photography, adoption stories, and animal behavior |
| Aquarium habitats | Miniature tanks, aquarium route, aquarist roles, feeding/cleaning/observation and scenic rest |
| Livestream/camera rooms | Tiny screens, camera booth, wildlife broadcast room, resident viewing routines and collectible postcards |
| Observatory | Tiny dome/telescope, stargazing routine, astronomy lessons, night events and discoveries |
| Photography | Resident cameras, photo goals, portrait booth, wildlife challenges, albums, frames, gallery and room-display artifacts |
| Souvenir booths | Miniature portrait booth with outfits, poses, backdrops, frames, captions and household copies |
| Pennies/stamps/collections | Tiny machines, collector albums, regional sets, display shelves and one-time ledgers |
| Shops | Functional miniature shopping with owned items, stock, prices, gifts, vendor schedules and decor |
| Food | Cafés, restaurants, cooking/eating, preferences, recipes, meals, dates and social gatherings |
| Flower shop | Bouquet creation, gifting, room decor, seasonal inventory and gardening-adjacent stories |
| Pottery studio | Figurine creation, colors, patterns, names, display, gifting and craft skill |
| Wishing fountain | Private wishes, tiny animation, journal entry and optional story consequences |
| Carnival games | Playable miniature games, scores, prizes, rematches and social challenges |
| Rides | Appropriate tiny rides, queues, tickets, safety, reactions, dates and NPC invitations |
| Ferris wheel | Tiny Ferris wheel with boarding, views, conversation, weather and date memories |
| Swan boats | Tiny lake route, rowing/ride interaction, scenic memories and partner/pet compatibility |
| Live music | Tiny stage, musician schedules, rehearsals, performances, audience behavior, records and invitations |
| Keeper talks | Miniature presentations, learning, attendance, questions and staff routines |
| Employee routines | Tiny shifts, breaks, transport, tools, schedules, uniforms and off-duty lives |
| Guests | Autonomous visitors with preferences, schedules, relationships, money, memories and departures |
| Hotel/rooms | Buildable homes, rental/ownership, beds, privacy, storage, decor and guest visits |
| Transit/parking | Tiny roads, parking, buses/trams/shuttles, walking routes, vehicles and arrival/departure |
| Quests | Resident requests, multi-step stories, errands, discoveries, rewards and alternate solutions |
| Secrets | Hidden model spaces, clues, fair discovery rules, one-time keepsakes and no spoiler leakage |
| Weather | Miniature rain, heat, fog, snow/seasonal alternatives where appropriate, indoor replanning and scenery |
| Seasonal events | Hanukkah and other in-world celebrations, lights, foods, music, decor and calendar events |
| Room decor | Dollhouse furniture, resident home decor, display cases, photographs, posters, trophies and souvenirs |
| Pets/companions | Tiny household pets and compatible park companions with care, traits, play, training and outings |
| VR/nested worlds | Tiny fictional simulation center with safe nested scenes, scoped rewards and return |
| Expeditions | Tiny mission stations, travel planning, crew roles, vehicles, souvenirs and safe return |
| Time/era layers | Optional miniature historical or era display only where it has an authored, fair route |
| Social phone | In-simulation fictional calls/messages, invitations, calendar and quiet/consent controls |
| Scrapbook/journal | Resident diaries, family albums, park memories, photos, tickets, recipes, keepsakes and histories |

Every counterpart must use real interactions and state transitions. A static icon or disabled button is not feature coverage.

## 5. Miniature resident creator

### DH-CREATE-01 — Character creation

Players can create residents from scratch, duplicate a starting template for editing, or adopt authored tiny characters.

Creator categories:

- Name, nickname, pronouns, age/life stage, birthday, voice style, speech pace, language/caption preferences.
- Body proportions, height, build, skin tone, face shape, hair, facial hair, eyes, brows, nose, mouth, ears, markings, glasses, mobility aids, prosthetics, makeup, freckles, scars, and other non-sensitive visual options.
- Clothing categories for everyday, work, formal, sleep, swim, weather, festival, park activity, performance, protective, and historical/era contexts where appropriate.
- Color palettes, patterns, materials, accessories, hats, bags, jewelry, uniforms, costumes, and miniature-scale variations.
- Personality traits, values, interests, dislikes, fears, comfort activities, social energy, patience, humor, curiosity, organization, spontaneity, gentleness, competitiveness, creativity, confidence, and preferred routines.
- Aspirations or life goals, short-term wants, long-term projects, favorite park systems, favorite foods, preferred weather/dayparts, and preferred social styles.
- Accessibility and control preferences for the resident’s interface representations.
- Relationship starting points, household role, surname/kinship labels, adoption status, or independent residence.
- Optional backstory tags, memories, keepsakes, occupation preference, and home style.
- Randomize, reroll one category, save preset, duplicate, compare, undo, redo, and reset-to-default controls.
- Content filters and safe naming rules for local in-game text; no real-world account names or contact data are required.

The creator must not force a binary gender system, a romance path, a family path, a career path, or a particular body type. Residents can be single, partnered, aromantic, asexual, childfree, retired, disabled, communal, private, adventurous, religious or nonreligious in ways represented respectfully and without required real-world identity claims.

### DH-CREATE-02 — Life stages

The system supports authored life stages with adjustable story settings:

- Infant or dependent child, where enabled by the household’s care settings.
- Child.
- Teen.
- Young adult.
- Adult.
- Older adult.
- Elder/retired resident.

Life stages affect autonomy, schedule, skills, school/work, relationships, needs, appropriate activities, clothing, dialogue, and household responsibilities. Aging is an explicit setting, not an unavoidable punishment. Players can pause aging, use story aging, use calendar aging, or allow ordinary progression.

### DH-CREATE-03 — Traits, needs, emotions, and autonomy

Residents have expressive but manageable simulation layers:

- Energy, hunger, comfort, hygiene, fun, social connection, safety, purpose, and environment.
- Emotional states with visible but non-punitive effects on animation, dialogue, choices, and routine.
- Skill domains such as cooking, craft, music, photography, animal care, gardening, athletics, science, social confidence, business, and observation.
- Needs can be simplified, hidden, manually satisfied, or fully simulated in accessibility/story settings.
- No unavoidable death, permanent homelessness, irreversible relationship loss, or save destruction from ordinary needs.
- Residents can ask for help, choose safe fallback actions, rest, eat, seek company, or use a help/recovery interaction.
- The player can change autonomy level per resident: fully autonomous, household-directed, player-directed, or story-locked.
- Autonomy settings are visible and reversible.

## 6. Households, lots, homes, and build mode

### DH-HOUSE-01 — Household structure

A household can contain:

- One resident.
- Multiple unrelated roommates.
- Friends or communal households.
- Couples or partners.
- Families or chosen families.
- Adopted children.
- Tiny pets.
- Park companions where the content pack allows them.
- Temporary guests.
- Visiting NPC households.

Household membership, finances, relationships, privacy, responsibilities, and control permissions are distinct. A resident can move, visit, work elsewhere, age, marry or separate where enabled, and retain memories and possessions.

### DH-HOUSE-02 — Lots and neighborhoods

Residents can own, rent, share, inherit, renovate, or temporarily occupy lots. Lots have:

- Stable lot ID and address.
- Lot size, footprint, entrances, pathing, utilities abstraction, neighborhood tags, view tags, and nearby venue links.
- Residential, communal, tiny business, studio, park-adjacent, hotel, or special-purpose type.
- Buildable boundaries and expansion sockets.
- Accessibility routes and interaction anchors.
- Privacy/visit permissions.
- Household, lot, and neighborhood history.

The player can place residents in starter homes, apartments, cottages, tiny park cabins, artist spaces, or other authored homes. The simulation may begin with a small set of lots and grow over time.

### DH-HOUSE-03 — Build/buy and interior design

Build mode is a true miniature placement system:

- Walls, rooms, doors, windows, floors, roofs, stairs/ramps, fences, paths, porches, gardens, sheds, tiny businesses, lighting, plumbing/electricity as readable abstractions, and accessible circulation.
- Furniture placement, rotation, color/material variants, wall placement, surface placement, grid/snap, free placement where safe, undo/redo, duplicate, multi-select, delete/recover, search, filters, favorites, room templates, and household presets.
- Functional objects: beds, seating, tables, desks, stoves, refrigerators, sinks, showers, toilets, wardrobes, mirrors, shelves, books, radios, instruments, cameras, craft stations, pet beds, bowls, aquariums, workstations, exercise objects, toys, plants, lights, display cases, and outdoor objects.
- Object affordances: sit, sleep, eat, cook, read, play, practice, create, display, store, talk, photograph, groom, repair, clean, invite, and relax.
- Object quality, comfort, accessibility, ownership, color, maintenance, and sentimental history where relevant.
- Household clutter and decoration that visibly reflects resident personalities.
- Build validation that protects doors, paths, beds, exits, privacy spaces, pets, service routes, and quest anchors.
- Safe defaults and recovery when a player places an object over a route.
- No object purchase is required to enjoy the base simulation; economy can be tuned and accessibility/story mode can provide build resources.

### DH-HOUSE-04 — Dollhouse table expansion

The physical table can gain:

- Fold-out wings or modular map tiles.
- Tiny removable buildings.
- Neighborhood extensions.
- Seasonal overlays and lighting.
- Expansion packs for park districts.
- Display slots for player-earned miniatures.
- A miniature storage drawer.
- Resident figurines or markers that can be inspected physically.
- Tiny vehicles, animals, signs, instruments, furniture, photographs, and souvenirs.
- A camera/observer control that switches between tabletop overview and resident-level view.

Physical expansion is visual and tactile; it must not force players to manually rearrange the entire map to access ordinary content.

## 7. Life simulation

### DH-LIFE-01 — Daily autonomy

Residents follow actual routines:

1. Wake or emerge from rest.
2. Address immediate needs.
3. Dress for weather, work, activity, or event.
4. Travel through a valid route.
5. Attend work, school, errands, hobbies, meals, social plans, or park activities.
6. React to delays, closures, weather, mood, invitations, and changed priorities.
7. Return home or choose a safe alternative.
8. Sleep, recover, remember the day, and plan the next one.

Each routine has prepare, travel, reserve, act, finish, clean-up, record, and fallback states. Residents cannot visibly teleport between lots except through an authored miniature transition that preserves continuity.

### DH-LIFE-02 — Jobs and vocation

Residents can pursue jobs, freelance work, crafts, performances, businesses, or retirement. Initial job families should include:

- Keeper or animal-care assistant.
- Aquarist.
- Park guide.
- Photographer.
- Wildlife researcher.
- Astronomer.
- Musician or stage performer.
- Café/restaurant worker.
- Flower shop worker.
- Potter or craft artist.
- Souvenir/shopkeeper.
- Gardener.
- Groundskeeper.
- Transit/parking worker.
- Hotel worker.
- Educator or presentation host.
- Event planner.
- Writer/journalist.
- Tiny business owner.
- Student/apprentice.
- Independent creator.
- Retired volunteer or park regular.

Jobs include schedules, uniforms/tools, skill requirements, work relationships, pay or non-monetary rewards, breaks, advancement, stress/joy profile, days off, and routes. A job is not merely a label: residents visibly go to work and use appropriate props.

### DH-LIFE-03 — Education and learning

Residents can attend school, lessons, workshops, talks, and self-directed study:

- Child/teen school or authored learning schedule.
- Park education and keeper presentations.
- Photography, music, pottery, gardening, cooking, animal-care, astronomy, and transit lessons.
- Mentors, teachers, classmates, skill progress, projects, certificates, and memories.
- Flexible home learning or story mode.
- Accessible “learn instantly” or reduced-time options for players who want the story rather than repetition.

### DH-LIFE-04 — Relationships and social life

Residents form and maintain:

- Household bonds.
- Friendship.
- Rivalry.
- Professional relationships.
- Neighbor familiarity.
- Mentorship.
- Parent/child and chosen-family relationships.
- Romance or non-romantic partnership.
- Pet bonds.
- Park staff relationships.
- Community relationships.
- Household-level relationships with other households.

Social systems include invitations, visits, conversations, shared meals, rides, performances, games, gifts, keepsakes, apologies, boundaries, conflict, repair, celebrations, shared projects, and memories. Consent, privacy, orientation, age appropriateness, and player settings govern romantic and sensitive interactions. A declined invitation should not permanently punish a resident.

### DH-LIFE-05 — Romance, partnership, and family

Where enabled by player settings, residents can:

- Develop a crush, date, become partners, share a home, marry or use another chosen partnership label.
- Remain close friends without romance.
- Break up safely with authored emotional support and recovery.
- Adopt or raise children.
- Form blended, chosen, communal, or multigenerational households.
- Host celebrations, anniversaries, birthdays, reunions, and remembrance events.
- Preserve family albums and heirlooms.
- Maintain privacy and separate household inventories during transitions.

The system must not require romance, marriage, pregnancy, biological family, or aging to make a household complete.

### DH-LIFE-06 — Pets and miniature companions

Tiny households may adopt or care for:

- Cats, dogs, small animals, birds, fish, and other suitable miniature pets.
- Ratlaw animal companions where the corresponding content is designed and approved.
- Symbolic or storybook companion creatures for specific authored packs.

Pet features include feeding, play, rest, grooming, training, personality, enrichment, vet/help abstraction, aging settings, travel compatibility, photo opportunities, keepsakes, and safe recovery. No pet can be permanently lost or harmed by ordinary neglect.

### DH-LIFE-07 — Weather, seasons, and calendar

The dollhouse uses a calendar with:

- Dayparts and weekly schedule.
- Weather and indoor/outdoor consequences.
- Seasonal decor and clothing.
- Birthdays and anniversaries.
- Park performance calendar.
- Festivals and community events.
- Hanukkah celebration content where relevant to the broader Ratlaw calendar.
- School/work calendars.
- Household trips and vacation blocks.
- Resident and neighborhood history.

Weather should change behavior: residents carry umbrellas, choose indoor venues, postpone outdoor plans, visit cafés, adjust clothing, and make weather-specific memories. The system can use simplified weather for performance.

## 8. Park play and miniature activity catalog

### DH-PARK-01 — Resident activities

Residents can autonomously choose or be directed to:

- Visit animal exhibits.
- Observe, photograph, learn about, or sketch animals.
- Attend keeper talks and presentations.
- Visit aquarium habitats and tunnels.
- Watch miniature streams or camera screens.
- Use the observatory and telescope.
- Ride the Ferris wheel.
- Ride swan boats.
- Play carnival games.
- Attend live music.
- Eat at cafés and restaurants.
- Shop for clothes, decor, souvenirs, flowers, food, and gifts.
- Make pottery.
- Create bouquets.
- Use a wishing fountain.
- Visit gardens and scenic benches.
- Go on dates or group outings.
- Use miniature transportation.
- Join a quest or help another resident.
- Discover secrets and hidden rooms.
- Visit a tiny museum or archive.
- Use the miniature VR attraction where enabled.
- Prepare for an expedition where enabled.
- Take seasonal and festival activities.
- Relax in a room, hotel, cabin, or public space.

Every activity needs an actual action, appropriate object/venue, route, availability, animation/feedback, result, memory, and safe fallback.

### DH-PARK-02 — Resident photography

Tiny residents can use cameras with:

- Subject recognition appropriate to miniature content.
- Wildlife and park photography goals.
- Portraits and household photos.
- Physical miniature photo booths.
- Poses, backdrops, frames, captions, albums, gallery, scrapbook, and room display.
- Distinct resident-owned photo copies.
- Canonical one-time reward ledger where a reward exists.
- Privacy/consent for household and co-op photos.
- No repeatable currency farm from the same subject.

The player can photograph residents and scenes from observer mode using the existing camera contract, with dollhouse-specific framing and export metadata.

### DH-PARK-03 — Quests and resident stories

Quest categories include:

- Help a resident complete a day.
- Repair or decorate a home.
- Find a lost keepsake.
- Plan a date or family gathering.
- Photograph a rare animal behavior.
- Assist a tiny shop or stage.
- Prepare a performance.
- Resolve a neighbor problem.
- Complete a craft project.
- Attend a festival.
- Investigate a fair hidden clue.
- Help a resident choose between safe, meaningful options.
- Build a community facility.
- Reconcile a relationship.
- Create a family album or memorial object.
- Connect a resident to an appropriate job, class, or hobby.

Quests may be player-directed, autonomous, authored, or generated from resident goals. Generated content must have real targets, stable IDs, understandable outcomes, and no impossible requirements.

### DH-PARK-04 — Miniature economy

The dollhouse economy includes:

- Household funds.
- Resident personal wallets where enabled.
- Job income.
- Shop purchases.
- Rent or ownership abstraction.
- Food and activity costs.
- Craft materials.
- Gifts and transfers.
- Savings and household goals.
- Optional park-earned miniature tokens.
- Display-only or story-mode resource modes.

Economy is not intended to become a grind wall. Base creation, safe housing, rest, recovery, and core relationships must remain accessible. Players can set a relaxed economy, standard economy, story/unlimited funds, or challenge economy. The main player’s real park credits and miniature household funds are separate unless an authored reward explicitly says otherwise.

### DH-PARK-05 — Events and gatherings

Residents can host or attend:

- Birthdays.
- Dinner parties.
- Sleepovers.
- Park outings.
- Concerts.
- Craft fairs.
- Weddings or chosen partnership celebrations.
- Housewarmings.
- Neighborhood meetings.
- Seasonal festivals.
- Astronomy nights.
- Animal education days.
- Photo walks.
- Family reunions.
- Memorial or remembrance gatherings.
- Tiny market days.
- Player-staged story events.

Events need invitations, guest lists, schedules, venue capacity, preparations, consent, accessibility routes, weather plans, visible activities, completion memories, and a recovery path if a guest declines or cannot attend.

## 9. Player management and observer tools

### DH-MANAGE-01 — Player roles

The player can act as:

- Observer: watch and inspect without directing.
- Household manager: manage one or more selected households.
- Story director: stage scenes, set goals, place objects, and control time.
- Resident controller: directly control one resident.
- Community planner: manage lots, venues, public objects, and neighborhood events.
- Caretaker: assist needs, pets, tasks, and recovery.
- Archivist: review memories, family trees, photos, keepsakes, and histories.

These are modes, not permanent identities. Switching modes must be obvious and reversible.

### DH-MANAGE-02 — Direct control

Direct-control actions include:

- Move, travel, sit, stand, use, inspect, talk, invite, gift, buy, cook, eat, sleep, change outfit, photograph, create, build, clean, study, work, play, rest, and leave.
- Queue multiple actions with clear cancellation.
- Set a resident’s destination or schedule.
- Give household-wide instructions.
- Follow another resident.
- Observe from tabletop, lot, resident, or event camera.
- Pause, slow, normal speed, fast-forward, step, and return to real time.
- Undo or recover from a clearly marked staging action where safe.

Direct control cannot silently override a hard quest, private relationship, consent decision, or shared co-op authority without the appropriate permission.

### DH-MANAGE-03 — Inspectors

Inspection panels include:

- Resident identity, age/life stage, traits, needs, emotions, skills, current action, schedule, outfit, inventory, wallet, relationships, memories, goals, career, education, home, route, privacy, and autonomy.
- Household finances, members, goals, calendar, visitors, inventory, home, relationships, photos, and history.
- Lot occupancy, objects, route validity, privacy, build permissions, maintenance, and memories.
- Park venue hours, capacity, activity availability, queues, events, and travel time.
- Quest state, secrets discovered, collectibles, rewards, and save ownership.
- Co-op projection and authority state where applicable.

The inspector respects privacy and hides private resident data from unauthorized co-op players.

## 10. Collections, keepsakes, and room connection

### DH-COLLECT-01 — Dollhouse collections

Dollhouse residents can collect:

- Miniature pennies and stamps.
- Animal cards and field notes.
- Tiny admission tickets.
- Souvenir figurines.
- Photographs and postcards.
- Pottery and bouquets.
- Instruments and records.
- Festival decorations.
- Quest keepsakes.
- Family heirlooms.
- Job certificates and school projects.
- Hidden-room clues and safe secret tokens.
- Tiny park models.
- Resident-created objects.

Collections have stable IDs, ownership, display placement, duplicate handling, discovery rules, and save migration.

### DH-COLLECT-02 — Main-room display connection

Approved dollhouse keepsakes may become:

- A physical room display item.
- A framed photograph.
- A scrapbook page.
- A table plaque.
- A miniature figurine or building.
- A resident-made gift.
- A journal or downloadable artifact where the existing system supports it.

Moving a displayed item back into inventory must be safe and idempotent. The system must never consume a unique keepsake merely because it is displayed in the room or dollhouse.

### DH-COLLECT-03 — Player and resident boundaries

The player’s main inventory, player room, full-size park collections, dollhouse resident inventories, household inventories, and co-op inventories are separate scopes. Explicitly authored transfer actions are required to cross scopes. A tiny resident cannot accidentally spend the player’s main money or claim a main-world one-time reward.

## 11. Secrets, authored stories, and procedural content

### DH-STORY-01 — Authored story packs

The feature supports authored scenario packs such as:

- First household setup.
- New resident moves into a tiny apartment.
- A musician preparing for a miniature stage show.
- A keeper caring for a nervous animal.
- A family planning a park day.
- Two neighbors learning to cooperate.
- A photographer searching for a rare behavior.
- An artist building a home studio.
- A tiny festival organizer rebuilding the community square.
- A historical model that reveals a fair, optional story.
- A mysterious but safe hidden room.
- A miniature version of a player-created park memory.

Story packs have stable IDs, prerequisites, save state, accessibility alternatives, fail-forward outcomes, and no irreversible punishment for ordinary choices.

### DH-STORY-02 — Secrets

Secrets may include:

- Hidden drawers in the table.
- A tiny backstage room.
- A miniature archive.
- A resident’s private but consent-respecting hobby room.
- A model train route.
- A secret garden.
- A small observatory anomaly.
- A lost miniature object.
- A hidden historical layer.
- A tiny Nightglass clue only where the broader system permits it.

Secrets must be discoverable through environmental clues, dialogue, objects, routes, and fair observation. The dollhouse interface, collection catalog, or map must not reveal undiscovered secrets without an authored reason.

### DH-STORY-03 — Procedural life events

Procedural events can create variety:

- A resident chooses a new hobby.
- A household redecorates.
- A friendship deepens.
- A job opportunity appears.
- A resident invites someone to an activity.
- A pet discovers a favorite object.
- A shop changes inventory.
- A park event attracts a crowd.
- Weather changes a plan.
- A resident receives a keepsake.
- A family photo is taken.
- A neighbor asks for help.
- A craft project succeeds or needs revision.

Procedural events must be bounded, explainable, replay-safe, non-destructive, and compatible with authored lore. They cannot delete a resident, destroy a unique item, force a relationship, or make a quest permanently impossible without an explicit player choice.

## 12. Accessibility and comfort

### DH-ACCESS-01 — Required options

- Pause at any time.
- No forced real-time response.
- Adjustable simulation speed.
- Step-by-step clock advance.
- Reduced motion.
- Reduced visual effects.
- Reduced audio/crowd noise.
- Captions and speaker labels.
- High contrast and scalable text.
- Color-safe palettes and shape/icon redundancy.
- Keyboard/controller/mouse support consistent with the main game.
- Remappable actions.
- One-handed interaction support where possible.
- Simplified build mode.
- Simplified needs.
- Story mode and unlimited funds.
- No failure state for missed events.
- Resident autonomy toggles.
- Clear consent and privacy controls.
- Safe exit and recovery.
- Screen-reader-friendly overlays where the platform supports them.
- Camera snap/comfort options.
- No sudden camera movement or forced zoom.
- Dyslexia-friendly/readability options where already supported.
- Independent volume controls for miniature music, ambience, voices, UI, and effects.

### DH-ACCESS-02 — Age and content settings

The player can select cozy, standard, or story-directed intensity. Relationship conflict, aging, household change, and emotional events are adjustable. The feature should remain suitable for the existing game’s overall tone and should not require mature or distressing content to feel deep.

## 13. Co-op and ownership

### DH-COOP-01 — Solo-first behavior

The dollhouse remains fully playable offline/solo. It cannot require a second client, remote service, or shared account.

### DH-COOP-02 — Optional shared session

Two players may explicitly join a dollhouse session when the existing co-op system supports it. Co-op modes can include:

- Shared observer mode.
- Cooperative household management.
- Split household control.
- Joint build mode.
- Joint park outing.
- Co-authored event staging.
- Shared photography.
- Shared story scene.

Host authority controls the active simulation clock and canonical shared state. Each player retains private main-world saves, private inventories, private contacts, and private room state unless explicitly shared.

### DH-COOP-03 — Permissions

Per-session permissions:

- View only.
- Direct one resident.
- Direct selected household.
- Build.
- Buy/spend household funds.
- Invite residents.
- Edit relationships.
- Advance time.
- Stage story events.
- Export/share photos.
- Leave with or without shared changes.

Private resident data, household messages, room decor, and personal inventory are never exposed by default.

### DH-COOP-04 — Disconnect and recovery

Disconnect, reload, stale revision, invalid action, full session, or failed transition must:

- Preserve the host’s valid state.
- Avoid duplicate residents, items, rewards, or reservations.
- Reconcile active actions safely.
- Return the guest to an appropriate room or title state.
- Explain what was and was not saved.
- Allow safe rejoin where the existing co-op contract supports it.

## 14. Save, migration, and history

### DH-SAVE-01 — Save envelope

The dollhouse save stores only necessary data:

- Schema/version.
- Simulation settings.
- Clock/calendar.
- Residents and stable identities.
- Households and lots.
- Relationships and consent settings.
- Jobs, schools, schedules, skills, needs, emotions, goals.
- Resident and household inventories.
- Furniture/build placements.
- Object state and ownership.
- Park venue unlocks and miniature content manifests.
- Quests, events, secrets, collections, photos, memories, and history.
- Co-op/session metadata only where appropriate.
- Pending migrations and recovery flags.

### DH-SAVE-02 — Bounded history

History includes bounded:

- Resident memories.
- Relationship milestones.
- Household moves.
- Career/school milestones.
- Birthdays and festivals.
- Photos and albums.
- Major quest outcomes.
- Important keepsake transfers.
- Park visits and favorite activities.
- Build revisions or snapshots where enabled.

The player can archive/export a household, copy a lot, duplicate a scenario, or restore a recent safe snapshot. The system should cap unbounded histories while preserving important records.

### DH-SAVE-03 — Compatibility

- Old park saves continue to load without requiring dollhouse content.
- Dollhouse content can be disabled or missing without crashing the main park.
- New miniature packs register through manifests and migrations.
- Removed or unavailable content becomes a safe archived reference, not a null object.
- Legacy unique reward ledgers remain authoritative.
- Save/load, reload, browser refresh, room exit, park exit, clock rollover, and co-op reconnect are tested.
- No documentation-only state is treated as implementation.

## 15. Content authoring and expansion contract

Every miniature content package must define:

1. Stable content IDs.
2. Source full-size park feature or an explicit original dollhouse-only feature.
3. Resident actions and object handlers.
4. Venue/lot/route requirements.
5. Schedules and opening windows.
6. Assets, rigs, props, animations, audio, UI, and camera presentation.
7. Economy and ownership rules.
8. Solo/co-op state ownership.
9. Save fields and migration.
10. Accessibility and comfort behavior.
11. Quest, relationship, collection, photo, room, and display integrations.
12. Performance budget and coarse simulation behavior.
13. No-spoiler/secret policy.
14. Actual test evidence and known gaps.

A miniature attraction is not complete because its model exists. It is complete only when residents can reach it, use it, receive appropriate feedback, remember it, and recover safely when the content is unavailable.

## 16. Dependency placement in the Ratlaw roadmap

The dollhouse is a cross-stage feature with a small vertical slice before the full catalog.

| Roadmap stage | Dollhouse work |
|---|---|
| A | Preserve current Classic build, room, saves, interaction, and table/model assets. Inventory relevant park features. |
| B1 | Register nested simulation world, table object, stable IDs, anchors, portal/return path, action adapters, asset scopes, and safe scene lifecycle. |
| B2 | Connect shared clock modes, pause/step, personal/shared state, session ownership, save boundary, and graphical in-world UI shell. |
| B3 | Build the first functional slice: table interaction, one lot, one household, character creator, direct control, basic autonomy, one park route, one miniature job/activity, save/reload, accessibility, and safe exit. |
| C | Reserve table/room/park expansion relationships and any miniature geography sockets required by the master map. Do not rebuild the main park to make the dollhouse work. |
| D | Add miniatures for original park districts and complete one coherent household/park package with relevant EXF/IX/MG/DN coverage. |
| E | Add major miniature expansions alongside their full-size districts: lake/coast, hotel, airport, companions, submarine/expeditions, hidden/era content, and VR where appropriate. |
| F | Continue adding resident careers, households, lots, stories, objects, pets, collections, events, neighborhoods, seasonal packs, and park counterparts without an artificial ceiling. |

### Minimum first vertical slice

The first playable slice must include:

- Physical room table.
- Enter/exit transition.
- One miniature neighborhood lot.
- One buildable home.
- One created resident.
- Resident creator with appearance, name, traits, outfit, life stage, and goals.
- Direct control and autonomous mode.
- Basic needs with safe fallback.
- Day/night clock with pause/speed.
- One job or class.
- One miniature park destination.
- One social relationship.
- One purchase/build action.
- One park activity with a visible prop.
- One photo or keepsake.
- Save/reload and safe recovery.
- Accessibility options for pause, speed, text, captions, and reduced motion.

This slice is not full feature completion. Full completion requires the broader systems and acceptance matrix below.

## 17. Full acceptance matrix

### Physical and navigation

- [ ] Table is visible, reachable, interactable, movable only through safe room placement.
- [ ] Room routes, bed, door, displays, pets, and existing furniture remain functional.
- [ ] Enter and exit restore camera, input focus, player position, held item, audio, and UI.
- [ ] Missing/disabled miniature content produces a safe fallback.

### Character and household

- [ ] Multiple residents can be created and saved.
- [ ] Visual customization, traits, life stages, outfits, names, goals, autonomy, and accessibility settings persist.
- [ ] Household membership, lot assignment, inventory, funds, privacy, and relationships persist.
- [ ] Build mode supports placement, rotation, undo, collision/path validation, and recovery.
- [ ] Pets and companions use safe care and ownership rules.

### Life simulation

- [ ] Residents wake, eat, dress, travel, work/learn, socialize, use objects, rest, remember, and sleep.
- [ ] Schedules use actual route, venue, capacity, reservation, and fallback rules.
- [ ] Jobs, skills, education, needs, emotions, aspirations, relationships, and family systems have observable consequences.
- [ ] Time modes are explicit and reversible.
- [ ] Coarse offscreen simulation does not duplicate or lose residents, items, rewards, or relationships.

### Park integration

- [ ] At least one miniature counterpart exists for each relevant original park feature.
- [ ] Wildlife, aquarium, photography, shops, food, rides, music, observatory, gardens, crafts, collections, transit, quests, secrets, weather, calendar, and rooms are assessed.
- [ ] Residents can use actual miniature actions and props rather than static menus.
- [ ] Miniature park venues register capabilities, hours, routes, capacity, equipment, and ownership.
- [ ] New full-size districts can add miniature counterparts through content manifests.

### Story and replayability

- [ ] Residents generate or receive meaningful goals and events.
- [ ] Authored stories have stable state and fail-forward recovery.
- [ ] Secrets remain fair and undisclosed until discovered.
- [ ] Photos, keepsakes, memories, collections, and family histories are inspectable.
- [ ] Different households can produce different schedules, relationships, homes, and park stories.

### Save and ownership

- [ ] Dollhouse save is versioned, bounded, migratable, exportable where supported, and independent from the main park.
- [ ] Main-world unique items and rewards cannot be duplicated or consumed accidentally.
- [ ] Room displays and dollhouse displays retain coherent ownership.
- [ ] Reload, room exit, park exit, clock rollover, and missing-content recovery are safe.
- [ ] Old Ratlaw saves without dollhouse data still load normally.

### Accessibility and co-op

- [ ] Pause, speed, step, reduced motion, captions, scalable text, color-safe feedback, remapping, and story mode work.
- [ ] No mandatory real-time reactions or punitive needs.
- [ ] Solo play works without network.
- [ ] Co-op permissions, privacy, host authority, independent saves, disconnect, reconnect, and stale-action handling are tested with two actual clients when co-op is enabled.
- [ ] Private resident information is never unintentionally projected.

### Performance and evidence

- [ ] Tabletop overview and resident-level views have bounded budgets.
- [ ] Active, nearby, coarse, and dormant simulation tiers behave consistently.
- [ ] No unbounded history, object, route, notification, or photo growth.
- [ ] Browser startup, room transition, scene return, save/reload, and relevant park regressions are checked.
- [ ] Documentation, mocks, static handlers, and source inspection are not counted as gameplay acceptance.

## 18. Required linked documents

When implementation begins, update and cross-link:

- DEVELOPMENT_ROADMAP.md.
- DEVELOPMENT_TRACKER.md.
- GAME_DESIGN.md.
- PHONE_ROOMS_AND_VR.md.
- GRAND_HOTEL_AND_LIVING_CALENDAR.md.
- NPC_PERSISTENT_LIVES.md.
- NPC_SOCIAL_SIMULATION.md.
- TIME_AND_WEEKLY_CALENDAR.md.
- FEATURE_EXPANSION_CONTRACT.md.
- CATALOG_DEPTH_EXPANSION.md.
- MINIGAMES_AND_DATE_NIGHTS.md.
- DISTRICT_COMPLETION_AND_WORLD_BEHAVIOR.md.
- Any relevant room, asset, collection, quest, map, co-op, or save registers.

The feature must remain additive. Do not delete old park content, collapse the main game into the dollhouse, or mark the dollhouse complete because this register exists.
