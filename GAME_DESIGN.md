Warning: truncated output (original token count: 56309)
Total output lines: 7238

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
- React to event…16309 tokens truncated…nd repeat lessons remain optional.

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
