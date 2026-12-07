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