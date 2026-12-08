# Asset Register — baseline 2.3

| Asset / dependency | Source | License / attribution | Status |
|---|---|---|---|
| Three.js 0.170.0 and CSS3DRenderer | jsDelivr import map in index.html | Three.js MIT; retain applicable notices, upstream license verification pending | Existing dependency |
| YouTube embeds and IFrame API | Configured player IDs, youtube.com/iframe_api | Provider retains rights; public embedding and current source availability must be checked per exhibit | Existing dependency |
| Twitch embed path (where configured) | Existing feedURL implementation | Provider terms and embedding availability pending review | Existing dependency |
| Wildlife, people, props and architecture | Procedural Three.js geometries in index.html | Generated project assets; no third-party model licenses asserted | Existing, stylized; species accuracy not approved |
| Material textures and signage | Procedural CanvasTexture and canvas labels | Generated project assets | Existing |
| Museum text and souvenir PDF generator | Existing data and code | Existing educational/source metadata; factual/source review pending | Existing |
| Sound effects and ambience | Web Audio synthesis | Generated project sounds, no recordings or external music asserted | Existing; actual audio balancing pending |
| Sky and spacecraft video | See EXHIBIT_REGISTER.md | External source rights and attribution audit pending | Existing |

No paid APIs or new external dependencies introduced in setup. Future assets must record exact source URL, creator, license, attribution, modifications, file location, species/attraction, and date verified. Do not import copyrighted game assets.

## 2.4 stability pass

No external dependencies or media assets added. Existing procedural telescope button caps and signs added; noise loop gain reduced to 70% of original; existing calls/crowd effects preserved. Actual audio mix and source-license audit remain outstanding.

## 2.5 wildlife assets

Original in-code geometry and material generation only: 50 distinct model types (including broad representative fish/bird types) and 130 instances assigned by wildlifeRegistry. Shared smooth sphere geometry and cached textured materials; procedural tubes, limbs, fins, beaks, horns, ears, tails and species markings. No GLTF/GLB, external model downloads, new libraries or paid APIs. Synthetic local cues extend existing Web Audio engine; no recorded animal sounds claimed. Real desktop rendering, performance, anatomical fidelity and audio review remain pending. See EXHIBIT_REGISTER.md for model assignments and representative provider references.

## 2.6 map and geography assets

Original canvas-generated visitor map, ten mounted map textures, physical folding paper/hands, PDF brochure generated in browser from JPEG, existing procedural material palette for four rest courts, bridge/water, benches, signs, and lighting interpolation. No imported assets or external dependencies introduced. PDF header/xref structure verified with stub JPEG; actual browser canvas encoding, printed readability, graphics and performance pending.

## 2.7 player assets and reflection dependency

Original procedural articulated avatar, modeled skin/clothes/head/hair, wearable cap/scarf/jacket/necklace/binoculars/pins/backpack, red panda plush and bouquet, physical world-space journal/map/food/carry meshes. Existing camera-hand rig now uses appearance materials. Added official `three/addons/objects/Reflector.js` from existing pinned Three.js 0.170.0 import map, same MIT project licensing; 5 allocated 512×768 targets, at most one visible near player. No new external library version or paid API. Rendering, reflection appearance, CSS3D limitations and GPU profiling outstanding.

## 2.8 astronomy assets

Original procedural telescope, mount, gears, buttons, red path accents, canvas status display and training eyepiece. Deterministic background directions, illustrated astronomical objects and synthetic motor sound. No imported asset or external library. Sen public YouTube source fO9e9jnhYK8 added via normal player; actual embedding permission and playback pending.

## 2.8.3 — Telescope acquisition animation

During physical telescope rotation/tilt, the linked screen displays an opaque simulated moving sky with dense translucent analog grain and scanlines. Stars and haze are projected from the instrument's actual changing azimuth/elevation. After a new camera sector is reached, the new player loads behind the acquisition layer; the layer fades over 260 ms when ready (minimum 500 ms, maximum 2.6 seconds of acquisition wait) or on reported error. Provider readiness is not proof of video playback. Same-sector adjustments retain the existing iframe, and the original stream audio is suppressed during the effect. One reusable canvas is used; leaving the observatory clears the effect. All existing camera configurations preserved; no new media dependencies. Twelve focused simulated transition checks passed, syntax and source parity verified. Game commit `af0ff941439606da7420f57678e09599580dfce5`. Real browser visual quality, performance and playback remain unverified.

## 2.9 photography assets

Original procedural digital camera body/lens/strap, five lab kiosk structures, viewfinder and synthesized shutter cue. JPEG files use actual rendered game geometry; no external animal photos or unlicensed video frames imported. IndexedDB is a built-in browser API, no new libraries. Remote iframe contents are excluded from JPEGs; existing exhibit display is rendered instead. Actual desktop capture and performance pending.

## 3.0 targeted mesh repair

Existing procedural habitat substrate boxes had exactly coplanar top faces with the underlying pavilion floor. Raised substrate/model pocket origin 45 mm, retained model ground offsets, adjusted aquatic upper bounds. Added NPC eyebrow meshes and expression parameters. No external assets or dependency changes. In-browser visual confirmation and broader overlap/mesh audit pending.

## 3.1 collectible assets

Procedural penny press housing, coin, crank and output meshes; copper-gradient canvas designs with names/emblems; album and certificate PNG export; four original carried souvenir models. Actual browser visual quality, export and animation acceptance pending. No external assets introduced.

## 3.2 living-world assets

Procedural staff task props, camera/cup props, compact utility cart with driver, virtual diver with fins/bubbles/cleaning tool, five duck variants, physical schedule boards. Existing lamp emission varies with visit time. No imported assets or new dependencies. Actual visual acceptance pending.

## 3.3 new procedural wildlife

Bison shoulder hump, horns and beard; red-tailed hawk with russet tail and mottled breast; octopus with eight animated arms and suckers; four hovering bee models with translucent wings. Prairie plants, branch platform, rock grotto and educational honeycomb structure. Four new museum text displays. No imported models, libraries or media files; four provider-published remote YouTube sources. Actual rendering, proportions and mesh inspection pending.

## 3.4 date-night assets

Original procedural Ferris wheel with steel supports, 12 gondolas, illuminated rim, deck and steps; small terrace garden, fountain basin/water/drops, animated brass wishing coin; striped flower kiosk and flower props. Existing bouquet model reused. No external assets, new dependencies or external data transmission for wishes. In-browser rendering/visual acceptance pending.

## 3.5 lake assets

Edge-joined procedural water surfaces, deck, dock, lantern strings, planted island, three swan boat models with bobbing and wake, café counter and awning, tables, radio, tea/cocoa cups, croissant and sandwich props. Original synthesized ambient chord pattern, no third-party music or new dependencies. Real browser visual and audio checks pending.

## 3.6 creative assets

Seven procedural booth structures with game-specific props; animated original canvas skill games, original illustrated ceramic templates and configurable color/pattern artwork, avatar-clone portrait scene with decorative mascot/flowers and canvas frame. No external assets or dependencies. Real browser visual/export acceptance pending.

## Ratlaw 3.7 audit

No new external assets or dependencies. Airborne pose and crosshair targeting refinements. Existing mirrors remain reflective without standalone labels/prompts; relocation and journal/animal mesh audits pending. Browser network access blocked; no actual rendering test.

## Ratlaw 3.7.5 physical refinements

Held paper camera-layer pass, corrected sign reverse faces, foreground roost placement and habitat floor offsets. Physical counter target anchors are invisible and add no markers. No new assets/dependencies; real visual checks pending.
