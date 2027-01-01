# Ratlaw — THE AERO WORLD INITIATIVE
## Permanent Park-Wide Art Direction, Creative Feature Register, and Dependency-Ordered Master Roadmap

**Owner directive:** December 24, 2026  
**Repository:** https://github.com/RyanGlennOfficial/after-the-tide  
**Status:** proposed specifications and roadmap additions. **NOT implemented or independently tested by this document.**  
**Audience:** Dot, Ratlaw developers, environment artists, systems designers, independent playtesters.  
**Central decision:** Frutiger Aero-inspired ecological optimism is now the defining **worldwide** aesthetic of Ratlaw, not just a themed district. The park will still contain distinct natural, regional, historical, and surreal spaces, with very different levels of stylistic intensity. Preserve the existing **Classic game architecture** and established gameplay.

---

# PART I — THE CONTROLLING OWNER INSTRUCTION

## 1. Directive to Dot: what to do with this document

1. Review the real current `main` branch. Use this document to add a cross-linked **park-wide visual policy** to `DEVELOPMENT_ROADMAP.md`, and a detailed additive art-direction/design document such as `AERO_WORLD_ART_DIRECTION.md`. Do not replace the existing authoritative roadmap with this file.
2. Read and reconcile `REBUILD.md`, `CURRENT_OWNER_PRIORITIES.md`, `WORLD_BIBLE.md`, `GAME_DESIGN.md`, `WORLD_SCALE_EXPANSION.md`, `FEATURE_EXPANSION_CONTRACT.md`, `MINIGAMES_AND_DATE_NIGHTS.md`, `WORLD_FIRST_QOL_AND_LANTERN_INN.md`, `DISTRICT_COMPLETION_AND_WORLD_BEHAVIOR.md`, `PLAYTEST_AND_VISUAL_ACCEPTANCE.md`, `ASSET_REGISTER.md`, and existing era/vehicle/hotel/companion registries.
3. Preserve the currently authorized **A → B1 → B2 → B3 → C → D → E → F** implementation order. The new aesthetic is a permanent cross-cutting requirement; do not move Stage C earlier or start a simultaneous redesign of every system.
4. Create individually trackable **AERO-** requirements from the register in Part IV, with status `planned`, `in-progress`, `implemented/untested`, `independently accepted`, `blocked`, `deferred`, or `N/A with reason`. Do not count old feature IDs twice. Link an Aero item to existing EXF, MG, DN, IX, UX, LV, HT, world, or QA requirements when they share work.
5. Add a reusable **style application checklist** for all current and future districts, attractions, buildings, hotel rooms, playable gadgets, minigames, wildlife exhibits, NPCs, transportation, maps, and scene transitions. New content must explain how it expresses Ratlaw's style, even when intentionally naturalistic.
6. Review existing meshes, lighting, materials, shaders, camera, geometry, saves and performance *before* implementation; never assume a planned feature is already functional or that a particular shader pipeline exists.
7. Implement in small, real, browser-playable and independently accepted vertical slices. Do not call something complete based on a concept image, a screenshot of a mockup, code presence, a generic testing claim, or a menu-only placeholder.
8. Keep the **zoo, animal sanctuary and aquarium** as Ratlaw's heart; the resort, romance/date activities, jobs, shops, collectible gadgets, vehicles, mysteries and fantasy attractions are integrated around them.
9. Retain original and future **single-player** as a complete experience and support **two-player** modes subject to real networking/ownership verification. Both should work without required external paid APIs.
10. Preserve the original Classic parking/arrival experience, owned vehicles, admissions, walkability, wildlife models/rigs and existing interactions. The future geography replacement is **map-only**: move and reconnect stable content through registered IDs/anchors/adapters rather than recreating gameplay systems.
11. Preserve historical Classic map content for the already planned playable Time Machine/era experience. Any incompatible historical aesthetics should remain era-appropriate, within an overall coherent presentation system.
12. Keep new lore, references, and attraction descriptions honest about what exists. New catalogs and documentation are not evidence of implemented content.

## 2. The essential creative rule

**Frutiger Aero is the inspiration; “Ratlaw Aero” must be the game's original identity.** Aim for a clean, hopeful, lush, aquatic, physically tangible vision of nature and technology coexisting: bright sky, crisp greenery, reflective glass, optimistic white structures, translucent colored materials, detailed water, gentle forms, delightful audiovisual feedback and functioning retrofuturist devices. At carefully chosen moments the world becomes impossible: huge iridescent floating bubbles; fish, penguins, jellyfish and manta rays swimming through the air; water pouring from computers; transparent globes containing entire places; a pink aquatic waterfront. These surreal elements should be built into lore, navigation and gameplay, not just projected behind players.

**Do not** interpret this as a generic cyan filter, global saturation boost, everywhere-glowing neon, constant lens flare, a sterile laboratory, a Windows XP clone, or compulsive decoration on every square foot. Quiet nature, negative space, visual hierarchy, and ordinary meaningful activity are just as central.

## 3. Four tiers plus one special tier

- **Tier 0 — naturalistic/protected:** wildlife habitats, conservation zones, wilderness, historically themed interiors, sensitive animal education. Biomes and animals stay readable and appropriate. The surrounding visitor infrastructure may have subtle Aero DNA.
- **Tier 1 — everyday park:** parking, admissions, gardens, walking trails, benches, signs, shops, ordinary service buildings. Clean curves, glass, aquatic color accents, nature and occasional bubble/graphic motifs.
- **Tier 2 — signature Ratlaw:** Aquarium, hotels, transit, restaurants, visitor centers, museums, large public facilities. Full custom translucent architecture, environmental lighting, curving glass, water features and usable future-tech.
- **Tier 3 — overt fantasy:** Aero Plaza, Bubble Fields, Sky Aquarium, Rosewater Bay, glass skyline, floating globe gardens, advanced computer zones and huge fantasy water structures.
- **Tier 4 — rare dream logic:** digital worlds accessed through monitors, floating waterline meadows, inverse gravity fountains, rare sky whales, enormous bubbles with worlds inside, secret unusual habitats. Deploy sparingly to preserve discovery and wonder.

Illustrative intensity: natural wilderness 15–25%, everyday walkways 40–60%, marquee attractions 70–85%, surreal fantasy zones 90–100%. These are **art-direction descriptions, not literal numerical postprocessing values or a mandate to change all assets**.

## 4. Original identity, visual language, and color

- Establish a primary **sunlit Ratlaw** palette: white/pearl, clear aqua, sapphire/cerulean blue, fresh grass/lime, warm pale neutral, clear glass. Secondary: coral, lilac, seafoam, shimmering silver.
- Establish **Rosewater Bay** palette as locally dominant: baby pink, hot pink highlights, pearl pink, iridescent lavender, seafoam blue and bright white. Pink should also occur in small chosen moments outside Rosewater Bay.
- Keep natural habitat color and species markings plausible; do not tint all wildlife cyan or pink, and do not make fantasy recolor seem like a real animal species.
- Shapes: flowing curves, rounded architecture, glass spheres, ovals, ribbons, canopy arcs, translucent cases; balance these with natural irregularity and simple functional construction.
- Materials: believable glass, glossy acrylic, pearlescent ceramic, chrome accents, brushed metallics, water, foliage, textured stone and warm wood. Avoid one shiny material applied universally.
- Daylight should feel crisp, optimistic and bright without clipped highlights, flat shadows, blown-out interiors, illegible signage or washed-out animal textures.
- Nighttime should retain the same identity but introduce atmospheric cyan, blue, green, violet and pink practical lighting, with cozy warm places for contrast. Do not make the whole park a nightclub.
- UI should evoke early digital optimism through original rounded shapes and glossy highlights, while maintaining modern accessibility, fast response, readable text, keyboard/touch navigation and clear focus. Real-world platform/brand marks are not required.
- Audio should use original or properly licensed soft electronic music, water, wind, wildlife and tactile device sounds, appropriate to setting; silence and natural ambience remain available.
- Per-district style sheets must specify: biome; public aesthetic tier; palette; architecture; signature plants; water treatment; hardware language; wildlife behaviors; sound/day-night mood; interactive attractions; iconic vista; three recognizable landmarks; intended absence/negative space; realistic vs fantasy boundaries; asset budget.

## 5. Preserve and enhance, do not obliterate

The current repository expressly preserves **Classic 3.16** as the development foundation. The governing sequence in `DEVELOPMENT_ROADMAP.md` is: A stabilize; B1 shared space/IDs/ownership; B2 time/multiplayer/interaction; B3 reusable systems; C one master-map geography replacement after gates; D restore all original park content; E develop complete new districts one at a time; F keep expanding indefinitely. This Aero directive fits **inside** those stages.

Current authoritative project design also calls for world-first physical quality-of-life, living NPC schedules, a real multi-floor hotel, deeply simulated dollhouse, distributed minigames/date activities, modular transport, live feeds with separate provider validation, stable expansion IDs, full independent QA, and both ordinary single-player and co-op. Every Aero addition must cooperate with those obligations. Preserve the original five Wildlands / Great Aviary / World Ocean / Hidden Kingdom / Celestial Observatory identities and the existing parking/admission experience even as Stage C eventually changes coordinates and connections.

## 6. Reference-image source matrix — owner uploads, batches 1 and 2

| Ref | Observed in reference | Ratlaw translation |
|---|---|---|
| 01 | Cartoon blue computer greenhouse with plants and aquariums | Cozy full-working Aqua Computer Room, lush tech garden, aquarium furniture and controls |
| 02 | Y2K/Aero water, globe, gadgets, fish, desktop collage | Functional original fiction gadgets, ecological globe installations, transparent tech props |
| 03 | Flying penguins over bridge/river/city | Actual animated fantasy aerial penguin colonies over scenic waterways |
| 04 | Translucent blue CRT computer | Fictional interactive desktop workstation; transparent shell and aquarium software |
| 05 | Glowing blue-green shelves and bubble wall | Customizable illuminated furnishing and water/bubble wall systems |
| 06 | Lime green/cyan future-tech living space | Curved furniture, transparent tables, big sunlight, domestic vegetation |
| 07 | Nighttime glowing cyan-green workstation | Deep underwater-lighting interiors, working screens and reflective surfaces |
| 08 | Giant bubble over green meadow and city | Huge landmark globe, sky vistas, quiet grass, occasional blue butterflies |
| 09 | Handheld bubble bottle in grass | Bubble wand/toy and multiple bubble physics/size options |
| 10 | Curved cyan restaurant/pavilion | Real futuristic food/lounge attraction, in-world seating and night ambiance |
| 11 | White arched corridor, green glass, suspended world globe and bright little figures | Sanctuary Gateway, garden walkway and tiny friendly glass mascot creatures |
| 12 | Monitor releasing fish and water into world | Screenbreak Fountain and physical digital-world thresholds |
| 13 | Sparse lawn with sunflowers and distant skyline | Sunflower Expanse; meaningful negative space and distant vistas |
| 14 | Waterline inside grassy field with submerged fish | Undergrass Aquarium, Waterline Meadow, portal-like water transitions |
| 15 | CDs, old portable music tech, aquariums and globes | Original gadget museum, discs, MP3-like devices, aquarium gadgets |
| 16 | Water-dappled reflective blue globe | Dewdrop mirror spheres, high quality reflection/refraction |
| 17 | Pink koi, hearts, translucent electronics and bubbles | Rosewater Bay identity, heart bubbles, pink koi, romantic gadgets |
| 18 | Pink computers/music devices and aquatic imagery | Rosewater Computer Café, fictional pink OS theme and music systems |
| 19 | Pink dolphin skyline with floating interface windows | Pink waterfront, floating holographic windows, dolphin encounters |
| 20 | Pink dolphins with music/icon collage | Pink Tide Festival, luminous dolphins, waterfront audio/light experience |

**The original uploaded images are visual references only.** A separate agent receiving this document alone may not have image files; send images alongside the document if visual fidelity is being reviewed. Use original modeled and authored assets, and track third-party licensing. No copyrighted logo or old OS code/interface should be copied wholesale.

---

# PART II — PRIORITY AND SCHEDULING CONTRACT

## Stage placement: what to do and when

| Existing stage | Aero additions allowed/expected | Forbidden shortcut |
|---|---|---|
| **A — stabilize** | Baseline screenshots/benchmarks, save/backups, art inventory, real-device QA, visual defect matrix, style references | No unilateral environment/map rewrite |
| **B1 — spatial/data contracts** | Region style metadata, material/asset registry, content IDs, future zone anchors, portability tests | Do not replace geography or rig systems |
| **B2 — shared time/co-op** | Global day/night color logic, future lighting hooks, shared weather/effect state, prototype sync behavior | Do not claim public WebRTC success from local loopback |
| **B3 — reusable systems** | Minimal physical interactive Aero slice inside existing map or contained scene: working computer, bubble effect, aerial animal behavior, modular glass material, functional venue; test perf and save | No mass district build; do not turn every system into a new engine |
| **C — complete geography redesign** | Architect the entire new connected Ratlaw geography around Aero visual unity, existing content, planned district sockets, vistas, fantasy zones and realistic biomes | Do not destroy Classic or reimplement controls, camera, models and gameplay |
| **D — complete original park** | Restyle and reconnect Wildlands, Aviary, World Ocean, Hidden Kingdom, Observatory, original shops/rooms/entry in coherent tiers | Do not skip previously committed activities to work only on shiny new attractions |
| **E — district expansion** | Build the big Aero fantasy cluster, Rosewater Bay, new neighborhoods, shops, hotel floors, attractions, transport; district-complete EXF/IX coverage | No hollow scenery-only showrooms or duplicate one-mechanic minigame filler |
| **F — perpetual growth** | New cities, biomes, seasonal events, secret realms, gadgets, variants, transit, deluxe interiors; style lint for every release | Do not consider the aesthetic a one-off finished pass |

### Required first vertical slice (B3, small and non-destructive)

Create a contained **Aero Demonstration Garden** without replacing existing Classic geography: one grassy lookout with two flowers and a visible glass sculpture; one bubble that reflects sky and responds correctly; one small group of genuinely moving flying fish clearly labeled fantasy; a readable, day/night-tested translucent computer kiosk that opens one original functional application; one physical enter/exit interaction; and performance/accessibility controls. Preserve all original actors, controls, saves, parking and routes. Independently test real arrival → walk → interact → exit → save/reload, including failure recovery and supported controls. Treat this as evidence for reusable materials and interactions, **not evidence that the district is completed**.

### Required first truly integrated district sample (after C/D gates)

Sanctuary Gateway → Aero Plaza → Bubble Fields edge → one working computer room → a small aerial fish migration route → an undergrass-view panel → path back into an existing zoo route. Add an active keeper/guide or mascot, functioning café counter or interaction, photo target, shop souvenir, accessible map label and returning NPC route. Verify player can accomplish something other than sightseeing.

### Rollout logic

- **Pass 0:** preserve controls, states, old art, old IDs; establish before/after capture and tests.
- **Pass 1:** improve existing park's small shared material/lighting/signage family *without* changing geometry.
- **Pass 2:** make future Aero identity native to world graph/style registry, original props and new content authoring.
- **Pass 3:** integrate global design with the one-shot Stage C future geography plan; protect other planned megaregions.
- **Pass 4:** restore and polish original district packages one at a time, keeping special local biome differences.
- **Pass 5:** build signature surreal areas in E; bring select fantasy motifs and gadgets back into ordinary spaces.
- **Pass 6:** continued refinement, new content and systematic visual QA through F.

**Priority rule:** on any actual given day, address crashes, game-breaking bugs, save corruption, external connectivity blockers and already-open A/B gates before speculative cosmetic expansion. Progressively execute Aero work that depends on current stage; don't make the overall vision an excuse to stop improving the playable build.

---
# PART III — DETAILED ADDITIVE REQUIREMENT REGISTER

Each item below is a proposed uniquely trackable requirement, not an implementation claim. The prefix `AERO-` is new and should be checked for collisions against the live repository before incorporation. Status: **PLANNED** unless verified otherwise.

## A. Art-direction governance and content authority

These are controlling art requirements; establish them early and carry them throughout A–F.

- [ ] **AERO-GOV-001 — Adopt Ratlaw Aero world identity.** The entire canonical game is styled as an ecologically optimistic, aquatic, botanical, gently retrofuturistic world; not a special-only theme.
- [ ] **AERO-GOV-002 — Protect Classic continuity.** Preserve original movement, camera, rig, asset IDs, saves, arrival, existing actors, playable content and all successful systems; stage C remains map-only.
- [ ] **AERO-GOV-003 — Keep zoo and animal sanctuary primary.** The main product remains an ethical, educational, physically explorable zoo and aquarium with extensions for travel, resort and fantasy.
- [ ] **AERO-GOV-004 — Define five intensity tiers.** Per-region tier 0–4 selection determines how naturalistic, architectural, glowing or physically impossible the locale may become.
- [ ] **AERO-GOV-005 — Author one global design bible.** Color, shape, light, prop, nature, signage, sound, interaction, device, character and fantasy vocabulary in a maintained reference.
- [ ] **AERO-GOV-006 — Author regional style cards.** Every region declares tier, biome, building kit, accent colors, nature, water, lighting, fantasy boundaries, audio and landmark hierarchy.
- [ ] **AERO-GOV-007 — Audit current rendered appearance.** Capture before screenshots and record gameplay visual defects; do not infer today's aesthetic quality from documents alone.
- [ ] **AERO-GOV-008 — Establish canonical concept archive.** Catalog all twenty owner images, detailed observations, permitted interpretation and which components inspire individual tasks.
- [ ] **AERO-GOV-009 — Create original intellectual property.** Replace copied platform branding, obsolete app screenshots, copyrighted songs and real product reproductions with fictional world-consistent equivalents.
- [ ] **AERO-GOV-010 — Respect authentic animal education.** Separate actual species knowledge, habitat biology, live streams and conservation exhibits from fictional flying fish and fantasy wildlife.
- [ ] **AERO-GOV-011 — Separate style from gameplay.** Restyling does not authorize movement physics, collision, controls, interactions, networking, economy or persistent save rewrites.
- [ ] **AERO-GOV-012 — Maintain regional variety.** Wetland, desert, forest, celestial, polar, urban and historical environments remain differentiated despite common world design DNA.
- [ ] **AERO-GOV-013 — Preserve quiet visual compositions.** The strongest scenes sometimes feature only one flower, a vista, a bench or a giant bubble; reject compulsive prop filling.
- [ ] **AERO-GOV-014 — Prevent clone architecture.** Each major pavilion/district uses distinctive original silhouettes and layouts rather than one glass box repeated everywhere.
- [ ] **AERO-GOV-015 — Create reviewable style palettes.** Store working palette options as art direction; verify actual in-game color/light across devices before locking token values.
- [ ] **AERO-GOV-016 — Create original mascot design bible.** Translucent little glass characters get distinct names, expressions and behaviors without replicating any existing mascot IP.
- [ ] **AERO-GOV-017 — Use consistent naming and signage.** Ratlaw identity must be legible on all attraction signs, maps, devices and merchandise without copying real software or technology marks.
- [ ] **AERO-GOV-018 — Distinguish feature status clearly.** Label concept, planned, implemented, visually accepted and gameplay accepted separately; no feature is implied complete by this document.
- [ ] **AERO-GOV-019 — Link previous obligations.** Aero rows link existing EXF, MG, DN, hotel, transport, photos, discovery, NPC, calendar and QA commitments; do not erase historical IDs.
- [ ] **AERO-GOV-020 — Make original water/nature central.** Real flora and watery spaces visually dominate the park more than abstract widgets or digital overlays.
- [ ] **AERO-GOV-021 — Adopt park-wide visual acceptance.** New code and art must pass style check before feature closure, while existing code remains playable and accepted functionality is preserved.
- [ ] **AERO-GOV-022 — Write an architecture-fit policy.** Tech should look built into safe, traversable structures; surreal objects need believable fictional anchors and player-facing affordances.
- [ ] **AERO-GOV-023 — Plan modular expansion sockets.** Future new districts can adopt the style through shared materials, kits and registries without editing every old scene.
- [ ] **AERO-GOV-024 — Define realistic vs fantasy signage.** Clearly label fictional sky ecosystems, speculative physics and fantasy aquarium activities as in-universe simulations or engineered habitats.
- [ ] **AERO-GOV-025 — Keep open creative room.** This is a minimum direction and backlog, not a ceiling; future inspirations may extend these original patterns without overwriting Classic.

## B. Visual composition, graphical language and user-facing identity

The aesthetic must be apparent from ordinary walking distance, not only close-up props or marketing screenshots.

- [ ] **AERO-ART-001 — Blue sky signature.** Create rich blue daytime skies, clear clouds, sun glow and airy distance without blowing out exposure.
- [ ] **AERO-ART-002 — Grass and meadow signature.** Establish crisp lush green lawns, varied blade clusters, realistic movement and tasteful saturation.
- [ ] **AERO-ART-003 — Glass silhouettes.** Introduce curved transparent roofs, spherical structures and floating transparent volumes with clearly readable edges.
- [ ] **AERO-ART-004 — Pearlescent highlight language.** Use gentle rainbow iridescence selectively on bubbles, furniture and ornate technology.
- [ ] **AERO-ART-005 — Rounded industrial design.** Consistent softer geometry for interactable gadgets, benches, kiosks, vehicles and building corners.
- [ ] **AERO-ART-006 — Aquatic eco motif family.** Integrate transparent water channels, reef-like patterning, leaf graphics, gentle waves and small globes sparingly.
- [ ] **AERO-ART-007 — Digital icon world.** Establish original glossy icon sculptures and panels based on the functional fictional Aero operating system.
- [ ] **AERO-ART-008 — Sunlit open-scene choreography.** Compose large empty lawns with clean distant buildings, individual flower focal points and clear routes.
- [ ] **AERO-ART-009 — Layered horizon design.** Use mountains, city skyline, tree lines, water and suspended glass forms for a memorable sense of depth.
- [ ] **AERO-ART-010 — Arrival first impression.** Parking-to-admission should foreshadow Ratlaw Aero via landscaping, small bubbles, refined glass signs and carefully framed vistas.
- [ ] **AERO-ART-011 — Distinct destination silhouettes.** Visitors should identify Aquarium, Aviary, Observatory, hotel and futuristic promenade without needing large labels.
- [ ] **AERO-ART-012 — Soft visual transitions.** Natural trails gradually gain architecture, signage, material accents and water before highly stylized urban spaces.
- [ ] **AERO-ART-013 — Rare shocking vistas.** Reserve unusual sky animals, impossible giant orbs or digital spillways for authored moments and discoverable reveals.
- [ ] **AERO-ART-014 — Macro-to-micro consistency.** Building scale, tabletop device scale, material response and sign families should look from the same authored world.
- [ ] **AERO-ART-015 — Daytime calm identity.** Even high-intensity districts need low-animation peaceful spaces with gentle nature sounds.
- [ ] **AERO-ART-016 — Nighttime alternate identity.** Cyan/blue/green luminous signage and window glow should transform surroundings without illegible black or blown-out neon.
- [ ] **AERO-ART-017 — Photo-friendly compositions.** Design framed vistas, meaningful scenic photo subjects and physical photo opportunities integrated with the existing camera system.
- [ ] **AERO-ART-018 — Water as navigation landmark.** Canals, fountains and lagoon edges can guide routes, not only decorate spaces.
- [ ] **AERO-ART-019 — Avoid sterile showroom emptiness.** Quiet empty nature is deliberate; public spaces need appropriate utility, shelter, seating, staff and signs.
- [ ] **AERO-ART-020 — Avoid visual clutter.** Limit simultaneous screens, particles, floating icons, text overlays and saturated accents in key player sightlines.
- [ ] **AERO-ART-021 — Character silhouette consistency.** Existing Classic character shapes remain recognizable while material, outfit and animation polishing is phased cautiously.
- [ ] **AERO-ART-022 — Poster and museum graphics.** Author original accessible ecological and technology poster art for exhibits, stations and science spaces.
- [ ] **AERO-ART-023 — Seasonal sky palette.** Apply actual weather/day-night transitions without destroying art direction; clouds and wet surfaces behave coherently.
- [ ] **AERO-ART-024 — Original device typography.** Choose an accessible, licensed or system font family with era-appropriate personality and legible text sizing.
- [ ] **AERO-ART-025 — Subtle romantic imagery.** Hearts, pink highlights, ribbons and flower motifs appear intentionally, especially around Rosewater, not on all zoo exhibits.
- [ ] **AERO-ART-026 — Environmental narrative consistency.** Visible futuristic ecological infrastructure should explain some park ecology rather than appearing as random props.
- [ ] **AERO-ART-027 — Layered foreground and distance.** Maintain readable wildlife foregrounds, midground paths/attractions and evocative yet performant distant skylines.
- [ ] **AERO-ART-028 — Screen-to-world artistic bridge.** Fictional interfaces and physical sculpture should share original iconographic forms.
- [ ] **AERO-ART-029 — Capture multi-height views.** Art direction includes pedestrian, seated, rooftop, vehicle and aerial perspectives where actual gameplay supports them.
- [ ] **AERO-ART-030 — Photo-mode style filters.** Create optional original look presets for souvenir photos without rewriting the default game lighting for everyone.

## C. Materials, modeling, shaders and graphics pipeline

First inspect actual rendering stack and performance. These are requirements, not assertions that capabilities currently exist.

- [ ] **AERO-MAT-001 — Reusable clear glass material.** Physically legible panes with correct sorting, depth, highlights and stable interior/exterior visibility.
- [ ] **AERO-MAT-002 — Colored acrylic family.** Translucent turquoise, lime, blue, purple and pink shells for gadgets, signs, furniture and kiosks.
- [ ] **AERO-MAT-003 — Iridescent soap bubble shader.** Fresnel rim, thickness tint, animated film hues, mild distortion and surface reflection as performance allows.
- [ ] **AERO-MAT-004 — Reflective chrome-glass spheres.** Water-dappled mirrored orbs that read correctly at daytime and nighttime, with pragmatic reflection fallback.
- [ ] **AERO-MAT-005 — Pearlescent ceramic surface.** A softer glossy material for sculptural fittings, decorative objects and Rosewater interiors.
- [ ] **AERO-MAT-006 — Brushed metal finishes.** Subtle alternative to universal chrome on structural parts and functional equipment.
- [ ] **AERO-MAT-007 — Glossy plastic finishes.** Visually distinguish premium retrofuturistic device plastic from transparent acrylic and mirrored metal.
- [ ] **AERO-MAT-008 — Textured warm materials.** Wood flooring, natural stone, upholstery and paths balance overuse of polished blue surfaces.
- [ ] **AERO-MAT-009 — Real water surface family.** Lake, aquarium, fountain, canal, underwater and suspended water each have suitable reflection, transparency and wave behavior.
- [ ] **AERO-MAT-010 — Water caustic projection.** Underwater-style caustics animate on surrounding walls and floors only where relevant and legible.
- [ ] **AERO-MAT-011 — Bubble-wall refraction.** Make physical walls of bubbles animate without becoming opaque distracting particle screens.
- [ ] **AERO-MAT-012 — Aquarium acrylic thickness.** Large tanks use believable structural edges, glass thickness cues and seam safety.
- [ ] **AERO-MAT-013 — Clean rounded geometry library.** Rebuild only new/visually defective assets selectively with reusable curved corners, rails and junctions.
- [ ] **AERO-MAT-014 — Vegetation material variance.** Naturalistic leaf textures, species silhouette, branch variation and wind responses rather than a single shiny green surface.
- [ ] **AERO-MAT-015 — Flower model family.** Sunflowers, daisies, coastal flowers and tropical blooms require distinct petals, stems and appropriate motion.
- [ ] **AERO-MAT-016 — Screen emissive surfaces.** Screens glow in a controllable fashion that does not light entire rooms unnaturally or become unreadable at night.
- [ ] **AERO-MAT-017 — Window tint families.** Aquarium/café/hotel/eco-lab/privacy glass each use an appropriate transmission and tint setting.
- [ ] **AERO-MAT-018 — Poster and sign substrate.** Legible printed or backlit signs integrated with physical mounts and real camera distance.
- [ ] **AERO-MAT-019 — Glow and bloom guardrails.** Selectable controlled bloom, no global clipping, no mandatory intense lens effects, separate accessible modes.
- [ ] **AERO-MAT-020 — Lens flare policy.** Use brief controlled highlights around strong actual sources; no repeated eye-level glare obstructing wildlife or text.
- [ ] **AERO-MAT-021 — Reflective floor constraints.** Reserve strong floor reflections for crafted interiors; normal zoo walkways and habitat ground remain grounded.
- [ ] **AERO-MAT-022 — Water-droplet decals.** Add subtle droplet or condensation effects to giant spheres, aquariums and windows where physically motivated.
- [ ] **AERO-MAT-023 — Particle-friendly glass.** Prevent z-fighting, depth-sorting inversion and invisible gameplay prompts behind transparent geometry.
- [ ] **AERO-MAT-024 — Material LOD/fallback.** Provide cheaper versions of glass, water, particles and reflection on weaker devices.
- [ ] **AERO-MAT-025 — Shape and normal audit.** Polish silhouette smoothing, highlights, normals, tangent behavior and scale against actual reference screenshots.
- [ ] **AERO-MAT-026 — Animated object transforms.** Reflections, rim effects and collision follow actual movement for rotating/gliding/bouncing props.
- [ ] **AERO-MAT-027 — Physical material interaction.** Acrylic, glass, metal, flora and water yield appropriate user/auditory response when touched or manipulated.
- [ ] **AERO-MAT-028 — Decal and sticker sets.** Original aquatic, floral, geographic and digital icon stickers for props, hotel decor and collectible customization.
- [ ] **AERO-MAT-029 — Unified asset authoring contract.** Record stable ID, source/procedural generator, style tier, scale, collisions, LOD, textures, license and expected behaviors.
- [ ] **AERO-MAT-030 — Shader regression screenshot set.** Keep fixed test scenes: midday meadow, indoor glass, night waterfront, underwater tank, busy plaza and low-end settings.

## D. Lighting, sky, weather and soundscape

No one-size-fits-all brightening pass: each space needs appropriate exposure, shadows, comfort and natural rhythm.

- [ ] **AERO-LIT-001 — Crisp midday sky.** Clear deep blue, believable clouds, light atmospheric haze and readable sunlit surfaces.
- [ ] **AERO-LIT-002 — Diffuse morning light.** Warm opening hours with softer shadow direction, dew and subtle blue-white architecture.
- [ ] **AERO-LIT-003 — Late afternoon glints.** Low-angle light catches reflective spheres, water, glass edges and glowing floral subjects.
- [ ] **AERO-LIT-004 — Pink sunset identity.** Rosewater Bay becomes especially pink at sunset while adjacent districts maintain believable color transition.
- [ ] **AERO-LIT-005 — Deep cyan nights.** Luminous glass buildings and aquariums under dark blue skies without flattening navigable terrain.
- [ ] **AERO-LIT-006 — Warm indoor refuge.** Hotels, cafés and private rooms can be cozy and warmly lit while belonging to Aero architecture.
- [ ] **AERO-LIT-007 — Practical light fixtures.** Luminous ceiling drops, flower-like lamps, ribbons and bubble lanterns are visible sources and interactable decor.
- [ ] **AERO-LIT-008 — Bioluminescent fantasy behavior.** Sky jellyfish and rare creatures generate subtle matching local glow when resources permit.
- [ ] **AERO-LIT-009 — Lighting continuity across doors.** Avoid abrupt exposure jumps through hotel doors, aquarium tunnels and nighttime concourses.
- [ ] **AERO-LIT-010 — Water reflection coordination.** Water highlights track light and sun orientation; maintain legibility and visual stability.
- [ ] **AERO-LIT-011 — Weather wetness language.** Rain darkens/reflects appropriate surfaces and creates droplets while respecting player comfort and performance.
- [ ] **AERO-LIT-012 — Wind and flora reaction.** Tree leaves, grass, suspended ornaments and small bubbles react in a consistent environmental manner.
- [ ] **AERO-LIT-013 — Cloud-based mood variety.** Clouds can change drama without turning every outdoor area into hazy visual noise.
- [ ] **AERO-LIT-014 — Sky fish atmospheric cues.** Airborne aquatic wildlife appears grounded in fictional sound and subtle refracted air rather than identical to normal birds.
- [ ] **AERO-LIT-015 — Outdoor sound layers.** Nature, fountain water, distant park activity and unobtrusive ambient synths mixed for location and weather.
- [ ] **AERO-LIT-016 — Gadget sound library.** Original rounded click/confirm/error/startup tones and physical equipment feedback, distinct per device family.
- [ ] **AERO-LIT-017 — Adaptive waterfront music.** Music responds to place, time and event without masking wildlife, dialogue or player-selected settings.
- [ ] **AERO-LIT-018 — Quiet mode and accessibility.** Independent ambience/music controls, captions, reduced flashes, low motion and fewer animated particles.
- [ ] **AERO-LIT-019 — No mandatory soundtrack looping.** Allow ambient silence, player-controlled music and varied long-term soundscapes in rest areas.
- [ ] **AERO-LIT-020 — Lighting lookbook acceptance.** Record same-angle full-day captures in normal, low and high supported settings and compare exposure/contrast.

## E. Architecture, transportation and public furniture

Create reusable construction systems, but keep the zoo and every regional biome visually distinct.

- [ ] **AERO-ARC-001 — Sanctuary arch kit.** White sweeping arches, accessible elevated junctions, integrated planter edges and realistic functional supports.
- [ ] **AERO-ARC-002 — Tinted glass arcade kit.** Multi-colored blue/green panels with sunlit reflections for entrance, labs and promenades.
- [ ] **AERO-ARC-003 — Aquarium dome kit.** Large transparent curved roofs and exhibits with believable frames and safe observation geometry.
- [ ] **AERO-ARC-004 — Glass tunnel kit.** Underwater, aerial, river and interior tunnels with coherent floor, light, reflection and collision.
- [ ] **AERO-ARC-005 — Future city skyline kit.** Distinct original towers, low pavilions, glass buildings and distant silhouettes; not repetitive facades.
- [ ] **AERO-ARC-006 — Rounded café pavilion kit.** Transparent seating enclosures, curved white walls, plants, water features, accessible counters.
- [ ] **AERO-ARC-007 — Translucent furniture family.** Working chairs, lounge tables, desks, shelves and display cases with consistent grip/collision/scale.
- [ ] **AERO-ARC-008 — Bubble-shaped seat family.** Some whimsical seats/benches inspired by translucent spheres; still support actual player seated pose.
- [ ] **AERO-ARC-009 — Eco-laboratory architecture.** Functional water testing, plant growth and fictional ecology exhibits with meaningful interactable equipment.
- [ ] **AERO-ARC-010 — Treetop observation structures.** Use the original style in aviary canopy lookouts without creating visually inappropriate wildlife habitats.
- [ ] **AERO-ARC-011 — Hotel modernization family.** Shared lighting/doors/signage/elevators and individually authored room personalities with existing Lantern Inn commitments.
- [ ] **AERO-ARC-012 — Aero transit shelters.** Curved transparent transit stops with working boarding queues, signage and route information.
- [ ] **AERO-ARC-013 — Futuristic ticket kiosk.** A physical device for tickets/reservations with clear accessibility, not a forced extra menu.
- [ ] **AERO-ARC-014 — Garden bench variants.** Comfortable actual seating placed on scenic routes; variation by region prevents prop cloning.
- [ ] **AERO-ARC-015 — Integrated planters.** Curved white/stone/acrylic borders with actual plant growth and reasonable path clearances.
- [ ] **AERO-ARC-016 — Glass railing and bridge family.** Collision/visibility-safe barriers for water promenades, rooftops, level crossings and globe routes.
- [ ] **AERO-ARC-017 — Curved rooftop terraces.** Hotels, restaurants and tech plazas gain real stair/lift access and attractive overlooks.
- [ ] **AERO-ARC-018 — White and wood contrast.** Warm timber decking and flooring keep hyper-clean glass corridors inviting and grounded.
- [ ] **AERO-ARC-019 — Aquatic signage pylons.** Original glossy water/globe signs with readable walking-direction information and standard icons.
- [ ] **AERO-ARC-020 — Underwater observation furniture.** Real benches and stations oriented to actual moving fish/habitats and working educational tools.
- [ ] **AERO-ARC-021 — Outdoor media display rules.** Screens are anchored and readable; floating interfaces occur primarily in authored fantasy/high-tech sites.
- [ ] **AERO-ARC-022 — Personal-room decor contracts.** Aero furniture can be bought, stored, placed, rotated, removed and persisted under actual room privacy rules.
- [ ] **AERO-ARC-023 — Restaurant exterior identity.** Dining areas remain distinguishable by cuisine, service, seating and biome, not identical glass boxes.
- [ ] **AERO-ARC-024 — Interactive aquarium furnishings.** Coffee tables, tanks, bubble walls and plant cases with correct fish volume, maintenance and safe collision.
- [ ] **AERO-ARC-025 — Vehicle styling families.** Round streamlined road vehicles, translucent transit shells and original Aqua/Chrome/Pink appearance options without altering driving physics.
- [ ] **AERO-ARC-026 — Go-kart visual update.** Streamlined bodywork, emissive track highlights and glazed viewing areas; preserve real race mechanics.
- [ ] **AERO-ARC-027 — Photobooth design kit.** Physical booths with curved trim, custom frames, actual controls, pose feedback and printed/digital results.
- [ ] **AERO-ARC-028 — Arcade cabinet design kit.** Original rounded cabinets and handhelds with real input, sound and readable screens, not identical timing-game facades.
- [ ] **AERO-ARC-029 — Aquarium bridge and skyrail supports.** Functional accessible connections through suspended or elevated transparent passageways.
- [ ] **AERO-ARC-030 — Ocean promenade edge kit.** Visible coastline, step-free routes, docks, decks and safe water-boundary interactions.
- [ ] **AERO-ARC-031 — Glass city residential variation.** Different public/shop/hotel/office-like exteriors and interiors with meaningful access control and purpose.
- [ ] **AERO-ARC-032 — Garden hotel lobby.** A large restful green interior blending water walls, natural daylight, glass, plant beds and actual staff service.
- [ ] **AERO-ARC-033 — Museum display architecture.** Original science/technology exhibits set inside physical display cases with working content and accessible text.
- [ ] **AERO-ARC-034 — Architectural failure checklist.** Check glass collisions, transparent floor readability, reflection visibility, staircase clearance, object occlusion and entrances.
- [ ] **AERO-ARC-035 — District skyline vistas.** Plan which major buildings and giant bubbles are visible from adjoining areas and transit routes.

## F. Landscape, water geography, plants and meaningful negative space

Nature is the main visual ingredient; this part should not be skipped in favor of electronics.

- [ ] **AERO-LAND-001 — Sunflower Expanse.** Vast accessible lawn with a few individually detailed sunflowers, distant skyline and gentle environmental movement.
- [ ] **AERO-LAND-002 — Quiet Fields.** A peaceful bench-and-meadow area with minimal crowd/UI/particle density and no mandatory activity.
- [ ] **AERO-LAND-003 — Daisy and wildflower beds.** Original scattered flowers in public landscapes with true close-up visual quality.
- [ ] **AERO-LAND-004 — Blue butterfly meadows.** Seasonal butterfly flights that respond to flowers and player proximity without constant noise.
- [ ] **AERO-LAND-005 — Authentic ecological planting.** Regional biome-appropriate plant collections for ordinary exhibits; fantasy gardens get explicitly fictional plants.
- [ ] **AERO-LAND-006 — Lawn terrain variation.** Gentle rolling hills, paths, banks and micro-topography rather than one empty flat green plane.
- [ ] **AERO-LAND-007 — Waterline Meadow.** An authored fantasy area where a horizontal water plane intersects grass and fish are visible within.
- [ ] **AERO-LAND-008 — Undergrass Aquarium.** Design accessible safely bounded glass/suspended-water observation spaces beneath patches of visible lawn.
- [ ] **AERO-LAND-009 — Liquid Horizon.** A surreal lake or shore that visually merges with the sky at chosen viewpoints, while navigation remains understandable.
- [ ] **AERO-LAND-010 — Mirror Sphere Garden.** Different size dew-covered chrome-glass orbs cast readable contact/shadows and offer occasional secret clues.
- [ ] **AERO-LAND-011 — Glass greenhouse.** Sunlit botanical atrium with identifiable plant growth and functioning educational/maintenance activities.
- [ ] **AERO-LAND-012 — Terraced flower beds.** Water/greenery around glass buildings and white architectural stairs, not decoration randomly scattered in habitats.
- [ ] **AERO-LAND-013 — Waterfall gorge Aero touches.** Natural geology stays natural while observation platforms, handrails and lifts share park-wide design vocabulary.
- [ ] **AERO-LAND-014 — Rainforest canopy restraint.** Subtle glass/white observation points and eco displays; the actual tree canopy remains visually dominant.
- [ ] **AERO-LAND-015 — Desert oasis restraint.** Glass shade structures, soft water features and original signage; desert colors and forms stay appropriate.
- [ ] **AERO-LAND-016 — Polar and alpine restraint.** Icy blue and pearl science structures while snow/ice textures, topography and atmosphere remain intact.
- [ ] **AERO-LAND-017 — Coastal ecology transition.** Wetlands, dunes and marsh reach the futuristic ocean promenade through ecologically meaningful gradients.
- [ ] **AERO-LAND-018 — Green rooftop systems.** Physical planted roofs, rooftop rainwater elements and visible eco-tech integrated into accessible public areas.
- [ ] **AERO-LAND-019 — Water-and-light seating courts.** Rest areas use fountain/mosaic geometry, functioning seats and gentle acoustics.
- [ ] **AERO-LAND-020 — Glowing nighttime botanical trails.** Some route elements light safely, with low-glare fittings and reduced-flash accessible option.
- [ ] **AERO-LAND-021 — Outdoor scenic photography.** Photo subjects at emblematic sunflowers, spheres, skyfish observation places, bridges, flowers and vistas.
- [ ] **AERO-LAND-022 — Plant conservation lab.** A playable small greenhouse job/educational activity rather than a decorative non-enterable facade.
- [ ] **AERO-LAND-023 — Weather-specific meadow detail.** Dew, breeze and gentle rain effects matched to available performance budgets.
- [ ] **AERO-LAND-024 — Sightline and route restraint.** Preserve broad vistas by carefully locating high-rise silhouettes, screens and dense decorations.
- [ ] **AERO-LAND-025 — Vegetation system scale tests.** LOD, instancing, foliage shadow budget and camera collision must hold in large traversable green spaces.

## G. Realistic wildlife, fantasy sky fauna and animal animation

Naturalistic animal exhibits keep scientific integrity. All impossible wildlife behaviors are explicitly authored fantasy within designated ecosystems.

- [ ] **AERO-BIO-001 — Real zoo care integrity.** Existing animals, habitats, conservation messages, enrichment, movement/rig systems and feeds stay intact through visual upgrades.
- [ ] **AERO-BIO-002 — Fantasy species namespace.** Mark any sky-swimming or supernatural appearance `fantasy/simulated` in art, registry, field guide and education.
- [ ] **AERO-BIO-003 — Aerial penguin colony.** Groups swim through air around bridges and observation platforms with grounded flock/spatial behavior.
- [ ] **AERO-BIO-004 — Aerial tropical fish schools.** Small schooling tropical species move in formations, split and reform around structures.
- [ ] **AERO-BIO-005 — Sky manta ray routes.** Large rays glide above public routes at safe readable distances and can be viewed from observatories.
- [ ] **AERO-BIO-006 — Floating jellyfish garden.** Translucent fantasy jellies drift near illuminated architecture and glow gently after dark.
- [ ] **AERO-BIO-007 — Fantasy sky whale.** A rare huge creature passes high above the skyline, with a distinctive event and photo opportunity.
- [ ] **AERO-BIO-008 — Pink dolphin lagoon.** Rosewater Bay animals leap and play in normal water and selected clearly fictional aerial moments.
- [ ] **AERO-BIO-009 — Pink koi habitat.** Original iridescent fantasy coloration in chosen ponds and water channels; retain realistic real-species panels elsewhere.
- [ ] **AERO-BIO-010 — Sky turtle routes.** Occasional fantasy turtles travel between aerial water zones, with slower and distinct animation.
- [ ] **AERO-BIO-011 — Flying seabird coexistence.** Ordinary birds and surreal water animals may occupy shared overhead scenes while still retaining distinct behavior.
- [ ] **AERO-BIO-012 — Bubble-contained animal habitat.** A small documented fantasy creature swims in a large moving sphere with plausible procedural bounds.
- [ ] **AERO-BIO-013 — Creature flock spacing.** Prevent overlaps, jitter, stuck fish, through-building passes, sudden teleportation or abrupt unnatural heading flips.
- [ ] **AERO-BIO-014 — Near-player curiosity.** Aerial animals investigate from a distance and react without constant collision, harassment or forced interaction.
- [ ] **AERO-BIO-015 — Air-water transition animations.** Swim, dive, leap, ripple and splash sequences blend for fantasy animals as they enter/exit suspended water.
- [ ] **AERO-BIO-016 — Dolphin and penguin social play.** Visible pair/group behavior and environmental interaction beyond one animation loop.
- [ ] **AERO-BIO-017 — Wildlife resting/roosting targets.** Actual registered places where selected fantasy animals gather at time-of-day intervals.
- [ ] **AERO-BIO-018 — Timed migrations.** Authored daily/weekly skyfish and ray migration routes with arrival, duration, leaving and repeated variation.
- [ ] **AERO-BIO-019 — Rare event integrity.** A rare wildlife encounter has traceable scheduler and one-time discovery semantics rather than random fake completion.
- [ ] **AERO-BIO-020 — Photo-aware behaviors.** Camera records a real visible animal and behavior with stable IDs, not a menu-only awarded discovery.
- [ ] **AERO-BIO-021 — Species-specific shadow rules.** Large aerial fauna can cast subtle environment shadows without obscuring play or causing graphical instability.
- [ ] **AERO-BIO-022 — Fantasy habitat audio.** Distinct waterlike ethereal sounds blended under ordinary nature and controllable in settings.
- [ ] **AERO-BIO-023 — Creature feeding/observation.** Where appropriate, offer guided fictional aquarium care/education with no assertion that real animals fly.
- [ ] **AERO-BIO-024 — Animal path developer tools.** Inspect routes, social targets, animation state, collision volumes and frame cost in DEVMENU test sessions.
- [ ] **AERO-BIO-025 — Offscreen simulation bounds.** Avoid simulating thousands of high-detail fish at full cost outside actual observed region.
- [ ] **AERO-BIO-026 — Crowd-wildlife separation.** Fantasy fauna, visitor NPCs and player paths avoid unsafe-looking impacts or constant visual occlusion.
- [ ] **AERO-BIO-027 — Education differentiation.** Real scientific species pages retain accuracy and provenance; fantastical wildlife entries have clear fictional park-lore labels.
- [ ] **AERO-BIO-028 — Weather-responsive fauna.** Skyfish, butterfly and jelly migration frequency can respond to shared weather/time where thematically coherent.
- [ ] **AERO-BIO-029 — Independent two-player visibility.** Visible fantasy fauna and encounters share consistent bounded state with guests where appropriate; private photo rewards remain separate.

## H. Bubble physics, globes, suspended water and impossible environments

Major signature experience. Prototype basic shader and one controlled interactive bubble before expanding mechanics.

- [ ] **AERO-BUB-001 — Giant landmark Aero Bubble.** A truly enormous skyline landmark, viewable from adjacent regions and eventually accessible from inside.
- [ ] **AERO-BUB-002 — Transparent globe interior.** Create a walkable internal environment within the giant bubble with safe loading, entry, exit and return.
- [ ] **AERO-BUB-003 — Bubble Fields.** Populate a curated rolling meadow with different sizes and speeds of floating bubbles.
- [ ] **AERO-BUB-004 — Bubble wand.** A physical collectible item that produces actual visible persistent-for-a-time bubbles with controls and feedback.
- [ ] **AERO-BUB-005 — Bubble recipe collection.** Different in-game crafted or bought bubble solutions change color, size, lifetime, buoyancy and surface response.
- [ ] **AERO-BUB-006 — Rideable transport bubble.** A large bubble accepts a seated player, carries them along a defined route and allows safe dismount.
- [ ] **AERO-BUB-007 — Bubble bounce playground.** Elastic platforms deform and launch players via authored safe interaction and existing movement/camera contracts.
- [ ] **AERO-BUB-008 — Bubble popping.** Particles, sound, splash or residue and player feedback occur only on legitimate interaction; no reward exploit.
- [ ] **AERO-BUB-009 — Bubble weather.** Rare events spawn managed swarms of small bubbles that drift with wind and fade under load constraints.
- [ ] **AERO-BUB-010 — Bubble gravity variant.** Certain large bubbles carry low-gravity or suspended movement experience in clearly designated fantasy zones.
- [ ] **AERO-BUB-011 — Cooperative bubble puzzles.** Two players position/timing bubbles together; single-player alternative always exists where story progression requires completion.
- [ ] **AERO-BUB-012 — Bubble shape experimentation.** Advanced craft lets players combine spheres for temporary structures, without flooding world save or collision state.
- [ ] **AERO-BUB-013 — Heart-shaped bubbles.** Rosewater Bay can host gentle heart-shaped bubbles containing effects, flowers and collectible surprises.
- [ ] **AERO-BUB-014 — Embedded flora bubble.** A small terrarium or tiny plant ecosystem inside a hovering sphere with close-up observation.
- [ ] **AERO-BUB-015 — Embedded aquarium bubble.** Fish swim inside a genuinely bounded transparent sphere, with correct orientation and safe camera views.
- [ ] **AERO-BUB-016 — Dewdrop reflective orb.** Large chrome-blue reflecting sphere with surface droplets, day/night highlights and grounded proximity cues.
- [ ] **AERO-BUB-017 — Secret reflection sphere.** A rare mirror orb displays altered environmental clues with a discoverable puzzle and accessible alternate cue.
- [ ] **AERO-BUB-018 — Physical Earth globe.** Large suspended planetary globe at Sanctuary entrance, with original graphic and plausible rotation.
- [ ] **AERO-BUB-019 — Living Earth sphere exhibit.** An explorable or interactable globe with clouds, ecosystems and original educational content.
- [ ] **AERO-BUB-020 — Gravity Fountain.** A managed surreal water feature flows upward through carefully bounded paths and returns to a basin.
- [ ] **AERO-BUB-021 — Floating water tube network.** Transparent aerial tubes visibly transport aquatic creatures across the district and have believable connections.
- [ ] **AERO-BUB-022 — Water screen spill.** An immense original computer/display emits an authored real flowing water channel into public fountain infrastructure.
- [ ] **AERO-BUB-023 — Water-air swimming pocket.** An explicit safe portal changes movement mode temporarily; normal gravity and collision restore correctly on exit.
- [ ] **AERO-BUB-024 — Undergrass water surface.** Viewed through transparent grass/ground sections, fish and water occupy a separate vertical depth zone.
- [ ] **AERO-BUB-025 — Bubble transit network.** Registered stops, route signs, travel time, accessibility, boarding and safe arrival, not teleport via arbitrary menu.
- [ ] **AERO-BUB-026 — Bubble wildlife interaction.** Fish, jellies and penguins occasionally approach or pass through compatible bubble volumes when authored.
- [ ] **AERO-BUB-027 — Bubble sunlight shimmer.** Rim tint, lens highlight and mild rainbow oscillation change with light and viewpoint within budget.
- [ ] **AERO-BUB-028 — Bubble surface close-up QA.** Transparency sort, camera clipping, occluded prompts, overlapping spheres and collision all tested in actual play.
- [ ] **AERO-BUB-029 — Bubble load shed.** On weak hardware reduce counts/quality but retain the signature giant bubble and essential gameplay affordances.
- [ ] **AERO-BUB-030 — Bubble persistence and restoration.** Transport, collectibles and puzzles recover from save/reload, disconnect, interruption and normal exit without stuck states.

## I. Fictional retrofuturist devices, working computers and digital-world interaction

Every large device is a model the player can physically approach, sit at, switch on, use, quit and revisit. Invent original interfaces and names.

- [ ] **AERO-DEV-001 — Fictional AeroOS.** Create the original Ratlaw desktop interface with functional navigation, windows, icons, settings and persistence.
- [ ] **AERO-DEV-002 — Aqua computer shell.** Translucent turquoise/blue curved desktop chassis with keyboard, mouse and monitor as an interactive world object.
- [ ] **AERO-DEV-003 — Rosewater computer shell.** Soft pink variant, distinct casing and lighting, using the same tested application APIs.
- [ ] **AERO-DEV-004 — Computer physical affordance.** Visible chair, power button, screen, keyboard input and exit prompt; actual player seated pose where supported.
- [ ] **AERO-DEV-005 — Personal desktop wallpaper.** Choose from original aquarium, sky, bubble, sunflower, pink waterfront and nature views.
- [ ] **AERO-DEV-006 — Aquarium screensaver.** Animated fish and water with power-saving behavior, original graphics and no copyrighted footage.
- [ ] **AERO-DEV-007 — Bubble screensaver.** Floating glass bubbles and drifting lighting; safe performance in open background sessions.
- [ ] **AERO-DEV-008 — Original classic puzzle programs.** Implement distinct tile-matching, minesweeper-like, solitaire-like and simple painting games with original art/rules where appropriate.
- [ ] **AERO-DEV-009 — Playable desktop terrarium.** Maintain a small plant or fish ecosystem through actual simulation, maintenance and visits.
- [ ] **AERO-DEV-010 — File/folder and save system.** Give fictional app data and collectibles stable personal save ownership and bounded disk usage.
- [ ] **AERO-DEV-011 — Portable music player.** Collect, equip and play original/licensed in-game audio in a distinct physical gadget.
- [ ] **AERO-DEV-012 — Music library and playlists.** Players can curate tracks, shuffle, pause, view titles and keep independent volume settings.
- [ ] **AERO-DEV-013 — Portable music player variants.** Aqua, lime, chrome and pink shells and wrist/hand props with proper animation.
- [ ] **AERO-DEV-014 — Mini-disc and CD collection.** Genuine collectible media object models; insert into compatible original fictional devices to unlock intended content.
- [ ] **AERO-DEV-015 — Disc display shelves.** Physical album and disc collections can be mounted in personal rooms, museum cases and guest suites. First bounded private guest-room shelf passed physical desktop and portrait mounting/retrieval, rollback, cold reload and Classic regressions (B99; [acceptance](BATCH99_ROOM_MEDIA_DISPLAY_ACCEPTANCE.md)); Owner-local physical museum cabinet mounted/retrieved two owned media editions with rollback, cold reload, actual desktop/portrait touch and Classic regressions (B100; [acceptance](BATCH100_MUSEUM_MEDIA_DISPLAY_ACCEPTANCE.md)); Celestial suite owner-private physical four-slot bounded shelf (B101; [acceptance](BATCH101_SUITE_MEDIA_DISPLAY_ACCEPTANCE.md)) passed actual desktop/portrait mount, retrieval, rollback and cold reload; other guest-suite displays and shared-world exhibition scope remain open.
- [ ] **AERO-DEV-016 — Translucent phone prop.** A fictional retro phone with original screens and secondary information functions, without replacing existing park smartphone systems. B102 adds the physical museum Aqua Signal handset with power, four original live information pages, next and off; broader scope remains open (not an owned or networked phone).
- [ ] **AERO-DEV-017 — Translucent handheld game device.** A functional original portable minigame platform with proper power/menu/exit behavior. B103 adds the Tide Pocket museum handset with physical PWR/left/right/A/menu, two original complete minigames (Tide Catch and Bubble Circuit), score/result/replay/exit and no link to existing inventory or smartphone. Verified physical interactions and complete minigames in desktop and portrait touch, 151 smoke tests, rendered screen inspections and prior museum/phone/garden/inn regressions. Museum demonstration only; portable ownership and wider platform scope remain open.
- [ ] **AERO-DEV-018 — Interactive gadget museum.** Show original licensed/original gadgets with functioning demos and contextual educational signage. B104 adds the original Prism Relay educational instrument: physically modeled R/G/B and reset controls, real eight-state additive light mixing, named readouts and explanatory plaque; exact desktop and portrait touch, visual and previous gadget/museum/garden/inn tests pass. Museum collection scope remains open; no ownership or public multiplayer claim.
- [ ] **AERO-DEV-019 — Holographic windows.** Selected high-tech spaces allow draggable floating screens physically placed in world space, with clear controls. B105 adds one original museum Holo Window: physical projector, bounded glass-plane motion, mouse/touch drag and keyboard controls, reset/release and reach/interrupt boundaries. Verified desktop, continuous portrait touch, camera/visual inspection and full smoke suite; [acceptance](BATCH105_HOLO_WINDOW_ACCEPTANCE.md). Wider spaces, ownership and shared-world state remain open.
- [ ] **AERO-DEV-020 — Screenbreak water portal.** An authored monitor is visibly tied to a waterfall and opens a contained fantasy water room/interaction. B106 adds the functional Moonlight fountain screen portal, visible original animated fish and water spill, separate contained 3D aquarium world, real movement and exact normal/emergency return; physical desktop/portrait and original swim regression passed. [Acceptance](BATCH106_SCREENBREAK_ACCEPTANCE.md). Wider Screenbreak Explorer puzzle, public-entry verification and shared-world scope stay separate.
- [ ] **AERO-DEV-021 — Living Desktop portal.** Player enters a miniature fictional wallpaper world from a working computer; safe transfer and exact return. **B108 partial:** public Willow AquaOS pink key opens selected bounded wallpaper scene; two themes tested with real mouse/touch entry, walking and exact return, six themes smoke-tested. Further visual depth, other real theme visits and multiplayer remain unverified.
- [ ] **AERO-DEV-022 — Digital plant terrarium.** Technological plant growth station with lighting/watering settings and visible botanical change.
- [ ] **AERO-DEV-023 — Floating music icons.** In music-focused areas, original decorative note-like forms react subtly to actual track events, with reduced-motion mode. **B109 partial:** original aqua/glass note forms above active jukebox, driven by actual existing audible scheduler events, with a static reduced-motion display. Desktop keyboard and portrait touch select/play/stop verified; broader music-area integration remains open. [Acceptance](BATCH109_MUSIC_ICONS_ACCEPTANCE.md).
- [ ] **AERO-DEV-024 — Aero gadget repair.** Playable inspection, component selection and actual restored-state behavior; not a random menu result. **B110 partial:** original physical Aqua Pulse bench with three fault cycles, inspect/select/fit/test/reset, actual powered ring and rotor, reduced motion, desktop and portrait controls verified; mobile close-up framing and further repairs remain open. [Acceptance](BATCH110_GADGET_REPAIR_ACCEPTANCE.md).
- [ ] **AERO-DEV-025 — Portable camera skin.** Aesthetic gadget options link to actual canonical camera/photo claims, not a disconnected duplicate camera. **B111 partial:** four optional physical camera finishes, canonical rig and photo capture, save/reload and desktop/portrait controls verified; broader district validation remains open. [Acceptance](BATCH111_CAMERA_SKIN_ACCEPTANCE.md).
- [ ] **AERO-DEV-026 — Original avatar symbols.** Friendly transparent person-like figures/icons in art and physical interactive installations. **B112 partial:** physical three-symbol museum display; real mutually exclusive pose/light selection and desktop/portrait controls verified, wider visual integration remains open. [Acceptance](BATCH112_AVATAR_SIGNALS_ACCEPTANCE.md).
- [ ] **AERO-DEV-027 — Computing jobs.** Small working technician or aquarium-control desk jobs with meaningful loops, schedules and rewards. **B113 partial:** physical Aqua Control calibration desk in Wildlands museum, three adjustable visible training-tank settings, 08:00–17:00 park-time shift, one $3 owner-bound daily reward, exact desktop/mobile real input and save protection. [Acceptance](BATCH113_TANK_JOB_ACCEPTANCE.md). Further job types and shared-world scheduling remain open.
- [ ] **AERO-DEV-028 — Device UI accessibility.** High-contrast skins, scalable type, keyboard/gamepad/touch access where supported, no reliance on color alone. **B114 partial:** physical Aqua Control DISPLAY button cycles standard, high contrast and large high-contrast type; explicit OK/SET readings and accessible textual notices; actual keyboard and portrait touch checked, reward/save state protected. [Acceptance](BATCH114_DEVICE_ACCESSIBILITY_ACCEPTANCE.md). **B115 partial:** Aqua Signal handset has physical TEXT control, true contrast and large type, explicit ON/OFF, repeated current information; desktop and portrait touch verified. [Acceptance](BATCH115_SIGNAL_ACCESSIBILITY_ACCEPTANCE.md). **B116 partial:** Tide Pocket museum handheld has physical TEXT control, high contrast and larger labels, numbered target/net and ON/OFF cells; both physical inputs and original game results verified. [Acceptance](BATCH116_TIDE_POCKET_ACCESSIBILITY_ACCEPTANCE.md). **B117 partial:** all three museum devices share a saved local-browser display preference separate from gameplay saves; actual desktop and portrait physical gameplay and cold reload verified. [Acceptance](BATCH117_SHARED_MUSEUM_DISPLAY_ACCEPTANCE.md). **B118 partial:** Prism Relay now has a physical TEXT control sharing the same local-browser preference, with explicit R/G/B ON/OFF, genuine large type and high contrast while preserving the original color swatch. Physical keyboard and touch, cold reload and exact life-save preservation verified. [Acceptance](BATCH118_PRISM_RELAY_ACCESSIBILITY_ACCEPTANCE.md). **B119 partial:** Living Desktop wallpaper pockets inherit the shared museum display preference, with high-contrast return sign and utility HUD, enlarged physical signage and large action-button text, and intact original portal movement/return. Actual desktop and portrait touch with seeded local display preference verified. [Acceptance](BATCH119_LIVING_DISPLAY_ACCESSIBILITY_ACCEPTANCE.md). **B120 partial:** public and private physical AquaOS black text key shares browser-local display modes; desktop and status ribbon offer high contrast and genuine large text. Actual public keyboard and private keyboard/portrait touch with original app regressions verified. [Acceptance](BATCH120_AQUAOS_DESKTOP_ACCESSIBILITY_ACCEPTANCE.md). **B121 partial:** Pearl Pairs active app redraws with explicit OPEN/MATCHED text, visible focus and genuine larger labels, preserving hidden information, board state and save; actual physical E and portrait touch and full private device regression passed. [Acceptance](BATCH121_PEARL_PAIRS_ACCESSIBILITY_ACCEPTANCE.md). **B122 partial:** Reef Survey active app uses the shared physical TEXT key, explicit CLEAR/FLAGGED/HAZARD and numeric counts, high contrast, larger type and visible focus without hidden-tile disclosure; actual physical desktop and portrait touch and full private terminal regression passed. [Acceptance](BATCH122_REEF_SURVEY_ACCESSIBILITY_ACCEPTANCE.md). Remaining other AquaOS application-specific skins, device families, complete mobile framing and gamepad remain open. **B123 partial:** actual active Mosaic Studio adds high-contrast and large type plus explicit tile color and selected brush labels; physical desktop/touch and full private save regression verified. [Acceptance](BATCH123_MOSAIC_ACCESSIBILITY_ACCEPTANCE.md). **B124 partial:** Tide Stacks uses the same physical TEXT key with explicitly named tide and reserve rank, progress and readiness, larger contrast labels and visible selected reserve. Actual physical desktop and portrait touch preserve exact cards, cursor, undo and save; full private-terminal regression passed. [Acceptance](BATCH124_TIDE_STACKS_ACCESSIBILITY_ACCEPTANCE.md). **B125 partial:** My Files activates the shared TEXT key for file list and read-only previews, with explicit selected file, numeric storage and named Mosaic tile colors. Actual physical desktop and portrait touch and full private-terminal save regression passed. [Acceptance](BATCH125_MY_FILES_ACCESSIBILITY_ACCEPTANCE.md).
- [ ] **AERO-DEV-029 — Digital UI lore integration.** App names, icons, hardware and environmental display motifs have a consistent fictional product family.
- [ ] **AERO-DEV-030 — No proprietary copies.** Do not embed Windows XP logos, Microsoft/Nokia/Apple branding, copied menus, existing songs or trademarked product visuals as finished assets.

## J. World regions, district identity and geographic integration

The master-map redesign occurs in C only, then each region is completed in D/E. Aero is broadly distributed, not restricted to these named fantasy areas.

- [ ] **AERO-LOC-001 — Aero Plaza.** Create the central public hub with clear routes, globe sculptures, fountains, staff and readable attractions map.
- [ ] **AERO-LOC-002 — Sanctuary Gateway.** Sweeping white arches, glass panels, botanical planters, suspended Earth globe and mascot greeting/guide flow.
- [ ] **AERO-LOC-003 — Sanctuary Gardens.** Quiet high-design hedges, tiny water features, white walls, functioning seats and accessible loop route.
- [ ] **AERO-LOC-004 — Colorful Character Plaza.** Small glass mascot settlement with shops, social interactions, personalities and routine movement.
- [ ] **AERO-LOC-005 — Bubble Fields.** Traversable open hills with bubbles, play and scenic rests, not a static unwalkable scene.
- [ ] **AERO-LOC-006 — Great Aero Bubble.** World-visible monument with future expansion to an explorable interior and fantasy challenge.
- [ ] **AERO-LOC-007 — Glass City.** Multiple coherent buildings, distinct venues, usable interiors, walkable street network and views.
- [ ] **AERO-LOC-008 — Sky Aquarium.** Deliberate fantasy aerial habitat featuring swimming fish, penguins, jellies and rays with information and observation.
- [ ] **AERO-LOC-009 — Aqua Atrium.** Indoor plant-and-water public hall featuring glass stairs/lifts, observation areas and real attractions.
- [ ] **AERO-LOC-010 — Cloud Observatory.** Elevated observation site for aerial wildlife migrations, telescopes/binoculars and photography.
- [ ] **AERO-LOC-011 — Liquid Horizon Bay.** Surreal water-to-sky vista with safe routes and preserved ordinary park navigation.
- [ ] **AERO-LOC-012 — Sunflower Expanse.** Sparse lush meadow, distant skyline and botanical photo opportunities.
- [ ] **AERO-LOC-013 — Waterline Meadow.** Clearly fictional grass/water overlap with walkable submerged observation route.
- [ ] **AERO-LOC-014 — Quiet Fields.** Free-roam peaceful low-clutter rest zone with seating, subtle audio, weather and collectible discoveries.
- [ ] **AERO-LOC-015 — Dewdrop Sphere Park.** Overlook with mirrored giant orbs, subtle clues, lush grass and space to enjoy reflections.
- [ ] **AERO-LOC-016 — Aqua Computer Lab.** Working desktop computer gallery, device repairs, gaming stations and display-based aquarium interactions.
- [ ] **AERO-LOC-017 — Blue Night Workstation.** After-dark glass-and-plant technology interior with aquatic light effects and functional computer tools.
- [ ] **AERO-LOC-018 — Aero Café.** Functional staff service, seating, eating, social visits, music and scenic windows.
- [ ] **AERO-LOC-019 — Aqua Hotel.** Larger resort with public lobby, room choices, real working objects and clear links to existing Lantern Inn plans.
- [ ] **AERO-LOC-020 — Aero Arcade.** Real game-within-game cabinets and small community social events, each with distinct gameplay.
- [ ] **AERO-LOC-021 — Bubbleworks Factory.** Public tours and playable crafting/engineering of different bubbles with visible equipment.
- [ ] **AERO-LOC-022 — Aero Future Museum.** Retrofuturist eco-technology exhibits and interactive demonstrations grounded in original fictional history.
- [ ] **AERO-LOC-023 — Glasshouse Restaurant.** Distinct menu/service, round architecture, aquarium walls, staff, booking and real dining.
- [ ] **AERO-LOC-024 — Aqua Music Lounge.** Actual listening experience, track controls, responsive visualizations and scheduled performances.
- [ ] **AERO-LOC-025 — Butterfly Gardens.** Plant nurturing, butterfly ecology, photo collection and relaxing walks.
- [ ] **AERO-LOC-026 — Rosewater Bay.** A coherent pink-and-aqua waterfront neighborhood rather than a global pink postprocessing filter.
- [ ] **AERO-LOC-027 — Rosewater Promenade.** Shops, working restaurants, collectible tech stalls, benches, decorative hearts and sea views.
- [ ] **AERO-LOC-028 — Pink Dolphin Lagoon.** Fictional fantasy dolphin habitat with underwater and aerial interactions plus photo/education division.
- [ ] **AERO-LOC-029 — Iridescent Koi Gardens.** Pink/silver koi waters, feeding/observation behaviors, reflection design and cooperative garden activity.
- [ ] **AERO-LOC-030 — Rosewater Computer Café.** Physical pink computer lab, fictional pink desktop OS themes, arcade/minigame stations and music.
- [ ] **AERO-LOC-031 — Pink Sea Hotel.** Individually decorated private rooms, working computers, aquarium decor, lighting and reservation system.
- [ ] **AERO-LOC-032 — Pinkwave Music Pier.** Working music venue, day/night program, dance or rhythm attraction, original audio and clear event schedule.
- [ ] **AERO-LOC-033 — Bubbleheart Photo Studio.** Actual physical photos, poses, frame/sticker styles and partner session consent.
- [ ] **AERO-LOC-034 — Pink Tide Night Festival.** Authored recurring luminous dolphins, pink bubbles, decorative light, music and photo goals.
- [ ] **AERO-LOC-035 — Dolphin Dream Ride.** Gentle water/track ride with physically visible fantasy dolphins and original music.
- [ ] **AERO-LOC-036 — Hidden Digital Aquarium.** A screen-world secret region with marine puzzles, distinct visual laws and exact safe return.
- [ ] **AERO-LOC-037 — Future sky transit hub.** Working registered bubble-based transport with gates, clear stops, route options and discoverable entrances.
- [ ] **AERO-LOC-038 — Naturalistic Wildlands integration.** Grass/sky/visitor pavilions transform aesthetically while animal habitat and conservation remain natural.
- [ ] **AERO-LOC-039 — Great Aviary integration.** Clean observatories, glass tunnels, eco-tech and selected butterflies, but real species keep accurate movement.
- [ ] **AERO-LOC-040 — World Ocean integration.** Aquarium becomes the strongest everyday Aero anchor through original curving glass, lighting, water and physical exhibitions.
- [ ] **AERO-LOC-041 — Hidden Kingdom integration.** Caves/reptiles/bats retain unique dark ecology; selective luminous science interfaces support rather than flatten mystery.
- [ ] **AERO-LOC-042 — Celestial Observatory integration.** Glass astronomy domes, rotating planet sculpture, illuminated displays and original modern science equipment, no astronomy misinformation.
- [ ] **AERO-LOC-043 — Lake/coast/river future integration.** Central lake, canals, beach, river delta and transport naturally use water, glass and aqua signage with regional personality.
- [ ] **AERO-LOC-044 — Mountain/desert/polar future integration.** Use same materials/technology vocabulary sparingly, preserving each region's climate, geography and authenticity.
- [ ] **AERO-LOC-045 — Time Machine historical zone.** Original Classic/era geography and aesthetics remain an intentional historic contrast, not forced into futuristic material treatment.

## K. Businesses, rooms, park life and activities inside the world

Venues cannot be purely decorative: link physical interactions, worker/NPC schedules, commerce, ownership and appropriate existing systems.

- [ ] **AERO-VEN-001 — Aero reception check-in.** A real guide/counter, usable orientation, mapping and assistance integrated with global park visitor services.
- [ ] **AERO-VEN-002 — Glass mascot tour service.** A friendly guide escorts players around specific attractions and reacts to real world state.
- [ ] **AERO-VEN-003 — Aquarium desk job.** Players maintain a display tank, test water, add decor and care for simulated creatures.
- [ ] **AERO-VEN-004 — Bubbleworks service job.** Run timed bubble batches, fill a physical vessel, diagnose a machine, serve guests and complete safe exit.
- [ ] **AERO-VEN-005 — Aero restaurant job.** World-integrated food-service minigame with prep tools, recipe states, customers, cleanliness and service.
- [ ] **AERO-VEN-006 — Gadget technician job.** Receive devices, inspect faults, replace or tune components, visibly test and return functioning item.
- [ ] **AERO-VEN-007 — Sunflower garden care.** Water/plant/tend flowers in an actual garden with growth, constraints and non-farmable outcomes.
- [ ] **AERO-VEN-008 — Skyfish field research.** Photograph, classify and observe aerial fantasy wildlife in authorized observation zones.
- [ ] **AERO-VEN-009 — Digital terrarium shop.** Sell and customize functioning digital and physical plant display setups.
- [ ] **AERO-VEN-010 — Personal room gadget displays.** Players organize shelves, computers, aquariums, lamps, music players and ornaments persistently.
- [ ] **AERO-VEN-011 — Aquarium coffee table.** Working fish tank in furniture with real swimming fish and interactable lighting/maintenance.
- [ ] **AERO-VEN-012 — Water-wall room divider.** Physical controllable decorative panel with water motion and lighting.
- [ ] **AERO-VEN-013 — Aero lounge seating.** Seat, stand, talk, order, take photos and enjoy idle behaviors inside a fully realized venue.
- [ ] **AERO-VEN-014 — Futurist restaurant night service.** Different menus, light scenes, NPC guest routines and closing/opening schedules.
- [ ] **AERO-VEN-015 — Glass city storefront inventory.** Distinct actual goods, pricing, stock, purchasing, pickups and NPC visits.
- [ ] **AERO-VEN-016 — Colorful souvenir line.** Original bubble wands, glass orbs, portable devices, discs, icons, postcards and prints.
- [ ] **AERO-VEN-017 — Cosmetic gadgets and outfits.** Original aesthetic player options without replacing or invalidating legacy apparel/owned items.
- [ ] **AERO-VEN-018 — Glass terrarium maintenance.** Small care system with water, light and growth, optional social/solo interaction.
- [ ] **AERO-VEN-019 — Photo booth physical integrity.** Existing canonical photo/album/reward systems reused for Aero/Sanctuary/Rosewater frames and props.
- [ ] **AERO-VEN-020 — Press-a-penny Aero dies.** Region-specific unique physical pennies/album entries with stable IDs and one-time reward integrity.
- [ ] **AERO-VEN-021 — New stamp/quest trail.** Physical accessible site-specific stamps and authored mini-quests, without changing completed historic totals.
- [ ] **AERO-VEN-022 — Park phone style themes.** Optional Aqua/Rosewater appearance for current graphical phone, no loss of contacts, privacy or functions.
- [ ] **AERO-VEN-023 — Map and guidebook additions.** Show public accessible venues, routes, tickets and program hours; hide unfinished gated content.
- [ ] **AERO-VEN-024 — Event calendar additions.** Schedule appropriate night festivals, guided migrations, music lounge evenings and workshops in existing clock system.
- [ ] **AERO-VEN-025 — NPC staff routines.** Workers arrive, open venue, serve, take breaks and close through registry-driven existing AI systems.
- [ ] **AERO-VEN-026 — Companion compatibility.** Authorized pets/companions interact with benches, bubbles, garden features and safe routes where species appropriate.
- [ ] **AERO-VEN-027 — Multiplayer co-presence.** Partner can visibly browse/visit and partake in co-op content without leaking private computer/room data.
- [ ] **AERO-VEN-028 — Solo completeness.** Each attraction works meaningfully for one player, including an alternate to cooperative-only progression puzzles.
- [ ] **AERO-VEN-029 — Secret rooms and collectibles.** Place discoverable hidden gadgets, app skins, souvenirs and lore using existing discovery/ownership systems.
- [ ] **AERO-VEN-030 — Date-night ambient interactions.** Work with invitations, two-player seating, portraits, scenic events and memories without mandatory romantic framing.
- [ ] **AERO-VEN-031 — Venue accessibility pass.** Real stairs, ramps/lifts, doors, sign readability, tactile controls and accessible routes are part of completion.

## L. Actual playable minigames and games-within-the-game

Cross-reference existing `MINIGAMES_AND_DATE_NIGHTS.md` MG-001–150 instead of creating duplicate feature counts. These are specific Aero-themed implementations/variants, with distinct mechanics where warranted.

- [ ] **AERO-GAME-001 — Bubble Racing.** Ride a bubble through physical 3D hoops, obstacles, checkpoints, lap/result handling and safe recovery.
- [ ] **AERO-GAME-002 — Aqua Kart Racing.** One original go-kart route styled Aero with true race controls, checkpoint integrity and player times.
- [ ] **AERO-GAME-003 — Bubble Chemistry.** Actually mix solutions, observe changing physical properties and retain earned recipes.
- [ ] **AERO-GAME-004 — Bubble Sculpture.** Place and link floating bubbles as temporary structures, obeying bounds/collision and accessible controls.
- [ ] **AERO-GAME-005 — Bubble Transport Challenge.** Solve route-and-timing challenge by taking registered bubble transit routes physically.
- [ ] **AERO-GAME-006 — Skyfish Photography.** Photograph behavior/rarities in world and complete no-repeat field-guide challenges.
- [ ] **AERO-GAME-007 — Aerial Aquarium Keeper.** Maintain water tubes, observe creatures, make species-appropriate choices and resolve specific problems.
- [ ] **AERO-GAME-008 — Digital Aquarium Tycoon.** Within a real PC or small exhibit, manage supplies, tank conditions, fish, display and customers over time.
- [ ] **AERO-GAME-009 — Aero Repair Shop.** Playable component diagnosis, repair, testing and handoff.
- [ ] **AERO-GAME-010 — Computer Solitaire Variant.** Original compatible computer card game with save/restart and interface close/return.
- [ ] **AERO-GAME-011 — Computer Minefield Puzzle.** Distinct original minefield logic, controls, difficulty settings and accessible representation.
- [ ] **AERO-GAME-012 — Computer Brick-Breaker.** Working paddle/ball program with level changes and clear success/failure states.
- [ ] **AERO-GAME-013 — Computer Desktop Drawing.** Pixel or vector-like drawing program; save/export in-game creations within sane limits.
- [ ] **AERO-GAME-014 — Virtual Fish Care.** An actual tending/feeding/health loop for a fictional fish friend, with time progression and safe pausing.
- [ ] **AERO-GAME-015 — Digital Plant Simulator.** Grow, prune and propagate a plant in a digital terrarium with meaningful environment settings.
- [ ] **AERO-GAME-016 — Media Playlist Game.** Original beat/rhythm or track-sequencing game running on working in-world music devices.
- [ ] **AERO-GAME-017 — Water-Flow Plumbing.** Route water through transparent physical pipe sections, not a generic random completion button.
- [ ] **AERO-GAME-018 — Aqua Garden Design.** Place controlled planters, decor, flowers and water displays in bounded public/private zones.
- [ ] **AERO-GAME-019 — Sunflower Ecology Photography.** Observe sun-facing flowers, butterflies, weather and growth across actual game time.
- [ ] **AERO-GAME-020 — Glass Mascot Puzzles.** A series of tasks with distinct mascot personalities, physical props and not just text dialogues.
- [ ] **AERO-GAME-021 — Mirror Reflection Puzzle.** Use giant orb reflections to locate hidden signage, routes or compatible secrets.
- [ ] **AERO-GAME-022 — Screenbreak Explorer.** Solve an actual room/perspective puzzle by going through an original desktop environment.
- [ ] **AERO-GAME-023 — Floating Interface Engineering.** Move and connect world-space UI modules to activate actual effects in controlled spaces.
- [ ] **AERO-GAME-024 — Rosewater Photo Studio.** Pose and photograph one or two players, choose original frames/stickers, save and revisit results.
- [ ] **AERO-GAME-025 — Pink Tide Light Mixer.** Control original music/lighting event panels with visible environment feedback and co-op role sharing.
- [ ] **AERO-GAME-026 — Dolphin Dream Observation.** Track/photograph fantasy dolphin movement with optional calm and educational paths.
- [ ] **AERO-GAME-027 — Koi Garden Care.** Maintain a luminous fish garden with distinct feeding and plant tasks.
- [ ] **AERO-GAME-028 — The Future Museum Quiz.** Evidence-based playful retrofuturist ecology/technology puzzle with actual physical stations.
- [ ] **AERO-GAME-029 — Aero Arcade Deluxe.** Multiple truly different games in cabinets, including maze, puzzle, racing and rhythm mechanics.
- [ ] **AERO-GAME-030 — Aqua Café Service.** Restaurant job involving actual preparation, customer requests, counters, time and cleanup.
- [ ] **AERO-GAME-031 — Aero Hotel Room Designer.** Playable room furnishing placement/rotation, lighting, aquarium decor and persistent ownership.
- [ ] **AERO-GAME-032 — Rosewater Room Designer.** A more colorful variant with pink themes, heart bubbles and optional original gadget skins.
- [ ] **AERO-GAME-033 — Globe Explorer.** Discover short contained miniature ecosystems inside a sphere or original computer, with proper return.
- [ ] **AERO-GAME-034 — Two-player Cooperative Bubble Puzzles.** Partner roles and mutual consent; single-player alternate puzzle logic for progress.
- [ ] **AERO-GAME-035 — Original Retro Computer Collection.** An expandable library of in-world computer apps and games, each registered and testable individually.

## M. Shared engine/data, NPC, multiplayer and content integration

Implement interfaces and adapters only as needed; maintain existing code/IDs/contracts and demonstrate real player use.

- [ ] **AERO-SYS-001 — Region style registry.** Each region declares Aero tier, lighting profile, material theme, architecture kit and reserved special effects.
- [ ] **AERO-SYS-002 — Nested zone style profiles.** The same district can contain quiet natural trails, intense futuristic squares and pink interiors.
- [ ] **AERO-SYS-003 — Material registry and cache.** Shared transparent/glass/acrylic assets do not allocate duplicate heavy shaders per prop.
- [ ] **AERO-SYS-004 — Reusable interactive gadget adapter.** Existing context action contracts apply to computer, player music device, bubble wand and kiosk.
- [ ] **AERO-SYS-005 — Fantasy creature metadata.** Species are tagged `fictional`, with suitable behavior, photo and educational constraints.
- [ ] **AERO-SYS-006 — Aerial navigation adapter.** Use a general flying/swimming-in-air path system with authored anchors and obstacle avoidance.
- [ ] **AERO-SYS-007 — Bubble effect authority.** Network transport for dynamic bubbles uses bounded authoritative/replicated state, not uncontrolled peer duplication.
- [ ] **AERO-SYS-008 — World graph registrations.** New rooms, lab floors, bubble stations, secret portals and future regions have stable IDs and valid routes.
- [ ] **AERO-SYS-009 — Master-map expansion sockets.** Plan the long-term glass city, sky habitat and Rosewater nodes in the full Stage C geography, even if E content is still gated.
- [ ] **AERO-SYS-010 — Historical time capsule preservation.** Archive and preserve Classic content/assets for future era use; Aero restyling doesn't rewrite the historical snapshot.
- [ ] **AERO-SYS-011 — Object action visibility.** Every central in-world interaction includes world geometry, physical placement, readable affordance and visible result.
- [ ] **AERO-SYS-012 — Seat/vehicle compatibility.** Existing player rig, animation and view work with new furniture/transport through adapters, not rewritten locomotion.
- [ ] **AERO-SYS-013 — NPC venue capability tagging.** Staff, visitors and companions discover compatible new places through existing dynamic venue registry.
- [ ] **AERO-SYS-014 — Park clock integration.** Animal events, light, opening hours and music festivals use actual shared day/week/weather systems.
- [ ] **AERO-SYS-015 — Safe content migration.** Stable legacy progress survives addition/removal of future Aero regions, feature flags and globe portals.
- [ ] **AERO-SYS-016 — Shop and inventory integration.** New souvenir/gadget IDs, item acquisition, placement and price accounting use canonical owner-scoped economy.
- [ ] **AERO-SYS-017 — Photo/journal integration.** Aero landmarks, creatures and events become real camera subjects and unique field-guide entries without repeated payouts.
- [ ] **AERO-SYS-018 — Co-op private room integrity.** Player computers, private rooms, personal creations and photos remain owner scoped even when partners are nearby.
- [ ] **AERO-SYS-019 — Public shared objects.** Public bubbles, water exhibits and observed sky fauna replicate reasonable shared scene state to participants.
- [ ] **AERO-SYS-020 — Disconnect/solo fallback.** Aero interactive activities cleanly release seats, vehicles, encounters and temporary states after partner disconnect.
- [ ] **AERO-SYS-021 — Performance budget registry.** Plan maximum active glass materials, particles, animated animals, fountains and display textures by scene tier.
- [ ] **AERO-SYS-022 — LOD streaming.** Keep famous distant bubbles and skyline silhouettes visible while reducing fine detail outside active observation.
- [ ] **AERO-SYS-023 — Source and license tracking.** Every non-procedural asset records author, URL, exact permission/license, attribution, modifications and verification date.
- [ ] **AERO-SYS-024 — DEV mode instrumentation.** Allow isolated developer control of daypart, weather, Aero region visibility, creature route preview and graphics downgrade without affecting normal saves.
- [ ] **AERO-SYS-025 — Feature applicability ledger.** Each Aero region records real EXF/IX/UX/HT/MG coverage, N/A reasons, accessible routes and test evidence.

## N. Independent QA, visual completion and long-term polish

Existing QA-01–26 remain the controlling playtest suite. These Aero-specific addenda are additional per-feature and per-district acceptance conditions.

- [ ] **AERO-QA-001 — Cold first-arrival benchmark.** Verify Classic parking/admission route and first view before/after new art, with comparable captures.
- [ ] **AERO-QA-002 — Save compatibility benchmark.** Load older and current saves, revisit old zoo, return to hotel, and verify all existing items/achievements.
- [ ] **AERO-QA-003 — Physical journey test.** Walk from genuine main arrival to Aero feature without debug teleport and complete a real interaction.
- [ ] **AERO-QA-004 — Two-player journey test.** Two independent clients reach same scene and see consistent bounded physical changes without private data sharing.
- [ ] **AERO-QA-005 — Solo fallback test.** Repeat playable activity without partner and verify no required co-op lockout for story or normal exploration.
- [ ] **AERO-QA-006 — Visual identity review.** An independent reviewer can identify park-wide Aero language without defaulting to an everywhere-blue screenshot.
- [ ] **AERO-QA-007 — Regional differentiation review.** Naturalism vs fantasy tiers stay distinct, with some peaceful plain places and unique regional visual identities.
- [ ] **AERO-QA-008 — Sunlit exposure review.** Capture midday outdoor meadow, white arch and curved glass interior; check blown whites, glare, shading and legibility.
- [ ] **AERO-QA-009 — Night atmosphere review.** Check luminous waterfront, cyan room, hotel lobby and ordinary wildlife path for orientation and contrast.
- [ ] **AERO-QA-010 — Transparent geometry review.** Check camera, collision, interaction prompts, refraction depth and shader sorting from multiple angles.
- [ ] **AERO-QA-011 — Underwater boundary review.** Check waterline transitions, fish visibility, occlusion and exact return to normal movement.
- [ ] **AERO-QA-012 — Bubble physics review.** Test spawn, drift, collision, ride, pop, cleanup, exit, reload and nearby real animal behavior.
- [ ] **AERO-QA-013 — Aerial wildlife review.** Observe long flight/swim loops, flocking around geometry, resting, migrations and frame impact.
- [ ] **AERO-QA-014 — Retro device usability review.** Approach, sit/use, power, keyboard/touch, save, restart, close, return and room persistence.
- [ ] **AERO-QA-015 — Photo claim integrity review.** Real subject must be visible; no duplication across variants/era/fantasy clones or easy reward farming.
- [ ] **AERO-QA-016 — NPC schedule and venue test.** Observe guide/staff physically arrive and interact with newly registered attraction at appropriate times.
- [ ] **AERO-QA-017 — Dynamic LOD test.** Cross near/far boundary and verify skyline bubble still recognizable without severe popping or performance cost.
- [ ] **AERO-QA-018 — Accessibility review.** Keyboard and touch paths, captions, clear prompts, high-contrast interface, reduced sparkle/bloom/motion.
- [ ] **AERO-QA-019 — Motion/flash sensitivity review.** Disable strong moving particles and flashing festival effects without losing core gameplay.
- [ ] **AERO-QA-020 — Crowded scene stress test.** Plaza with many bubbles, schools of fish and active transparent structures remains responsive on supported devices.
- [ ] **AERO-QA-021 — Low-end graphics review.** Cheaper shaders/particles still read as Aero and preserve gameplay-critical objects and routes.
- [ ] **AERO-QA-022 — Wayfinding review.** Actual signage/paths allow finding the café, habitat, hotel, transit and exits without using hidden developer shortcuts.
- [ ] **AERO-QA-023 — Detailed micro-polish review.** Animation transforms, small hitboxes, moving window buttons, seams, lighting artifacts, prompt range and viewport edge cases.
- [ ] **AERO-QA-024 — Repeat use/recovery review.** Enter/exit, cancel, save/reload and revisit repeated many times without ghost collision or orphan UI.
- [ ] **AERO-QA-025 — Independent screenshot comparison.** Record build, camera location, daypart, graphics mode and before/after visual evidence against style sheet.
- [ ] **AERO-QA-026 — Source provenance audit.** No copyrighted platform logos, pasted unlicensed reference images, unlicensed music or ambiguous fantasy-as-fact exhibit claims.
- [ ] **AERO-QA-027 — Distinct game mechanics review.** Every new minigame has real controls, objective, failure/retry and progression instead of another timing-button clone.
- [ ] **AERO-QA-028 — No-regression release gate.** Prior Classic systems, maps and saves must still work after each Aero visual or district release.

---

# PART IV — TRACEABILITY: THE FIRST 100 CREATIVE CONCEPTS

The following is a **faithful concept inventory** distilled from the two rounds of brainstorming. The catalog is an owner-provided creative backlog, not a statement of source implementation. Link each FA concept to one or more AERO requirements above and to prior active MG/EXF/IX/venue catalog items as relevant. The first 56 were concept-numbered 01–56; the second 44 were labeled FA-057–FA-100 in conversation. Preserve these IDs here to prevent ideas being lost. Do not treat every concept as a separately necessary game engine or force all concepts into one release.

### Original reference batch: FA-001–FA-056

- **FA-001 — Great Aero Bubble:** enormous suspended transparent landmark with future safe player access. Links AERO-BUB-001/002.
- **FA-002 — Bubble Fields:** broad lush grassland of drifting bubbles with player interaction. Links AERO-LOC-005.
- **FA-003 — Sky Aquarium:** airborne tropical fish, turtles, rays, penguins and other carefully marked fantasy fauna. Links AERO-LOC-008.
- **FA-004 — Glass City:** coherent future eco-city with clear accessible routes and many functional venues. Links AERO-LOC-007.
- **FA-005 — Floating Waterways:** suspended clear water tubes with aquatic movement and observation. Links AERO-BUB-021.
- **FA-006 — Endless Meadow:** grassy sparse view toward distant city, with purposeful negative space. Links AERO-LAND-001/002.
- **FA-007 — Aqua Atrium:** tall glass plant-and-aquarium conservatory with stairs/levels. Links AERO-LOC-009.
- **FA-008 — Cloud Observatory:** elevated aerial fauna observation and photography. Links AERO-LOC-010.
- **FA-009 — Living Globe:** immense Earth-like interactive sphere with visible internal ecosystems. Links AERO-BUB-019.
- **FA-010 — Gravity Fountain:** upward-flowing fantasy water feature with proper gameplay boundaries. Links AERO-BUB-020.
- **FA-011 — Flying Penguin Colonies:** animated aerial group behavior and rest places. Links AERO-BIO-003.
- **FA-012 — Aerial Tropical Fish:** school, split, re-form and visit real suspended water features. Links AERO-BIO-004.
- **FA-013 — Sky Rays:** huge floating manta rays moving safely across skyline. Links AERO-BIO-005.
- **FA-014 — Floating Jellyfish Gardens:** translucent hovering jellyfish illuminating the night. Links AERO-BIO-006.
- **FA-015 — Bubble-Bound Creatures:** tiny aquatic fauna inhabit drifting transparent spheres. Links AERO-BIO-011.
- **FA-016 — Butterfly Swarms:** natural flower/butterfly interactions in gardens. Links AERO-BIO-012 and AERO-LAND-004.
- **FA-017 — Sky Whale Encounter:** rare very large animal glides above the horizon. Links AERO-BIO-007.
- **FA-018 — Animal/Bubble Interactions:** animals investigate bubbles through visible behavior. Links AERO-BUB-026.
- **FA-019 — Aerial Migration:** event scheduling and actual route-based migration. Links AERO-BIO-018.
- **FA-020 — Wildlife Photo Field Guide:** genuine subject/behavior capture, discovery and journal. Links AERO-BIO-020.
- **FA-021 — Aero Computer Lab:** rows of translucent functional computers. Links AERO-LOC-016.
- **FA-022 — Fictional Desktop OS:** windows, icons, programs, themes, working controls and storage. Links AERO-DEV-001.
- **FA-023 — Screensaver Collection:** aquarium, bubbles, visual patterns and original animations. Links AERO-DEV-006/007.
- **FA-024 — Aqua Bedrooms:** furnished cozy tech rooms with practical furniture and aquariums. Links AERO-ARC-022.
- **FA-025 — Aquarium Furniture:** water walls, tables, shelves and desk aquariums. Links AERO-ARC-023.
- **FA-026 — Transparent Gadgets:** cameras, handheld players, communicators, functional devices. Links AERO-DEV-012/016/017.
- **FA-027 — Digital Plant Terrariums:** usable virtual or hybrid plant-care displays. Links AERO-DEV-022.
- **FA-028 — Holographic Displays:** controlled floating 3D window interaction. Links AERO-DEV-019.
- **FA-029 — Interactive Ambient Light:** furnishings, aquariums and interiors support light changes. Links AERO-LIT-007.
- **FA-030 — Gadget Collecting/Repair:** collectible devices and genuine diagnostics/repair. Links AERO-DEV-025.
- **FA-031 — Bubble Wand:** handheld item to create bubbles with feedback. Links AERO-BUB-004.
- **FA-032 — Bubble Variants:** changing dimensions, durability and appearance. Links AERO-BUB-005.
- **FA-033 — Bubble Transport:** ride inside floating bubbles on actual routes. Links AERO-BUB-006.
- **FA-034 — Bubble Bounce Park:** physical elasticity and jump logic. Links AERO-BUB-007.
- **FA-035 — Bubble Sculpting:** physical temporary sculptures by linking bubbles. Links AERO-BUB-012.
- **FA-036 — Underwater Air Pockets:** controlled fantasy swimming/altered-gravity areas. Links AERO-BUB-023.
- **FA-037 — Bubble Weather:** weather/event-driven bubble swarms. Links AERO-BUB-009.
- **FA-038 — Cooperative Bubble Puzzles:** two-player coordination with single-player alternatives. Links AERO-BUB-011.
- **FA-039 — Aero Café:** functioning futuristic café. Links AERO-LOC-018.
- **FA-040 — Aqua Hotel:** interactive large hotel rooms and facilities. Links AERO-LOC-019.
- **FA-041 — Bubbleworks Factory:** physical bubble-making and maintenance attractions. Links AERO-LOC-021.
- **FA-042 — Digital Aquarium:** design and care for virtual aquatic ecosystems. Links AERO-DEV-009.
- **FA-043 — Aero Arcade:** separate actual game mechanics in physical cabinets. Links AERO-LOC-020.
- **FA-044 — Skyfish Transit:** aerial bubble transport stations/routes. Links AERO-LOC-037.
- **FA-045 — Glasshouse Restaurant:** aquarium-themed actual restaurant service/seating. Links AERO-LOC-023.
- **FA-046 — Future Museum:** original eco-futurist technology museum and education. Links AERO-LOC-022.
- **FA-047 — Aqua Music Lounge:** music, visualizers and usable equipment. Links AERO-LOC-024.
- **FA-048 — Butterfly Gardens:** nurturing flowers and wildlife. Links AERO-LOC-025.
- **FA-049 — Bubble Racing:** genuine course and controls. Links AERO-GAME-001.
- **FA-050 — Aero Aquarium Tycoon:** tank maintenance, fish-care and business systems. Links AERO-GAME-008.
- **FA-051 — Retro Computer Games:** full games through in-world PC interface. Links AERO-GAME-010–015.
- **FA-052 — Skyfish Safari:** photography and observation task flow. Links AERO-GAME-006.
- **FA-053 — Bubble Chemistry:** bubble recipe experiment mechanics. Links AERO-GAME-003.
- **FA-054 — Aqua Interior Designer:** working placement/decoration of colorful rooms. Links AERO-GAME-031.
- **FA-055 — Glowing Garden:** indoor botanical minigame. Links AERO-GAME-018 and AERO-DEV-022.
- **FA-056 — Aero Repair Shop:** playable gadget repair and service. Links AERO-GAME-009.

### Second reference batch: FA-057–FA-100

- **FA-057 — Sanctuary Gateway:** white arches, warm path, colored glass, botanical planters and lobby. Links AERO-LOC-002.
- **FA-058 — Glass Mascot Characters:** original friendly translucent mini-figures with personalities and schedules. Links AERO-GOV-015.
- **FA-059 — Orb of Earth:** iconic rotating globe above entrance. Links AERO-BUB-018.
- **FA-060 — Living Window Panels:** original interactive glass displays with moving fantasy imagery. Links AERO-ARC-002.
- **FA-061 — Colorful Character Plaza:** public social area populated by glass creatures. Links AERO-LOC-004.
- **FA-062 — Sanctuary Gardens:** minimalist clean green gardens inside white architecture. Links AERO-LOC-003.
- **FA-063 — Sunflower Expanse:** huge grass and sunflower field with city horizon. Links AERO-LOC-012.
- **FA-064 — Undergrass Aquarium:** fish below grassy landscape in transparent layers. Links AERO-LAND-008.
- **FA-065 — Waterline Meadow:** floating water plane intersecting grassy ecosystem. Links AERO-LOC-013.
- **FA-066 — Liquid Horizon:** water merges visually with sky in a designed landscape. Links AERO-LOC-011.
- **FA-067 — Dewdrop Spheres:** floating chrome-blue reflective orbs. Links AERO-LOC-015 and AERO-LAND-010.
- **FA-068 — Living Reflections:** secret clues inside selected reflective spheres. Links AERO-BUB-017.
- **FA-069 — Botanical Wildlife:** flowers and fantasy creatures react to each other and weather. Links AERO-BIO-028.
- **FA-070 — Quiet Fields:** minimal activity and maximal visual calm. Links AERO-LOC-014 and AERO-LAND-002.
- **FA-071 — Rosewater Bay Waterfront:** pink-and-aqua special shoreline neighborhood. Links AERO-LOC-026.
- **FA-072 — Pink Dolphin Lagoon:** dolphins in fantasy pink aquatic environment. Links AERO-LOC-028.
- **FA-073 — Heart Bubble Garden:** pink transparent heart bubbles. Links AERO-BUB-013.
- **FA-074 — Rosewater Computer Café:** functioning pink retro computers and original apps. Links AERO-LOC-030.
- **FA-075 — Pinkwave Music Pier:** waterfront music/dance lounge. Links AERO-LOC-032.
- **FA-076 — Iridescent Koi Gardens:** visible glowing koi and garden care. Links AERO-LOC-029.
- **FA-077 — Pink Sea Hotel:** functioning independent private waterfront suites. Links AERO-LOC-031.
- **FA-078 — Bubbleheart Photo Studio:** working romantic and solo photographic sessions. Links AERO-LOC-033.
- **FA-079 — Rosewater Promenade:** shopping, gathering, bright pink glass and aquatic scenery. Links AERO-LOC-027.
- **FA-080 — Heartbeat Fountain:** original heart-shaped water displays reacting to audio/schedule. Links AERO-BUB-020.
- **FA-081 — Pink Tide Night Festival:** recurring illuminated waterfront event. Links AERO-LOC-034.
- **FA-082 — Dolphin Dream Ride:** gentle guided magical sea animal ride. Links AERO-LOC-035.
- **FA-083 — Living Desktop:** enter actual original computer wallpaper environment. Links AERO-DEV-021.
- **FA-084 — Screenbreak Fountain:** original display physically releasing water and fish. Links AERO-DEV-020.
- **FA-085 — Floating Interface Windows:** move and interact with floating original windows. Links AERO-DEV-019.
- **FA-086 — Media Museum:** original working retro gadget collection. Links AERO-DEV-018.
- **FA-087 — Portable Music Players:** physical original MP3-style objects with functional audio. Links AERO-DEV-011.
- **FA-088 — Disc Collections:** actual media objects inserted into compatible devices. Links AERO-DEV-014.
- **FA-089 — Avatar Garden:** translucent mascot icons become in-world interactive characters. Links AERO-GAME-020 and AERO-LOC-004.
- **FA-090 — Digital Weather:** rare, explicitly virtual/magical icons and particles in authored areas. Links AERO-LIT-013.
- **FA-091 — Glitch Aquarium:** unusual fantasy digital ecology and puzzle area. Links AERO-LOC-036.
- **FA-092 — Computer World Builder:** original wallpaper-sized world-creation program with tiny environments. Links AERO-GAME-033.
- **FA-093 — Specialty Glass/Metal Shaders:** believable transparent, chrome, pink pearlescent effects. Links AERO-MAT-001–006.
- **FA-094 — Specialized Lighting:** day/night/blue/green/pink visual profiles. Links AERO-LIT-001–010.
- **FA-095 — Aerial Animation Controllers:** reusable fantasy wildlife behavior. Links AERO-BIO-013/015/024.
- **FA-096 — Water/Air Transition Engine:** authored water boundary and swim transitions. Links AERO-BUB-023/024 and AERO-BIO-015.
- **FA-097 — Modular Curved Architecture:** reusable original rounded building kits. Links AERO-ARC-001–006.
- **FA-098 — Working Electronics:** original computers/screens/gadgets with reusable app and interaction interfaces. Links AERO-DEV-001/004.
- **FA-099 — Single/Two-Player Compatibility:** preserve existing independent saves and safe world state. Links AERO-SYS-019/020.
- **FA-100 — Master Geography Integration:** aesthetic planned park-wide and only mapped/repositioned during authorized Stage C. Links AERO-SYS-009/010.

**Note on crosslinks:** FA IDs document the original creative history. The precise `AERO-LOC-*` ordinal crosslinks above are aids, not machine-verified references; Dot should resolve them from headings and descriptions during catalog import rather than blindly linking based on an assumed row number. The long-form requirement title and scope control if a crosslink is inconsistent.

---

# PART V — IMPLEMENTATION PACKAGES FOR DOT

## Package 0 — Plan and registry, do this first

**Purpose:** turn a wide creative ambition into safe, actionable tasks without changing playable geography.

**Deliverables:**

1. One permanent, binding art-direction paragraph in `DEVELOPMENT_ROADMAP.md` near the active owner-approved A–F sequence; link to this spec rather than pasting the entire 418-item register into the roadmap header.
2. `AERO_WORLD_ART_DIRECTION.md` containing Parts I–III and maintained illustrative looks, tiers, regional identity, real/fantasy boundary and behavior standards.
3. `AERO_WORLD_REQUIREMENTS.md` or equivalent canonical machine-readable register containing AERO ID, title, detail, phase, priority, parent feature ID, dependencies, status, implementation location, test IDs, screenshots and evidence.
4. Crosslinks from the world bible and relevant existing catalogs to Aero style/venue plans; add a clear note that every single item is planned until independently evidenced.
5. Owner-reference ledger of twenty images; developer should ask for the image files if the source session is not available instead of inventing colors or details not in this brief.
6. Confirm `main` and current canonical branch state before any update. Use clean, bounded commits/PRs and retain backups. No surprise deploy, merge or overwrite.

**Exit test:** current game function unchanged; documents are accurate; no old requirements deleted; clean, traceable tasks; no false feature completion statements.

## Package 1 — Baseline style kit (B1/B2, minimal graphics impact)

1. Inspect current engine material code, asset generators, renderer settings, color space, tone mapping, particle systems, camera, lighting, object layers and mobile/desktop constraints.
2. Record real screenshots of the five existing anchor districts, parking/arrival, aquarium, hotel and representative objects by day/night on supported devices.
3. Agree on one test palette and an original shared small set: cyan glass, aqua acrylic, mild emissive panel, physical white panel, warm natural wood, green planting.
4. Create one rounded sign, one glass decorative globe, one outdoor seat and one sunlit architectural trim kit; assess actual performance and style.
5. Add an extensible per-region style metadata field without relocating regions or modifying existing NPC/quest IDs.
6. If any visual change breaks known play, revert the visual change and preserve the original; fix narrowly rather than rebuilding the system.

**Exit test:** real browser before/after scenes, identical functional routes and saves, acceptable legibility and performance, no material sorting regressions.

## Package 2 — Reusable fantasy vertical slice (B3)

Build **one bounded piece of actual playable world** (no large new geography):

- 1 accessible sunlit meadow court, detailed grass and a couple of individually modeled sunflowers.
- 1 small transparent **bubble** that drifts, pops through appropriate interaction, reflects light, cleans up and works under low graphics settings.
- 1 small scene of visibly moving **fantasy aerial fish** with stable metadata, real animation, actual obstacle-avoidance target, modest performance cost and honest fictional ecology label.
- 1 recognizable **translucent computer**, physically mounted, with player approach/control, an original AquaOS desktop, working aquarium screensaver and one distinct minigame/app.
- 1 tiny glass mascot or interactive guide with behavior if existing AI compatibility permits without escalating scope.
- Actual physical routes and return, photo target where applicable, independent solo/co-op tests, save/reload and reduced-effects settings.

**Exit test:** complete user journey in real browser, no old-save damage, no gameplay system rewrite, screenshots and style acceptance. Keep the patch bounded and the demonstration site physically reachable; do not imply a larger future region is finished.

## Package 3 — Entire new world visual layout (Stage C only)

After A/B1/B2/B3 minimum gates, design a **single coherent, fully connected, master park geography**. Requirements:

- First arrival and parking choreography remain as they are. The admission sequence must actually lead to a world with clear paths and adjacent destinations.
- Preserve old district content IDs; reposition via registered coordinate/anchor changes. Keep Classic geography playable as a future historical destination.
- Model the entire park's ultimate geographic logic: zoo and aquarium core; lagoon/central lake; coast; transportation; hotel; shop/restaurant zones; naturalistic wildlands/aviary/hidden/observatory; fantasy glass city; Aero Plaza; Sky Aquarium; Bubble Fields; Rosewater Bay; future desert/polar/mountain/marine/era/expedition/VR sockets.
- Establish a recognizable skyline and viewshed: from the parking area the player may glimpse an odd distant bubble, then the futuristic glass-and-water structures become richer closer to central attractions.
- Distinct route widths, bridge/rail/elevator traversals, actual interior floors, nested levels, scenic loops, alternate links, accessible pathways, realistic water boundaries, environmental narrative and secret passages.
- Reserve space for future giant bubble, suspended water tubes, museum, computer labs and shoreline without requiring instant full interiors.
- No district may exist only as a disconnected menu, a nonphysical loading-card label, or a scene that cannot be entered/left via supported normal gameplay.
- Unfinished areas may be gated in ordinary play with real reasons and routes; DEVMENU should permit explicit private development override for testing without touching real saves.
- Review whether massive visible fantasy objects overwhelm wildlife or orientation; keep quiet meadows and natural ecological spaces.

**Exit test:** physical map routes, travel times, collision, active content, safe origin/return, old rewards and old saves, photos and collections, two independent clients and comprehensive visual/wayfinding acceptance. Do not claim geography complete until the authoritative Stage C gate is genuinely satisfied.

## Package 4 — Restore original park and give it one aesthetic (Stage D)

Complete each existing district as a **functional content package**, not a giant simultaneous graphics swap:

**The Wildlands:** lush grass, natural habitats, gentle curved canopy shelters, conservation kiosks, calm pavilion water elements, subtle glass signs, original existing animal experiences. Keep habitat biology believable.

**The Great Aviary:** new glass observations, planted bridges, sunlight shafts, original butterfly habitats, ecology displays, careful birds/visitor separation. Birds' real-world flight remains accurate; sky-fish occur in specially identified fantasy locations.

**The World Ocean:** signature showcase of everyday Ratlaw Aero. Glass and water spectacular enough to become a primary attraction; real aquatic exhibits remain separate from fictional sky aquarium events; physical screens and authentic sources.

**The Hidden Kingdom:** retain recognizable caves, bats, reptiles, mysterious mood and dark routes. Introduce contained high-tech research displays and beautiful blue/green lighting where appropriate, not universal daytime overexposure.

**The Celestial Observatory:** white/blue dome engineering, gentle rotating planet elements, celestial audio, real functional telescope and astronomy journal. Accurate authentic sky content distinct from fictional globe architecture.

**Arrival/visitor services:** cohesive signage, real orientation, original arrival and owned car, shops, food, seats, photo booths, press machines and persistent interactions remain real. Existing hotel and date features must be preserved and progressively polished.

**Exit test for EACH district:** actual park entry; paths and transportation; every relevant old exhibit/quest/NPC; new art clearly part of Ratlaw; all required collectibles and photo systems; night/day usability; independent QA with old-save and co-op checks.

## Package 5 — Build signature fantasy environments in E, in this dependency order

1. **Sanctuary Gateway + Aero Plaza:** core architecture/paths, normal park services, working info station and mascot.
2. **Sunflower Expanse + Quiet Fields:** unforced scenic space, grass, flowers, butterflies and floating reflective spheres; test nature composition at scale.
3. **Bubble Fields + Great Bubble landmark:** introduce layered bubble behavior from controlled visuals to ride/play; delay huge enterable globe interior until portals, geometry and saves are robust.
4. **Aqua Computer Lab + working fictional computer:** actual usable devices, seats, screensavers, puzzles, music equipment and plant displays.
5. **Sky Aquarium + floating water channels:** aerial fauna behaviors, safe public routes, actual education and photography.
6. **Glass City + restaurants/shopping/hotel:** author distinct functional venues, routes, interiors, jobs, NPC schedules and transit.
7. **Rosewater Bay + Pink Dolphin Lagoon:** specialized pink aquatic identity, unique hotel/café/pier, working playable photo studio, music and gently surreal dolphin habitats.
8. **Waterline Meadow, Gravity Fountain, Living Globe and Living Desktop:** advanced dream logic and enclosed worlds, with explicit portal semantics and more complicated physics only when shared contracts are ready.
9. **Deep ecology, rare events and mystery:** sky whale, migration festivals, secret reflection puzzles, Digital Aquarium and historical lore, plus continually expanded social behaviors.

**Important:** This order is a *dependency suggestion for new E packages*, not a competing top-level stage order. When a subsystem is already available, choose the next unblocked coherent package, and do not hold up ordinary park work for the most complex fantasy rendering challenge.

## Package 6 — Continuous world application in F

Extend Aero consistency into future lake/coast/mountains/desert/polar worlds, real natural habitats, transit vehicles, elaborate hotel and dollhouse, jobs, arcades and even small personal devices. Keep adding distinctive new wildlife, parks games, shops, room types, scenic vignettes, seasonal programming and optional dream-world destinations. Preserve different place identities and avoid making every expansion an Aero Plaza clone.

---

# PART VI — FEATURE ACCEPTANCE: WHAT “DONE” ACTUALLY MEANS

### Universal feature definition of done

For each individually trackable Aero requirement, a feature may be called **independently accepted** only when every applicable item is verified:

1. The relevant model/texture/material/animation or environment exists in the *actual current playable game*, not merely a concept image or disconnected test harness.
2. The player can physically navigate to it from a legitimate park entry/route, unless deliberately a private in-world computer app or unlockable destination (in which case the authentic unlock path must be tested).
3. There is clearly signaled physical interaction with functioning controls, discoverable affordances and visible/audible outcome where applicable.
4. A menu or icon doesn't substitute for promised world interaction. Working in-world screens are permitted, but a PC with a blank or fake menu is not a finished computer attraction.
5. Collision, animation, camera, object scale, lighting, prompts, environment overlap and accurate world geometry have actual in-game visual acceptance.
6. Solo use works; where applicable two actual independent clients have consistent world state and appropriate privacy/reward handling, with untested external networking explicitly documented.
7. Applicable calendar/weather, NPC schedule, stage, source-provider and relevant venue system integrations are verified.
8. Save/reload, old saves, interrupted actions, cancel/exit, re-entry and recovery tests pass without duplicate rewards, corrupted state or orphan UI.
9. Performance is measured in realistic populated scenes, with graceful graphics fallback, reduced motion, captions and keyboard/touch testing on supported devices.
10. Source rights are documented. Real educational exhibit data remains distinguished from imaginative fantasy ecology.
11. Independent visual playtester captures comparison images and records failures with severity; developer self-report is not final approval.
12. Legacy systems remain intact and all old active requirements remain represented in registries and test coverage.

### Per-region completion gate (beyond simple sightseeing)

An Aero region is not complete until: multiple distinct functional activities; actual routes and interiors; staff/visitor/social behavior; independently playable/optionally cooperative content; real object/shop/ride interactions; representative photos/stamps/souvenirs or justified N/A; meaningful time-of-day presence; consistent map/wayfinding; functioning entrances and exits; stable save/ownership; visual identity and actual independent QA have been achieved. Follow EXF-01–42 and other applicable old catalogs rather than a new arbitrary count.

### The “two minute walk” art benchmark

For any ordinary 2-minute unassisted stroll, a player should see a consistent Ratlaw visual language in at least some physical infrastructure, landscaping, lighting, water or signage—**without** requiring blue/pink plastic everywhere. Within the same walk, natural spaces should look healthy and distinct rather than painted or digitally replaced. The player should be able to identify where they are and what they can do. This is a qualitative QA journey, not a mandatory density quota.

### The “surprise and rest” benchmark

Every large sector must have **both** a peaceful space with low activity and at least one memorable, original authored visual or gameplay encounter where context permits. The quiet space can be a real field, meadow, trail, garden, empty bridge, vista or room. The surprise can be a floating sphere, unique animal behavior, unusual functional gadget, nighttime light display, secret or meaningful social interaction. No requirement for flying fish in an authentic polar habitat.

### Performance, safe fallback and testing

Measure on actual supported platforms before setting numeric frame/memory budgets. Render fidelity levels should affect reflection quality, particle count, far-distance wildlife simulation, display refresh, water refraction and optional bloom, *not whether core exits, signs, vital creatures or gameplay objects are present*. Stage C must not be allowed to move forward purely on graphics benchmarks if any controlling A/B gate is still open. Test mobile/touch if supported by this actual build and report exactly which devices and conditions were verified.

---

# PART VII — TASK TEMPLATES AND FIRST ACTIONS

## Template for each new issue or roadmap row

```text
ID: AERO-[CATEGORY]-[NUMBER]
Title:
Owner/source: Aero World Initiative (2026-12-24); references #__
Stage: A | B1 | B2 | B3 | C | D | E | F
District/venue: [registered IDs]
Priority: P0 stability | P1 reusable foundation | P2 complete existing content | P3 future expansion
Dependencies: [existing engine/feature/exhibit/region IDs]
Existing related requirement IDs: [EXF, IX, MG, HT, QA, etc.]
Current status: planned | in progress | implemented/untested | independently tested | blocked | deferred
Creative description: [what player actually sees/feels]
World placement: [physical approach, entrance, observation, exit]
Expected player action and visible outcome:
Aesthetic tier, palette, material and motion rules:
Solo and co-op/ownership expectation:
NPC/calendar/photography/economy applicability:
Save/migration/recovery expectation:
Low-end/reduced-motion/accessibility expectation:
Reference images (not asset licenses):
Developer deliverables: [source files/modules/registry/visual fixture]
Required real-player tests:
Screenshots/art review evidence:
Independent playtester result, build/commit and repro:
Open problems / precise next step:
```

## First five small development deliverables Dot can queue

**1. Documentation and controls only.** Add the park-wide style directive, exact A–F integration, regional art-tier framework and cross-linked register. Confirm no game modifications and no missing prior task IDs.

**2. Current state art audit.** Independent screenshots and measured notes for arrival, Wildlands, Aviary, World Ocean, Hidden Kingdom, Observatory, Lantern Inn and representative gear/animals. Record exactly where the present build meets or fails intended targets. No invented screenshot acceptance.

**3. Tiny common material demonstration.** A single rounded transparent sign/bench/globe family in a non-destructive existing location; check original old geometry, FPS and accessibility.

**4. One living Aero object.** A small blue soap bubble or freshwater-glass garden object with actual movement/interaction, fallback quality and player-context QA.

**5. One functional device.** Physically usable Aqua-style workstation linked to existing shared actions: screen on/off, an original aquarium app and safe exit/return, with persistent state only where appropriate.

Do not begin wholesale retexturing, map replacement, global physics changes, a new rendering engine or an internet publishing action as a substitute for these bounded requirements.

## Cross-team responsibilities

- **Owner / creative lead:** approve art-bible mood, tier intent and what feels like Ratlaw rather than generic nostalgia.
- **World architect:** plan regional style application and future geographically coherent placement; own Stage C map when gated.
- **Environment artist:** create original scenic composition, buildings, foliage, materials and model quality.
- **Rendering engineer:** optimize glass, water, reflections, particle effects, shaders, LOD and settings against actual runtime.
- **Wildlife/animation engineer:** naturalistic animal fidelity plus distinct fictional aerial species behaviors.
- **Systems engineer:** devices, bubble actions, real mini-games, existing state, save/ID compatibility, co-op and NPC integration.
- **Content designer:** lore, shops, jobs, quests, museum text, original music/electronics products, photo/collection/stamp integration.
- **Independent QA/playtester:** actual entry-to-exit play, visual/interaction quality grading, regressions, accessible settings, stability and real two-client tests. Do not self-certify developer work.

## Scope discipline and prohibited false shortcuts

- A screenshot with blue tint does not fulfill world art direction.
- A glowing prop that cannot be used does not fulfill a promised interactive device.
- A fish sprite drifting through sky does not fulfill group animal behavior.
- A menu label “Bubble Racing” does not fulfill a 3D race.
- A hidden developer teleport does not fulfill physical walkability.
- One generic prefab repeated twenty times does not fulfill a complete district.
- A blank hotel shell does not fulfill a meaningful hotel room.
- An old save that loads but loses ownership/rewards is not compatible.
- Source code with a passed unit test does not fulfill independent rendered acceptance.
- A local loopback network fixture is not proof of real public two-client/WebRTC operation.
- A source from a real animal livestream must be independently verified; simulated animal motion cannot be mislabeled as live.
- A detailed planning file does **not** count as any of the 418 new requirements implemented.

## Permanent long-term vision

Ratlaw should eventually be recognized immediately from a screenshot or a few seconds of play. Its park, transportation, displays, hotel, fields, skyline, aquariums, cafés, NPC gadgets, signage, water, daylight and tiny personal objects all belong to one hopeful world. The naturalistic zoo still feels like a real sanctuary, while magical habitats and fantasy neighborhoods are astonishing but contextually appropriate. A player may find a giant bubble over an otherwise empty meadow, a dolphin under rosy evening light, an original translucent PC they can actually use, a field of sunflowers, an aerial penguin migration, and a full resort where the ordinary activities are just as well realized as the spectacular ones. **That full-world identity is the goal.** The Frutiger Aero fantasy district remains as a peak expression, not a fenced-off exception.

---

# FINAL COPY/PASTE INSTRUCTION TO DOT

> Please incorporate the attached “Ratlaw — The Aero World Initiative” handoff into the ongoing Ratlaw/After the Tide roadmap. This is a binding **park-wide** art direction, not a request to create only one theme district, not a blanket visual filter, and not permission to restart the game. Preserve Classic 3.16, all original gameplay/rigs, parking/arrival, saves, prior feature catalogs and the active A/B1/B2/B3/C/D/E/F sequencing. Record all 418 new AERO requirements as planned, reconcile their IDs and overlaps with existing catalogs, and retain the first 100 FA concept seeds as traceable brainstorming. Establish an art bible, style-tier policy, per-region plans, original material/device/creature systems, and future Stage C master-map layout requirements. Work incrementally on allowed, bounded reusable prototypes during the current stage, then visually transform and expand the actual world through D/E/F. Make every feature physically explorable and independently testable where applicable, preserve accurate animal education, provide rich quiet natural spaces and signature surreal experiences, and keep single-player and two-player compatibility. Do not claim the plans or ideas are implemented. Show the exact files/IDs changed, scope of each future task, stage dependencies, tests and any blockers. Do not delete or supersede unrelated owner requirements.
