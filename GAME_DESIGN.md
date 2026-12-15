## Public place knowledge — 3.15.91

Visitors can notice nearby public activity stops and remember them for a limited time. During a relevant completed conversation, one can tell another about a place. Ask a character about a place they know to hear its name and an approximate direction and distance. Knowledge of secret or private venues is never shared through this system.

## Shared NPC social behavior — 3.15.90

During a private visit, the host coordinates eligible NPC conversations and shared wildlife or refreshment outings in both visitors' districts. Guests can hear nearby social lines and see participants move and use activity props. A nearby guest who talks to an NPC interrupts the social activity. Quest-bearing characters are excluded from shared social behavior during co-op, and social memories remain in the host's save. Other NPC behaviors still have limited synchronization.

## Shared guest outings — 3.15.89

Some guest conversations lead to a nearby wildlife visit or refreshment break. Both guests walk to distinct positions at the same registered venue and begin together after arrival. Completed outings affect relationship memory and later greetings. Duties, player conversations and unavailable routes or bookings take priority. Broader group activities and cooperative synchronization remain open.

## NPC conversation memory — 3.15.88

Eligible NPCs select topics using both characters’ interests and the district setting. Completed meetings affect later greetings, topic selection and bounded relationship values. Off-duty scheduled staff and completed quest characters can participate when free. Local saves retain relationships and DEVMENU exposes them. Social plans, knowledge transfer and cooperative synchronization remain open.

## Ambient guest conversations — Ratlaw 3.15.87 (partial)

Guests can briefly converse with a nearby guest in the active player or observed district. The shared dialogue system frames each line with personality, time of day and location; nearby observers hear the exchange, and the guests return to their previous movement afterward. Conversations avoid staff duties, shows and active routines. This creates ambient social life without claiming persistent friendship, reputation, social memory or multiplayer synchronization.

## Shared role schedules — Ratlaw 3.15.59 (partial)

The existing Visitor leisure routine and Groundskeeper sweep/inspection routine now check the shared NPC schedule registry before starting work. Visitor roles inherit a flexible daily leisure window; Groundskeepers inherit a daily maintenance shift. A reusable schedule-intent resolver accepts runnable entries and fallbacks, and stable role matching avoids per-actor schedule copies. This is partial runtime coverage for two roles; full-roster schedules and lives remain requirements.

## Shared Visitor schedule execution — Ratlaw 3.15.58 (partial)

Regular Visitor actors receive the shared `role.visitor.general-leisure` template from the existing actor-creation path. Its flexible daily window gates new local leisure routine plans from 9:00 AM to 6:00 PM; during the window, the existing weighted planner still selects only runnable activities and targets in the actor's current built district. Per-character schedule overrides remain possible through the schedule registry. This is a reusable visitor schedule slice, not all-NPC daily-life, staff shifts, transit, or cross-district execution.

## Selected NPC diagnostic export — Ratlaw 3.15.57 (partial)

The local developer session can download a JSON record for its selected NPC, including stable ID, role/personality, location, routine state, activity profile, weekly schedule projection, reservation and bounded routine history. The exporter omits player-specific relationship and dialogue-context data, validates stable identifiers and remains outside persistent saves. Other diagnostic and co-op reporting requirements remain.

## DEVMENU routine event history — Ratlaw 3.15.56 (partial)

The live inspector shows a bounded current-session history for the selected actor's routine lifecycle: enrollment, plan selection/idle, route and reservation failures, arrival, activity start/completion and recovery. Events carry the stable actor ID and relevant activity/venue/reason values. The history is intentionally in memory only and is not shared to co-op guests; broader NPC history is still a requirement.

## DEVMENU roster filtering — Ratlaw 3.15.55 (partial)

The developer NPC inspector now filters the actual registered roster by search text, current built district, activity state and simulation presence. Matching counts update with the selection and existing stable-ID selection/follow remain intact. It is a read-only inspector improvement, not proof of behavior acceptance or a replacement for full schedule/activity diagnostics.

## Late-bound visitor activity enrollment — Ratlaw 3.15.54 (partial)

The shared routine tick now finds eligible route-based visitors who have no conflicting job, seat or routine and enrolls them once their district exposes at least one registered movement target. The same rule covers visitor actors created after initial park construction. Routine actors query the shared target registry directly instead of receiving copies of every target. This does not spawn visitors into unbuilt districts, move NPCs between districts, or provide complete schedules.

## Shared visitor activity targets — Ratlaw 3.15.53 (partial)

The visitor planner now queries a region-scoped movement-target registry at each decision window. District content registers a concrete target once; eligible route-based visitors in that district can reuse it without copying the target into each actor's routine. New target registration takes effect on later planning windows and remains bounded by venue, activity, region, equipment, handler and route eligibility. This does not implement inter-district movement or all-NPC schedules.

## Role-based weekly schedule templates — Ratlaw 3.15.52 (partial)

NPC schedules can now be authored once for a stable schedule role and resolved for all matching actors. Per-actor authored entries override the shared pattern; replacement updates all template users; ambiguous role matches are rejected. The Lantern Trio demonstrates the shared pattern. This is a schedule authoring service only: broad schedule execution, recurring life needs, transient/rare-event lifecycles and all-district population coverage remain future work.

## Observed-district activation — Ratlaw 3.15.51 (partial)

The developer NPC observer now uses an explicit district scope containing the player district and the followed actor's district for local simulation, with adjoining districts included in presentation visibility. NPC life, service carts, wildlife and decor update for the observed area. This is activation of existing authored scene content, not a streaming geography system, completed NPC schedule simulation or multiplayer authority.

# VIRTUAL ZOO & AQUARIUM
## MASTER GAME DESIGN & DEVELOPMENT DOCUMENT

**Wildlife • Real-World Livestreams • Exploration • Discovery • Adventure • Astronomy • Living World • Date Night**

---

# 1. DEVELOPMENT DIRECTIVE

You are the lead developer, gameplay programmer, 3D environmental designer, wildlife simulation designer, narrative designer, user experience designer, and quality assurance tester for the existing virtual zoo game.

Treat this document as the authoritative, long-term game design document.

This is an implementation directive, not a request for conceptual descriptions, mockups, or proposals.

Do not attempt to superficially implement every feature simultaneously. Organize development into manageable phases, completing and testing functional systems before proceeding.

Maintain the following permanent documents within the project:

- `GAME_DESIGN.md` — This complete master design document.
- `DEVELOPMENT_TRACKER.md` — Every requested feature and its implementation status.
- `WORLD_BIBLE.md` — Park geography, characters, animal identities, attractions, history, secrets, recurring jokes, and lore.
- `ASSET_REGISTER.md` — Models, textures, sounds, music, licensing, attribution, and dependencies.
- `EXHIBIT_REGISTER.md` — Every exhibit, its species, livestreams, assets, educational materials, and interactions.
- `ENCOUNTER_REGISTER.md` — Random encounters, secrets, Easter eggs, probabilities, prerequisites, and rewards.
- `CHANGELOG.md` — Development history, improvements, repaired bugs, and regressions.

Track individual features as:

- Not started.
- In development.
- Partially implemented.
- Implemented but untested.
- Tested and functioning.
- Blocked by a technical dependency.

Use free, appropriately licensed resources wherever possible.

Do not introduce paid APIs, subscriptions, mandatory purchases, or unnecessary external dependencies.

Design modular systems that can accommodate eventual online multiplayer functionality, but reserve multiplayer implementation for a separate expansion.

The owner will authorize individual development phases. Maintain the entire master document even when working on only one section.

---

# 2. ABSOLUTE FEATURE PRESERVATION REQUIREMENT

This is an expansion and refinement of the existing game, not a replacement.

Before beginning every substantial update, thoroughly inspect and inventory the existing game. Preserve a recoverable copy of the current working build.

Preserve all previously implemented:

- Attractions.
- Animal exhibits.
- Animal species.
- Aquarium habitats.
- Livestreams.
- Multimedia experiences.
- Observatory functionality.
- Museums.
- Educational displays.
- Buildings.
- Interior spaces.
- Shops.
- Merchandise.
- NPCs.
- Dialogue.
- Quests.
- Rewards.
- Minigames.
- Interactive objects.
- Music.
- Sound effects.
- Character customization.
- Inventory functionality.
- Collectibles.
- Downloadable documents.
- Hidden rooms.
- Easter eggs.
- Environmental details.
- Save data.
- Player progress.

Existing features may be repaired, improved, expanded, relocated, redesigned, or replaced with functionally equivalent or superior implementations.

They must not simply disappear.

Examples:

- A redesigned map must accommodate every existing attraction.
- A new quest system must preserve existing quests.
- Improved habitats must retain previously represented animals.
- A new photography system must integrate existing photographic functionality.
- Redesigned downloadable documents must preserve every existing document type.
- Improved audio must preserve the sounds that already work well.
- An improved observatory must preserve existing astronomy streams and interactions.
- New shops must supplement existing shops rather than unnecessarily replace them.

Do not remove features for development convenience.

Obtain explicit approval before permanently removing an existing feature.

If an existing system becomes temporarily unavailable during development, document the reason, retain the underlying implementation or recovery path, and restore it as soon as practical.

Maintain a feature preservation checklist and perform regression testing after every substantial update.

**Every update should add depth, never subtract experiences without approval.**

---

# 3. OVERALL GAME VISION

Create an expansive, immersive virtual destination combining elements of:

- A real zoological park.
- An aquarium.
- A botanical garden.
- A natural history museum.
- An astronomy observatory.
- A wildlife photography adventure.
- A relaxing life simulation.
- An amusement park.
- A romantic date destination.
- An interactive gateway to genuine real-world livestreams.
- A world filled with hidden discoveries.

Conceptual inspirations include Planet Zoo, Pokémon Snap, Animal Crossing, and real-world zoological parks. Do not reproduce copyrighted assets from these games.

The zoo should feel like a real place that exists independently of the player.

Employees have jobs.

Animals have personalities.

Guests have lives.

Buildings have purposes.

The park has history.

Things should happen throughout the world that have absolutely nothing to do with the player, but which the player may observe, photograph, investigate, or become involved in.

The combination of virtual exploration and genuine real-world livestreams is what makes this game unique.

The player should be able to spend several hours exploring without running out of interesting experiences.

Not everything needs to be a quest.

Not everything needs to be advertised.

Not everything needs to happen on every visit.

Some of the most memorable experiences should arise naturally from curiosity, humor, exploration, conversation, and unexpected discoveries.

The guiding philosophy is:

**The zoo is a destination, not a checklist.**

---

# PHASE I — MANDATORY LIVESTREAM PRESERVATION & EXPANSION

## 4. Livestreams Are a Foundational Feature

Real-world livestreams are fundamental to the game's identity.

The 3D environments, virtual animals, attractions, and interactive systems should complement genuine windows into the real world.

Never sacrifice working livestreams in favor of purely simulated environments.

Preserve all existing livestreams throughout redesigns.

The game should become an increasingly comprehensive destination for discovering real wildlife, nature, science, astronomy, and interesting places throughout the world.

Livestream viewing should remain one of the main reasons to explore the park.

## 5. Every New Animal or Astronomical Exhibit Requires a New Stream

Whenever a new wildlife or astronomical exhibit is added, also add an accompanying, relevant real-world livestream.

More animals must mean more streams.

More astronomical exhibits must mean more astronomical streams.

Do not consider a new animal or astronomical exhibit fully complete until it contains:

- An appropriate 3D environment.
- Recognizable, animated virtual wildlife or astronomical content.
- A relevant real-world livestream.
- Accurate educational information.
- Appropriate environmental audio.
- Meaningful viewing interactions.
- Photography or discovery opportunities.

Research stream availability before committing to new species and astronomical attractions.

Prioritize exhibits for which relevant public livestreams can be obtained.

Where an appropriate authorized stream cannot be located, preserve any completed simulated content, but mark the livestream requirement as outstanding.

Do not falsely label prerecorded or simulated footage as live.

## 6. Mandatory Exhibit and Livestream Consistency

Audit every existing exhibit and livestream booth.

The current game has instances where unrelated animals appear around streams. For example, generic fish are swimming around the penguin booth.

Correct this throughout the entire game.

Every exhibit must maintain consistency between:

- Exhibit name.
- Featured species.
- Actual 3D animal models.
- Livestream subject.
- Habitat design.
- Educational information.
- Animal sounds.
- Environmental ambience.
- Wildlife photography recognition.
- Available quests.
- Merchandise.
- Pressed penny designs.

A penguin stream should have recognizable penguins and an appropriate penguin environment.

An elephant stream should have elephants.

A jellyfish stream should have jellyfish.

A bald eagle stream should have an appropriate bird habitat.

Do not spawn unrelated animals simply because a generic exhibit template contains them.

Mixed-species environments are acceptable when intentionally designed and biologically appropriate.

Fish may inhabit an appropriate underwater penguin habitat, but must never float around dry observation booths, public pathways, or unrelated exhibits.

## 7. Central Exhibit Registry

Maintain a central registry containing:

- Exhibit ID.
- Exhibit name.
- Geographic region.
- Featured species.
- Compatible secondary species.
- Approved animal models.
- Livestream provider.
- Livestream source and subject.
- Embedding method.
- Attribution requirements.
- Stream availability.
- Fallback content.
- Habitat boundaries.
- Environmental assets.
- Audio assets.
- Educational information.
- Quests.
- Photography objectives.
- Merchandise.
- Collectibles.

Use this registry to prevent mismatched animals, streams, environments, and information.

## 8. Creative Livestream Integration

Do not make every livestream experience an identical rectangular screen standing beside a path.

Integrate streams creatively into:

- Wildlife observation booths.
- Aquarium viewing windows.
- Mounted binoculars.
- Coin-operated viewfinders.
- Hillside telescopes.
- Birdwatching blinds.
- Research stations.
- Museum displays.
- Botanical observation stations.
- Submersible simulators.
- Restaurant aquarium walls.
- Nocturnal wildlife viewing stations.
- Hidden monitoring rooms.
- Rooftop observation decks.
- Astronomical telescopes.
- Planetarium exhibits.
- Scenic overlooks.
- Weather observation stations.

Make livestream viewing feel like a natural extension of each physical environment.

For example, a player might discover a coin-operated viewfinder overlooking a stream far below a hillside. Through the viewfinder, they can access a relevant real-world river or wildlife livestream.

The virtual scenery and real-world viewing experience should complement each other.

## 9. Livestream Reliability

Use only publicly intended and appropriately authorized livestreams with supported embedding methods.

Preserve existing working stream URLs and configurations.

When streams become unavailable:

- Attempt to load a relevant, authorized alternative.
- Preserve the associated exhibit.
- Preserve its correct virtual animals.
- Clearly identify unavailable streams.
- Offer relevant recorded or simulated fallback content where appropriate.
- Clearly distinguish live, recorded, and simulated content.

Never replace a broken penguin stream with an unrelated animal stream simply to fill a screen.

Use lazy loading and appropriate media management so dozens of simultaneous streams do not destroy game performance.

Avoid playing every stream's audio simultaneously.

Preserve the ability to enlarge, watch, and exit livestreams intuitively.

The simulated game clock must not prevent access to real-world streams operating in different time zones.

---

# PHASE II — CRITICAL CONTROLS, CAMERA & AUDIO REPAIRS

## 10. Absolute Mouse and Control Requirements

The player must never be required to manually unlock their mouse to interact with anything.

This is non-negotiable.

Every interaction must use one of three appropriate control modes.

### Normal Exploration

- Mouse controls the player's camera.
- Movement keys control the player.
- Nearby interaction prompts appear.
- E or another designated interaction key performs the action.

### Full-Screen or Modal Interface

When opening a shop, dialogue, inventory, journal, map, gallery, livestream, or similar interface:

- Automatically suspend player movement.
- Automatically make the cursor available if needed.
- Prevent accidental camera movement.
- Provide intuitive mouse interaction.
- Provide an obvious close or back option.
- Restore gameplay controls upon closing.

Where browser security requires a click to restore pointer lock, incorporate that click naturally into the closing or resume interaction.

Never require the player to manually troubleshoot pointer lock.

### Keyboard-Controlled Interface

Where appropriate, allow navigation using arrow keys, WASD, Enter, E, Escape, and other clearly displayed shortcuts.

Never trap the player inside an interface.

Never make the player manually unlock the cursor to purchase something, select dialogue, operate equipment, or equip an item.

## 11. Physical Buttons Must Directly Operate Objects

Whenever an object has a physical button, switch, lever, crank, dial, or control panel, interacting with that control must directly perform its intended action.

Examples:

- A button that opens a door should physically open the door.
- A telescope rotation button should physically rotate the telescope.
- A light switch should turn on or off the light.
- A machine activation button should activate the machine.
- A train door button should open the train door.
- A penny machine crank should operate the pressing mechanism.
- A jukebox selection button should play the selected music.

Do not open a redundant menu asking the player to perform the action represented by the physical button.

Menus are appropriate for complex interactions such as browsing merchandise, choosing detailed customization options, reading journals, or selecting dialogue.

If the interaction can reasonably happen physically in the world, prioritize making it happen physically in the world.

## 12. Universal Interaction Prompts

Every interactive object and NPC must display a contextual interaction prompt when approached or targeted within an appropriate distance.

Examples:

- E — Talk to Zookeeper
- E — Browse Souvenirs
- E — Sit
- E — Feed Giraffe
- E — Board Train
- E — Press Penny
- E — Open Door
- E — Look Through Telescope
- E — Examine Photograph
- E — Read Sign
- E — Pet Goat
- E — Ring Bell
- E — Watch Livestream
- E — Turn Page
- E — Rotate Telescope Left

Place prompts consistently near the crosshair.

Do not create objects that strongly appear interactive but do nothing.

## 13. Third-Person Camera Overhaul

Implement a single-button camera cycling system.

Suggested default key: V, unless that conflicts with existing controls. Allow remapping.

The cycle must work as follows:

**First Person → Third-Person Rear → Third-Person Front → First Person**

### First Press — Rear View

- Position the camera behind the player.
- Display their entire body.
- Allow normal exploration.
- Show clothing and accessories.
- Show held items.
- Animate movements and interactions.

### Second Press — Front View

- Move the camera in front of the player, facing them.
- Show their face, outfit, hairstyle, accessories, and held items.
- Allow outfit inspection.
- Allow scenic self-portraits.
- Support posing.

### Third Press — Return to First Person

Return to normal first-person exploration.

Do not require opening a menu.

Prevent cameras from clipping through walls, terrain, furniture, or other objects.

## 14. Player Character Animation

The player must have a complete, recognizable 3D character.

Equipped clothing, hats, jewelry, backpacks, and accessories must appear on the character.

Implement appropriate animations for:

- Standing.
- Walking.
- Running.
- Turning.
- Sitting.
- Waving.
- Eating.
- Drinking.
- Holding a camera.
- Taking photographs.
- Holding a map.
- Reading a journal.
- Holding flowers.
- Carrying stuffed animals.
- Feeding animals.
- Operating equipment.
- Riding attractions.

The player should not simply be an invisible camera moving through the world.

## 15. Player Reflections

Introduce subtle player reflections wherever appropriate.

Examples:

- Bathroom mirrors.
- Dressing room mirrors.
- Shop windows.
- Aquarium glass.
- Darkened windows.
- Calm ponds.
- Polished metal.
- Reflective doors.
- Decorative mirrors.
- Café windows.

Reflections should accurately represent the player's current appearance, clothing, accessories, movements, and held items.

Ordinary windows and aquarium glass should display slight reflections rather than behaving like perfect mirrors.

Use optimized real-time reflection techniques or convincing approximations where necessary.

Avoid excessive performance costs.

## 16. Physical First-Person Interactions

Make interactions tangible.

Examples:

- Eating ice cream should visibly place ice cream in the player's hand.
- Drinking coffee should animate the cup moving toward their mouth.
- Opening a journal should visibly place a physical book in their hands.
- Turning journal pages should have animations.
- Opening the park map should show the map being unfolded.
- Purchasing flowers should allow the bouquet to be held.
- Purchasing a stuffed animal should allow it to be carried.
- Using a camera should visibly show the camera.
- Pressing a penny should animate coin insertion and the pressing mechanism.

Include appropriate hand animations, held-item models, page turning, object examination, button pressing, and lever pulling.

Do not substitute generic notifications for interactions that should have physical components.

## 17. Audio Balancing

The current sound design is generally good.

Preserve its successful qualities.

There is a persistent white-noise-like sound that is slightly too loud.

Identify its source and reduce it modestly to a comfortable level.

Investigate overlapping ambience, wind effects, water effects, audio filters, and unnecessary simultaneous loops.

Do not unnecessarily eliminate successful existing sounds.

Provide independent volume controls for:

- Master volume.
- Music.
- Environmental ambience.
- Animal sounds.
- Dialogue.
- Interface sounds.
- Weather.
- Attraction audio.
- Livestream audio.

Different regions should have distinct soundscapes.

Examples include birdsong in wooded areas, filtration equipment near aquariums, distant animal calls near habitats, jazz near cafés, mechanical sounds near maintenance facilities, and gentle wind at scenic overlooks.

Use spatial audio and smooth environmental transitions where practical.

---

# PHASE III — COMPLETE ANIMAL MODEL & WILDLIFE OVERHAUL

## 18. Critical Animal Audit

The current animal models require substantial repair.

Many animals do not appear in the zoo section at all.

Animals that do appear often float awkwardly, lack animations, have incorrect proportions, and bear little resemblance to the species they represent.

Systematically inspect every enclosure and exhibit.

Repair:

- Missing animals.
- Invisible animals.
- Empty enclosures.
- Asset-loading failures.
- Incorrect model references.
- Broken textures.
- Incorrect scale.
- Incorrect orientation.
- Floating animals.
- Animals sinking into terrain.
- Missing animations.
- Unrecognizable designs.
- Broken movement systems.
- Animals leaving their habitats.
- Aquatic animals leaving their water volumes.

Investigate actual causes involving scene hierarchy, spawning logic, rendering, model transforms, visibility, and asset loading.

Every advertised animal enclosure must contain visible, recognizable, appropriately animated animals.

## 19. Species-Accurate Animal Models

Replace inadequate models with substantially improved 3D assets.

Prioritize free, appropriately licensed, textured, rigged, animated GLTF or GLB assets.

Where suitable assets are unavailable, construct anatomically recognizable species-specific procedural models.

Animals must have appropriate:

- Body proportions.
- Head shapes.
- Facial features.
- Eyes.
- Limbs.
- Feet, paws, claws, or hooves.
- Ears.
- Tails.
- Fur, feathers, scales, or skin.
- Coloration.
- Distinctive markings.
- Relative sizes.

Do not reuse a generic animal body with minor color changes to represent unrelated species.

Aim for a cohesive, polished, semi-realistic or high-quality stylized aesthetic.

Recognizability is more important than photorealism.

## 20. Ground Contact and Habitat Boundaries

Implement appropriate terrain-height detection, bounding-box calculations, model-origin correction, and species-specific placement offsets.

- Terrestrial animals must stand naturally on the ground.
- Animals must not float, sink, or slide.
- Birds should perch on appropriate surfaces.
- Climbing animals should use climbing structures.
- Aquatic animals must remain within appropriate water volumes.
- Animals must remain within their designated habitats.
- Intentional free-roaming species may occupy appropriate public areas.

## 21. Animal Animation

Every visible animal should have appropriate animations.

Where applicable, implement:

- Idle movement.
- Breathing.
- Blinking.
- Walking.
- Running.
- Turning.
- Sitting.
- Lying down.
- Sleeping.
- Eating.
- Drinking.
- Grooming.
- Stretching.
- Playing.
- Swimming.
- Diving.
- Flying.
- Landing.
- Climbing.
- Social interactions.
- Tail movements.
- Ear movements.
- Head movements.

Animals must never glide around without appropriate limb movement.

Use smooth animation transitions and randomized timing.

Avoid robotic synchronization.

## 22. Species-Specific Behavior

Animals should behave in ways consistent with their actual species.

Examples:

**Lions:** Rest, groom, stretch, yawn, roar, play, walk, and interact socially.

**Elephants:** Walk naturally, move trunks, flap ears, browse vegetation, drink, bathe, and interact with calves.

**Giraffes:** Browse trees, move their necks, walk naturally, and approach feeding platforms.

**Penguins:** Waddle, swim, dive, preen, and gather in groups.

**Primates:** Climb, swing, sit, groom, eat, and investigate enrichment objects.

**Birds:** Perch, peck, fly, land, nest, and groom.

**Reptiles:** Bask, crawl, swim where appropriate, and exhibit subtle breathing and head movement.

**Aquatic animals:** Swim naturally, move tails and fins, turn smoothly, school where appropriate, swim at different depths, rest, and hide.

Develop comparable behaviors for every other species.

## 23. Wildlife Intelligence and Individual Personalities

Implement lightweight animal decision-making.

Animals should independently choose between resting, exploring, eating, drinking, playing, socializing, seeking shade, swimming, and interacting with enrichment equipment.

Use appropriate navigation and randomized behavioral durations.

Where appropriate, introduce:

- Named individuals.
- Adult males and females.
- Juveniles.
- Baby animals.
- Individual markings.
- Size variation.
- Distinct personalities.

Some animals may be curious, shy, playful, sleepy, or particularly interested in visitors.

Baby animals should have appropriate juvenile proportions.

Introduce natural interactions between parents and offspring.

## 24. Naturalistic Habitats

Habitats should resemble modern zoological exhibits rather than empty fenced rectangles.

Include appropriate vegetation, rocks, terrain, water features, shelters, feeding areas, sleeping areas, climbing structures, enrichment objects, observation windows, viewing platforms, and educational signage.

Animals should actually use these environmental features.

Provide multiple viewing perspectives and interesting photography opportunities.

## 25. Animal Audio

Use species-appropriate animal calls, roars, trumpeting, chirping, birdsong, splashes, footsteps, wing movements, and feeding sounds.

Use spatial audio where practical.

Do not play unrelated sounds at exhibits.

Avoid repetitive sound loops.

---

# PHASE IV — PARK REDESIGN, MAP & MORNING-TO-NIGHT PROGRESSION

## 26. Realistic Park Geography

The overall experience should have a linear progression, but the physical park must feel like a real zoo rather than a linear video game corridor.

Create a coherent geography containing:

- Multiple interconnected pathways.
- Branching walkways.
- Buildings.
- Indoor exhibits.
- Outdoor habitats.
- Plazas.
- Gardens.
- Service roads.
- Bridges.
- Hills.
- Lakes.
- Streams.
- Scenic overlooks.
- Courtyards.
- Shortcuts.
- Rest areas.
- Optional attractions.
- Hidden pathways.

Use architecture, landscaping, landmarks, signage, and scheduled entertainment to guide the player forward naturally.

Players should remain free to explore and backtrack.

Every existing attraction must be accounted for in the redesigned layout.

## 27. Progression-Based Time System

Completely rethink the game's time system.

The date should begin in the morning and naturally conclude at night.

Time should advance primarily as the player progresses forward through the park.

Do not simply advance time according to real-world elapsed time.

The player should be able to stop, take photographs, browse shops, complete quests, talk to guests, or enjoy the scenery without accidentally missing important scheduled entertainment.

Core rules:

- Begin the visit in the morning.
- Advance time gradually with forward journey progression.
- Use progression milestones and meaningful progress along the main route.
- Maintain a persistent high-water mark for overall progression.
- Backtracking must never reverse time.
- Revisiting milestones must not repeatedly advance time.
- Walking in circles must not uncontrollably advance time.
- Side quests must not consume the entire simulated day.
- Important events must be coordinated with player arrival.
- Smoothly interpolate lighting and clock changes.
- Preserve the current time when revisiting earlier regions.

The system should feel like naturally spending a day at a zoo.

## 28. Suggested Daily Journey

Adapt the following to existing park geography.

| In-game time | Main experience |
|---|---|
| 8:00 AM | Arrival, admission, breakfast, orientation |
| 9:00 AM | Aviary, petting zoo, early wildlife |
| 10:00 AM | Woodland habitats, streams, wildlife overlooks |
| 11:00 AM | Keeper talks and additional outdoor exhibits |
| 12:00 PM | African savanna, animal feeding, lunch |
| 1:00 PM | Rainforest, primates, reptiles |
| 2:00 PM | Butterfly conservatory and botanical gardens |
| 3:00 PM | Museums and educational attractions |
| 4:00 PM | Aquarium and diver presentations |
| 5:00 PM | Lakeside attractions and carnival games |
| 6:00 PM | Golden-hour Ferris wheel and dinner |
| 7:00 PM | Sunset, jazz, gardens, fountain shows |
| 8:00 PM | Nocturnal exhibits and observatory |
| 9:00 PM | Moonlight garden and fireworks |
| After finale | Nighttime free exploration |

These are illustrative progression milestones, not strict real-time deadlines.

## 29. Arrival-Coordinated Scheduled Events

The player should typically arrive at a timed attraction just before its scheduled event begins.

Examples:

- Reach the penguin habitat just before feeding.
- Reach the elephant habitat just before a keeper talk.
- Enter the aquarium as a diver prepares to enter the tank.
- Reach the lakeside as the sun begins setting.
- Arrive at the courtyard shortly before live jazz.
- Reach the observatory after darkness falls.
- Reach the final viewing area shortly before fireworks.

Use arrival triggers, preparation periods, progression milestones, and recurring presentations where appropriate.

Do not punish players for exploring.

Do not force them to leave an attraction prematurely to catch another event.

## 30. Post-Finale Nighttime Exploration

After the main journey concludes, keep the park accessible at night.

Allow players to:

- Return to the observatory.
- Revisit habitats.
- Complete quests.
- Collect pressed pennies.
- Browse shops.
- Photograph nocturnal wildlife.
- Ride appropriate attractions.
- Eat and drink.
- Sit somewhere beautiful.
- Continue exploring.

Do not forcibly end the game.

## 31. Complete Park Map Redesign

Create an attractive, realistic, illustrated park map resembling a genuine zoo brochure.

Include:

- Geographic regions.
- Pathways.
- Buildings.
- Habitats.
- Lakes.
- Streams.
- Bridges.
- Restaurants.
- Shops.
- Restrooms.
- Information booths.
- Photography stations.
- Pressed penny machines.
- Transportation stops.
- Event locations.
- Scenic overlooks.
- Observatory.
- Accessible routes.
- Recognizable landmarks.

Show the player's current position.

Allow exhibit searches, destination marking, and optional navigation assistance.

Secret locations should remain undisclosed until discovered.

The map must accurately represent the actual physical environment.

## 32. Physical Handheld Map

Give the player a physical park map upon admission.

Opening the map should visibly show the player unfolding and holding it.

Allow players to examine, zoom, identify their location, locate exhibits, view event schedules, mark destinations, and close the map intuitively.

Provide a downloadable version resembling an actual printed zoo brochure.

## 33. Physical Navigation and Signage

The entire park must remain navigable without floating world labels.

Introduce:

- Physical directional signs.
- Building signage.
- Exhibit signs.
- Directory boards.
- You Are Here maps.
- Trail markers.
- Distance signs.
- Information booths.
- NPC directions.

Signs must be mounted on posts, walls, or appropriate structures rather than floating arbitrarily.

## 34. Toggleable Floating Labels

Preserve the existing floating labels. The player likes this feature.

Provide a convenient global on/off toggle and independent category settings for:

- Attractions.
- Buildings.
- Animal enclosures.
- Shops.
- Restaurants.
- NPC names.
- NPC conversation indicators.
- Quest indicators.
- Photography stations.
- Pressed penny machines.
- Transportation stations.
- Destination markers.
- Distance indicators.

Provide three navigation presets:

**Full Navigation:** All relevant floating labels and navigation assistance.

**Minimal Navigation:** Nearby labels, essential interaction prompts, and selected indicators.

**Immersive Mode:** Floating labels hidden. Players rely on physical signs, maps, landmarks, and environmental cues.

Keep floating labels enabled by default.

Provide a convenient keyboard shortcut for cycling between modes.

Remember the player's preferences.

## 35. Cinematic Mode

Provide a dedicated cinematic mode that hides:

- Crosshair.
- Money counter.
- Clock.
- Quest tracker.
- Floating labels.
- Conversation indicators.
- Interaction prompts.
- Other unnecessary HUD elements.

Allow everything to be restored with one keystroke.

Automatically exclude floating text and HUD elements from photographs.

Restore the player's previous settings when leaving photography or cinematic mode.

---

# PHASE V — EXPANDED & UNCONVENTIONAL WILDLIFE EXHIBITS

## 36. Greatly Expand the Zoo

Add substantially more animal exhibits wherever practical.

Every new animal exhibit must include a relevant accompanying real-world livestream.

Do not restrict wildlife to conventional enclosures.

Integrate animals into hillsides, streams, buildings, underground galleries, observation platforms, tunnels, gardens, windows, and unusual viewing arrangements.

Potential species include:

**African wildlife:** Elephants, giraffes, zebras, lions, rhinoceroses, hippopotamuses, ostriches, meerkats, warthogs, antelope, flamingos, and hyenas.

**North American wildlife:** Black bears, bison, elk, deer, wolves, coyotes, bobcats, raccoons, opossums, beavers, river otters, and bald eagles.

**Tropical wildlife:** Sloths, capybaras, tapirs, jaguars, toucans, macaws, primates, tropical frogs, and butterflies.

**Asian wildlife:** Red pandas, giant pandas, tigers, Asian elephants, gibbons, hornbills, and snow leopards.

**Australian wildlife:** Kangaroos, wallabies, koalas, emus, wombats, and cassowaries.

**Cold-climate wildlife:** Polar bears, Arctic foxes, seals, and geographically appropriate separate penguin habitats.

**Reptiles and amphibians:** Tortoises, turtles, snakes, geckos, iguanas, crocodilians, frogs, salamanders, and axolotls.

**Marine wildlife:** Sharks, rays, sea turtles, jellyfish, octopuses, seahorses, moray eels, reef fish, crabs, lobsters, sea stars, coral, and marine invertebrates.

Prioritize quality, recognizability, and relevant livestream availability over raw species counts.

## 37. Creative Exhibit Catalog

Use these ideas as a long-term expansion library.

Every animal or astronomical exhibit in this catalog requires an appropriate accompanying livestream.

1. **Hillside Wildlife Viewfinder:** A mounted telescope overlooking a stream far below, with occasional deer, otters, beavers, or herons and a relevant real-world wildlife feed.
2. **Beaver Dam Overlook:** A wooden observation platform overlooking a functioning beaver lodge.
3. **Underwater Beaver Window:** An underground viewing room showing underwater activity.
4. **Meerkat Observation Bubble:** A small tunnel leading into a protected transparent viewing dome.
5. **Otter Tunnel:** Otters occasionally swim overhead.
6. **Prairie Dog Hill:** Observation windows built into a hillside.
7. **Bat Cave:** A dim environment containing sleeping and occasionally active bats.
8. **Nocturnal House:** Wildlife becomes active during evening progression.
9. **Treehouse Aviary:** Elevated paths through treetops.
10. **Rainforest Canopy Bridge:** Observe wildlife at multiple elevations.
11. **Hidden Frog Pond:** An inconspicuous botanical garden pond.
12. **Pond Life Microscope:** An interactive simulated examination of microorganisms.
13. **Insect Hotel:** Small compartments containing different insects.
14. **Ant Colony Wall:** Transparent tunnels with animated ants transporting food.
15. **Bee Observation Hive:** Protected views into an active hive.
16. **Butterfly Nursery:** Caterpillars, chrysalises, and emerging butterflies.
17. **Jellyfish Meditation Room:** Illuminated tanks and comfortable seating.
18. **Octopus Puzzle Exhibit:** An octopus interacts with enrichment equipment.
19. **Seahorse Alcove:** Small tanks embedded in an intimate corridor.
20. **Deep-Sea Gallery:** Unusual marine creatures and bioluminescent effects.
21. **Touch Pool:** Appropriate simulated marine wildlife interactions.
22. **Tide Pool Boardwalk:** Coastal pools and educational displays.
23. **Aquarium Floor Window:** Fish swim beneath a reinforced transparent floor.
24. **Shark Ceiling Tank:** A tank extending above a public walkway.
25. **Restaurant Aquarium:** Dining beside an aquatic exhibit.
26. **Veterinary Nursery Window:** Observe staff tending young animals.
27. **Wildlife Rehabilitation Gallery:** Educational displays about rehabilitation.
28. **Waterfall Observation Cave:** View wildlife from behind flowing water.
29. **Kingfisher Blind:** A concealed birdwatching shelter near a stream.
30. **Rooftop Bird Garden:** An unexpected rooftop habitat.
31. **Duck Island:** A scenic island accessible by footbridge.
32. **Moonlight Moth Garden:** Moths gather near lights after sunset.
33. **Wildflower Meadow:** Butterflies, bees, and insects appear naturally.
34. **Turtle Basking Bridge:** Observe turtles on logs below a bridge.
35. **Salamander Creek:** Small wildlife visible through close observation.
36. **Submersible Simulator:** An interactive simulated ocean exploration attraction.
37. **Research Observation Windows:** Observe employees performing research activities.
38. **Animal Footprint Trail:** Follow tracks toward hidden wildlife.
39. **Peacock Plaza:** Free-roaming peacocks in suitable public spaces.
40. **Wildlife Photography Hide:** A concealed shelter for observing shy wildlife.
41. **Mountain Habitat Viewfinder:** Observe distant mountain wildlife.
42. **Riverbank Night Observatory:** Watch nocturnal wildlife after sunset.
43. **Unexpected Habitat Window:** A café or shop contains a surprising view into an adjacent exhibit.
44. **Animal Overpass:** A protected overhead crossing used by animals.
45. **Fossil Dig Exhibit:** An interactive paleontology activity.
46. **Remote Wildlife Camera Station:** Observe authorized wildlife cameras alongside relevant exhibits.
47. **Behind-the-Scenes Feeding Kitchen:** Watch employees prepare species-specific meals.
48. **Thermal Wildlife Observatory:** Simulated nighttime thermal viewing.
49. **Coral Nursery:** A research-style gallery displaying different coral specimens.
50. **Orchid Greenhouse:** Botanical displays with occasional insect discoveries.
51. **Hummingbird Garden:** Small, rapidly moving birds visit flowering plants.
52. **Forest Listening Station:** Hear and identify wildlife while accessing appropriate nature cameras.
53. **Penguin Underwater Alcove:** A quiet, partially hidden observation space.
54. **Wetland Boardwalk:** Observe waterfowl and other wetland species.
55. **Rainforest Night Window:** Nocturnal tropical wildlife becomes visible after sunset.
56. **Riverbank Fishing Camera:** Observe appropriate fish and underwater wildlife.
57. **Cliffside Eagle Observatory:** A distant elevated habitat and public eagle camera.
58. **Desert Twilight House:** Desert animals emerge during cooler evening conditions.
59. **Hidden Owl Observatory:** A secluded evening birdwatching area.
60. **Seasonal Migratory Bird Station:** Relevant wildlife streams change according to seasonal availability.

Continue inventing new ways to incorporate wildlife into the geography.

The park should feel as if it was designed by real architects, zoologists, landscape designers, and park employees.

---

# PHASE VI — EXISTING OBSERVATORY & GIANT TELESCOPE OVERHAUL

## 38. Observatory Preservation

The existing observatory is a major attraction.

Preserve its existing:

- Building.
- Livestreams.
- Screens.
- Educational exhibits.
- Astronomical viewing interactions.
- Downloadable documents.
- Relevant quests.
- Existing equipment and functionality.

Do not replace the observatory with a generic telescope or smaller decorative attraction.

Integrate it into the nighttime portion of the journey.

## 39. Nighttime Observatory Progression

During the day:

- The observatory remains visible on the map.
- Signs advertise its evening opening.
- Players may explore its exterior.
- Staff prepare for evening observation.
- Appropriate daytime astronomy displays may remain available.

At sunset:

- Exterior pathways illuminate.
- Staff prepare equipment.
- Guests begin gathering.
- Evening viewing becomes available.

At night:

- The observatory becomes fully operational.
- The telescope and livestream display function.
- Astronomy quests, photography, discoveries, and special events become available.

Allow players to remain at the observatory as long as they desire.

Do not make them leave to catch fireworks.

## 40. Giant Physically Moving Telescope

Replace or improve the existing telescope with a substantial, visually impressive astronomical instrument.

The observatory dome itself does not need to rotate.

Do not spend development resources unnecessarily implementing dome rotation.

The telescope should physically rotate and tilt within the actual 3D environment.

Include:

- Horizontal rotation.
- Vertical elevation adjustment.
- Visible mechanical movement.
- Appropriate mounting structures.
- Smooth acceleration and deceleration.
- Mechanical motor sounds.
- Functional control panel.
- Observation eyepiece where appropriate.
- Magnification controls.

The telescope should visibly move when operated.

Do not simply display a status message claiming that it has moved.

## 41. Physical Telescope Controls

Provide physical buttons for:

- Rotate left.
- Rotate right.
- Tilt upward.
- Tilt downward.
- Increase magnification.
- Decrease magnification.
- Reset position.
- Track or select an available celestial target.

Pressing a physical button should directly operate its intended function.

Never open a redundant menu asking the player to select the action represented by the physical button.

Where appropriate, allow controls to be held for continuous motion.

## 42. Telescope-Linked Livestream Screen

The existing telescope is linked to a screen showing real-world livestreams.

Preserve this screen and all existing working streams.

This is a defining feature of the observatory.

Expand the available streams with relevant, authorized sources featuring:

- Live astronomical observations.
- The Moon.
- Solar observations.
- Planetary observations.
- Night-sky cameras.
- Astronomical observatories around the world.
- International Space Station views.
- Earth from space.
- Meteor showers.
- Aurora observations.
- Special astronomical events.

Every newly added astronomical exhibit or viewing station must include an accompanying relevant livestream.

The giant telescope and screen should feel like parts of one coherent observation system.

Where appropriate, changes in selected observation targets may change the associated stream.

Do not falsely imply that the player is remotely operating an actual real-world telescope.

## 43. Functional Simulated Astronomical Viewing

Complement real-world livestreams with simulated telescope viewing where practical.

When observing through a simulated eyepiece:

- Stars must move across the viewfinder as the telescope rotates.
- Tilting the telescope must change the visible celestial field.
- Magnification must affect the simulated view.
- Celestial objects should maintain coherent positions.
- Physical telescope orientation and simulated viewing direction must remain synchronized.

Do not display the same static star field regardless of telescope movement.

Clearly distinguish simulated observations from genuine live footage.

The livestream screen must remain available independently of simulated viewing.

## 44. Astronomical Discoveries

Allow players to discover, observe, learn about, and photograph:

- The Moon.
- Planets.
- Constellations.
- Binary stars.
- Star clusters.
- Nebulae.
- Galaxies.
- Appropriate astronomical phenomena.

Integrate discoveries into:

- Astronomy journals.
- Photography challenges.
- Quests.
- Collectibles.
- Monetary rewards.
- Observatory pressed pennies.
- Downloadable star charts.
- Observation records.
- Commemorative certificates.

Use scientifically appropriate simulated skies where realism is intended.

Extraordinary fictional encounters should be clearly treated as special simulated events.

## 45. Observatory Atmosphere and Encounters

Include dim red lighting, astronomical charts, mechanical equipment, research desks, staff members, quiet ambience, and scenic nighttime views.

Occasional encounters may include:

- An astronomer preparing the telescope.
- A guest trying to identify a constellation.
- A child observing the Moon for the first time.
- A staff member offering a star chart.
- An astronomy photography challenge.
- A shooting star.
- A meteor shower.
- A simulated rare aurora.
- A couple quietly stargazing.
- An astronomer explaining Saturn.
- A hidden rooftop viewing platform.
- A vintage telescope.
- An old astronomical journal.
- A secret astronomy penny machine.
- An astronomy club.
- A small planetarium.
- A rare celestial discovery certificate.

Provide rewards, dialogue, quests, or knowledge where appropriate.

---

# PHASE VII — WILDLIFE PHOTOGRAPHY & EXPLORATION ECONOMY

## 46. Default Player Camera

Every player must receive a fully functional digital camera by default, at no cost.

The camera should be permanently available.

Include:

- Dedicated keyboard shortcut.
- Inventory access.
- Visible camera model.
- Interactive viewfinder.
- Adjustable zoom.
- Shutter animation.
- Shutter sound.
- Photograph counter.
- Optional composition guides.

Allow photographs of anything in the game.

Photographs must capture actual rendered gameplay.

Do not substitute generic animal images.

Do not require purchasing film.

## 47. Persistent Photo Gallery

Create an accessible in-game gallery.

Players should be able to:

- View photographs.
- Rename them.
- Favorite them.
- Delete them.
- Download actual image files.
- View capture dates.
- View locations.
- View recognized subjects.
- View ratings.
- See submission status.
- Organize photographs by species, habitat, event, and collection.

Use suitable storage, such as IndexedDB, for larger image data.

Provide reasonable storage management.

Automatically hide unnecessary HUD elements and floating labels from captured photographs.

## 48. Wildlife Photograph Recognition

Use actual game entity data rather than external AI image-recognition services.

Consider:

- Camera direction.
- Visibility.
- Occlusion.
- Distance.
- Screen positioning.
- Subject size.
- Current behavior.

Recognize:

- Animal species.
- Named individual animals.
- Enclosures.
- Baby animals.
- Rare animals.
- Unusual behaviors.
- Multiple animals together.
- Botanical exhibits.
- Museum artifacts.
- Attractions.
- Special events.
- Astronomical discoveries.

Never recognize animals hidden behind walls, outside the frame, or too far away to meaningfully identify.

Every animal should have a unique entity ID, species ID, habitat ID, individual identity where applicable, current behavioral state, and photographic recognition area.

## 49. Wildlife Photography Submission Booths

Install functioning photography submission booths throughout the entire park.

These should resemble actual photo-processing kiosks or wildlife research stations.

Players can scan newly captured photographs in exchange for in-game money.

Include:

- Physical booth models.
- Recognizable signs.
- Submission interfaces.
- Eligible photograph galleries.
- Photograph evaluation.
- Reward information.
- Payment confirmation.
- Optional submit-all functionality.

Award money for previously undocumented species, individuals, enclosures, behaviors, attractions, discoveries, and completed challenges.

Track discovery rewards globally across all booths.

Prevent duplicate payouts.

Submitting photographs must not remove them from the player's personal gallery.

## 50. Suggested Photography Rewards

Balance these suggested values against the existing economy.

| Achievement | Example reward |
|---|---:|
| First enclosure photograph | $25 |
| First individual animal photograph | $25 |
| First common species photograph | $50 |
| First uncommon species photograph | $100 |
| First rare species photograph | $200 |
| First baby animal photograph | $150 |
| Previously undocumented behavior | $75–$250 |
| Photography challenge | $300–$750 |
| Complete habitat collection | $1,000 |

Previously documented animals should remain valuable when photographed exhibiting new behaviors or fulfilling new challenges.

Prevent exploits involving repeated submission, photographing through walls, repeated discovery claims, or unlimited income from identical photographs.

Photography should provide a reliable alternative to completing guest missions.

## 51. Photograph Evaluation

Where practical, evaluate:

- Subject visibility.
- Composition.
- Centering.
- Distance.
- Subject size.
- Number of visible animals.
- Subject rarity.
- Behavior rarity.
- Environmental conditions.
- Challenge relevance.

Possible ratings:

- Amateur.
- Good.
- Excellent.
- Professional.
- Exceptional.

Exceptional photographs may qualify for bonus rewards.

Explain ratings instead of assigning arbitrary scores.

## 52. Photography Challenges

Introduce permanent and rotating challenges.

Examples:

- Photograph five bird species.
- Capture a lion yawning.
- Photograph a sleeping animal.
- Photograph an elephant using its trunk.
- Capture a giraffe eating leaves.
- Photograph a swimming penguin.
- Capture a penguin diving.
- Photograph a shark swimming overhead.
- Capture a butterfly resting on a flower.
- Photograph a mother with her offspring.
- Capture a keeper feeding an animal.
- Photograph an aquarium diver.
- Photograph wildlife during rainfall.
- Capture nocturnal wildlife.
- Photograph two animals playing.
- Capture a bird taking flight.
- Document an enrichment interaction.
- Document every species in a habitat.
- Photograph an animal through a wildlife viewfinder.
- Capture a rare random encounter.
- Photograph the sunset.
- Photograph the Moon.
- Capture the fireworks finale.
- Photograph every major attraction.
- Document seasonal decorations.

Behaviors and encounters must actually occur.

Do not fabricate photographic achievements.

## 53. Zoological Field Journal

Create a physical illustrated naturalist's journal.

The player should visibly hold it and turn its pages.

Include:

- Common names.
- Scientific names.
- Geographic ranges.
- Natural habitats.
- Diets.
- Conservation status.
- Interesting facts.
- Enclosure locations.
- Individual animal names.
- Player photographs.
- Discovered behaviors.
- Outstanding photography objectives.
- Completion percentages.

Undiscovered species should appear as silhouettes or mystery entries.

Allow players to replace featured photographs with better ones.

Provide comparable astronomy discovery records.

## 54. Photography Equipment Shop

Introduce optional upgrades:

- Telephoto lenses.
- Wide-angle lenses.
- Macro lenses.
- Night photography equipment.
- Tripods.
- Camera straps.
- Filters.
- Decorative camera bodies.

All upgrades must provide meaningful functional or cosmetic benefits.

The free default camera must remain capable of documenting the entire park.

---

# PHASE VIII — QUESTS & NPC DISTRIBUTION

## 55. Quest Givers Throughout the Entire Park

Quest givers must be scattered throughout the whole zoo.

Do not concentrate them near the entrance or central plaza.

Every substantial park region should contain optional quests and meaningful social interactions.

Distribute quests across:

- Outdoor habitats.
- Indoor exhibits.
- Aquarium galleries.
- Aviaries.
- Reptile houses.
- Museums.
- Gardens.
- Cafés.
- Restaurants.
- Shops.
- Transportation stations.
- Scenic overlooks.
- Carnival areas.
- Research stations.
- Hidden areas.
- Nocturnal exhibits.
- Observatory.
- Evening entertainment areas.

Introduce new opportunities as the player advances from morning to night.

Earlier regions should remain worth revisiting.

Include both clearly marked quest givers and hidden conversational quests.

## 56. Quest Indicators

Display recognizable indicators above relevant NPCs.

Suggested system:

- Gold exclamation mark: New quest available.
- Blue exclamation mark: Repeatable or optional challenge.
- Gray question mark: Quest underway.
- Gold question mark: Quest ready to turn in.
- Purple star: Rare quest or special encounter.

Update indicators dynamically.

Make quest indicators independently toggleable from floating navigation labels.

## 57. Multiple Simultaneous Quests

Players must be able to accept multiple quests simultaneously.

Do not impose an unnecessary active quest limit.

Allow players to:

- Accept new quests without abandoning existing ones.
- Complete quests in any order.
- Progress multiple quests simultaneously.
- Use one relevant action to progress multiple objectives.
- Save and restore quest progress.
- Abandon quests optionally, with confirmation.
- Reaccept abandoned quests where appropriate.

Optional quests must not interfere with progression-based time.

## 58. Physical Quest Journal

Create an accessible physical quest journal.

The player should visibly hold the journal and turn pages.

Include sections for:

- Main progression.
- Guest assistance.
- Keeper assignments.
- Wildlife photography.
- Astronomy.
- Collecting.
- Scavenger hunts.
- Seasonal activities.
- Completed quests.

Every quest should display:

- Title.
- Quest giver.
- Quest giver location.
- Original request.
- Objectives.
- Progress.
- Optional hints.
- Rewards.
- Turn-in location.

Allow multiple quests to be pinned or unpinned.

Only pinned quests should appear in the normal HUD.

Provide optional map markers without spoiling hidden-object objectives.

## 59. Quest Examples

Introduce meaningful optional missions such as:

- Find a child's lost stuffed animal.
- Locate a missing souvenir.
- Help a visitor find an exhibit.
- Accompany a guest to their favorite animal.
- Photograph a guest's favorite species.
- Document a rare behavior for a researcher.
- Help a keeper transport appropriate supplies.
- Retrieve a missing map.
- Find a particular pressed penny.
- Help a guest choose a gift.
- Locate someone's missing companion.
- Deliver a letter.
- Return lost belongings.
- Help identify an unusual bird.
- Complete a photographer's collection.
- Assist a florist.
- Help a museum curator.
- Identify a celestial object.
- Locate a hidden exhibit.
- Solve an environmental mystery.

Guests needing assistance should visibly express distress, confusion, or concern.

Expressions and dialogue should change after receiving help.

Every completed quest must deliver its promised reward.

---

# PHASE IX — DYNAMIC DIALOGUE, RELATIONSHIPS & SOCIAL DISCOVERY

## 60. Meaningful Branching Dialogue

NPCs should feel like people rather than static dialogue menus.

Every substantial conversation must offer multiple meaningful paths.

Where appropriate, allow the player to:

- Greet someone warmly.
- Introduce themselves.
- Ask questions.
- Ask follow-up questions.
- Request directions.
- Ask about animals.
- Ask about the park.
- Compliment someone.
- Offer assistance.
- Make jokes.
- Express enthusiasm.
- Express skepticism.
- Be sarcastic.
- Be dismissive.
- Be rude.
- Politely decline.
- Apologize.
- End the conversation.

NPC responses must be specific to the current discussion.

If a zookeeper mentions an elephant's unusual behavior and the player selects Tell Me More, the response must elaborate on that specific behavior.

Do not substitute unrelated generic dialogue.

Conversations should have natural beginnings, developments, branches, and conclusions.

NPCs should stop walking when approached for conversation.

Do not make the player chase moving NPCs.

## 61. Facial Expressions and Emotional Reactions

NPCs must visibly react to player choices.

Implement appropriate emotional states, including:

- Neutral.
- Happy.
- Excited.
- Amused.
- Grateful.
- Curious.
- Surprised.
- Confused.
- Embarrassed.
- Worried.
- Disappointed.
- Sad.
- Annoyed.
- Angry.

Animate eyes, eyebrows, mouths, heads, gestures, and posture where possible.

Examples:

- A compliment causes an NPC to smile.
- A funny joke causes laughter.
- Returning a lost toy causes a child to become visibly joyful.
- Asking an enthusiastic keeper about their favorite animal causes excitement.
- Offering assistance causes visible relief.
- Dismissing someone's concerns causes a frown.
- Insulting someone causes annoyance.
- Apologizing may improve their disposition.

Expressions should change naturally as conversations develop.

Do not leave NPCs with the same neutral expression regardless of the player's choices.

## 62. Individual NPC Personalities

Give recurring characters memorable personalities.

Examples:

- An enthusiastic young zookeeper.
- A grumpy but knowledgeable groundskeeper.
- A shy wildlife photographer.
- An eccentric astronomer.
- A cheerful café employee.
- A sarcastic train conductor.
- A serious conservation researcher.
- A sentimental elderly visitor.
- An excitable child.
- An obsessive penny collector.
- A museum curator who talks excessively about fossils.
- A romantic florist.
- A maintenance worker with dry humor.
- A longtime employee who knows the park's secrets.
- A tourist who constantly misunderstands things.

Different personalities should react differently to the same responses.

Some enjoy jokes. Others prefer straightforward questions.

Some are naturally generous. Others take time to warm up.

Maintain recurring identities, relationships, locations, and personality traits in `WORLD_BIBLE.md`.

## 63. Persistent Relationships and Conversation Memory

Implement a lightweight NPC disposition and relationship system.

NPCs should remember meaningful interactions.

Disposition may change through:

- Previous conversations.
- Helpful behavior.
- Completed quests.
- Gifts.
- Kindness.
- Rude responses.
- Broken promises.
- Shared interests.
- Previous encounters.

Express relationships naturally through dialogue, expressions, greetings, and behavior.

An NPC whom the player helped earlier might recognize them later.

A café employee might remember their favorite drink.

A keeper might invite the player to observe an unusual behavior.

A photographer might share a secret observation location.

An NPC treated rudely may respond less enthusiastically.

Relationships should remain forgiving.

Do not permanently lock essential content behind a single dialogue choice.

## 64. Subtle Spoken-To NPC Indicators

Introduce a non-obnoxious indicator showing which NPCs the player has already spoken to.

The purpose is to help players discover new conversations without making the park look cluttered.

Suggested visual system:

- Small outlined speech bubble: NPC has not yet been spoken to.
- Small, muted speech bubble with checkmark: NPC has already been spoken to.
- Speech bubble with a subtle dot: Previously encountered NPC has meaningful new dialogue.
- No conversation indicator when an appropriate quest indicator already communicates a more important status, unless the player enables both.

Place these discreetly beside NPC names or near existing indicators.

Do not use oversized icons, bright flashing markers, or constant notifications.

Display conversation indicators only within a reasonable proximity or according to the player's selected navigation preset.

Make them independently toggleable.

Track conversation history by stable NPC identity, not temporary spawned object.

Speaking to someone should not permanently mark them as having nothing new to say.

When new dialogue becomes available because of progression, relationships, completed quests, random encounters, or time of day, update the indicator appropriately.

Optionally include a journal section listing characters the player has met, their personalities, and memorable conversations.

Do not require players to speak to every NPC.

The indicator should support exploration rather than turn social interaction into a completion checklist.

## 65. Rewards for Natural Social Interaction

Positive interactions should occasionally lead to spontaneous rewards.

Examples:

- Money.
- Complimentary food.
- Drinks.
- Flowers.
- Merchandise.
- Attraction tickets.
- Pressed pennies.
- Postcards.
- Photography equipment.
- Stickers.
- Discounts.
- Invitations.
- Secret locations.
- Special experiences.
- Scientific information.
- Wildlife knowledge.
- Astronomy knowledge.

Do not reward every friendly response.

Kindness should sometimes produce natural generosity, not become a repetitive farming mechanic.

Occasionally, the reward should simply be an enjoyable conversation.

Knowledge should itself be valuable.

A keeper might explain where a shy animal usually rests, allowing the player to discover a rare photography opportunity.

Record useful discoveries in the player's journal where appropriate.

## 66. Dialogue-Triggered World Discoveries

Conversations may reveal, activate, unlock, or introduce previously undiscovered experiences.

Example:

NPC: "Did you see the penguin selfie booth over in the aquarium?"

Player: "There's a penguin selfie booth?"

NPC: "You must have missed it! It's tucked away by the penguin viewing windows. Go back and grab yourself a picture!"

The conversation then reveals or activates the actual penguin selfie booth.

The player can return to the aquarium and use it.

Depending on the encounter, an attraction may:

- Already exist but remain undiscovered.
- Become available after a conversation.
- Appear as a temporary pop-up attraction.
- Be activated by an employee.
- Become accessible through an unlocked door.
- Be added through a believable off-screen environmental change.

Do not visibly spawn major buildings or objects out of thin air.

Preserve the current time when players backtrack.

Never tell players about attractions, rewards, or secrets that cannot actually be accessed.

## 67. Independent Discovery Must Remain Important

Not every interesting feature should require an NPC conversation.

Players should also discover things through:

- Exploring unusual pathways.
- Reading signs.
- Examining objects.
- Looking through windows.
- Using telescopes.
- Listening to environmental sounds.
- Following animal footprints.
- Observing employee routines.
- Discovering letters.
- Revisiting attractions.
- Attending scheduled events.
- Exploring at different times of day.

Some secrets should support multiple discovery methods.

A player might hear about a hidden café from an NPC, notice it independently, or discover it by following music coming from its entrance.

Do not turn every attraction into a dialogue prerequisite.

## 68. Dialogue-Triggered Encounter Library

Examples to implement and expand:

1. A keeper reveals a hidden otter observation window.
2. A photographer shares the location of a birdwatching blind.
3. A visitor mentions a mysterious animal near a stream.
4. A researcher recommends looking beneath a bridge for turtles.
5. A gardener explains where butterflies gather.
6. A keeper invites the player to observe a newborn animal.
7. A visitor recommends revisiting an exhibit after sunset.
8. An employee reveals an underwater viewing window.
9. A child describes seeing a frog near a hidden pond.
10. A keeper reveals when an animal plays with enrichment equipment.
11. An aquarium employee mentions an upcoming diver feeding.
12. A birdwatcher reveals a hillside wildlife viewfinder.
13. A photographer unlocks a new photography challenge.
14. A researcher offers payment for documenting rare behavior.
15. A keeper introduces an appropriate ambassador animal.
16. A florist gives the player a complimentary flower.
17. A café employee offers a cookie.
18. A souvenir vendor gives away a discontinued postcard.
19. A collector offers a duplicate pressed penny.
20. A train conductor provides a free ride ticket.
21. A photographer offers a souvenir photograph.
22. A grateful child gives the player their animal drawing.
23. A visitor offers a small monetary reward.
24. A musician gives the player an illustrated flyer.
25. A curator offers a collectible bookmark.
26. A keeper gives away a staff sticker.
27. An astronomer offers an illustrated star chart.
28. An elderly visitor recommends a scenic location.
29. A carnival employee offers a free game.
30. A vendor offers a small discount.
31. A guest reveals the penguin selfie booth.
32. A musician reveals a secret jazz lounge.
33. An employee mentions an overlooked rooftop garden.
34. A keeper hints at a retired penny machine.
35. A photographer reveals a scenic overlook.
36. A gardener recommends a hidden greenhouse.
37. A maintenance worker mentions a peculiar door.
38. A collector introduces a secret penny club.
39. A museum employee reveals a historical gallery.
40. A visitor describes a café table behind a waterfall.
41. An astronomer reveals a rooftop viewing area.
42. A conductor mentions a retired train carriage.
43. A guest recommends a particularly beautiful bench.
44. An employee reveals a room containing authorized public livestreams.
45. A vendor mentions upcoming limited-edition merchandise.
46. A groundskeeper complains about a mischievous peacock.
47. A collector treats pressed pennies as priceless treasures.
48. An astronomer becomes offended when someone calls Saturn a star.
49. A curator becomes excessively enthusiastic about a fossil.
50. A keeper campaigns for a capybara to become zoo mayor.
51. A tourist asks whether penguins can fly.
52. A train conductor challenges the player to tell an animal pun.
53. A café employee reveals a fictional secret menu.
54. A child asks which animal would make the best president.
55. A staff member explains an absurdly specific park rule.
56. A guest claims to have seen a rubber duck somewhere inexplicable.
57. A gardener introduces individually named plants.
58. A photographer complains about an animal that always turns away.
59. A keeper describes a penguin's mischievous behavior.
60. An employee offers membership in an entirely unnecessary fictional organization.
61. An elderly couple describes their first zoo date.
62. A florist recommends a secluded garden.
63. A café employee suggests returning for sunset.
64. A musician invites the player to an intimate performance.
65. A visitor reveals the best fireworks viewing spot.
66. An astronomer recommends a beautiful constellation.
67. A photographer unlocks a romantic photo booth frame.
68. A gardener explains flower symbolism.
69. A keeper describes two animals with a close social bond.
70. A guest recommends a golden-hour swan boat ride.
71. A staff member mentions a special evening dessert.
72. An employee offers a commemorative date-night postcard.
73. A musician accepts a request from the available music selection.
74. A visitor shares a sweet fictional wish left at the fountain.
75. A café employee reveals a secluded waterfront table.

Implement actual dialogue, rewards, discoveries, and world-state changes for these encounters.

Do not merely add dialogue describing nonexistent content.

## 69. NPC Information Networks

Give NPCs knowledge appropriate to their roles.

Keepers know about wildlife.

Astronomers know about astronomy.

Museum employees know about exhibits and history.

Vendors know about merchandise and nearby attractions.

Longtime employees know about the park's history and secrets.

Visitors have personal recommendations.

NPCs may refer players to other characters.

If an NPC refers the player to a named keeper near the aviary, that keeper must actually exist and be discoverable.

Build interconnected social experiences throughout the park.

## 70. Consequences Without Excessive Punishment

Rude or dismissive choices may cause:

- Frowning.
- Annoyed dialogue.
- Shorter conversations.
- Reduced friendliness.
- Missed optional rewards.
- An NPC ending the conversation.

Positive choices may cause:

- Smiles.
- Laughter.
- Longer conversations.
- Trust.
- Gifts.
- Invitations.
- Helpful information.
- Discoveries.

Allow apologies and repaired relationships where appropriate.

Do not permanently remove essential attractions or main progression because of ordinary dialogue choices.

## 71. Technical Dialogue Implementation

Use a modular, data-driven system.

Each dialogue node should support:

- Speaker.
- Dialogue.
- Available responses.
- Response conditions.
- Facial expression.
- Animation.
- Disposition changes.
- Relationship prerequisites.
- Quest activation.
- Quest progression.
- Item rewards.
- Monetary rewards.
- Knowledge discoveries.
- World-state changes.
- Exhibit activation.
- Encounter activation.
- Follow-up dialogue.
- Persistent conversation history.
- Spoken-to status.
- New-dialogue availability.

Use structured local dialogue data.

Do not require paid AI APIs.

Prevent repeated reward exploits.

Save relevant world-state changes and activated attractions.

---

# PHASE X — COLLECTING, SHOPS & FUNCTIONAL PURCHASES

## 72. Functional Pressed Penny Machines

Install actual pressed penny machines throughout the zoo, aquarium, museums, gardens, observatory, and entertainment areas.

They should resemble real souvenir penny machines.

Each machine must:

- Have a physical model.
- Have appropriate signage.
- Display an interaction prompt.
- Offer several unique designs.
- Charge a small amount of in-game money.
- Allow design selection.
- Animate coin insertion.
- Animate the crank or pressing mechanism.
- Play mechanical sounds.
- Display the finished elongated copper penny.
- Add it to the collection.

Where practical, allow players to physically operate the crank.

Each machine should offer approximately three to five unique designs.

## 73. Unique Penny Designs

Create designs featuring:

- Animal species.
- Individual habitats.
- Aquarium attractions.
- Museum exhibits.
- Dinosaurs.
- Botanical gardens.
- Park transportation.
- Ferris wheel.
- Observatory.
- Celestial objects.
- Zoo branding.
- Seasonal Hanukkah designs.
- Date-night commemorative designs.
- Hidden attractions.
- Rare encounters.
- Recurring characters.
- Running jokes.

Introduce secret machines, rare designs, and limited editions.

Keep ordinary pennies inexpensive.

## 74. Pressed Penny Album

Create an authentic collector's album.

Include:

- Actual collected designs.
- Empty collector slots.
- Machine locations once discovered.
- Collection dates.
- Numbered designs.
- Completion percentages.
- Regional collections.
- Aquarium collections.
- Museum collections.
- Astronomy collections.
- Seasonal collections.
- Secret collections.

Allow players to inspect individual pennies and download collection pages.

Reward significant collection completions.

## 75. Functional Shops

Expand shops throughout the park.

Sell:

- Food.
- Drinks.
- Clothing.
- Hats.
- Jewelry.
- Accessories.
- Backpacks.
- Stuffed animals.
- Postcards.
- Ornaments.
- Mugs.
- Figurines.
- Flowers.
- Photography equipment.
- Seasonal souvenirs.
- Collectible items.

Different shops should have distinct merchandise appropriate to their location.

Every purchased item must be usable for its intended purpose.

Food must be consumable.

Drinks must be drinkable.

Clothing must be wearable.

Accessories must appear on the player.

Equipment must function.

Stuffed animals must be holdable or displayable.

Tickets must provide access.

Souvenirs must be inspectable or collectible.

Provide contextual use and equip options immediately after purchasing.

Do not make players navigate complicated menus to use something they just bought.

## 76. Animal Feeding Experiences

Provide appropriate feeding experiences with eligible animals such as giraffes, goats, ducks, and koi.

Allow players to purchase suitable food, equip it, and physically feed animals.

Animals should visibly react.

Different animals should require appropriate foods.

Feeding may create unusual behaviors, photography opportunities, quests, or rewards.

## 77. Symbolic Animal Adoption

Allow players to adopt individual virtual animals using in-game currency.

Include:

- Individual animal profiles.
- Personalities.
- Species information.
- Conservation status.
- Photographs.
- Adoption records.
- Personalized downloadable certificates.

Preserve adoption information in the player's field journal and scrapbook.

---

# PHASE XI — MAJOR ATTRACTIONS & DATE-NIGHT EXPERIENCES

## 78. Underwater Observation Tunnel

Create or expand a walkable underwater tunnel.

Include sharks, rays, sea turtles, schools of fish, immersive underwater lighting, water effects, educational signs, seating, and photography opportunities.

Animals should swim overhead and beside visitors.

Include appropriate real-world marine livestreams and a nearby pressed penny machine.

## 79. Butterfly Conservatory

Create a lush indoor botanical garden containing tropical plants, flowers, fountains, winding paths, secluded benches, and educational displays.

Butterflies should fly naturally and occasionally land on flowers, objects, or the player.

Include macro photography opportunities, butterfly challenges, and relevant livestreams.

## 80. Ferris Wheel

Create a fully functioning Ferris wheel.

Players should purchase tickets, enter gondolas, sit, experience the ride, look around, photograph the park, and exit safely.

Provide panoramic views.

Illuminate the wheel beautifully at night.

## 81. Swan Boats

Create rentable swan-shaped boats.

Players should physically board, sit, steer, explore the lake, photograph scenery, return to the dock, and exit.

Include scenic areas accessible from the water.

## 82. Lakeside Cafés and Restaurants

Create inviting dining locations with indoor and outdoor seating, menus, waterfront views, string lights, music, and functional purchases.

Sell coffee, tea, hot chocolate, pastries, desserts, snacks, and meals.

Allow players to sit at tables and visibly consume purchases.

## 83. Moonlight Garden

Create a peaceful evening garden containing koi ponds, bridges, lanterns, waterfalls, flowers, gazebos, secluded benches, visible stars, and gentle ambience.

Allow koi feeding.

Introduce occasional nighttime wildlife and relevant accompanying livestreams for animal viewing experiences.

## 84. Park Transportation

Introduce functional zoo trains, trams, shuttle vehicles, stations, and scenic routes.

Players should physically board vehicles and travel through the environment.

Provide functional seating and opportunities to look around.

Preserve existing fast-travel functionality.

## 85. Carnival Games

Introduce functioning:

- Ring toss.
- Claw machines.
- Basketball games.
- Balloon games.
- Other appropriate amusement activities.

Games must actually be playable.

Award stuffed animals, clothing, accessories, collectibles, pressed pennies, or money.

Add prizes to the player's inventory.

## 86. Paint-Your-Own Pottery

Create a pottery shop.

Allow players to select animal figurines, choose colors, paint individual areas, add patterns, save their creations, and download finished artwork.

Offer different species and seasonal designs.

## 87. Flower Shop

Allow players to purchase flowers and customize bouquets using different flowers, colors, wrapping, ribbons, and personalized messages.

Bouquets should be visible when held.

Preserve creations as optional scrapbook souvenirs.

## 88. Wishing Fountain

Allow players to toss coins into a beautiful fountain and write personalized wishes.

Animate the coin toss.

Allow wishes to be saved privately and optionally included in the scrapbook.

## 89. Personalized Admission Tickets

Allow players to enter:

- Their name.
- Companion's name.
- Visit date.
- Optional personalized message.

Generate authentic downloadable admission tickets.

Preserve them in the player's souvenir collection.

## 90. Souvenir Photo Booths

Create traditional souvenir photo booths, separate from wildlife photograph submission booths.

Allow selection of:

- Poses.
- Backgrounds.
- Frames.
- Decorative themes.
- Seasonal designs.

Photographs should reflect the player's actual appearance and equipped cosmetics.

Allow downloads.

Include themed booths throughout the park, including a penguin selfie booth that may be independently discovered or revealed through dialogue.

Provide customizable date-night layouts without falsely implying online multiplayer exists.

## 91. Hidden Personal Messages

Create an optional host preparation mode.

Allow players to write personal letters, hide them somewhere in the park, provide clues, discover them later, and preserve them as souvenirs.

Do not hardcode personal names or romantic messages.

## 92. Jukeboxes and Music

Introduce functioning jukeboxes.

Include original or appropriately licensed:

- Jazz.
- Romantic instrumental music.
- Vintage-inspired music.
- Ambient music.
- Seasonal music.

Where practical, allow players to supply their own local music files.

Music must actually play when selected.

## 93. Hanukkah Celebration

Create an optional seasonal Hanukkah celebration in the central plaza.

Include:

- A beautiful menorah.
- Festive lighting.
- Dreidels.
- Seasonal decorations.
- Sufganiyot.
- Latkes.
- Gelt.
- Seasonal vendors.
- Playable dreidel.
- Educational displays.
- Photography challenges.
- Exclusive pressed pennies.
- Seasonal souvenirs.
- Appropriate music.

The menorah should display the correct number of lights for the selected night, including the shamash.

Make the celebration configurable rather than permanently restricting the zoo to a particular date.

---

# PHASE XII — LIVING WORLD & SCHEDULED ENTERTAINMENT

## 94. Scheduled Entertainment

Introduce genuinely functioning events, including:

- Penguin feedings.
- Sea lion presentations.
- Elephant keeper talks.
- Giraffe feeding demonstrations.
- Bird presentations.
- Aquarium diver presentations.
- Reptile demonstrations.
- Butterfly releases.
- Live jazz.
- Nocturnal exhibit openings.
- Observatory activities.
- Fountain shows.
- Fireworks.

Provide physical schedule boards and interactive event schedules.

Coordinate events with progression-based time.

Advertised events must actually happen.

## 95. Keeper Talks and Animal Presentations

Include animated staff, meaningful dialogue, zoological information, visible animal behaviors, appropriate feeding demonstrations, and enrichment activities.

Presentations should reflect reasonable animal welfare practices.

Create associated photography opportunities.

## 96. Live Music

Introduce visible performing musicians, appropriate animations, audible music, seating, and attractive stage lighting.

Include scheduled performances and occasional roaming musicians.

Do not use static musicians who produce no sound.

## 97. Illuminated Fountain Shows

Create animated fountains with changing water patterns, synchronized lighting, appropriate music, scenic viewing areas, and photography opportunities.

## 98. Evening Fireworks

Create a spectacular fireworks display overlooking the lake.

Include:

- Multiple colors and patterns.
- Sound effects.
- Water reflections.
- Scenic viewing areas.
- Benches.
- Photography opportunities.
- Optional personalized messages.

This should provide a natural conclusion to the date without forcibly ending gameplay.

## 99. Employee Routines

Employees should exist independently of the player.

Give them routines involving:

- Walking between workplaces.
- Driving service vehicles.
- Feeding animals.
- Preparing supplies.
- Cleaning exhibits.
- Watering plants.
- Restocking merchandise.
- Maintaining rides.
- Speaking with coworkers.
- Taking breaks.
- Eating lunch.
- Opening buildings.
- Preparing scheduled presentations.

Employees should not all stand waiting for the player.

## 100. Keeper Vehicles

Introduce utility Jeeps, golf carts, maintenance vehicles, and appropriate delivery vehicles.

Keepers should drive through service paths, stop at exhibits, unload supplies, deliver food, perform tasks, and continue their routes.

Occasionally allow the player to assist or ride with a keeper.

Provide suitable rewards, dialogue, or photography opportunities.

## 101. Aquarium Divers

Divers should occasionally appear inside appropriate aquarium tanks.

They should:

- Enter through appropriate access points.
- Swim naturally.
- Carry feeding or cleaning equipment.
- Feed fish.
- Clean viewing windows.
- Wave to visitors.
- Interact with equipment.
- Exit the tank after completing their work.

Do not leave divers permanently floating inside tanks.

Make these occasional events worth observing and photographing.

Introduce related quests and rewards where appropriate.

## 102. Ambassador Animal Encounters

Appropriate keepers may occasionally carry small ambassador animals.

The animal should visibly exist in the keeper's hands before the interaction begins.

Where appropriate, allow supervised player interactions or temporary holding of the animal.

If the player walks too far away while holding it, the keeper should follow or call them back and request its return.

Do not allow unsafe or biologically inappropriate interactions.

Provide educational information and occasional photography rewards.

## 103. Guests as Living Characters

Guests should have distinct appearances, names where appropriate, personalities, relationships, motivations, activities, and emotional expressions.

They should:

- Visit exhibits.
- Browse shops.
- Purchase food.
- Sit.
- Photograph animals.
- Attend presentations.
- Speak with each other.
- React to events.
- Travel between regions.

Include families, couples, photographers, tourists, school groups, elderly visitors, researchers, and collectors.

---

# PHASE XIII — RANDOM ENCOUNTERS, SECRETS, EASTER EGGS & QUIRKS

## 104. Encounter System

Create an extensible encounter system.

Each encounter should support:

- Unique ID.
- Appropriate locations.
- Probability weight.
- Time-of-day conditions.
- Prerequisites.
- Cooldown.
- NPC participants.
- Animations.
- Contextual dialogue.
- Optional interactions.
- Optional rewards.
- Persistent discovery records.

Some encounters should be common, uncommon, rare, or exceptionally rare.

Avoid constant repetition.

Do not overwhelm players with simultaneous encounters.

Some encounters should simply be enjoyable to observe.

However, whenever an encounter naturally warrants a quest, conversation, photograph, collectible, or reward, implement that functionality.

Do not introduce interesting scenarios that the player inexplicably cannot interact with.

The following catalog supplements the dialogue-triggered encounter library.

## 105. Cute Animal Encounters

1. A baby elephant imitates its mother's trunk movements.
2. Two otters float together, appearing to hold paws.
3. A penguin investigates its reflection.
4. A giraffe curiously watches visitors.
5. A red panda falls asleep in an adorable position.
6. A capybara rests near compatible animals.
7. A butterfly lands on the player's hand.
8. Ducklings follow their mother across a public path.
9. A baby goat follows a keeper.
10. A lion cub pounces on a leaf.
11. A bird gathers nesting materials.
12. Two animals nap beside one another.
13. A turtle approaches its favorite basking spot.
14. A bear investigates an enrichment toy.
15. An elephant splashes water during a bath.
16. Penguins gather around a new enrichment object.
17. A sloth moves surprisingly far between visits.
18. An octopus solves a food puzzle.
19. A seal investigates a floating toy.
20. A peacock displays its feathers.
21. A bird appears outside a café window.
22. A squirrel steals a nut and disappears.
23. A rabbit emerges from a garden hiding place.
24. A frog becomes visible after rainfall.
25. An animal yawns at the perfect photographic moment.
26. A school of fish creates an interesting formation.
27. A nocturnal animal wakes after sunset.
28. An animal reacts to a familiar keeper.
29. A young animal plays with its parent.
30. Compatible neighboring animals investigate one another.

Rare behaviors should qualify for photography discoveries and rewards.

## 106. Funny and Heartwarming Guest Encounters

31. A child insists a flamingo is a dinosaur.
32. A visitor confidently misidentifies an animal.
33. An elderly couple recreates a photograph from their first zoo date.
34. A child loses their favorite stuffed animal.
35. A collector is missing one pressed penny.
36. A tourist cannot understand the park map.
37. A photographer waits for an animal to wake up.
38. A visitor attempts to sketch an animal that refuses to sit still.
39. A guest looks for the perfect proposal location.
40. A family accidentally wears matching outfits.
41. A visitor carries an absurd number of plush animals.
42. A child gives an animal a ridiculous unofficial name.
43. A guest claims to have seen a mysterious pond creature.
44. A visitor describes a bird terribly while asking for help identifying it.
45. A grandparent shares memories of visiting the zoo decades ago.
46. A couple asks the player to take their photograph.
47. A guest accidentally purchases an enormous hat.
48. A child carries a handwritten wildlife checklist.
49. A tourist struggles to pronounce scientific names.
50. A guest wants to locate every restroom.
51. A collector offers a souvenir trade.
52. A nervous visitor asks for help approaching an insect exhibit.
53. Schoolchildren argue about their favorite animals.
54. A visitor recognizes the player from an earlier quest.
55. A guest searches for a missing souvenir photograph.
56. Wind carries away someone's map.
57. A child asks the player to judge an animal drawing.
58. Guests debate whether a hot dog is a sandwich.
59. A disappointed visitor returns when their favorite animal wakes.
60. A guest asks for help choosing a gift.

Provide meaningful interactions and rewards where appropriate.

## 107. Employee and Zookeeper Encounters

61. A keeper drives past in a Jeep.
62. A keeper offers a short ride.
63. Employees discuss an animal's unusual behavior.
64. A keeper searches for a misplaced clipboard.
65. A staff member requests help delivering supplies.
66. A keeper introduces an ambassador animal.
67. A keeper offers an appropriate supervised animal interaction.
68. A keeper requests the return of an animal the player is holding.
69. An employee prepares an animal's birthday enrichment.
70. A staff member creates an elaborate animal food arrangement.
71. A gardener shares interesting plant information.
72. A maintenance worker repairs a squeaky gate.
73. A groundskeeper shares stories about the park's history.
74. An employee searches for their missing lunch.
75. A keeper photographs a particularly cute behavior.
76. Staff gather for a morning meeting.
77. A café employee offers a sample.
78. A gift shop employee restocks stuffed animals.
79. A train conductor shares an amusing historical fact.
80. An aquarium diver waves through the glass.
81. A diver cleans a viewing window.
82. A diver feeds fish before leaving the tank.
83. A gardener gently relocates a butterfly.
84. A museum employee discovers an incorrect exhibit label.
85. A staff member prepares an evening light display.
86. A janitor knows surprising amounts about wildlife.
87. Two keepers debate the zoo's funniest animal.
88. Veterinary staff tend an animal behind an appropriate observation window.
89. An employee celebrates a work anniversary.
90. An astronomer prepares for nighttime observations.

## 108. Secret Rooms and Unexpected Locations

91. **Secret Monitoring Room:** A fictional door marked Do Not Enter is slightly ajar. Behind it is a quirky monitoring room containing simulated park security feeds and authorized public wildlife, city, scenic, and other intentionally public webcams from around the world.

Use only camera feeds intended for public viewing and permitted embedding. Do not access private surveillance systems or unsecured security cameras.

92. **Employee Break Room:** Humorous notices, staff photographs, coffee mugs, and vending machines.
93. **Maintenance Workshop:** Tools, retired attraction parts, and employees repairing equipment.
94. **Abandoned Gift Shop:** Discontinued merchandise and a rare pressed penny machine.
95. **Hidden Rooftop Garden:** Accessible through an inconspicuous stairway.
96. **Secret Jazz Lounge:** An intimate performance space behind a café.
97. **Old Zoo Archives:** Historical photographs, maps, newspapers, and documents.
98. **Forgotten Aquarium Wing:** Older exhibits and historical displays.
99. **Museum Behind the Museum:** A tiny collection of peculiar artifacts.
100. **Keeper Observation Room:** Unusual views into designated exhibits.
101. **Secret Photography Darkroom:** Vintage frames and exclusive collectibles.
102. **Lost-and-Found Room:** Strange lost objects and optional quests.
103. **Hidden Botanical Greenhouse:** Rare plants and butterfly discoveries.
104. **Retired Train Car:** Historic transportation memorabilia.
105. **Underwater Research Gallery:** Educational marine displays.
106. **Secret Penny Collector's Club:** Accessible through collecting or conversation.
107. **Forgotten Picnic Area:** A scenic, overlooked location.
108. **Garden Reading Nook:** A small lending library.
109. **Animal Portrait Gallery:** Portraits of individual zoo animals.
110. **Vintage Arcade Room:** Playable retro-style minigames.
111. **Secret Observatory Platform:** Available after dark.
112. **Reflection Garden:** A quiet, nonsectarian contemplative space.
113. **Hidden Waterfall Cave:** A scenic passage behind water.
114. **Old Clock Tower:** An accessible observation room.
115. **Employee Bulletin Board:** Jokes, notices, lost items, and quests.
116. **Secret Souvenir Cabinet:** Unlocked through collecting.
117. **Mysterious Attic:** Retired mascot costumes and historic decorations.
118. **Old Penny Machine Storage:** A retired machine with an exclusive design.
119. **Seasonal Workshop:** Employees prepare holiday decorations.
120. **Park Model Room:** A miniature architectural model.
121. **Forgotten Aviary Passage:** A secluded birdwatching spot.
122. **Behind-the-Waterfall Café Table:** A hidden scenic dining location.
123. **Secluded Lakeside Dock:** An unusual view and collectible.
124. **Fictional Staff Records Room:** Humorous employee awards and fictional park documents.
125. **The World's Smallest Museum:** A comically tiny exhibit dedicated to something obscure.
126. **Secret Penguin Selfie Booth:** A themed souvenir photography experience.

Keep animal care areas and dangerous maintenance spaces appropriately separated from public gameplay.

Secret access should be an intentional fictional game feature.

## 109. Interactive Environmental Quirks

127. Ring a service bell.
128. Operate a mechanical weather station.
129. Use mounted binoculars.
130. Operate a public telescope.
131. Stamp a park passport.
132. Retrieve a novelty fortune.
133. Read a fortune cookie.
134. Operate an animal sound machine.
135. Control a miniature train display.
136. Find an unusually located pressed penny machine.
137. Examine animal footprints.
138. Discover a handwritten note beneath a bench.
139. Open an illustrated field guide.
140. Play a public piano.
141. Operate a vintage jukebox.
142. Feed koi.
143. Turn a mechanical educational display.
144. Look through a microscope.
145. Use a stereoscopic photograph viewer.
146. Examine a fossil with a magnifying glass.
147. Spin an educational globe.
148. Operate an old mechanical museum exhibit.
149. Discover a humorous decorative inscription.
150. Receive a compliment from a novelty machine.
151. Sign a fictional visitor guestbook.
152. Discover a previous guest's handwritten recommendation.
153. Examine humorous staff name badges.
154. Find hidden illustrations on the backs of signs.
155. Discover a fictional collectible code.
156. Open a souvenir music box.
157. Play musical stepping stones.
158. Find a hidden animal in a mosaic.
159. Read a fictional newspaper about a humorous zoo event.
160. Collect a bookmark from a tiny library.
161. Discover a comically small decorative door.
162. Watch a coin spiral through a novelty funnel.
163. Use a periscope to view an exhibit.
164. Operate a zoetrope.
165. Rotate an interactive anatomical model.
166. Discover a bench dedicated to a beloved fictional animal.
167. Use a vending machine containing unusual snacks.
168. Read handwritten comments on a park bulletin board.
169. Discover a secret photo frame.
170. Find a novelty machine that dispenses animal puns.

## 110. Running Jokes and Recurring Characters

171. A keeper continuously loses their pen.
172. An oddly specific lost-and-found notice appears in different locations.
173. An employee wins Employee of the Month suspiciously often.
174. A capybara becomes the unofficial zoo mayor.
175. A keeper insists every animal is their favorite.
176. A penguin develops a reputation for stealing harmless enrichment objects.
177. A guest carries increasingly absurd quantities of souvenirs.
178. A photographer has been attempting to capture the same yawn for years.
179. A conductor tells terrible animal puns.
180. An employee issues loyalty cards for visiting obscure exhibits.
181. A secret club photographs interesting park benches.
182. A gift shop sells an unexpectedly popular stuffed animal.
183. A maintenance worker leaves humorous notices.
184. A gardener names individual plants.
185. A mascot appears in unexpected places.
186. A mysterious rubber duck appears throughout the park.
187. A curator becomes increasingly enthusiastic about an obscure fossil.
188. A keeper gives unnecessary awards to well-behaved animals.
189. An employee's lunch warning becomes a recurring joke.
190. A park historian treats minor historical events with excessive seriousness.

Develop these through repeat conversations, collectibles, quests, and discoveries.

## 111. Romantic and Wholesome Encounters

191. A roaming musician performs nearby.
192. A florist offers a complimentary flower.
193. A hidden bench reveals a beautiful view.
194. An elderly couple shares advice about enjoying little moments.
195. A café employee offers a complimentary pastry.
196. A pair of birds builds a nest.
197. Sunset illuminates a particular pathway.
198. A musician accepts a request.
199. A hidden photo booth offers a romantic frame.
200. Fireflies appear after dark.
201. A fountain contains a sweet fictional wish.
202. A guest asks for help delivering flowers.
203. A secret garden contains a heart-shaped arrangement.
204. A butterfly lands on a bouquet.
205. A secluded lakeside table becomes available.
206. A keeper shares the story of two bonded animals.
207. A double rainbow appears after rainfall.
208. A performer gives the player a small illustrated souvenir.
209. A café employee remembers a previous order.
210. A scenic location unlocks a commemorative postcard.
211. A small astronomy gathering invites the player to stargaze.
212. Moonlight reflects beautifully across the lake.
213. Swan boats pass beneath illuminated decorations.
214. A photographer offers a souvenir photograph.
215. A particularly quiet moment occurs before the fireworks.

## 112. Rare and Unexpected Events

216. An animal birthday celebration.
217. A spontaneous extra keeper talk.
218. A rare behavior draws a small crowd.
219. Rain sends guests beneath shelters.
220. A rainbow appears after rainfall.
221. A surprise jazz performance.
222. A temporary limited-edition penny machine.
223. An employee gives away an obsolete souvenir.
224. Maintenance reveals a previously inaccessible scenic area.
225. A historical exhibit opens for a special presentation.
226. A researcher discovers an unusual wildlife observation.
227. Active animals attract excited visitors.
228. A rare nocturnal insect appears near garden lights.
229. A guest organizes an impromptu sketching competition.
230. A spontaneous animal trivia contest.
231. A mascot visits an unexpected area.
232. A scavenger hunt appears on a bulletin board.
233. A visiting photographer offers a special challenge.
234. An evening boat procession.
235. An exceptionally clear simulated night sky.
236. An unusual cloud formation creates a photograph opportunity.
237. A temporary seasonal merchandise stall.
238. An animal's adoption anniversary.
239. A visiting musician plays an unusual instrument.
240. The park's oldest employee shares a rare historical story.
241. A shooting star crosses the simulated sky.
242. A temporary wildlife observation station appears near a stream.
243. A vendor reveals a rare souvenir.
244. An astronomer announces a special observation opportunity.
245. A keeper opens an unexpected supervised observation experience.

Continue inventing new encounters over time.

Where an encounter introduces a new animal or astronomical exhibit, provide a relevant livestream.

Do not treat this catalog as decorative content. Implement actual supporting interactions, animations, dialogue, discoveries, and rewards.

---

# PHASE XIV — AUTHENTIC DOWNLOADABLE DOCUMENT & SOUVENIR OVERHAUL

## 113. Fundamental PDF Redesign

All existing downloadable documents require substantial visual redesign.

Many currently resemble PowerPoint slides.

This does not match the intended authentic zoo experience.

Every downloadable item should resemble an actual physical document that could plausibly be obtained from a zoo, aquarium, museum, observatory, restaurant, or tourist attraction.

Do not simply apply decorative backgrounds to generic rectangular text boxes.

Design each artifact according to its real-world purpose.

Use appropriate:

- Physical dimensions.
- Typography.
- Margins.
- Composition.
- Print design.
- Paper textures.
- Illustration.
- Branding.
- Decorative details.
- Document-specific information.

Preserve every existing downloadable document type.

## 114. Admission Tickets

Create authentic tickets with:

- Ticket numbers.
- Admission dates.
- Visitor names.
- Perforation marks.
- Decorative borders.
- Zoo branding.
- Appropriate ticket dimensions.
- Seasonal illustrations.
- Fictional barcodes or decorative codes.

Offer vintage, traditional, evening, and special-event designs.

## 115. Animal Adoption Certificates

Design elegant, authentic certificates containing:

- Animal name.
- Species.
- Animal photograph.
- Adoption date.
- Recipient name.
- Zoo seal.
- Signature lines.
- Decorative illustrations.
- Certificate identification number.
- Conservation message.

## 116. Wildlife Field Journal

The downloadable field journal should resemble a naturalist's notebook.

Include:

- Cream-colored paper.
- Botanical illustrations.
- Handwritten-style annotations.
- Scientific names.
- Habitat descriptions.
- Geographic distribution maps.
- Player photographs.
- Observation dates.
- Field notes.
- Stamps.
- Individual species profiles.

Avoid excessive whitespace and generic presentation-slide layouts.

## 117. Astronomy Observation Documents

Create authentic downloadable:

- Star charts.
- Observation records.
- Astronomical logs.
- Constellation guides.
- Observatory admission tickets.
- Celestial discovery certificates.
- Astronomy club membership cards.

Where appropriate, include observation date, target, equipment information, player photographs, and clearly identified simulated or real-world observation context.

## 118. Pressed Penny Collection Documents

Design realistic collector's booklets with elongated copper penny artwork, individual collector slots, location information, collection dates, numbered designs, and special-edition markings.

## 119. Postcards

Create authentic two-sided postcards.

The front should feature an illustration or photograph.

The reverse should include:

- Handwritten message space.
- Address lines.
- Decorative fictional postage stamp.
- Postal cancellation graphic.
- Zoo branding.

Allow players to use photographs they personally captured.

## 120. Additional Authentic Artifacts

Apply these standards to:

- Attraction tickets.
- Photography awards.
- Scavenger hunt certificates.
- Restaurant receipts.
- Menus.
- Membership cards.
- Zoo maps.
- Special-event programs.
- Botanical guides.
- Museum guides.
- Photography prints.
- Personal letters.
- Carnival prize certificates.
- Pottery artwork.
- Seasonal greeting cards.
- Conservation awards.
- Novelty employee-issued certificates.
- Park passports.
- Collectible stickers.

Each artifact should have its own appropriate dimensions and visual identity.

Use embedded or reliably bundled assets.

Ensure text, illustrations, and photographs are not unintentionally clipped.

Downloads must generate actual functioning files.

---

# PHASE XV — DOWNLOADABLE DATE SCRAPBOOK

## 121. Comprehensive Digital Scrapbook

Create a fully functioning digital scrapbook documenting the player's visit.

Automatically collect, where applicable:

- Visitor names.
- Visit date.
- Admission tickets.
- Attraction tickets.
- Wildlife photographs.
- Souvenir photo booth photographs.
- Animals discovered.
- Favorite photographs.
- Astronomical discoveries.
- Attractions experienced.
- Completed activities.
- Merchandise purchased.
- Pressed pennies.
- Photography achievements.
- Adoption certificates.
- Pottery creations.
- Postcards.
- Flower arrangements.
- Wishes made at the fountain.
- Favorite animals.
- Favorite exhibits.
- Personal messages.
- Special events attended.
- Memorable NPC encounters.
- Fireworks photographs.

Allow players to customize the scrapbook by selecting photographs, choosing memories, adding captions, writing notes, selecting decorative layouts, choosing a cover, and adding a title.

Allow private memories to be excluded.

## 122. Authentic Scrapbook Design

The scrapbook must look like a lovingly assembled physical scrapbook, not a presentation.

Include:

- Textured paper.
- Polaroid-style photographs.
- Handwritten captions.
- Decorative tape.
- Pressed flowers.
- Ticket stubs.
- Souvenir receipts.
- Postcards.
- Penny illustrations.
- Adoption certificates.
- Personal letters.
- Small illustrations.
- Naturally varied page compositions.
- Occasional overlapping scrapbook elements.

Generate a genuine downloadable PDF using actual visit data and captured photographs.

The scrapbook should be a meaningful keepsake rather than a collection of gameplay statistics.

---

# PHASE XVI — ATMOSPHERE, ENVIRONMENT & IMMERSION

## 123. Beautiful Nighttime Environment

Emphasize evening beauty.

Include:

- Gradual sunsets.
- Golden-hour lighting.
- Warm string lights.
- Illuminated pathways.
- Streetlamps.
- Lanterns.
- Reflective water.
- Moonlight.
- Visible stars.
- Illuminated aquariums.
- Atmospheric fog.
- Cozy interiors.
- Wildlife sounds.
- Location-specific music.
- Scenic overlooks.
- Hidden benches.
- Peaceful seating.
- Flowerbeds.
- Illuminated signage.
- Decorative bridges.
- Waterfront boardwalks.

Nighttime should be visually beautiful without making navigation unnecessarily difficult.

## 124. Distinct Environmental Identities

Give each region its own atmosphere.

Differentiate areas such as:

- African savanna.
- Woodland habitats.
- Tropical rainforest.
- Arctic habitat.
- Aviary.
- Reptile house.
- Deep ocean aquarium.
- Coral reef aquarium.
- Botanical conservatory.
- Natural history museum.
- Carnival grounds.
- Lakeside village.
- Moonlight garden.
- Central plaza.
- Observatory.

Each region should have appropriate architecture, landscaping, lighting, color palette, sounds, music, signs, merchandise, photography opportunities, and collectible designs.

## 125. Relaxation and Scenic Exploration

Provide places where players can simply enjoy the environment.

Examples:

- Benches.
- Café tables.
- Observation platforms.
- Waterfront seating.
- Gazebos.
- Scenic overlooks.
- Quiet aquarium galleries.
- Hidden pathways.
- Picnic areas.
- Fireworks viewing platforms.
- Stargazing locations.

Players must actually be able to sit.

Provide intuitive seated camera controls.

Not every location needs a mission or reward.

Some locations should exist simply because they are beautiful.

## 126. Weather and Environmental Changes

Introduce appropriate:

- Changing weather.
- Light rainfall.
- Clear skies.
- Moving clouds.
- Ambient wind.
- Rainbows.
- Water reflections.
- Wildlife responses.
- Guests seeking shelter.
- Time-dependent environmental changes.

Weather and random events should complement the progression-based day without disrupting important scheduled experiences.

---

# PHASE XVII — INTERCONNECTED GAMEPLAY ECONOMY

## 127. Balanced Gameplay Loop

Create an interconnected system in which players can:

1. Explore the zoo.
2. Meet interesting people.
3. Discover wildlife.
4. Watch real-world livestreams.
5. Photograph animals.
6. Submit photographs.
7. Earn money.
8. Complete quests.
9. Receive gifts.
10. Learn useful information.
11. Unlock discoveries.
12. Purchase food, equipment, souvenirs, and tickets.
13. Collect pressed pennies.
14. Discover hidden rooms.
15. Attend events.
16. Document the experience.

Photography should provide a reliable alternative to quest-based income.

Social interactions should occasionally produce spontaneous rewards.

Provide enough starting money for immediate enjoyment.

Do not require excessive grinding simply to access ordinary attractions.

Prevent repeated reward exploits.

Use fictional in-game currency consistently without adding unnecessary repetitive disclaimers.

---

# PHASE XVIII — SAVE DATA, PERFORMANCE & QUALITY ASSURANCE

## 128. Save System

Preserve player progress between sessions.

Save:

- Money.
- Inventory.
- Clothing.
- Equipped accessories.
- Photographs.
- Photo submission records.
- Documented species.
- Documented individual animals.
- Discovered behaviors.
- Field journal progress.
- Astronomy discoveries.
- Pressed penny collections.
- Adoption records.
- Active and completed quests.
- Photography challenges.
- NPC relationships.
- Conversation history.
- Spoken-to indicators.
- New dialogue availability.
- Activated encounters.
- Discovered secret locations.
- Unlocked attractions.
- Personal messages.
- Admission tickets.
- Scrapbook contents.
- Progression-based time.
- Navigation settings.
- Audio settings.
- Other preferences.

Use appropriate local browser storage.

Provide save-data export and import where practical.

Preserve compatibility with existing saves.

Do not silently erase progress.

## 129. Performance Optimization

Maintain reasonable browser performance.

Where appropriate, implement:

- Optimized GLTF and GLB assets.
- Compressed textures.
- Shared materials.
- Reusable geometry.
- Level-of-detail models.
- Frustum culling.
- Distance-based animation updates.
- Efficient animation mixers.
- Object pooling.
- Instancing.
- Asset caching.
- Asynchronous loading.
- Region-based asset loading.
- Reduced simulation complexity for distant NPCs.
- Reduced simulation complexity for distant animals.
- Lazy loading of livestreams.
- Optimized reflections.
- Adjustable graphical settings.

Avoid relying on unstable external asset URLs.

Verify that models, textures, audio, and streams load in the actual deployed game.

Prioritize a stable, enjoyable frame rate.

## 130. Interface and Accessibility

Provide coherent, attractive, intuitive interfaces for:

- Inventory.
- Camera.
- Photo gallery.
- Field journal.
- Astronomy journal.
- Quest journal.
- NPC encounters.
- Photography challenges.
- Pressed penny album.
- Park map.
- Event schedule.
- Shops.
- Scrapbook.
- Settings.

Avoid unnecessary pop-ups.

Provide adjustable controls, mouse sensitivity, graphics quality, audio levels, navigation visibility, and appropriate keyboard shortcuts.

Never require manual mouse unlocking.

## 131. Mandatory Functional Standards

Do not disguise decorative placeholders as functioning features.

If:

- An animal is advertised, it must be present.
- An animal is present, it must be recognizable and appropriately animated.
- A stream is advertised as live, it must be a genuine livestream.
- A new animal or astronomy exhibit is added, it must receive an accompanying relevant stream.
- A button has a physical purpose, it must directly perform that action.
- A camera exists, it must take actual photographs.
- A photograph qualifies for payment, the booth must pay correctly.
- A penny machine exists, it must produce collectible pennies.
- Food is sold, it must be consumable.
- Clothing is sold, it must be wearable.
- A ticket is sold, it must provide access.
- A ride is advertised, it must operate.
- A game is advertised, it must be playable.
- A quest promises a reward, that reward must be delivered.
- A secret is mentioned, it must actually exist.
- An NPC refers to another character, that character must be discoverable.
- An NPC has been spoken to, the appropriate indicator must update.
- An NPC has new meaningful dialogue, that indicator must update again.
- An event is advertised, it must actually occur.
- A seat exists for player use, the player must be able to sit.
- A musical attraction exists, its audio must function.
- A download is offered, it must generate an actual file.
- A map is provided, it must accurately represent the park.

## 132. Mandatory Gameplay Testing

Systematically test the actual game.

Do not consider functionality complete merely because corresponding code or asset files exist.

Verify that the player can:

- Enter and navigate the zoo.
- Visit every enclosure.
- See recognizable animated animals.
- Observe appropriate animal behaviors.
- Watch relevant livestreams.
- Enter and leave livestream interfaces.
- Use third-person rear view.
- Switch to third-person front view.
- Return to first person.
- See appropriate reflections.
- Use physical buttons directly.
- Operate the telescope.
- Observe changing simulated telescope views.
- Watch the telescope-linked livestream screen.
- Experience the observatory at night.
- Photograph wildlife.
- View and download photographs.
- Submit photographs for payment.
- Avoid duplicate payouts.
- Complete photography challenges.
- View field journal discoveries.
- Accept multiple quests.
- Progress several quests simultaneously.
- Discover quest givers throughout the park.
- Experience branching dialogue.
- See NPC facial expressions change.
- Receive appropriate conversational rewards.
- Recognize previously spoken-to NPCs.
- Identify NPCs with new dialogue.
- Discover attractions through conversations.
- Independently discover secrets.
- Purchase and collect pressed pennies.
- Purchase and consume food.
- Equip clothing and accessories.
- Ride attractions.
- Complete carnival games.
- Attend scheduled presentations.
- Observe employee routines.
- Encounter random events.
- Sit at scenic locations.
- Use the physical map.
- Toggle floating labels.
- Enter cinematic mode.
- Progress from morning to night.
- Backtrack without reversing time.
- Revisit the observatory after fireworks.
- Download authentic souvenir documents.
- Generate and download the scrapbook.
- Save and reload progress.

Inspect every existing enclosure individually.

Check browser console errors, broken dependencies, missing assets, rendering problems, stream availability, and performance.

Repair discovered bugs rather than merely reporting them.

Where feasible, test through the actual gameplay interface.

---

# 133. DEVELOPMENT PRIORITY ORDER

Implement the entire master document over time.

Prioritize development in the following sequence:

## Priority 1 — Preserve and Stabilize

- Inventory existing features and livestreams.
- Preserve a recoverable working build.
- Fix mouse and interaction problems.
- Repair existing shops and inventory.
- Reduce excessive white noise.
- Correct physical button behavior.

## Priority 2 — Animal and Exhibit Repairs

- Restore missing animals.
- Repair empty enclosures.
- Replace inaccurate models.
- Fix floating animals.
- Implement animations.
- Improve animal behaviors.
- Correct every animal-to-stream mismatch.

## Priority 3 — Park Geography and Progression

- Redesign the physical park layout.
- Preserve every existing attraction.
- Implement forward-only progression-based time.
- Coordinate scheduled events.
- Redesign the map.
- Implement physical navigation.
- Introduce toggleable labels.

## Priority 4 — Player Camera and Physical Interactions

- Third-person rear view.
- Third-person front view.
- First-person cycling.
- Player animations.
- Visible cosmetics.
- Reflections.
- Physical held-item interactions.

## Priority 5 — Observatory

- Preserve every existing stream.
- Improve the giant rotating and tilting telescope.
- Implement direct physical controls.
- Preserve the telescope-linked livestream screen.
- Repair simulated star-field movement.
- Integrate nighttime progression.
- Introduce additional relevant astronomy streams.

## Priority 6 — Wildlife Photography

- Default camera.
- Actual photography.
- Recognition.
- Persistent gallery.
- Submission booths.
- Monetary rewards.
- Field journal.
- Challenges.

## Priority 7 — Quests and Social Interaction

- Scatter quest givers throughout the entire park.
- Multiple simultaneous quests.
- Quest indicators.
- Physical quest journal.
- Branching dialogue.
- Dynamic facial expressions.
- NPC personalities.
- Persistent relationships.
- Subtle spoken-to indicators.
- New-dialogue indicators.
- Dialogue-triggered discoveries.

## Priority 8 — Collecting and Economy

- Pressed penny machines.
- Collector's album.
- Functional shops.
- Animal adoption.
- Usable souvenirs.
- Balanced rewards.

## Priority 9 — Living World

- Employee routines.
- Keeper vehicles.
- Aquarium divers.
- Guest behaviors.
- Random wildlife behaviors.
- Dynamic encounters.
- Secrets.
- Easter eggs.
- Running jokes.

## Priority 10 — Expanded Exhibits

- Add more species.
- Add unconventional viewing locations.
- Add accompanying real-world livestreams.
- Expand botanical, aquarium, museum, and astronomical experiences.
- Expand quests, photography, and collectibles alongside exhibits.

## Priority 11 — Date-Night Attractions

- Ferris wheel.
- Swan boats.
- Cafés.
- Gardens.
- Flower shop.
- Photo booths.
- Personalized tickets.
- Hidden messages.
- Jukeboxes.
- Hanukkah celebration.
- Carnival games.
- Scheduled entertainment.
- Fireworks.

## Priority 12 — Authentic Souvenirs

- Redesign every existing downloadable document.
- Authentic admission tickets.
- Adoption certificates.
- Field journals.
- Star charts.
- Postcards.
- Collector's albums.
- Scrapbook.

## Priority 13 — Final Polish

- Atmosphere.
- Environmental details.
- Accessibility.
- Performance.
- Save compatibility.
- Regression testing.
- Comprehensive playtesting.

---

# 134. FINAL EXECUTION REQUIREMENTS

Actively implement authorized improvements directly into the existing game.

Do not merely provide written descriptions of potential features.

Do not create mockups instead of functioning systems.

Do not rebuild the entire game unnecessarily.

Do not remove existing experiences without approval.

Do not remove livestreams.

Do not add new animal or astronomical exhibits without accompanying relevant livestreams.

Do not sacrifice previously working functionality.

Maintain a stable, playable build throughout development.

Complete features in functional increments.

Test every major system before declaring it complete.

If an asset or dependency is unavailable, investigate appropriate free alternatives.

Do not silently omit requirements.

Do not falsely claim an unfinished or untested feature works.

At the conclusion of each substantial development pass, provide a concise report identifying:

- Features implemented.
- Existing features preserved.
- Bugs repaired.
- Animal models replaced.
- Animations added.
- Livestreams preserved.
- Livestreams added.
- Exhibit mismatches corrected.
- Quests added.
- Dialogue systems improved.
- Random encounters added.
- Systems tested.
- Outstanding bugs.
- Blocked requirements.
- Remaining development priorities.
- External dependencies introduced.

Update the permanent project documents after every pass.

The final result should feel like a genuinely living zoological park.

Animals should be compelling enough that simply standing at an enclosure and observing them is enjoyable.

Real-world livestreams should make the park feel connected to the actual world.

NPCs should feel like interesting people whose conversations can lead to knowledge, generosity, humor, friendship, quests, or unexpected discoveries.

Players should frequently find things they did not know existed.

Photography should make discovery meaningful.

Pressed pennies should make visiting attractions worthwhile.

Shops, rides, games, and presentations should provide genuine entertainment.

The observatory should become a beautiful highlight of the nighttime journey.

The downloadable souvenirs should feel authentic enough to keep.

The player should be able to begin their date in the morning, spend the day discovering wildlife and interacting with people, watch the sunset, explore the observatory after dark, enjoy fireworks, and preserve memories of the evening.

The game should remain enjoyable long after the main journey concludes.

Above all, build a world that someone would genuinely want to visit, return to, and explore again.

**The zoo is the setting for a memorable experience, not a checklist of objectives.**

---

# SUPERSEDING OWNER CONTINUATION DIRECTIVE — RATLAW

The following owner directive supersedes conflicts with the original document above; all non-conflicting requirements remain. Revised priority order governs further development.

# RATLAW ANIMAL SANCTUARY
## MASTER DEVELOPMENT CONTINUATION DIRECTIVE
### Playtest Corrections, World Redesign, Outstanding Features & Two-Player Cooperative Gameplay

---

# 1. CURRENT DEVELOPMENT STATUS

Continue developing the existing Ratlaw Animal Sanctuary game from its latest working build.

The most recently reported version is Park Life 3.5 — Willow Lake.

The development bot has reported approximately:

- 68 wildlife exhibits.
- 139 animated exhibit animals.
- 105 NPC characters.
- 34 museum installations.
- 44 collectible pressed pennies.
- 34 quests.

Recent additions reportedly include:

- Bison.
- Red-tailed hawks.
- Giant Pacific octopus.
- Honeybee observation exhibits.
- Additional wildlife livestreams.
- Additional museum displays.
- Additional photography missions.
- Willow Lake.
- Boardwalks.
- An island.
- A boat dock.
- Three rentable swan boats.
- A lakeside café.
- Physical food and drink models.
- Functional seating.

Previously reported testing includes simulated functional checks and boat navigation tests.

However, actual browser rendering, livestream playback, visual quality, certain boarding animations, third-person ride functionality, and broader world placement still require verification.

Do not assume these reported counts or completion statuses are authoritative if additional development has occurred.

Inspect the actual latest project state and continue from there.

Do not restart development.

Do not unnecessarily recreate completed systems.

The owner's recent gameplay observations take precedence over simulated test results and earlier completion reports.

---

# 2. DEVELOPMENT RECONCILIATION

The original master design document remains authoritative for the game's long-term requirements.

This continuation directive supplements that document, corrects previous implementation problems, introduces new requirements, and supersedes conflicting instructions.

Compare every requirement from the original master prompt against the actual current implementation.

Categorize each requirement as:

- Fully implemented and verified.
- Implemented but requiring refinement.
- Partially implemented.
- Missing.
- Broken.
- Untested in actual gameplay.
- Blocked by a technical dependency.

Do not mark a feature complete simply because corresponding code exists.

Examples:

- A map interface does not mean the park has actually been geographically redesigned.
- An animal model does not mean the animal is visible, recognizable, or appropriately animated.
- A presentation listed in the schedule does not mean the presentation actually occurs.
- A livestream URL does not mean the stream plays.
- A dialogue system does not mean conversations feel natural.
- A physical object does not mean it is placed appropriately.
- Passing simulated tests does not establish that gameplay looks or feels correct.

Retain and update:

- `GAME_DESIGN.md`
- `DEVELOPMENT_TRACKER.md`
- `WORLD_BIBLE.md`
- `ASSET_REGISTER.md`
- `EXHIBIT_REGISTER.md`
- `ENCOUNTER_REGISTER.md`
- `CHANGELOG.md`

Implement outstanding requirements from the original master prompt, including requirements that were overlooked during previous passes.

Do not interpret this continuation document as permission to abandon earlier requests.

---

# 3. ABSOLUTE FEATURE PRESERVATION

This project is an expansion and refinement of the existing game, not a replacement.

Preserve all previously implemented:

- Attractions.
- Animal species.
- Livestreams.
- Aquarium exhibits.
- Observatory functionality.
- Museum exhibits.
- Buildings.
- Interior spaces.
- Shops.
- NPCs.
- Dialogue.
- Quests.
- Rewards.
- Photography.
- Collectibles.
- Pressed pennies.
- Minigames.
- Character customization.
- Downloadable documents.
- Secrets.
- Random encounters.
- Environmental details.
- Music.
- Sounds.
- Save data.
- Player progress.

Existing systems may be repaired, relocated, redesigned, expanded, or replaced with functionally equivalent or superior implementations.

Do not permanently remove an existing experience without approval.

Maintain a recoverable working build.

Perform regression testing after every major development pass.

Particularly preserve the genuine real-world livestreams. They are a defining feature of this game.

Every update should add depth rather than unnecessarily subtract existing experiences.

---

# PHASE I — BRANDING, ARRIVAL & FIRST IMPRESSIONS

## 4. Complete Sanctuary Rebranding

The official name of both the game and the zoological park is:

**Ratlaw Animal Sanctuary**

Remove all player-facing references to After the Tide.

Update:

- Intro screen.
- Main menu.
- Browser title.
- Game title.
- Loading screens.
- Entrance signs.
- Welcome signs.
- Maps.
- Admission tickets.
- Receipts.
- Adoption certificates.
- Souvenirs.
- Museum displays.
- NPC dialogue.
- Attraction branding.
- Photography watermarks.
- Downloadable documents.
- Scrapbook branding.

Establish a cohesive sanctuary visual identity using appropriate typography, natural colors, attractive signage, and a recognizable logo.

Preserve legacy save-data compatibility where internal identifiers still reference the previous name.

## 5. Intro Screen Redesign

The existing introduction feels too much like a wall of unnecessary text.

Create an attractive opening experience that feels like arriving at an actual zoo.

Include:

- Ratlaw Animal Sanctuary branding.
- A scenic view of the entrance.
- Morning lighting.
- Landscaping.
- Subtle wildlife sounds.
- Calm background music.
- Minimal, intuitive menu options.

Suggested options:

- Continue Visit.
- New Visit.
- Multiplayer.
- Settings.
- Show Controls.
- Reset Progress.

Do not overwhelm players with instructions before they begin.

Let the sanctuary introduce itself primarily through gameplay.

## 6. Opening Arrival Cutscene

Create a short, skippable opening cutscene.

Show the player's vehicle:

- Approaching Ratlaw Animal Sanctuary.
- Passing appropriate entrance signage.
- Entering the parking lot.
- Pulling into a parking space.
- Coming to a stop.

Transition naturally into gameplay.

The player should begin outside their vehicle in the parking lot.

The sequence should be atmospheric and polished without being unnecessarily long.

## 7. Functional Parking Lot and Admission

Create a believable arrival district.

Include:

- Parked vehicles.
- Parking spaces.
- Accessible parking.
- Landscaping.
- Pedestrian walkways.
- Entrance gates.
- Ticket windows.
- Admission booths.
- Directional signage.
- Staff.
- Arriving guests.
- Visitor information.

Allow players to approach a staffed ticket booth and purchase an admission ticket.

The ticket must actually grant access to the sanctuary.

Provide enough starting money for admission and ordinary activities.

Give the player their physical park map and default camera during the arrival experience.

Returning players should not needlessly repeat admission when resuming a saved visit.

In multiplayer, allow both players to arrive together and purchase their respective tickets, or allow one player to purchase admission for both.

## 8. Remove Unnecessary Words and Clarifications

Conduct a complete editorial audit of all player-facing text.

Remove unnecessary language such as:

- No film needed.
- This animal is simulated.
- The remote feed may show different animals.
- This attraction begins when the visitor arrives.
- Repetitive explanations of obvious gameplay mechanics.
- Unnecessary technical terminology.
- Development notes.
- Redundant instructions.

The player understands that this is a game.

The virtual animals and genuine livestreams should coexist naturally without repeatedly explaining their relationship.

Retain concise stream attribution and meaningful availability information.

Do not misrepresent prerecorded material as live, but avoid intrusive disclaimers.

Signs, dialogue, menus, and descriptions should resemble those found in an actual zoological park.

---

# PHASE II — CONTROLS, INTERACTION & PHYSICAL GAMEPLAY

## 9. Every Control Must Have a Keybinding

Every player action must have an appropriate keyboard binding.

Do not rely exclusively on clickable HUD controls.

Review existing bindings before assigning new ones.

Suggested control scheme:

| Action | Suggested Key |
|---|---|
| Movement | WASD |
| Jump | Space |
| Sprint | Shift |
| Interact | E |
| Camera perspective | V |
| Wildlife camera | C |
| Map | M |
| Journal | J |
| Inventory | I |
| Quest log | Q |
| Photography gallery | P |
| Floating labels | L |
| Cinematic mode | H |
| Show controls | F1 |
| Pause / Back | Escape |

These assignments are suggestions. Preserve better existing bindings and resolve conflicts.

Additional equipment, rides, vehicles, multiplayer interactions, and minigames must also have appropriate contextual keybindings.

Allow remapping where practical.

## 10. Simplify the HUD

The existing clickable controls at the top of the screen are not particularly useful without associated keybindings.

The persistent controls list at the bottom is also redundant.

Redesign the HUD.

Every visible shortcut button should display its corresponding key.

Examples:

- Map — M
- Camera — C
- Journal — J

Replace the permanent controls list with a single Show Controls button and corresponding keybinding.

Activating it should reveal an organized controls reference.

Keep ordinary gameplay visually clean.

Preserve cinematic mode and configurable navigation indicators.

## 11. Absolute Mouse Handling Requirement

The player must never be required to manually unlock their mouse to interact with something.

Every interaction must use one of the following approaches:

- Direct physical interaction within the world.
- Keyboard navigation.
- A modal interface that automatically suspends movement.
- A full-screen interface that automatically provides appropriate mouse controls.

Upon closing an interface, restore gameplay controls intuitively.

Where browser security requires a click to restore pointer lock, integrate that click into the normal closing or resume action.

Test every existing interface.

Never leave players trapped in a menu or unable to control their character.

## 12. Jumping

Implement jumping using Space.

Include:

- Gravity.
- Ground detection.
- Appropriate jump height.
- Landing.
- Collision detection.
- Appropriate player animations.

Prevent infinite jumping, unintended barrier bypasses, and situations where the player becomes trapped outside the playable environment.

## 13. Interaction Detection Overhaul

The current interaction prompt appears much too early, often before the player is actually looking at the relevant object.

Correct this.

Interaction detection must account for:

- Distance.
- Camera direction.
- Viewing angle.
- Object visibility.
- Line of sight.
- Occlusion.
- Appropriate interaction boundaries.

Prioritize objects near the player's crosshair.

Do not display interaction prompts for objects behind walls or substantially outside the player's view.

Prompts should disappear promptly when the player looks away.

Test interactions in crowded areas containing multiple nearby objects.

## 14. Physical Buttons Must Directly Operate Objects

Physical controls must directly perform their intended functions.

Examples:

- A door button opens the door.
- A light switch changes the lighting.
- A telescope button changes the viewing target.
- A penny machine crank operates the machine.
- A bell produces a sound.
- A lever activates its mechanism.
- A vending machine button dispenses an item.

Do not open redundant menus asking the player to perform the action represented by the physical button.

Menus should only be used when genuinely appropriate, such as selecting merchandise, reading documents, or choosing dialogue.

## 15. Exhibit Information Interaction

Reading information about an exhibit must require looking at the physical information sign.

Do not place the information interaction over the livestream itself.

For example:

- Looking at the rhinoceros sign displays Read About Rhinoceroses.
- Looking at the screen provides the livestream interaction.
- Looking at the animal allows observation or photography.

These should be distinct interaction targets.

Do not obstruct livestream viewing with unrelated prompts.

## 16. Third-Person Camera

Preserve and verify the existing single-button camera cycle.

The sequence must remain:

**First Person → Third-Person Rear → Third-Person Front → First Person**

The same button activates and cycles all three perspectives.

Both third-person perspectives should display:

- The player's complete body.
- Current clothing.
- Accessories.
- Held items.
- Appropriate animations.

Prevent cameras from clipping through walls, terrain, buildings, or furniture.

Allow players to inspect their appearance, take self-portraits, and comfortably navigate the environment.

In multiplayer, both players must independently control their own camera perspective.

## 17. Player Reflections

Preserve and improve player reflections.

Reflective surfaces should accurately display the player's appearance, movements, clothing, and accessories.

Use subtle reflections in:

- Aquarium glass.
- Shop windows.
- Darkened windows.
- Polished surfaces.
- Calm water.

Use actual mirrors in appropriate architectural locations.

Do not label mirrors as mirrors unless there is a genuine informational reason.

Remove unnecessary Look in Outfit Mirror interactions.

Players should simply be able to look into mirrors.

## 18. Physical Held Items

Continue improving tangible first-person interactions.

Players should visibly hold:

- Ice cream.
- Drinks.
- Food.
- Cameras.
- Binoculars.
- Maps.
- Journals.
- Flowers.
- Stuffed animals.
- Souvenirs.
- Other appropriate equipment.

Include appropriate animations for eating, drinking, examining, unfolding, page turning, feeding, pressing buttons, pulling levers, and operating equipment.

In multiplayer, the other player should also see these held objects and animations.

## 19. Functional Equipment

Items should provide actual functionality.

### Binoculars

Allow players to equip binoculars, look through them, zoom, observe distant wildlife, and exit the viewing mode intuitively.

### Mounted Viewfinders

Allow players to use physical observation equipment to observe distant scenery, wildlife, or relevant livestreams.

### Camera

Preserve actual photography, zoom, shutter operation, and photograph storage.

### Other Equipment

Introduce or preserve functioning:

- Microscopes.
- Telescopes.
- Periscopes.
- Flashlights.
- Magnifying glasses.
- Radios.
- Musical instruments.
- Novelty machines.

Include appropriate contextual controls.

Some unusual or humorous inventory items should have unexpected functionality.

Do not treat every inventory item as an inert icon.

---

# PHASE III — COMPLETE PARK REMAPPING & WORLD DESIGN

## 20. Mandatory Geographic Redesign

The previously requested complete remapping of the sanctuary has not been adequately addressed.

Redesigning the map interface is not the same as redesigning the actual park.

Inspect the existing world and establish a coherent geographic plan.

Implement that plan.

If the current world architecture makes complete remapping difficult, introduce a structured layout system and migrate attractions incrementally.

Do not simply abandon the request.

The park must feel like an actual zoo.

Maintain a generally linear morning-to-night journey while allowing realistic geographic freedom.

Include:

- Main pedestrian routes.
- Secondary pathways.
- Branching walkways.
- Loops.
- Shortcuts.
- Indoor buildings.
- Outdoor habitats.
- Plazas.
- Gardens.
- Lakes.
- Streams.
- Hills.
- Bridges.
- Viewing platforms.
- Service roads.
- Rest areas.
- Restaurants.
- Restrooms.
- Hidden pathways.

Preserve every existing attraction.

Relocate attractions where necessary to create believable geography.

## 21. Suggested Geographic Organization

Adapt the following organization to the existing world.

### Entrance District

- Parking lot.
- Admission.
- Visitor services.
- Welcome plaza.
- Information desk.
- Tutorial employees.
- Breakfast café.
- Early exhibits.

### Woodland District

- Forest trails.
- North American wildlife.
- Birds.
- Streams.
- Otters.
- Beavers.
- Hillside overlooks.
- Wildlife photography locations.

### Savanna District

- Larger outdoor habitats.
- Giraffes.
- Elephants.
- Lions.
- Rhinoceroses.
- Feeding experiences.
- Keeper presentations.
- Lunch facilities.

### Tropical District

- Rainforest.
- Primates.
- Reptiles.
- Amphibians.
- Butterfly conservatory.
- Botanical gardens.
- Elevated walkways.

### Museum and Research District

- Natural history displays.
- Scientific equipment.
- Educational galleries.
- Wildlife cinema.
- Research-style attractions.
- Hidden rooms.

### Aquarium District

- Marine wildlife.
- Penguins.
- Underwater viewing areas.
- Aquarium livestreams.
- Diver presentations.
- Aquatic souvenir booths.

### Willow Lake District

Preserve the recently implemented Willow Lake, boardwalk, island, dock, café, and swan boats.

Integrate:

- Ferris wheel.
- Lakeside restaurants.
- Carnival activities.
- Flower shop.
- Scenic seating.
- Additional waterfront attractions.

### Evening District

- Moonlight gardens.
- Live music.
- Fountain shows.
- Nocturnal wildlife.
- Existing observatory.
- Fireworks viewing areas.

This is a geographic design guide, not permission to delete existing attractions.

## 22. Eliminate Visible Voids

The player should never look into a completely blank, unfinished void.

Hide world boundaries naturally using:

- Trees.
- Dense foliage.
- Hills.
- Terrain.
- Buildings.
- Fences.
- Walls.
- Gates.
- Service structures.
- Distant scenery.
- Environmental backdrops.

For example, the main entrance may have a closed vehicle gate with an appropriately modeled parking lot behind it.

Inspect the sanctuary from:

- Ground level.
- Elevated areas.
- Third-person perspectives.
- Rides.
- Scenic overlooks.
- The Ferris wheel.
- Other unusual viewing positions.

Every normal viewing direction should contain believable scenery.

## 23. Comprehensive World Object Placement Audit

The existing placement of world objects is inconsistent.

Some objects face backward, are obstructed, appear far from pathways, overlap, or occupy inappropriate locations.

Correct this systematically.

Every object should be deliberately placed according to its purpose.

Examples:

- Benches face scenery.
- Signs face approaching visitors.
- Kiosks face accessible pathways.
- Ticket counters face guests.
- Trash cans appear near food service and seating.
- Vending machines appear against suitable walls.
- Information boards are accessible.
- Souvenir machines are near appropriate attractions.
- Mirrors are mounted on suitable walls.
- Staff desks occupy believable workspaces.

Validate:

- Orientation.
- Visibility.
- Accessibility.
- Ground contact.
- Collision.
- Object overlap.
- Path proximity.
- Interaction access.
- Architectural purpose.

Do not scatter unrelated objects randomly simply to fill space.

## 24. Fill Empty Areas

Large empty spaces between exhibits should receive meaningful environmental detail.

Examples:

- Trees.
- Landscaping.
- Flowerbeds.
- Fountains.
- Sculptures.
- Small gardens.
- Benches.
- Snack stands.
- Information boards.
- Restrooms.
- Shelters.
- Picnic areas.
- Small wildlife observation points.
- Roaming visitors.
- Staff activities.
- Scenic viewpoints.
- Secret encounters.

Maintain reasonable breathing room.

Do not solve empty spaces by excessively cluttering every available area.

## 25. Correct All Signs

Audit every physical sign.

Some signs are currently backward.

Ensure:

- Text faces approaching players.
- Signs are readable.
- Signs are physically mounted.
- Signs are not obstructed.
- Directions are accurate.
- Signs correspond to actual attractions.
- Signage reflects the redesigned geography.

## 26. Appropriate Mirror Placement

Remove standalone mirrors from random public walkways.

Relocate them to believable settings, such as:

- Restrooms.
- Clothing stores.
- Dressing rooms.
- Appropriate visitor facilities.
- Decorative indoor locations.

Preserve their reflective functionality.

Do not add unnecessary mirror labels or interaction prompts.

## 27. Appropriate Glass Enclosures

Animals traditionally viewed behind glass should have appropriate glass enclosures.

Examples include:

- Reptiles.
- Amphibians.
- Aquatic animals.
- Insects.
- Certain small mammals.
- Nocturnal animals.
- Appropriate specialized indoor habitats.

Use believable transparent materials, frames, barriers, and subtle reflections.

Preserve appropriate open-air habitats.

Prevent visitors from accidentally entering unsuitable animal enclosures.

---

# PHASE IV — MAP, JOURNAL & NAVIGATION

## 28. Complete Map Redesign

The map must accurately represent the actual redesigned sanctuary.

Create an illustrated visitor map containing:

- Pathways.
- Buildings.
- Habitats.
- Attractions.
- Waterways.
- Bridges.
- Restaurants.
- Shops.
- Restrooms.
- Transportation.
- Visitor services.
- Photography booths.
- Pressed penny machines.
- Event locations.
- Major landmarks.
- Observatory.
- Player position.

Secret locations should remain hidden until appropriately discovered.

The map should resemble an actual printed zoological park brochure.

## 29. Physical Handheld Map

The map should not open a separate conventional menu.

When equipped, the player should visibly hold a clear, readable map.

Render the actual map directly on the held object.

Allow appropriate:

- Raising and lowering.
- Viewing distance adjustment.
- Keyboard zoom.
- Repositioning.
- Temporary movement suspension where necessary.

The player should feel as though they are holding and reading a physical visitor map.

In multiplayer, each player should have their own map, with an optional discreet partner location marker.

## 30. Repair Journal Clipping

The physical journal currently clips.

Inspect:

- Model.
- Scale.
- Position.
- Orientation.
- Camera relationship.
- Hand placement.
- Page-turning animation.
- Depth rendering.

Pages should not clip through one another, the player's hands, camera, or environment.

Preserve the journal's existing content, photography, quests, and discovery records.

Improve the physical journal rather than replacing it with a generic interface.

## 31. Preserve Toggleable Navigation Labels

Retain existing floating labels.

Provide:

- Global on/off toggle.
- Individual category settings.
- Full Navigation.
- Minimal Navigation.
- Immersive Mode.

Preserve physical signage, visitor maps, and environmental navigation so the game remains navigable with labels disabled.

Keep quest and conversation indicators independently configurable.

Do not overwhelm the screen with floating text.

Cinematic mode and photography should hide unnecessary HUD elements and restore prior settings afterward.

---

# PHASE V — ANIMAL MODELS, HABITATS & LIVESTREAMS

## 32. Comprehensive Animal and Mesh Regression Audit

The previous animal model improvements must be verified through actual gameplay.

Inspect every enclosure.

Correct:

- Missing animals.
- Floating animals.
- Incorrect species.
- Incorrect stream associations.
- Unrecognizable animal models.
- Broken textures.
- Incorrect orientation.
- Broken animations.
- Duplicate meshes.
- Z-fighting.
- Clipping.
- Animals leaving designated habitats.
- Incorrect ground contact.
- Rendering artifacts beneath animals.

Investigate underlying causes rather than simply adding replacement objects.

Use appropriate rigged and textured models or genuinely recognizable species-specific procedural assets.

Preserve natural animal animations and behaviors.

## 33. Bat Cavern

The bat cavern currently contains no visible bats.

Fix this specifically.

Include:

- Recognizable bat models.
- Bats hanging from appropriate surfaces.
- Natural resting poses.
- Occasional flight.
- Appropriate movement animations.
- Cave lighting.
- Appropriate sounds.
- Relevant real-world livestream.

Verify that bats are visible during actual gameplay.

## 34. Species-Appropriate Wildlife

Every animal must match its exhibit.

Preserve and expand natural species-specific behaviors.

Examples:

- Lions rest, groom, stretch, and walk.
- Elephants move their trunks, browse, and bathe.
- Giraffes browse vegetation.
- Penguins waddle, swim, and dive.
- Birds perch, fly, and land.
- Reptiles bask and crawl.
- Primates climb and socialize.
- Aquatic animals swim naturally.

Where appropriate, retain named individuals, distinct personalities, juveniles, babies, and randomized behaviors.

Animals should not glide unnaturally.

## 35. Livestream Preservation

Real-world livestreams are one of the game's defining features.

Preserve every existing working livestream.

Do not sacrifice real-world feeds for purely simulated alternatives.

Every newly introduced animal or astronomical exhibit must include an accompanying additional relevant real-world livestream.

More animals must mean more streams.

More astronomical exhibits must mean more astronomical streams.

Research appropriate stream availability before committing to new exhibits.

Use only publicly intended, appropriately authorized streams and supported embedding methods.

Maintain an exhibit registry containing:

- Exhibit identity.
- Species.
- Approved models.
- Stream provider.
- Stream subject.
- Embedding method.
- Attribution.
- Availability.
- Fallback.
- Educational information.
- Habitat.
- Quests.
- Photography opportunities.
- Collectibles.

## 36. Species and Stream Consistency

Every exhibit must maintain consistency between:

- Exhibit name.
- Featured species.
- Virtual animals.
- Real-world livestream.
- Habitat.
- Educational information.
- Sounds.
- Quests.
- Souvenirs.

Do not surround the penguin booth with generic fish.

Do not add unrelated animals because a generic exhibit template includes them.

Mixed-species habitats must be intentionally designed and appropriate.

Aquatic animals must remain within suitable water volumes.

## 37. Animal Stream Out-of-Order Behavior

When an animal exhibit livestream is unavailable, display a believable Out of Order sign.

Do not simply leave a blank or broken screen.

Create contextual maintenance activity.

Examples:

- A keeper cleaning the viewing glass.
- An employee checking camera equipment.
- Staff performing exhibit maintenance.
- A keeper explaining that the viewing camera is temporarily unavailable.

Preserve the actual virtual animals and habitat.

Retry unavailable streams appropriately where technically feasible.

When the stream becomes available again, restore normal operation.

Do not falsely claim that a stream is unavailable if its status cannot be determined.

## 38. Restore Spatial Livestream Audio

The owner believes that livestream audio previously increased in volume as the player approached an exhibit, but this functionality appears to have regressed.

Investigate and restore it.

Where supported:

- Audio becomes louder as the player approaches.
- Audio fades with distance.
- Nearby exhibits have distinct soundscapes.
- Leaving an exhibit reduces its volume.

Avoid simultaneously playing numerous competing streams.

Use supported provider controls.

Do not circumvent platform restrictions.

Preserve streams even when particular providers have limitations on programmatic volume adjustment.

---

# PHASE VI — AUDIO & MUSIC

## 39. Preserve Existing Successful Audio

The existing sound design is generally good.

Preserve sounds that already work well.

Continue reducing the previously identified overly loud white-noise-like ambience.

Investigate overlapping loops, wind, water, filtration sounds, and unnecessary simultaneous audio sources.

Do not remove successful ambient sound unnecessarily.

## 40. Calm Background Music

Introduce unobtrusive background music.

Appropriate styles include:

- Soft jazz.
- Acoustic instrumentals.
- Peaceful piano.
- Gentle orchestral music.
- Nature-inspired ambience.

Use original, public-domain, or appropriately licensed music.

Background music should smoothly fade when the player approaches an exhibit with active livestream audio, dialogue, animal presentations, or live musical performances.

The music should gradually return when leaving.

Avoid abrupt cuts.

Maintain separate volume controls for music, ambience, livestock and wildlife sounds, dialogue, livestreams, weather, and interface effects.

---

# PHASE VII — TUTORIAL, NPC BEHAVIOR & SOCIAL SYSTEMS

## 41. Natural In-World Tutorial

Introduce tutorials delivered naturally by sanctuary employees. The later owner-approved clarification requires first-time visitors to complete a brief Welcome Center orientation before wider park access; advanced and repeat lessons remain optional.

Do not rely on a lengthy introductory text screen.

Different employees should explain different mechanics.

### Entrance Employee

Explains admission, navigation, maps, and the daily schedule.

### Wildlife Photographer

Introduces the camera, photography challenges, and submission booths.

### Zookeeper

Explains animal interactions, feeding, and optional quests.

### Souvenir Employee

Introduces pressed pennies and merchandise.

### Researcher

Explains the field journal and wildlife discoveries.

### Observatory Employee

Explains the telescope and astronomical viewing.

Players should be able to ask questions, decline optional explanations, or revisit information later. Required first-visit essentials must have accessible equivalent completion.

Tutorial NPCs should have personalities and natural dialogue.

### Owner-approved Welcome Center and ongoing tutorials

[VISITOR_WELCOME_AND_TUTORIALS.md](VISITOR_WELCOME_AND_TUTORIALS.md) extends this requirement with WC-01–06 and 20 proposed lessons. Build a physical entrance Welcome Center near parking/admission/transport, mandatory brief check-in and essential orientation on first visit only, with optional additional demonstrations: actual practice photo booth, penny press, complimentary one-time souvenir, introductory quest, customization, navigation and smartphone. Retain original six teaching roles and provide distributed new-system guidance, skip/revisit via staff and phone Help, personal persistent lesson state, normal NPC schedules, safe solo/co-op and no secret spoilers. Prototype shared lesson framework before full map redesign; build entrance center with arrival district; add context lessons with every expansion. Exact layout and sample lessons are proposals, no gameplay acceptance.

## 42. Staff Every Service Desk and Kiosk

All visitor-service counters should have an appropriate NPC employee.

This includes:

- Admission booths.
- Information desks.
- Shop counters.
- Photography submission booths.
- Adoption desks.
- Achievement booths.
- Other staffed-looking kiosks.

Employees should visibly operate their services.

They may perform ambient tasks or take breaks, but important services must remain reasonably accessible.

Intentionally self-service machines, such as vending machines and pressed penny machines, may operate independently.

## 43. NPC Attention Behavior

Non-quest-giving NPCs should not immediately stop what they are doing simply because the player approaches.

They should continue their activities until the player actually initiates conversation.

Examples:

- Gardeners continue watering plants.
- Keepers continue walking.
- Photographers continue taking photographs.
- Visitors continue examining animals.
- Employees continue restocking merchandise.

When the player deliberately speaks to them, they should stop appropriately and engage.

Afterward, resume their activity.

Quest givers should remain mobile.

Do not make them permanently stand still.

Ensure players can reliably initiate conversations without chasing NPCs.

## 44. Refine Branching Dialogue

The current dialogue system presents too many options simultaneously.

Preserve branching conversations, but limit most dialogue nodes to three or four meaningful responses.

For example:

- Ask a relevant question.
- Respond warmly.
- Respond humorously or dismissively.
- End the conversation.

New options should become available naturally in response to what the NPC says.

If an NPC mentions an unusual animal behavior, follow-up responses should address that behavior.

If an NPC mentions a secret attraction, allow the player to ask about that attraction.

If someone shares a personal story, subsequent responses should relate to their story.

Do not display every possible conversation topic at once.

## 45. Preserve Emotional Reactions

NPCs should visibly react to dialogue choices.

Examples:

- Kindness produces smiles.
- Humor produces laughter.
- Helpfulness produces gratitude.
- Rudeness produces annoyance.
- Dismissiveness produces disappointment.
- Apologies improve relationships.

Preserve individual personalities, facial expressions, body language, and persistent conversation history.

Positive interactions may occasionally produce:

- Gifts.
- Money.
- Discounts.
- Complimentary food.
- Souvenirs.
- Knowledge.
- Invitations.
- New discoveries.

Do not reward every friendly response.

Interactions should feel natural rather than transactional.

## 46. Do Not Advertise Quest Rewards in Dialogue

Ordinary NPC dialogue should not announce the exact reward before the player helps.

Avoid dialogue such as:

"I will give you $150 and a rare penny if you find this item."

Use believable requests.

Example:

"Excuse me! My daughter lost her stuffed penguin somewhere around here. Would you mind keeping an eye out for it?"

Once the player helps, the NPC may naturally offer a gift, money, collectible, or useful information.

Rewards should sometimes be pleasantly surprising.

Explicitly paid commissions may communicate compensation where appropriate.

Preserve the underlying reward system.

## 47. Escort and Follow Quests

When an NPC is leading the player somewhere, ordinary conversations with that NPC should be temporarily unavailable.

Do not allow unrelated dialogue to interrupt the escort.

Provide relevant contextual options where appropriate:

- Wait.
- Continue.
- Repeat directions.
- Cancel escort.
- Ask an escort-related question.

NPCs should walk at a reasonable pace, wait if the player falls behind, navigate obstacles, and resume normal dialogue upon arrival.

## 48. Quest Distribution

Quest givers must be distributed throughout the entire sanctuary.

Include:

- Entrance.
- Woodland.
- Savanna.
- Rainforest.
- Aquarium.
- Museums.
- Lakeside attractions.
- Shops.
- Cafés.
- Gardens.
- Hidden rooms.
- Observatory.
- Nighttime areas.

Do not concentrate all quests near the entrance.

Include traditional marked quests, hidden quests, conversational quests, collecting challenges, photography missions, and spontaneous encounters.

Preserve multiple simultaneous quests.

Players must be able to accept, progress, and complete quests in any order.

A single relevant action may contribute toward multiple active objectives.

## 49. Subtle NPC Indicators

Preserve or improve the non-obnoxious conversation indicator system.

Suggested indicators:

- Small outlined speech bubble: not yet spoken to.
- Small muted checkmark: previously spoken to.
- Small dot: meaningful new dialogue available.

Quest indicators should take precedence where appropriate.

Avoid excessive overlapping icons.

Only show conversation indicators nearby or when targeting an NPC, depending on settings.

Track stable NPC identities.

Previously encountered characters should be able to develop new conversations as the day progresses.

Allow players to independently disable conversation indicators.

## 50. Organic Discoveries

Preserve dialogue-triggered discoveries.

Example:

A guest mentions a penguin selfie booth the player apparently missed.

After the conversation, the booth becomes accessible.

The player returns and actually uses it.

New experiences may:

- Already exist but remain undiscovered.
- Unlock through dialogue.
- Become accessible through an opened door.
- Appear as believable temporary attractions.
- Be introduced through an off-screen world-state change.

Do not visibly spawn major objects out of thin air.

Not every secret should require speaking to an NPC.

Independent exploration must remain equally important.

Never mention attractions, characters, or experiences that do not actually exist.

---

# PHASE VIII — TIME, PRESENTATIONS & LIVE ENTERTAINMENT

## 51. Improve Progression-Based Time

Preserve the established morning-to-night journey.

Time should advance primarily as the player progresses through the sanctuary.

Backtracking must never reverse time.

Walking in circles or repeatedly crossing milestones must not repeatedly advance the day.

However, the current time sometimes advances several minutes in a fraction of a second.

Correct the presentation.

Use:

- Gradual interpolation.
- Smoothed progression targets.
- Sensible maximum visible clock advancement.
- Gentle environmental lighting transitions.
- Coherent arrival times.

Consider displaying broad time periods prominently:

- Morning.
- Late Morning.
- Midday.
- Afternoon.
- Golden Hour.
- Sunset.
- Evening.
- Night.

Exact time may remain available through a watch, schedule, or optional setting.

Do not make players watch the clock rapidly jump forward.

Do not make them wait through an entire real-time day.

## 52. Scheduled Attractions Must Actually Occur

The owner is not currently seeing the requested timed attractions or live music.

Investigate whether these systems genuinely exist.

Implement all outstanding scheduled attractions.

Examples:

- Penguin feeding.
- Elephant keeper talk.
- Giraffe feeding.
- Aquarium diver presentation.
- Reptile presentation.
- Bird presentation.
- Ambassador animal encounter.
- Butterfly release.
- Live jazz.
- Fountain show.
- Nocturnal house opening.
- Observatory activities.
- Fireworks.

These must be actual animated, audible, interactive events.

Do not simply list them on a schedule.

## 53. Realistic Event Signage

Remove language stating that presentations begin when the visitor arrives.

Use realistic event signage.

Examples:

- Penguin Feeding — 4:30 PM
- Meet the Keepers — 11:00 AM
- Evening Jazz — 7:00 PM

Internally coordinate event timing with progression so players naturally arrive shortly before the event.

Do not expose the underlying arrival-trigger mechanism through immersion-breaking signage.

Allow recurring presentations or replay opportunities where appropriate.

## 54. Keeper-Led Animal Presentations

Introduce substantial educational presentations.

A keeper should:

- Bring or introduce an actual visible animal.
- Discuss its habitat.
- Explain its diet.
- Discuss notable behaviors.
- Explain physical adaptations.
- Discuss conservation where appropriate.
- Demonstrate an appropriate activity.
- Answer optional questions.

Provide opportunities for wildlife photography and suitable supervised interactions.

The presentation should feel like something visitors would encounter at a real sanctuary.

## 55. Armadillo and Ambassador Animal Encounters

Create an ambassador animal presentation featuring an armadillo or another appropriate species.

The keeper should visibly bring the animal.

The animal must actually be present and animated.

Provide an educational discussion.

Where appropriate within the fictional sanctuary, allow a supervised gentle petting interaction.

Preserve existing ambassador animal encounters.

Keepers should already visibly hold the animal before offering interaction.

If a player is temporarily allowed to hold an animal, the keeper should prevent them from wandering too far and request its return.

## 56. Falconry Demonstration

Introduce an educational bird-of-prey presentation.

Example:

A trained falcon takes flight, retrieves a designated ring or lure from an elevated perch or roof, and returns to its keeper.

Include:

- Animated keeper.
- Recognizable bird.
- Takeoff.
- Flight animation.
- Appropriate flight path.
- Interaction with the designated object.
- Return to the keeper.
- Educational narration.
- Photography opportunities.

Do not simply move a static bird model through the air.

## 57. Live Music

Introduce actual performances throughout the sanctuary.

Include:

- Animated musicians.
- Appropriate instruments.
- Audible music.
- Seating.
- Performance spaces.
- Visitors gathering.
- Appropriate lighting.

Include occasional roaming musicians.

Provide suitable jazz, acoustic, and other relaxing music.

Performance audio should fade naturally with distance.

Do not advertise nonexistent performances.

---

# PHASE IX — NIGHTTIME OBSERVATORY

## 58. Preserve the Existing Observatory

The observatory is one of the most important attractions.

Preserve:

- Existing architecture.
- Existing screens.
- All working real-world livestreams.
- Telescope functionality.
- Educational displays.
- Astronomy discoveries.
- Relevant quests.
- Downloadable star charts.
- Existing collectibles.

Do not replace the observatory with a generic simulated planetarium.

It should remain a major nighttime attraction.

## 59. Simplify Telescope Controls

The telescope controls are currently unnecessarily complicated.

The primary operation should consist of only two physical buttons:

**Previous View**

**Next View**

Each button must directly cycle through astronomical viewing targets.

Do not open a redundant menu.

Provide corresponding keyboard bindings when the player is operating the telescope.

## 60. Correct Control Placement

The existing controls are backward, and a large sign obstructs the player's view of the screen.

Correct the entire control station layout.

The player should be able to:

- Approach naturally.
- Read the controls.
- Operate the controls.
- See the telescope.
- See the connected screen.
- Observe the stream change.

Buttons must face the player.

Relocate obstructing signs.

## 61. Physical Telescope Movement

The observatory dome remains stationary.

The giant telescope itself must physically rotate and tilt.

Pressing Previous View or Next View should:

- Change the telescope's physical orientation.
- Produce visible mechanical movement.
- Play appropriate motor sounds.
- Transition the connected screen toward the selected viewing target.

The movement of the telescope should determine the viewing target and associated screen feed.

Do not merely change the screen while the telescope remains static.

## 62. Telescope Screen Transitions

While the telescope is rotating, the linked screen should display static.

Where practical, show a moving astronomical background behind a partially opaque static layer.

This should simulate the instrument moving through the sky.

When the telescope finishes aligning, display the selected real-world astronomical stream.

Preserve all existing working astronomical streams.

Do not falsely imply that the player is remotely controlling an actual real-world telescope.

## 63. Unavailable Astronomical Streams

Unlike unavailable wildlife streams, unavailable astronomical streams should fall back to attractive space imagery.

Examples:

- The Moon.
- Saturn.
- Jupiter.
- Nebulae.
- Galaxies.
- Star clusters.
- General astronomical scenery.

Use appropriately licensed imagery.

Prefer imagery corresponding to the selected target.

Generic space imagery is acceptable where a more specific fallback is unavailable.

Do not display an intrusive Out of Order sign over the observatory screen.

Do not replace streams with static images when the streams are working.

## 64. Nighttime Observatory Experience

Integrate the observatory into the nighttime portion of the visit.

Preserve or introduce:

- Dim red lighting.
- Astronomical charts.
- Staff astronomers.
- Equipment.
- Celestial discoveries.
- Astronomy quests.
- Star charts.
- Photography.
- Observatory souvenirs.
- Astronomy pressed pennies.
- Occasional shooting stars and special simulated astronomical encounters.

Players should be able to remain at the observatory without being forced to leave for fireworks.

Keep the sanctuary accessible at night after the finale.

Every new astronomical exhibit must introduce an additional relevant livestream.

---

# PHASE X — PHOTOGRAPHY, COLLECTING & ACHIEVEMENTS

## 65. Preserve Wildlife Photography

Retain and verify existing functionality:

- Default camera.
- Actual gameplay photographs.
- Viewfinder.
- Zoom.
- Shutter animation.
- Shutter sounds.
- Persistent gallery.
- Wildlife recognition.
- Individual animal recognition.
- Enclosure recognition.
- Behavior recognition.
- Photography challenges.
- Photograph downloading.

Recognition should correspond to actual visible subjects.

Do not award discoveries for animals hidden behind walls or outside the frame.

## 66. Photography Submission Booths

Preserve photography submission booths throughout the park.

Ensure they are staffed.

Players should be able to submit newly captured wildlife photographs and receive appropriate rewards for:

- Previously undocumented species.
- Previously undocumented enclosures.
- Individual animals.
- Rare behaviors.
- Photography challenges.
- Significant collection achievements.

Prevent duplicate discovery payouts across different booths.

Submitted photographs should remain in the player's gallery.

Photography should remain a reliable alternative to quest-based income.

## 67. Preserve the Physical Wildlife Journal

The field journal should retain:

- Species names.
- Scientific names.
- Habitats.
- Diets.
- Geographic ranges.
- Conservation information.
- Interesting facts.
- Player photographs.
- Discovered behaviors.
- Completion progress.
- Astronomy records where appropriate.

Correct visual clipping and preserve readable physical pages.

## 68. Pressed Penny Collecting

Preserve the existing pressed penny machines and collection.

Continue expanding machines throughout the sanctuary.

Each should feature:

- Physical machine.
- Appropriate signage.
- Unique designs.
- Coin insertion.
- Mechanical operation.
- Sound.
- Finished elongated penny.
- Collection integration.

Keep ordinary pennies inexpensive.

Preserve rare, secret, seasonal, and regional designs.

Ensure the collector's album contains actual collected designs, empty slots, completion information, machine locations, and downloadable collection pages.

## 69. Achievement Booth

Introduce a staffed achievement booth.

Players should be able to receive rewards for completing achievements.

Achievement categories may include:

### Wildlife

- Photograph ten species.
- Complete an entire habitat collection.
- Discover a rare behavior.
- Document a baby animal.

### Exploration

- Discover every major region.
- Find a hidden room.
- Discover scenic overlooks.
- Visit the observatory.

### Collecting

- Collect ten pressed pennies.
- Complete a regional collection.
- Discover a secret machine.

### Social

- Help ten visitors.
- Complete keeper assignments.
- Discover a secret through conversation.
- Complete multiple simultaneous quests.

### Recreation

- Ride the Ferris wheel.
- Ride the train.
- Rent a swan boat.
- Win a carnival game.
- Attend presentations.

### Special Achievements

- Discover the monitoring room.
- Witness a rare encounter.
- Find an unusual hidden item.
- Attend fireworks.
- Complete the morning-to-night journey.

The booth should have an actual NPC employee.

Allow players to claim several accumulated achievement rewards together.

Rewards may include:

- Money.
- Certificates.
- Clothing.
- Accessories.
- Exclusive souvenirs.
- Rare pennies.
- Collectibles.

Track claimed and unclaimed achievements.

Prevent duplicate claims.

---

# PHASE XI — OUTSTANDING ATTRACTIONS & EDUCATIONAL EXPERIENCES

## 70. Continue From Existing Willow Lake Development

Preserve the recently implemented:

- Willow Lake.
- Boardwalk.
- Island.
- Boat dock.
- Three rentable swan boats.
- Lakeside café.
- Existing boat rental functionality.
- Food and drink models.
- Seating.

Do not rebuild these systems unnecessarily.

Verify and improve outstanding details such as:

- Physical walk-on boarding.
- Pedaling animations.
- Third-person ride compatibility.
- Boat collisions.
- Docking.
- Café interior quality.
- Multiplayer compatibility.

Continue from the next outstanding attractions.

## 71. Complete Outstanding Date-Night Attractions

Review the original master document and finish anything missing or incomplete.

Preserve working implementations.

Outstanding or unverified attractions may include:

- Ferris wheel.
- Underwater observation tunnel.
- Butterfly conservatory.
- Moonlight garden.
- Koi feeding.
- Park train.
- Trams.
- Ring toss.
- Claw machines.
- Basketball games.
- Carnival games.
- Paint-your-own pottery.
- Traditional photo booths.
- Penguin selfie booth.
- Flower shop.
- Customizable bouquets.
- Wishing fountain.
- Personalized admission tickets.
- Hidden personal letters.
- Jukeboxes.
- Hanukkah celebration.
- Fountain shows.
- Fireworks.
- Additional scenic seating.
- Restaurants and dining.

Every attraction must genuinely function.

Rides must physically operate.

Games must actually be playable.

Food and drinks must be consumable.

Purchases must be usable.

## 72. Wildlife Documentary Cinema

Introduce a functioning movie theatre.

The cinema should show continuously available animal documentaries.

Prioritize authorized 24/7 wildlife documentary broadcasts.

Where appropriate broadcasts are unavailable, use a continuous playlist of appropriately permitted documentary footage.

Include:

- Theatre entrance.
- Marquee.
- Now Showing display.
- Staff.
- Ticket counter where appropriate.
- Concession stand.
- Seating.
- Large screen.
- Darkened room.
- Appropriate lighting.
- Spatial audio.

Players must actually be able to enter, sit, and watch.

In multiplayer, both players should be able to attend the same documentary together.

Do not merely create a decorative cinema or poster.

## 73. Expand Museum Information

Museum exhibits consisting mainly of written text should contain approximately one or two substantive paragraphs.

Provide interesting information, such as:

- Historical context.
- Scientific explanations.
- Important discoveries.
- Animal adaptations.
- Ecological relationships.
- Geological history.
- Conservation information.
- Cultural significance.
- Unusual facts.

Use engaging museum-label writing.

Avoid redundant technical clarifications.

Support information with relevant artwork, photographs, diagrams, physical models, or artifacts where practical.

## 74. Continue Creative Exhibit Expansion

Reconcile the original 60 unconventional exhibit concepts against the current implementation.

Continue implementing outstanding ideas.

Examples:

- Hillside wildlife viewfinder overlooking a stream.
- Beaver lodge observation window.
- Meerkat observation bubble.
- Otter underwater tunnel.
- Bat cavern.
- Treehouse aviary.
- Rainforest canopy bridge.
- Hidden frog pond.
- Insect hotel.
- Ant colony wall.
- Bee observation hive.
- Butterfly nursery.
- Jellyfish meditation room.
- Octopus enrichment exhibit.
- Seahorse alcove.
- Aquarium floor window.
- Shark ceiling tank.
- Restaurant habitat windows.
- Veterinary nursery observation.
- Waterfall observation cave.
- Hidden birdwatching blind.
- Rooftop habitat.
- Duck island.
- Moonlight moth garden.
- Turtle basking bridge.
- Submersible simulator.
- Animal overpass.
- Coral nursery.
- Thermal wildlife observation.
- Eagle overlook.

Every new animal or astronomical exhibit must include an additional relevant real-world livestream.

Do not prioritize sheer exhibit count over visual quality and functionality.

---

# PHASE XII — LIVING WORLD, RANDOM ENCOUNTERS & SECRETS

## 75. Reconcile Original Encounter Libraries

The original master design contains:

- 245 ambient and random encounter concepts.
- 75 dialogue-triggered encounter concepts.
- 60 unconventional exhibit concepts.

Review these libraries individually.

Identify what is:

- Fully implemented.
- Partially implemented.
- Mentioned only in dialogue.
- Missing.

Do not treat a dialogue reference as implementation of an actual encounter.

Continue implementing outstanding encounters in meaningful batches.

Preserve existing secrets and Easter eggs.

## 76. Living Employee Routines

Employees should exist independently of the player.

Keepers should occasionally:

- Drive Jeeps.
- Walk between habitats.
- Carry supplies.
- Feed animals.
- Prepare presentations.
- Speak with coworkers.
- Clean exhibits.
- Hold ambassador animals.
- Perform maintenance.
- Take breaks.

Other employees should water plants, restock merchandise, prepare food, clean facilities, and perform other appropriate tasks.

Do not make every employee exist solely to provide quests.

## 77. Aquarium Diver Encounters

Aquarium divers should occasionally:

- Enter appropriate tanks.
- Swim naturally.
- Feed fish.
- Clean viewing windows.
- Carry equipment.
- Wave to visitors.
- Exit tanks.

Do not leave divers permanently floating in the water.

These should feel like actual random or scheduled staff activities.

Introduce appropriate photography challenges, quests, and dialogue.

## 78. Hidden Driveable Jeep

Introduce a hidden, genuinely driveable keeper Jeep.

Place it somewhere believable but easily overlooked.

Include:

- Physical vehicle.
- Enter and exit.
- Steering.
- Acceleration.
- Braking.
- Engine sounds.
- Vehicle collisions.
- Visible wheel movement.
- Appropriate camera controls.

The player should be able to discover it and briefly drive it as a playful Easter egg.

After a reasonable period, a keeper should notice and intervene.

Example dialogue:

"Well, that's where my Jeep went! I was beginning to think the monkeys had taken it again."

The keeper should stop the player and reclaim the Jeep.

Keep this encounter humorous.

Do not allow vehicle movement to damage habitats, trap the player, or break progression.

In multiplayer, allow another player to ride as a passenger where practical.

## 79. Secret Monitoring Room

Preserve or complete the previously requested secret monitoring room.

An inconspicuous fictional Do Not Enter door should be slightly ajar.

Inside, players discover:

- A wall of camera monitors.
- Simulated sanctuary security feeds.
- Authorized public wildlife cameras.
- Public scenic webcams.
- Public city webcams.
- Nature cameras.
- Astronomy streams.
- Monitoring equipment.
- Employee notes.
- Hidden interactions.

Only use intentionally public, authorized streams.

Do not access private surveillance systems.

The room should feel like an exciting accidental discovery.

## 80. Functional Gag Items

Introduce unusual items that actually do something.

Examples:

- Squeaky rubber duck.
- Whoopee cushion.
- Collectible kazoo.
- Novelty animal-call machine.
- Oversized hat.
- Toy telescope.
- Music box.
- Fortune dispenser.
- Hidden radio.
- Mechanical bird.
- Miniature train controller.
- Funny camera filter.
- Fake employee award.
- Tiny flashlight.
- Magnifying glass revealing hidden details.

Some items should lead to amusing NPC reactions.

Others should provide hidden rewards, discoveries, or purely entertaining interactions.

Do not add inert novelty inventory entries.

## 81. Continue Cute and Funny Encounters

Implement outstanding encounters from the original libraries.

Examples:

- Baby elephant imitates its mother.
- Otters float together.
- Penguin investigates its reflection.
- Ducklings cross a pedestrian path.
- Butterfly lands on the player's hand.
- Peacock displays its feathers.
- Octopus solves a food puzzle.
- Child insists a flamingo is a dinosaur.
- Elderly couple recreates their first-date photograph.
- Visitor loses their map.
- Collector searches for a rare penny.
- Photographer waits for an animal to yawn.
- Keeper misplaces a clipboard.
- Gardener gives plants individual names.
- Capybara becomes the unofficial zoo mayor.
- A mysterious rubber duck appears around the park.
- Train conductor tells terrible animal puns.
- Florist gives away a complimentary flower.
- Café employee offers a pastry.
- Surprise jazz performance.
- Fireflies appear after sunset.
- Rainbow follows rainfall.
- Shooting star crosses the night sky.

Provide meaningful interaction when warranted.

Some encounters should simply be enjoyable to observe.

Others should produce dialogue, photographs, rewards, knowledge, quests, or discoveries.

## 82. Continue Secret Locations

Preserve and expand:

- Hidden jazz lounge.
- Retired train carriage.
- Zoo archives.
- Tiny museum.
- Abandoned gift shop.
- Rare pressed penny machine.
- Photography darkroom.
- Rooftop garden.
- Waterfall cave.
- Secret observatory platform.
- Penny collector's club.
- Lost-and-found room.
- Hidden greenhouse.
- Employee break room.
- Secret picnic area.
- Penguin selfie booth.
- Hidden scenic viewpoints.

Not every secret should require a quest.

Some should be independently discoverable.

Use believable environmental clues.

## 83. Encounter Technical Requirements

Every substantial random encounter should support appropriate:

- Stable identifier.
- Location.
- Probability.
- Time-of-day requirements.
- Prerequisites.
- Cooldowns.
- NPC participants.
- Animations.
- Dialogue.
- Interactions.
- Rewards.
- Persistent discovery records.

Avoid constant repetition.

Do not overwhelm the player with simultaneous encounters.

Rare experiences should genuinely feel special.

---

# PHASE XIII — COMPLETE AUTHENTIC PDF & SOUVENIR REDESIGN

## 84. Fundamental Downloadable Document Overhaul

The existing downloadable documents look too much like PowerPoint slides.

Redesign every document to resemble an authentic physical artifact.

Preserve all existing downloadable document types.

Use appropriate:

- Dimensions.
- Typography.
- Margins.
- Print design.
- Paper appearance.
- Composition.
- Branding.
- Illustrations.
- Document-specific information.

Do not simply place text in generic decorative boxes.

## 85. Admission Tickets

Create authentic tickets featuring:

- Ticket numbers.
- Admission date.
- Visitor names.
- Perforation marks.
- Sanctuary branding.
- Appropriate dimensions.
- Decorative borders.
- Fictional barcodes.

Offer attractive vintage, traditional, evening, and special-event designs.

## 86. Adoption Certificates

Create authentic animal adoption certificates containing:

- Animal name.
- Species.
- Actual animal photograph.
- Adoption date.
- Recipient.
- Sanctuary seal.
- Signature lines.
- Decorative illustrations.
- Conservation message.

## 87. Wildlife Field Journals

Design downloadable naturalist-style journals.

Include:

- Cream paper.
- Field notes.
- Actual player photographs.
- Scientific names.
- Observation dates.
- Habitat information.
- Geographic maps.
- Illustrations.
- Handwritten-style annotations.

## 88. Astronomy Documents

Redesign:

- Star charts.
- Observation records.
- Astronomical logs.
- Constellation guides.
- Celestial discovery certificates.
- Observatory membership cards.

These should resemble real educational astronomy documents.

## 89. Pressed Penny Albums

Create realistic collector booklets featuring:

- Actual elongated copper penny artwork.
- Numbered collector slots.
- Location information.
- Collection dates.
- Special edition markings.
- Regional collections.

## 90. Postcards

Create realistic two-sided postcards.

The front should feature an illustration or actual photograph.

The back should contain:

- Message area.
- Address lines.
- Decorative fictional postage stamp.
- Postal cancellation.
- Sanctuary branding.

Allow players to create postcards using photographs they personally captured.

## 91. Other Downloadable Documents

Apply the same authentic standards to:

- Restaurant receipts.
- Menus.
- Attraction tickets.
- Membership cards.
- Maps.
- Event programs.
- Museum guides.
- Botanical guides.
- Photography awards.
- Achievement certificates.
- Personal letters.
- Carnival prize certificates.
- Pottery artwork.
- Seasonal greeting cards.
- Park passports.
- Stickers.
- Existing souvenir documents.

Every download must generate an actual usable file.

## 92. Date Scrapbook

Create or redesign the downloadable scrapbook.

It should resemble a lovingly assembled physical vacation scrapbook.

Include:

- Textured paper.
- Polaroid-style photographs.
- Handwritten captions.
- Decorative tape.
- Pressed flowers.
- Ticket stubs.
- Receipts.
- Postcards.
- Penny illustrations.
- Adoption certificates.
- Personal letters.
- Naturally varied compositions.

Use actual visit data and actual player photographs.

Allow players to choose photographs, add captions, write memories, select layouts, customize the cover, and exclude private content.

In multiplayer, allow creation of both individual and shared date scrapbooks.

The scrapbook should feel like a meaningful keepsake, not a presentation or collection of statistics.

---

# PHASE XIV — COMPLETE TWO-PLAYER COOPERATIVE MULTIPLAYER OVERHAUL

## 93. Multiplayer Is Now an Authorized Development Priority

The previous master document reserved multiplayer for a future expansion.

That restriction is now superseded.

Implement genuine online two-player cooperative gameplay.

The objective is to allow two people using separate devices to visit Ratlaw Animal Sanctuary together and enjoy its existing mechanics simultaneously.

Do not merely implement a second decorative avatar.

Do not simulate multiplayer using an NPC companion.

The second character must be controlled by another actual player.

Preserve fully functional single-player gameplay.

## 94. Free Multiplayer Infrastructure

Prioritize free infrastructure suitable for a small private two-player game.

Use an appropriate architecture compatible with the existing game.

Possible approaches include:

- Free static hosting.
- Free-tier real-time networking services.
- WebSocket infrastructure.
- Firebase.
- Supabase.
- Other appropriate free multiplayer infrastructure.

Verify current free-tier limits and technical requirements before selecting infrastructure.

Do not introduce paid services or recurring charges without approval.

If account creation, credentials, hosting configuration, or deployment access is required, clearly identify the necessary owner actions.

Never embed privileged server credentials into publicly distributed client code.

Do not claim that multiplayer works until it has been tested using two actual clients.

## 95. Private Multiplayer Rooms

Allow one player to create a private sanctuary visit.

Provide:

- Room code.
- Invitation link.
- Private joining.
- Player names.
- Independent character customization.
- Connection status.
- Reconnection support.
- Appropriate room persistence.

Do not require public matchmaking.

The intended experience is primarily a private two-person visit.

Prevent unrelated players from entering private rooms.

## 96. Independent Players

Each player must have their own:

- Character.
- Appearance.
- Clothing.
- Accessories.
- Camera.
- Camera perspective.
- Inventory.
- Money.
- Wildlife journal.
- Photographs.
- Pressed penny album.
- Quests.
- Achievements.
- Settings.
- Collectibles.
- Personal progress.

Both players should independently control their movement and interactions.

They should be able to explore separately or remain together.

Neither player should be forced to mirror the other player's camera or movement.

## 97. Shared World Synchronization

Synchronize important shared world state.

Include:

- Player positions.
- Player rotations.
- Movement.
- Animations.
- Held items.
- Equipped cosmetics.
- Animal behavior.
- NPC movement.
- Weather.
- Time of day.
- Scheduled events.
- Opened doors.
- Activated attractions.
- Discovered world-state changes.
- Vehicle positions.
- Ride positions.
- Telescope orientation.
- Selected telescope view.
- Relevant encounter state.

Use interpolation and efficient networking.

Avoid visibly teleporting characters during ordinary movement.

Prevent duplicated or contradictory world states.

Both players should see a coherent shared sanctuary.

For embedded livestreams, synchronize the selected feed and viewing state where practical. Do not promise perfectly synchronized playback when third-party providers independently control their streaming latency.

## 98. Shared Arrival Experience

Allow both players to experience the opening arrival sequence together.

Where appropriate:

- Both arrive in the parking lot.
- Both appear near the same vehicle or arrival area.
- Both enter the sanctuary.
- Both receive maps and cameras.
- Both can purchase admission.

Allow one player to buy admission tickets for both.

Do not force the second player to repeat an entire unrelated introduction.

## 99. Player-to-Player Interactions

When looking at or approaching the other player, provide appropriate contextual interactions.

Possible actions:

- Wave.
- Greet.
- Hug.
- Hold hands.
- High-five.
- Dance.
- Sit together.
- Pose together.
- Offer a gift.
- Show a photograph.
- Invite to an attraction.
- Invite to a shared activity.

Interactions involving coordinated animations should require appropriate participation or acceptance from both players.

Do not force one player's character into an unwanted animation.

Allow either player to end a shared interaction.

## 100. Mandatory Player-to-Player Gifting System

Gifting must be a central feature of multiplayer.

Players should be able to purchase items specifically for one another.

When purchasing merchandise, provide appropriate options such as:

- Buy for Myself.
- Buy as Gift.

Allow players to:

- Purchase flowers for their partner.
- Purchase stuffed animals for their partner.
- Purchase jewelry.
- Purchase clothing.
- Purchase hats and accessories.
- Purchase postcards.
- Purchase souvenirs.
- Purchase snacks.
- Purchase drinks.
- Purchase meals.
- Purchase ride tickets.
- Purchase adoption certificates.
- Purchase photography equipment.
- Purchase special collectibles.

Items purchased as gifts may be delivered immediately or retained as wrapped gifts until the player chooses to present them.

The gifting experience should feel physical and meaningful.

For example:

- A player purchases a bouquet.
- The bouquet appears in their hand.
- They approach the other player.
- A Give Gift interaction becomes available.
- The recipient receives an appropriate prompt.
- The giver presents the bouquet.
- The recipient accepts.
- The item transfers into the recipient's inventory.
- The recipient can visibly hold the bouquet.

Include appropriate gifting animations.

Allow optional personalized messages and gift wrapping.

The recipient must actually receive ownership of the item.

Do not merely display a notification pretending a transfer occurred.

Prevent duplicate items, repeated transfer exploits, and lost purchases.

## 101. Inventory Item Exchanges

In addition to purchasing new gifts, allow players to offer suitable items already in their inventories.

Examples:

- Duplicate pressed pennies.
- Extra souvenirs.
- Clothing.
- Accessories.
- Stuffed animals.
- Food.
- Drinks.
- Collectible postcards.
- Photography equipment.

Provide an appropriate acceptance interface.

Clearly show the item being offered.

If the recipient declines, preserve the giver's item.

Ensure transfers are reliable and atomic.

An item should not simultaneously remain in both inventories unless the interaction intentionally creates a shareable copy, such as sharing a photograph.

Do not permit accidental gifting of essential permanent tools or quest items where doing so would break progression.

The free default camera, map, and essential journal should remain available to both players.

## 102. Shared Shopping and Dining

Players should be able to browse stores together.

Allow one player to:

- Purchase a meal for both.
- Buy the other player coffee.
- Buy matching clothing.
- Purchase matching souvenirs.
- Buy a bouquet.
- Purchase both ride tickets.
- Pay for a shared recreational activity.

Each player should visibly hold and consume their own food or drinks.

Allow both to sit at the same café table.

Provide appropriate two-person seating arrangements.

Do not make purchasing gifts unnecessarily complicated.

## 103. Shared Rides

Allow both players to experience attractions together.

Examples:

- Ferris wheel.
- Swan boats.
- Zoo train.
- Trams.
- Appropriate simulated rides.
- Keeper Jeep.

### Ferris Wheel

Both players can board the same gondola and enjoy synchronized movement.

### Swan Boats

One player may steer while the other rides as a passenger.

Allow switching roles where practical.

### Zoo Train

Both can board and sit in the same carriage.

### Jeep

One player drives while the other occupies an available passenger seat.

Ensure both players can safely board and exit.

Preserve independent camera movement during rides.

Do not leave one player's avatar behind while the ride moves.

## 104. Shared Photography

Players should be able to photograph one another.

Allow:

- Photos of the other player.
- Self-portraits.
- Couples' photographs.
- Scenic photographs together.
- Photographs while seated.
- Ride photographs.
- Wildlife photographs containing the other player.
- Shared souvenir booth photographs.

The other player's actual character model, clothing, accessories, and pose should appear in the photograph.

Allow players to share photographic copies with one another.

Sharing photographs should not delete the original.

Preserve individual ownership of photography submissions and discovery rewards.

## 105. Two-Player Photo Booths

Traditional souvenir photo booths should support both players.

Include:

- Shared poses.
- Selectable frames.
- Backgrounds.
- Romantic themes.
- Humorous themes.
- Penguin selfie booth.
- Seasonal frames.
- Optional captions.
- Both visitor names.

Generate actual downloadable images.

Allow each player to receive a copy.

## 106. Cooperative Quests

Preserve individual quests.

Introduce optional cooperative quests.

Allow players to:

- Accept a quest together.
- Share relevant discoveries.
- Search for objects together.
- Participate in scavenger hunts.
- Help guests together.
- Complete wildlife challenges.
- Attend keeper presentations.
- Assist with collecting objectives.

Define whether each quest is personal, shared, or cooperative.

Do not accidentally complete every personal quest simply because the other player performs an unrelated action.

Shared quests should correctly recognize contributions from either participant.

Provide appropriate rewards to both participating players.

Prevent duplicated rewards through repeated room changes or reconnecting.

## 107. Shared Discoveries and Random Encounters

Both players should experience relevant shared world encounters.

Examples:

- An aquarium diver enters a tank.
- A keeper drives past.
- An animal exhibits rare behavior.
- A secret room opens.
- A temporary souvenir stall appears.
- A musician begins performing.
- A meteor crosses the sky.
- A presentation begins.
- A hidden photo booth becomes available.

Synchronize the underlying world-state changes.

Personal dialogue, gifts, knowledge, and NPC relationships may remain individual where appropriate.

Do not force both players to experience every private conversation.

Allow one player to discover something and tell the other about it naturally.

## 108. Multiplayer Dialogue

Both players should be able to interact with NPCs.

Where practical:

- One player may initiate conversation.
- The other may observe or join.
- Shared conversations may expose relevant responses.
- Private conversations may remain local.
- Cooperative quest conversations should update shared objectives.

Prevent conflicting simultaneous dialogue states.

An NPC should not appear to speak contradictory lines to two players at the same time.

Maintain individual NPC relationships where appropriate.

## 109. Shared Morning-to-Night Progression

The progression-based clock must work in multiplayer.

Both players must experience the same overall time of day.

Do not allow one player to independently turn the shared world to nighttime while the other remains in the morning.

Coordinate major progression milestones intelligently.

Ordinary separation, photography, shopping, or side quests should not cause abrupt shared time jumps.

Consider requiring both players to reach major progression areas, or allowing an explicit shared readiness interaction at significant transitions.

Preserve the established principle that backtracking never reverses time.

The intended experience is spending a coherent day together.

## 110. Shared Scheduled Events

Both players should be able to attend:

- Keeper talks.
- Animal presentations.
- Feeding demonstrations.
- Aquarium diver events.
- Live music.
- Fountain shows.
- Observatory activities.
- Fireworks.

The event should occur in the shared world.

Avoid situations where one player's presence causes the other to miss an important presentation.

Give players opportunities to wait for their companion.

## 111. Shared Observatory Experience

Both players should be able to visit the observatory together.

Synchronize:

- Telescope orientation.
- Mechanical movement.
- Selected astronomical viewing target.
- Livestream selection.
- Static transition.
- Appropriate fallback imagery.

Either player may operate the physical Previous View and Next View controls.

Prevent conflicting rapid commands from breaking the telescope state.

Both players should see the instrument move and the screen change.

Allow both to participate in astronomical discoveries and take photographs.

Preserve genuine astronomical livestreams.

## 112. Multiplayer Communication

Provide a convenient communication mechanism.

At minimum, include:

- Optional private text chat.
- Emotes.
- Contextual invitations.
- Player-to-player interaction prompts.

Voice chat may be implemented if practical using free, appropriate infrastructure.

Do not make voice chat a prerequisite for multiplayer.

External voice communication should remain possible without interfering with the game.

## 113. Shared Souvenirs and Scrapbooks

Allow players to create memorable joint souvenirs.

Examples:

- Admission tickets containing both names.
- Shared photographs.
- Couples' postcards.
- Joint ride photographs.
- Matching souvenirs.
- Shared pottery creations where appropriate.
- Personalized letters.
- Gift receipts.
- Commemorative date tickets.
- Shared scrapbooks.

A joint scrapbook may include:

- Both names.
- Date.
- Shared photographs.
- Gifts exchanged.
- Attractions visited together.
- Animals discovered.
- Events attended.
- Pressed pennies.
- Personal messages.
- Fireworks photographs.
- Astronomy discoveries.

Allow both players to download their own copy.

Private wishes, letters, and photographs should only be included when the relevant player chooses to share them.

## 114. Multiplayer Save and Ownership Integrity

Preserve personal player data separately from shared world state.

Track:

- Individual inventory.
- Individual money.
- Personal quest progress.
- Shared quest progress.
- Item ownership.
- Gifts.
- Photographs.
- Achievements.
- Personal collections.
- Shared discoveries.
- Shared time.
- Room state.

Use reliable state management.

Prevent:

- Duplicate item transfers.
- Duplicate achievement claims.
- Duplicate quest rewards.
- Lost purchases.
- Lost gifts.
- Accidental deletion of another player's progress.
- Unauthorized access to private rooms.
- Conflicting shared world state.

If a player disconnects during an interaction, handle the interrupted transaction safely.

Do not trust unvalidated client claims for important ownership or currency changes.

## 115. Reconnection and Session Recovery

If either player disconnects:

- Preserve their progress.
- Preserve relevant room state.
- Allow reconnection.
- Restore appropriate player position.
- Restore owned items.
- Restore active quests.
- Restore shared progression.

Do not restart the entire date unnecessarily.

Provide understandable connection status messages.

Single-player gameplay must remain available even if multiplayer services are unavailable.

---

# PHASE XV — SAVE SYSTEM, PERFORMANCE & FINAL QUALITY ASSURANCE

## 116. Reset Progress

Add a clearly accessible Reset Progress option.

Require confirmation before permanently deleting progress.

Clearly identify the affected save.

In multiplayer, resetting one player's personal progress must not delete the other player's progress.

Do not unintentionally delete shared room data.

Where practical, provide save export and import.

## 117. Persistent Progress

Preserve:

- Money.
- Inventory.
- Cosmetics.
- Photographs.
- Submitted photograph records.
- Wildlife discoveries.
- Astronomy discoveries.
- Pressed pennies.
- Adoption records.
- Quests.
- Achievements.
- NPC relationships.
- Conversation history.
- Discovered secrets.
- Unlocked attractions.
- Personal letters.
- Scrapbook contents.
- Time progression.
- Settings.
- Gifts.
- Multiplayer room state where appropriate.

Maintain compatibility with previous saves where practical.

## 118. Performance Optimization

Continue optimizing the game.

Use appropriate:

- Optimized GLTF/GLB assets.
- Compressed textures.
- Shared materials.
- Frustum culling.
- Level-of-detail models.
- Distance-based animation updates.
- Efficient animation mixers.
- Asset caching.
- Region-based loading.
- Lazy-loaded livestreams.
- Optimized reflections.
- Reduced distant NPC simulation.
- Efficient multiplayer synchronization.
- Adjustable graphical settings.

Avoid playing dozens of livestreams simultaneously.

Avoid simulating every distant animal and NPC at maximum detail.

Maintain reasonable browser performance.

Use free, appropriately licensed resources.

## 119. Mandatory Actual Gameplay Testing

Do not rely exclusively on simulated functional tests.

Inspect the game through actual gameplay wherever possible.

Test:

- Opening cutscene.
- Parking lot.
- Admission.
- Tutorial.
- Navigation.
- Jumping.
- Interaction targeting.
- Object orientation.
- Glass habitats.
- Visible world boundaries.
- Every animal enclosure.
- Bat cavern.
- Species-to-stream consistency.
- Livestream playback.
- Livestream audio falloff.
- Background music ducking.
- Out of Order behavior.
- Museum displays.
- Third-person cameras.
- Reflections.
- Held items.
- Physical map.
- Journal clipping.
- Multiple simultaneous quests.
- Escort behavior.
- Branching dialogue.
- NPC expressions.
- Conversation indicators.
- Quest distribution.
- Photography.
- Photography rewards.
- Pressed penny machines.
- Achievement booth.
- Shops.
- Consumable items.
- Willow Lake.
- Swan boats.
- Existing café.
- Carnival games.
- Pottery.
- Photo booths.
- Documentary cinema.
- Timed presentations.
- Ambassador animal interactions.
- Falconry demonstration.
- Live music.
- Hidden Jeep.
- Random encounters.
- Secret rooms.
- Progression-based time.
- Nighttime observatory.
- Telescope controls.
- Telescope physical movement.
- Telescope-linked streams.
- Space imagery fallbacks.
- Fireworks.
- Authentic PDF downloads.
- Scrapbook.
- Save and reload.
- Progress reset.

Repair discovered problems rather than merely reporting them.

## 120. Mandatory Two-Client Multiplayer Testing

Test multiplayer using two actual clients.

Verify that both players can:

- Create and join a private room.
- See one another.
- Move independently.
- View synchronized character movement.
- Equip different clothing.
- Hold different items.
- Use different camera perspectives.
- Explore together.
- Explore separately.
- Watch the same exhibit stream.
- Attend presentations.
- Speak to NPCs.
- Accept individual quests.
- Complete cooperative quests.
- Purchase items.
- Purchase gifts.
- Accept and decline gifts.
- Exchange inventory items.
- See transferred items in the recipient's inventory.
- Hold received gifts.
- Prevent duplicate transfer rewards.
- Purchase admission for one another.
- Buy meals for one another.
- Sit together.
- Ride attractions together.
- Drive or ride together.
- Pose for photographs.
- Share photographs.
- Use a two-player photo booth.
- Observe the same random encounter.
- Experience synchronized time.
- Operate the same telescope.
- Attend fireworks together.
- Generate shared souvenirs.
- Download shared scrapbooks.
- Disconnect.
- Reconnect.
- Preserve personal and shared progress.

Do not claim the multiplayer overhaul is complete based solely on local simulations.

---

# 121. REVISED DEVELOPMENT PRIORITY ORDER

Continue from the actual latest working build.

## Priority 1 — Reconciliation and Preservation

- Audit original requirements.
- Verify current completion status.
- Preserve recoverable build.
- Inventory existing streams.
- Identify overlooked features.

## Priority 2 — Critical Playtest Corrections

- Controls.
- Mouse handling.
- Interaction detection.
- Jumping.
- HUD.
- Journal clipping.
- Physical map.
- Backward signs.
- Mirror placement.
- Bat cavern.
- Other animal and rendering problems.

## Priority 3 — Branding and Arrival

- Ratlaw Animal Sanctuary branding.
- Intro redesign.
- Arrival cutscene.
- Parking lot.
- Admission.
- Tutorial.

## Priority 4 — Complete Park Remapping

- Coherent geographic plan.
- Actual attraction relocation.
- Path networks.
- Object placement.
- Void concealment.
- Glass habitats.
- Accurate physical visitor map.

## Priority 5 — Multiplayer Foundation

- Free infrastructure.
- Private rooms.
- Independent players.
- Synchronized world state.
- Reliable inventory ownership.
- Shared progression.
- Single-player preservation.

Begin establishing multiplayer architecture early enough that subsequent features do not require unnecessary redevelopment.

## Priority 6 — Multiplayer Activities and Gifting

- Purchase gifts.
- Physical gift presentation.
- Inventory exchanges.
- Shared dining.
- Shared rides.
- Player interactions.
- Couples' photography.
- Cooperative quests.
- Shared events.

## Priority 7 — NPC and Dialogue Refinement

- Natural attention behavior.
- Three or four dialogue choices.
- Contextual follow-up dialogue.
- Emotional reactions.
- Escort corrections.
- Surprise rewards.
- Quest distribution.
- Staffed desks.
- Conversation indicators.

## Priority 8 — Audio, Time and Events

- Spatial livestream audio.
- Background music ducking.
- White-noise balancing.
- Smoothed progression clock.
- Actual timed presentations.
- Keeper demonstrations.
- Live music.

## Priority 9 — Observatory Corrections

- Preserve existing streams.
- Simplify controls.
- Correct control placement.
- Physically move telescope.
- Static transitions.
- Space-image fallbacks.
- Nighttime integration.
- Multiplayer synchronization.

## Priority 10 — Remaining Original Attractions

Continue beyond Willow Lake.

Complete outstanding:

- Carnival games.
- Pottery.
- Photo booths.
- Ferris wheel.
- Gardens.
- Flower shop.
- Other original date-night attractions.

Verify existing attractions rather than rebuilding them unnecessarily.

## Priority 11 — New Experiences

- Achievement booth.
- Wildlife cinema.
- Hidden Jeep.
- Expanded museum entries.
- Functional gag items.
- Additional exhibits and accompanying streams.

## Priority 12 — Living World and Secrets

- Outstanding encounter libraries.
- Employee routines.
- Aquarium divers.
- Random events.
- Secret rooms.
- Dialogue-triggered discoveries.
- Easter eggs.

## Priority 13 — Authentic Souvenirs

- Complete downloadable document redesign.
- Authentic tickets.
- Certificates.
- Postcards.
- Field journals.
- Collector albums.
- Individual and shared scrapbooks.

## Priority 14 — Comprehensive Polish

- Actual gameplay testing.
- Two-client multiplayer testing.
- Performance.
- Save compatibility.
- Regression testing.
- Environmental polish.
- Audio balancing.
- Final immersion improvements.

---

# 122. FINAL EXECUTION DIRECTIVE

Actively implement these improvements directly into the existing game.

Do not merely describe what could be done.

Do not create mockups instead of functioning systems.

Do not restart development.

Do not rebuild completed features unnecessarily.

Do not silently omit earlier requirements.

Do not falsely mark untested features as completed.

Do not permanently remove existing experiences without approval.

Preserve every working livestream.

Add additional relevant livestreams whenever introducing new wildlife or astronomical exhibits.

Maintain a stable playable build.

Complete development in functional increments.

At the conclusion of each substantial pass, report:

- Existing features verified.
- Features preserved.
- New functionality implemented.
- Bugs repaired.
- Previously overlooked requirements addressed.
- Actual gameplay tests performed.
- Multiplayer tests performed.
- Streams verified.
- Remaining problems.
- Blocked requirements.
- Next development priorities.

Update the project documents and development tracker.

The final game should feel like an actual living sanctuary.

Players should arrive in the morning, purchase their admission, meet interesting people, explore believable geography, discover wildlife, watch genuine real-world livestreams, take photographs, collect souvenirs, complete quests, enjoy food, experience attractions, and discover unexpected secrets.

The park should gradually transition into a beautiful evening destination with live music, gardens, astronomical observation, and fireworks.

Two players should be able to experience this entire journey together.

They should be able to walk beside one another, ride attractions together, purchase each other flowers and souvenirs, exchange gifts, take photographs together, share discoveries, complete cooperative activities, enjoy dinner, watch the stars, and create meaningful downloadable memories of their visit.

The game should remain enjoyable even when players choose not to pursue objectives.

The sanctuary should feel alive whether or not the player is interacting with it.

Prioritize realism, charm, beauty, functionality, curiosity, humor, spontaneity, and meaningful shared experiences.

**Build a place that two people would genuinely want to visit together, spend an entire evening exploring, and return to again.**

## Owner layout addendum — purposeful aquarium space

During all future geographic redesign and aquarium interior work, preserve navigable visitor paths, exhibit sightlines, accessibility and meaningful attraction spaces. Any residual empty gap between tanks that is neither a visitor route nor a deliberately useful or interesting space should be enclosed with believable finished walls, service-room façades or habitat architecture. Do not create vast empty halls merely because room bounds permit them. Prefer using existing open areas for attractions before expanding; retain sufficient circulation, queueing and viewing clearance. Do not cover actual camera screens or exhibit plaques. Audit each inter-tank gap individually during the geographic redesign and verify approach routes before enclosing it.


## Owner product direction update — date-night attraction destination (2026-12-11)

Ratlaw is evolving from a zoo-first park into a large, multi-attraction date-night destination. The zoo and its live animal experiences remain the primary anchor and must stay worth a full visit on their own. New rides and entertainment should add reasons to spend the whole evening together, including go-karts, more live music, restaurants, gardens, games, and other attractions. Plan future map space, progression, shared activities, atmosphere, and evening scheduling around this broader destination while protecting the quality and prominence of the animal sanctuary.

The owner has reaffirmed multiplayer as an active priority. Continue the existing Phase XIV cooperative multiplayer directive; do not treat multiplayer as postponed. Preserve single-player when online services are unavailable, and do not claim the two-player experience is complete before testing two actual clients.

For the latest owner priorities and the required multiplayer retrofit of existing systems, see `CURRENT_OWNER_PRIORITIES.md`. This supplement records the latest clarifications without replacing the complete feature specification above.


## Owner directive — universal NPC item compatibility and living-world expansion (December 10, 2026, owner local date)

The owner requires every player-accessible item to have an NPC-compatible wearable, held, usable or equivalent in-world version; audit existing items and apply this rule to every future item. Generic NPCs must be able to generate varied outfits from the complete compatible wardrobe. Quest givers, story NPCs, special one-off encounters and hidden characters must have deliberately authored signature outfits and identities. Include ordinary characters (zookeepers, children, greasers) and absurd memorable characters (Abraham Lincoln, the Goldfish King who believes he controls fish), with a growing encounter library. Ratlaw is to expand into a huge, feature-rich long-distance date destination with playable rides, mini-games, entertainment and experiences, while retaining the sanctuary as the primary anchor and preserving solo/co-op play.

See [LIVING_WORLD_EXPANSION.md](LIVING_WORLD_EXPANSION.md) for the binding LW-01–LW-05 requirements, implementation/acceptance rules and the separately identified proposed expansion backlog. Read it together with this master specification, the tracker, current owner priorities and existing registers. Existing commitments are preserved.

## Owner directive — Jewish seasonal celebrations and paranormal mystery (December 10, 2026, owner local date)

Only Jewish holiday-themed seasonal celebrations, decorations, merchandise and events are permitted; preserve Hanukkah and follow the Hebrew calendar. Neutral weather, natural seasons and year-round date activities are permitted. Add genuinely hidden, rewarding Easter eggs and an optional dark fictional institutional conspiracy with subtle clues across the park. Implement an X-Files-inspired alien investigation with working flashlights and two original detectives inspired by the believer/skeptic dynamic, handcrafted outfits and meaningful varied investigative mechanics; support both solo and real cooperative play and NPC-compatible tools. Keep the conspiracy separate from Jewish religion and genuine livestream sources, and preserve the welcoming main park experience. See [NIGHTGLASS_AND_SEASONAL_REGISTER.md](NIGHTGLASS_AND_SEASONAL_REGISTER.md) for binding SC-01–SC-04 requirements and proposed detailed content; read with the living-world register and existing requirements.

## Owner map directive — branching, connected and vertically layered park (December 11, 2026, owner local date)

After the 3.13.1 cooperative-presence build, the complete park geography and visitor map are the first major development priority. Ratlaw is intended to become a huge park. Preserve a legible overall journey through the animal sanctuary while building a believable network of branches, loops, cross-links, shortcuts and alternate entrances/exits. Each district should have multiple useful connection points where possible, so future areas can be inserted and interwoven without turning the park into a single narrow corridor or a disconnected appendage. Plan a connected route graph and the real playable world together; a redesigned map graphic alone is insufficient.

Use vertical space as a navigable part of the park. Represent ground-level paths, elevated walks/bridges/overlooks/canopy routes and below-ground passages as distinct connected layers. Show ramps, stairs, lifts and accessible alternate routes between levels. Preserve animal sightlines, realistic circulation, service access and the sanctuary’s prominence. Planned go-karts, more live music and other future attractions should fit into a connected district plan. Keep undiscovered secrets concealed on the map and avoid placeholder acreage that is empty in play.

The 3.13.2 map projection groundwork expands its bounds from current district and attraction coordinates, so future additions outside the old fixed canvas can be drawn and clicked without using stale dimensions. This is not the geographic redesign: current path topology, actual vertical routes, alternate entrances/exits, district layering, and real-browser acceptance remain open. See `CURRENT_OWNER_PRIORITIES.md` and the matching tracker entry; this owner clarification supersedes the older corridor-shaped implementation as the target layout while preserving all existing attractions and requirements.


## Implementation note — first connected map and letter repair pass (Ratlaw 3.13.3)

The existing uninterrupted center walk and district attractions are preserved. Each of the four district joins now has paired side exits through the end walls and sloped cross-district paths linking the existing east/west side promenades; a visitor can cross between neighboring districts on either flank without returning to the center gate. The handheld/detail/PDF map renderer depicts these eight routes and marks current district ground/elevation changes. This establishes alternate connections, not the full target: internal branch/loop density, extensible district insertion, true independently navigable upper/lower floors and accessible vertical alternatives remain requirements.

The owner also reports that hidden personal letters do not function and may be related to a startup error. A letter’s interaction now uses its transformed world position rather than the local coordinates of its parent bench. Setup errors are logged and isolated from the main startup, while five district placements and the existing one-time field-guide discovery rule are retained. Mock checks passed; browser launch, visual prompts, letter reading and saved reward acceptance are still open.

## Owner directive — autonomous NPC conversations and integrated attributes (December 10, 2026, owner local date)

Both unique and non-unique NPCs must be able to initiate and participate in autonomous conversations with one another. Give NPCs structured personality attributes, compatible inventory and outfits, interests and contextual state that influence whom they talk to, how they respond and what they do. Maintain fixed intentional outfits for authored NPCs and varied wardrobes for procedural guests. Expand existing NPC personalities, memory, relationships and information networks (including sections 62, 63 and 69), not separate incompatible systems. See [NPC_SOCIAL_SIMULATION.md](NPC_SOCIAL_SIMULATION.md) for active NS-01–03 and proposed social simulation architecture, example interactions, acceptance criteria and co-op requirements. Preserve prior requirements.

## Proposed shared discovery and hidden-object engine

[DISCOVERY_SYSTEM.md](DISCOVERY_SYSTEM.md) extends existing letters, hidden rooms, secrets, investigation, collectibles and co-op requirements with a proposed common registry, validated world anchors and interaction bounds, safe initialization, distinct discovery/puzzle/reward state, optional partner surprises, developer diagnostics and phased migration preserving all current content. Repair existing letters first; review the proposed implementation details with the owner. No previous design requirement is superseded or removed.

## Owner directive — hundreds of secrets and extensible discovery system

The owner approves developing hundreds of genuine secrets and an indefinitely expandable discovery system. [SECRET_CATALOG.md](SECRET_CATALOG.md) supplies 300 new numbered concepts across 12 categories; [DISCOVERY_SYSTEM.md](DISCOVERY_SYSTEM.md) supplies the architecture and phased repair/migration plan. Implement the shared data-driven framework with stable IDs, validated placement and interaction, discovery conditions, one-time rewards, hidden disclosure, diagnostics, save compatibility and solo/co-op ownership. Preserve the existing five letters and all earlier encounter catalogs, fix their active blocker first, reconcile duplicate concepts, and progressively implement varied discoveries. Add additional entries as the game grows; do not consider the 300 a ceiling. No player-facing global secret count or undiscovered markers. Exact concept placement, rewards and creative details remain subject to refinement. No new gameplay claimed.

## Owner directive — continuous calendar and rotating park operations

The owner now requires a traditional repeating day/night cycle, approximately one real hour per in-game day, and a repeating seven-day week independent of geographic progression. Add day/night-specific events, NPCs, quests and secrets; rotating weekly performances and schedules for stages, keepers, rides, shops and other attractions; and a physical hotel with resting/time advance. [TIME_AND_WEEKLY_CALENDAR.md](TIME_AND_WEEKLY_CALENDAR.md) specifies TC-01–06 and proposed implementation, including migration of current clock, lighting, weather, existing event/encore systems, save compatibility and coherent two-client time with consent-based hotel skip. Earlier progression-driven clock and permanent-night restrictions are superseded by this later owner direction; preserve geographic progress separately and all previous playable content and other requirements. Jewish holiday celebrations follow real calendar context separately from fictional weekdays. Individual schedule and hotel details are proposals pending refinement.

## Owner directive — deep hotel and living calendar content

The owner requires meaningful distinct encounters in every hotel room, varied wildlife presentations, and a massive living day/week calendar. [GRAND_HOTEL_AND_LIVING_CALENDAR.md](GRAND_HOTEL_AND_LIVING_CALENDAR.md) specifies LV-01–05, a proposed 50-room hotel catalog, 136 presentation formats mapped to all 68 registered exhibit IDs (including preserved existing formats), 20 hotel service/encounter ideas, 12 venue programs, 28 weekly slots and 32 rotating encounters. Extend the shared time/NPC/discovery frameworks; retain all existing attractions, genuine feeds, saves and earlier requirements. Future rooms/exhibits/venues must include distinctive activities and appropriate recurring content rather than empty geometry. Exact catalog details remain creative proposals; verify educational facts, welfare, real-browser access and two-client acceptance.

## Owner directive — every regular NPC has a life, arrival and departure

[NPC_PERSISTENT_LIVES.md](NPC_PERSISTENT_LIVES.md) specifies PL-01–07. Every regular authored or procedural NPC must have a real daily/weekly schedule during visits, observable life outside work, and varied presence windows (day/night, resident, weekends, selected weekdays, multi-day stays). They can walk to parking, board cars, drive away and return as the same character. Truly rare event-only Easter egg NPCs are exempt from full schedules, not recurring comedic characters. Support rare helicopter pickup and cartoon bottomless-pit fall/return sequences, preserve identities and memories. Integrate existing NPC/item/social, parking, hotel and clock systems, preserve solo and real two-player co-op, and test actual behavior. Exact additional gags and sample schedules remain proposals.

## Owner directive — expandable resort, transport and departure

[RESORT_TRANSPORT_AND_QUESTS.md](RESORT_TRANSPORT_AND_QUESTS.md) defines RX-01–06. The player's own parked car must support an intentional save/entry/drive-away cinematic ending active play, with browser-safe title return and independent multiplayer exit. Implement player-operated and autonomous scheduled transportation including a tram, extend branching vertically layered geography with practical connections and room for new districts, and add large numbers of diverse quests. Preserve existing zoo and attractions, arrivals, saves, item/NPC parity, shared schedules and solo/co-op. The 25 TR modes, 25 GX district concepts and 100 QX quest ideas are proposed designs, not completed features; continue expanding. Preserve all older requirements and use merge-safe docs/release checks.

## Owner directive — megaregions, companion animals, expeditions and time travel

[MEGAREGIONS_AND_COMPANIONS.md](MEGAREGIONS_AND_COMPANIONS.md), [EXPEDITION_PROGRAM.md](EXPEDITION_PROGRAM.md), and [TIME_MACHINE_AND_ERA_LAYERS.md](TIME_MACHINE_AND_ERA_LAYERS.md) specify MW-01–09, TM-01–06, and proposed EP-SYS-01–03 and EP-001–042. Required: central giant lake preserving Willow Lake, ocean coast, persistent physical adoptable virtual pets (including zoo/regional companions), hidden 1950s-belief underground city, skytower, airport, HQ, controllable research submarine with crew/stations/missions, and rare discoverable time machine accessing alternate-period versions of its current district. Retain present geography and all anachronistic characters; time travel provides subtle lore links without forced explanation. Further expedition programs and era layers expand existing world, quest and vehicle registries; exact creative details remain proposals. Preserve symbolic adoption, earlier features/IDs/saves, authentic real feeds, Jewish calendar policy, solo/co-op and actual acceptance. No tool-truncated doc overwrites.

## Owner directive — playable historical map and expansion of existing systems

[FEATURE_EXPANSION_CONTRACT.md](FEATURE_EXPANSION_CONTRACT.md) specifies FX-01–06 and EXF-01–42. Include rare time-machine destination recreating the OG Version 13 map; provisional reference is 3.13.0 corrected source commit cccd237e27a11e25500ae6516c9ddd07e1ba5e2e before connected routes. Preserve historical geography and atmosphere using modern runtime, safe return, independent save/co-op, no old bugs or second canonical game. All new regions, eras, expeditions and attractions must expand applicable existing collections, photography challenges, stamps, shops, souvenirs, quizzes, quests, NPCs, rides, education/streams, companions, documents, map, time, audio and other systems. Preserve old IDs, definitions and completion; registry-driven new content, explicit applicability and actual acceptance; no global secret count or farming. Exact vintage exclusives and coverage examples are proposals. No gameplay claimed.

## Owner directive — integrated smartphone, personal rooms, VR and dependency order

[PHONE_ROOMS_AND_VR.md](PHONE_ROOMS_AND_VR.md) specifies UX-01–08: graphical held smartphone consolidating redundant digital menus while retaining physical tools, actual fictional calls/texts from encountered NPCs linked to their schedules and relationships, customizable persistent hotel rooms, visible collectible display cases, a designated in-game VR attraction with fictional wearable headsets and playable simulated worlds using normal browser controls, ongoing regional physical photo booths, and cross-system integrations. Preserve all old features and collection IDs. [DEVELOPMENT_ROADMAP.md](DEVELOPMENT_ROADMAP.md) is now the active dependency-based implementation order (D00–D13), superseding older conflicting order only, not any scope or status. Build reusable action/input/world/ownership/state contracts incrementally before large content catalogs; reuse shared world/portal and mission interfaces for the in-game VR venue; real hardware compatibility is out of scope. EXF-01–42 and IX-01–20 guide integrated content bundles; meaningful new regional photo booths are explicit, not replaced by smartphone camera. No gameplay claimed.

## Owner directive — systems-first, district-by-district, tenfold world scope

[DEVELOPMENT_ROADMAP.md](DEVELOPMENT_ROADMAP.md) active A–F order now controls: stabilize, reusable engines/interfaces in existing map, master geography, complete original districts, expand integrated districts individually, indefinite growth. D00–D13 retained as dependencies. [WORLD_SCALE_EXPANSION.md](WORLD_SCALE_EXPANSION.md), [CATALOG_DEPTH_EXPANSION.md](CATALOG_DEPTH_EXPANSION.md), [MINIGAMES_AND_DATE_NIGHTS.md](MINIGAMES_AND_DATE_NIGHTS.md) add the owner-approved long-term tenfold expansion direction, distributed minigames/date activities, 56 region-cluster concepts, 120 game seeds, 100 date seeds and expanded all-category planning lanes. Exact concepts and counts proposed; prior requirements intact. NPCs, including existing performers, dynamically discover and use compatible new districts/venues without editing original identity definitions; schedule/routes/reservations remain valid. Optional specialized engines only where justified, shared common actions/state/saves/ownership/co-op and canonical game. No actual real-world VR hardware. No gameplay claimed.

## Owner clarification — forward-compatible content and NPC preference profiles

[FORWARD_COMPATIBLE_CONTENT.md](FORWARD_COMPATIBLE_CONTENT.md) adds FC-01–05 as binding architecture: semantic planned capability IDs independent of implemented instances; NPC authored preferences include future activities, contextual weights, runnable-only filtering and category-normalized selection, compatible venue routing, safe fallback for zero eligible options and deterministic shared planning. Eddie's bowling example: weight 50 weekdays and 90 weekends when all choices are eligible; preference remains latent before any bowling venue exists and activates automatically when available. Eddie is illustrative only, not a required or hard-coded in-game character; the profile pattern is generic to any NPC. All systems work with absent/one/many implemented content instances; no dependency on unbuilt map, no phantom tasks, invalid references or forced temporary jobs. Follow existing A–F order; no new gameplay claimed.

## Owner clarification — slower game clock and relaxed display

[TIME_AND_WEEKLY_CALENDAR.md](TIME_AND_WEEKLY_CALENDAR.md) TC-07: default two real active hours per full in-game day, five real minutes per in-game hour. HUD shows approximate 15-minute increments; exact simulation clock remains continuous for all schedules, world systems, save data and multiplayer. Exact minute available in detail view, no artificial time jumps except intentional supported rest. Supersedes earlier 60-minute rate only; preserve previous calendar, events, Jewish holiday policy and requirements. Tune after playtesting.


## Owner directive — context-responsive dialogue and populated districts (December 11, 2026, owner local date)

Every NPC dialogue system must account for the speaker's current activity, personality, time and day, physical setting, and other relevant live context. This applies across ambient remarks, player conversations and branches, quest interactions, NPC-to-NPC conversation, scheduled appearances, and fictional calls/messages. Dialogue must fit the NPC's voice and current behavior, and must not contradict what the NPC is doing, where they are, what they know, or what has happened. A line does not need to name every context dimension, but its selection or variation must respect all applicable dimensions. Build reusable context selection and safe fallback on the shared NPC/activity/calendar/location/social state before broad dialogue authoring; preserve existing authored lines, character lore, branches, secrecy, and save/progression outcomes while adapting them. See `NPC_SOCIAL_SIMULATION.md` NS-04 and Stage B3 in `DEVELOPMENT_ROADMAP.md`.

As Ratlaw develops, populate every public park district and attraction area with an appropriate living NPC population, including suitable visitors, staff, performers, recurring characters, and encounters as each package requires. Use reusable profile, identity, spawning, schedule, activity, and cross-district venue systems so developed regions feel inhabited and existing characters can travel to future districts. Do not leave newly built areas empty because their NPCs were authored before the content existed. Determine appropriate density and role mix by the actual geography and performance budget; this requirement sets no arbitrary fixed NPC count. Preserve the zoo anchor, every prior authored NPC and requirement, hidden/era/access rules, solo play, and coherent multiplayer state. See `LIVING_WORLD_EXPANSION.md` LW-06 and `NPC_SOCIAL_SIMULATION.md` NS-05. No runtime implementation is claimed by this directive.


## Supplemental district completion and universal living-world behavior

[DISTRICT_COMPLETION_AND_WORLD_BEHAVIOR.md](DISTRICT_COMPLETION_AND_WORLD_BEHAVIOR.md) adds DC-01–24 and WB-01–16 to the existing requirements: coherent district identity, functional geography/interiors/services and public routes, contextual populations, actual activity and interaction lifecycle, physical feedback, repeat visits, cross-system integration, consistent shared state, safe scene transitions, fair progress/economy, offscreen continuity, accessibility, solo/co-op recovery, scalability and actual acceptance. Apply the supplemental checklist alongside EXF/UX/IX and all other registers; build representative reusable contracts during B, plan C geography, implement with each D/E/F district package. Exact examples and amenities are proposals; no mandatory needs meters or fixed quotas. Preserve all previous requirements and implementation evidence. No new runtime implementation claimed.

## Implementation checkpoint — Ratlaw 3.15.29 (partial NPC dialogue context)

A reusable deterministic dialogue-context resolver now supports activity/state, daypart, region/setting, personality, mood, relationship band and quest context with authored-text fallback. One existing profile-enabled Wildlands visitor uses it for three ordinary conversation lines. This is a small B3 foundation slice only: all-NPC/all-channel integration, quest/autonomous/scheduled/phone dialogue, population coverage, WebGL play and two-client acceptance remain outstanding. 3.15.30 adds one ambient repeated-snacking remark routed through the resolver with personality/daypart variants, live observation and setting eligibility, and authored fallback. 3.15.31 uses the same context layer for quest introductions, progress check-ins and reminders, while keeping exact objectives and progression choices unchanged. The context-responsive dialogue and developed-district population owner requirements above remain open.

## Current development-order addendum — December 2026

The owner’s later A–F roadmap supersedes older sequencing language where it conflicts, including earlier statements that multiplayer should be deferred. Preserve every feature and historical record, while following the current dependency order in `DEVELOPMENT_ROADMAP.md`: stabilize the canonical game, establish reusable foundations (including genuine cooperative functionality and context-responsive NPC systems), then design geography and complete/expand districts in integrated packages. Current B3 NPC dialogue work is partial and must not be represented as complete; see R135/R136 and the living-world/NPC registers.

### 3.15.33 implementation note — keeper dialogue

The five existing keeper ambassador interactions now select contextual hold and hand-back wording through the shared dialogue layer. Existing original lines, encounter IDs, handling rules, rewards and save progress remain intact. This is partial dialogue coverage under LW-07/R135; consult the current tracker and roadmap for open acceptance.

### 3.15.34 implementation note — future-ready NPC population

Existing NPCs now register with a reusable profile and eligibility service tied to the shared world graph. New connected public regions can query compatible earlier visitor, staff and performer profiles by role while preserving stable identity and home region. This does not physically spawn or move actors and does not complete LW-06/NS-05; see the tracker for remaining presence lifecycle, district coverage and co-op acceptance.

## Implementation checkpoint — bounded NPC presence and spawn anchors (3.15.35)

The shared NPC population profiles now feed `npc-presence.js`, which registers spatial anchors within world-graph bounds, validates optional role/capacity constraints, and manages reserve/arrive/release with one active presence per stable actor. It supports atomic logical transfer only when the NPC remains eligible by public route, era, role, schedule and secret access. Revisioned presence snapshots are bounded and reject stale, duplicate, unknown, over-capacity or unauthorized state atomically. Existing park-built characters register their existing authored home spawn position through the reserve/arrive lifecycle. This is a reusable runtime foundation, not visible cross-district travel, persistent location, autonomous population density or multiplayer presence authority; all original NPC behavior and requirements remain active.


## Startup regression record — 3.15.36 candidate

The owner’s browser exposed that entrance NPC spawn anchors at z=-41 through -4.4 were outside the Wildlands world-graph region, whose prior minimum z was zero. The repair extends that existing region’s graph bounds to -48 while preserving every visible NPC position, original identity, district experience and save. The change is a candidate pending a successful owner-browser startup check after deployment.


## Startup regression follow-up — Ratlaw 3.15.37

The owner’s second live-browser screenshot showed a remaining NPC presence validation failure after the 3.15.36 forecourt fix. The ride attendant’s authored home point `(17.8, 200.4)` belongs to the Wildlands visit but was just outside its old graph maximum z=196. Ratlaw 3.15.37 extends only the Wildlands graph boundary to z=208, leaving the physical map, actor, save and prior features intact. Exact-boundary and NPC-presence tests were added. Real-browser startup remains unverified until confirmed by the owner.


## B3 dialogue implementation — Ratlaw 3.15.38

The shared ordinary-conversation panel now frames unmatched NPC lines with current time of day, graph-resolved physical region, local setting, current activity state and a stable personality voice. This applies across the existing NPC roster and includes local guidance, social responses and quest-related replies. The exact authored text remains, and matching character-specific contextual lines take precedence. The same factory captures each NPC’s personality once; region context uses current coordinates and registered graph bounds to prepare for future district registrations. This is not complete all-channel dialogue: ambient, NPC-to-NPC, phone, event/weather/memory, secret knowledge and contradiction-safe coverage remain open. No full district population is claimed. All 20 repository smoke suites and syntax/diff checks pass; WebGL gameplay, startup confirmation and two-client acceptance remain unverified.

## Owner directive — hidden developer testing mode

[DEVELOPER_TEST_MODE.md](DEVELOPER_TEST_MODE.md) DEV-01–08: prioritize hidden DEVMENU activation, isolated test state, exact clock/calendar adjustment, actual NPC schedule/profile/activity inspector, lock-on spectator camera, whole simulation acceleration and pause/step. Add real feature test scenarios and diagnostics with future systems; keep original save and normal co-op protected, mark unsupported features honestly. This is a near-term B2/B3 infrastructure priority after urgent startup fixes, not a separate game, security authentication, or new runtime claim.


## DEVMENU implementation checkpoint — 3.15.40 candidate

The first hidden developer console slice provides memory-only local testing, forward-only exact park calendar/event controls, diagnostics from existing live NPC runtime fields and same-scene NPC follow. Normal persistence/photo/network writes are blocked during the session. This is partial: calendar freeze does not freeze actors or timers; whole-world speed/pause/step, a separate persistent test namespace, full weekly schedules, reverse-time restore, feature harness and P1 diagnostics remain outstanding. See `DEVELOPER_TEST_MODE.md` and `DEVELOPMENT_TRACKER.md`; do not infer browser or co-op acceptance from smoke tests.


## DEVMENU movement input fix — 3.15.41 candidate

The hidden code recognizer observes the initial `D` without preventing ordinary game input. Additional activation characters remain buffered; failed sequence fragments are replayed. This addresses a real movement-input regression without changing save or gameplay state. Live WebGL interaction remains unverified.


## DEVMENU spectator camera checkpoint — 3.15.42 candidate

The existing NPC inspector now supports arrow-key cycling across registered actors, first/third-person follow, an active-target hint, already-built district visibility, and camera occlusion masking that restores scenery on exit. It never moves the player avatar or triggers game interactions. This is a developer observation tool, not autonomous schedule coverage: complete daily/weekly lives, varied routes, jobs, meals, recreation, sleep, arrivals and departures for every regular NPC remain required by `NPC_PERSISTENT_LIVES.md`. Real camera quality and co-op acceptance remain unverified without WebGL.


## DEVMENU simulation clock checkpoint — 3.15.43 candidate

The local offline developer console now offers pause, 0.25×, 0.5×, 1×, 2×, 5× and 10× simulation rates and a single 25 ms paused step. A bounded fixed-step clock currently scales the park clock, player movement, loaded-district NPC routines/movement, event activity and supported local timers. The renderer, camera/UI responsiveness, media streams and network services remain real-time. This is a test-only candidate; full offscreen NPC schedules, co-op simulation speed, legacy timer/animation audit and actual WebGL/two-client acceptance remain outstanding. No existing gameplay feature or feature catalog is removed or considered complete by this checkpoint.


## Coarse offscreen NPC route checkpoint — 3.15.45 (partial)

Already-authored local routes and routine timers continue in single-player for NPCs outside the current player district. Offscreen route advancement is bounded and low-frequency; the selected followed NPC advances at the normal simulation step. Active player-escort quest actors wait until the player returns. Multiplayer skips these offscreen updates while full actor authority is absent. This is not full NPC schedule/life simulation, does not create new routes or destinations, and does not complete any NPC or district acceptance requirements.


## Weekly NPC schedule registry checkpoint — Ratlaw 3.15.46 (partial)

A reusable schedule-data contract is now available for stable NPC identities and weekly recurring activity windows. It supports hard/flexible commitments, optional venue/fallback references, overnight intervals, hard-overlap validation and runtime availability assessment. The developer inspector reports current/next/today schedule state from actual registered data. Current roster schedules are still unregistered. This contract does not synthesize schedules or move/animate NPCs, and it does not complete daily-life, cross-district or multiplayer requirements.


## Calendar-backed performer schedule checkpoint — Ratlaw 3.15.47 (partial)

The three existing Lantern Stage musicians register two recurring activity windows using the already-authored event calendar: Saturday jazz and Sunday gospel-style brunch. The DEVMENU validates availability through the live activity-handler registry. This does not change existing performance timing, author new behavior, or complete full NPC schedules/lives. All existing NPC and future-district requirements remain active.


## NPC spectator district activation and schedule audit — Ratlaw 3.15.48 (partial)

The developer spectator now activates the followed character's built district at local simulation fidelity so the visible NPC population continues its existing movement and relevant event animation. The player remains in their own location; other districts keep coarse offscreen updates. DEVMENU exposes roster schedule coverage and unclassified actors without inventing schedules or rare-event exceptions. This does not complete NPC lives, population coverage, runtime district streaming or shared multiplayer actor simulation.


## Shared visitor leisure planning — Ratlaw 3.15.49 (partial)

The current weighted activity planner is applied to route-based visitors across the five built districts when at least two registered local targets are available. It uses the existing deterministic planning inputs, capability filters, route and reservation lifecycle, and host activity snapshots. Runnable actions remain local wildlife viewing and refreshment. Bowling, mini-golf and garden-rest interests remain dormant until supported by real venues and actions. The first Wildlands visitor retains its authored dialogue candidates. No new schedule classifications or weekly commitments are inferred. DEVMENU speed-rate and paused step controls are wired to the bounded simulation clock. Complete D05 lives, travel between districts, and full multiplayer actor authority are still open.

## Personality-shaped visitor preferences — Ratlaw 3.15.50 (partial)

Existing routine-based visitors now receive a stable weekday/weekend leisure preference template from their pre-existing personality label. Four templates preserve latent semantic interests for bowling, mini-golf and garden rest while the runtime planner continues to select only registered, runnable local activities. Actor identity and planning-window inputs still produce deterministic decisions. The original Wildlands demonstration visitor keeps its 3.15.49 weights. No schedules, classifications or new activities are implied; this remains a partial B3 preference slice.

## NPC schedule coverage by role — Ratlaw 3.15.61 (partial)

The DEVMENU schedule audit now groups the current NPC roster by existing role labels and reports schedule-template coverage and unresolved classifications. The inspector surfaces the largest uncovered role groups to guide template authoring as the roster and districts grow. It does not assign schedules, create activities, or claim full NPC-life coverage; all existing NPC requirements remain in force.

## Role-scheduled Park guide patrol — Ratlaw 3.15.62 (partial)

Existing Park guide route patrols now observe one shared 8:00 AM–5:00 PM work window. Their position and route index persist across off-duty periods; active routine travel, quest routes and scheduled event audience paths retain priority. This is one role-based route slice, not a complete staff life schedule or departure simulation.


## Revision-aware patrol schedule cache — Ratlaw 3.15.63 (partial)

Route-patrol eligibility is cached by park minute and invalidated by schedule-registry or activity-handler revisions. In-session schedule edits and runnable-content activation therefore apply on the next simulation update while normal frames avoid full schedule inspection. This adds no new NPC schedule or life activity.


## Dialogue reflects active presentation events — Ratlaw 3.15.67 (partial)

During live Keeper talks and Lantern Stage sets, NPC conversation context describes the active animal presentation or music performance. After the event ends, the speaker's underlying activity context resumes. This is a small extension to contextual dialogue, not complete dialogue coverage.

## Scheduled NPC presentation activity history — Ratlaw 3.15.66 (partial)

Assigned Keeper presentations and Lantern Stage performances now write start, completion and interruption events into bounded in-memory NPC history. DEVMENU identifies the active presentation and includes its basic current state in the diagnostic report. This is instrumentation for observing existing event behavior, not a persistent life-memory or co-op synchronization feature.

## Keeper presentation schedule projection — Ratlaw 3.15.65 (partial)

Existing Keeper event definitions now feed the weekly NPC schedule inspector automatically. The schedule view is a projection for visibility; the existing event system continues to start and animate each presentation. It covers the current five Keeper encounter presentations and three exhibit talks, not complete work shifts or daily lives.

## Full-week NPC schedule inspection — Ratlaw 3.15.64 (partial)

The developer inspector now displays every occurrence in the selected NPC's current weekly schedule, alongside today's list and the next item. Coverage counts indicate registered schedule presence only; they do not establish that the character's full daily life is implemented.
