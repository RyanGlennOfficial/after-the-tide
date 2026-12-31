## Ratlaw 3.16.3 · Lantern Inn · December 17, 2026

The Classic reception counter uses procedural geometry. Classic now serves PeerJS 1.5.5 locally from peerjs.min.js, copied with its MIT notice in PEER-LICENSE from the archived preview. Network play still uses external signaling.

## Ratlaw 3.16.1 · Little Farmyard · December 17, 2026

farmyard.js builds six animals from authored cross sections, curved horns, articulated joints and Classic materials. Mara’s optional print is drawn locally from the visitor’s own stored gallery pictures. No broadcaster footage is included.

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


## Ratlaw 3.7.7 — Quiet Connections

Owner confirmed 3.7.6 working. Backup `backup/ratlaw-3.7.6-working-startup`; 3.7.7 game commit `57c56a7fd91e34ead8026624663db616ab81ae0d`. Five visitor washrooms replace freestanding mirrors; two physical telescope buttons, sign moved aside, elevation and heading change with camera selection. YouTube error/ended/stall fallback with retry, two prioritized nearby audio feeds and combined volume cap, quieter continuous ambient noise. Sky fallback is explicitly illustrated, not live. 18 full mock checks and 11 focused audio checks reported passed. Actual rendering, stream audio and Twitch outage detection remain unverified.

## Ratlaw 3.7.8 — Camera & Collector's Bag

Game commit `ae003e72904209a17498a78209ea9fa585c62f1d`. Owner requested clear camera control, first-use live-photo prompt, and visual inventory. Camera · K now in bottom controls; camera toolbar wraps at narrow sizes. First open prompts for explicit browser sharing of this specific game tab; retry via toolbar or attempted feed shutter, approved session persists while camera is put away, visible stop-sharing button, capture stopped on pagehide. No recording or upload. Current-tab identity verification retained. Visual bag has original locally drawn item illustrations for every catalog item, quantities, six equipment slots, selected item detail/action, five collection shortcuts and always-available camera. Existing inventory/save model retained. 50 focused checks passed (40 illustration paths and ten inventory/UI/permission-state checks), syntax and original camera/registry source parity checked. Real browser permission, rendered artwork and full 3.7.8 startup still unverified. No added dependencies. Priority 2 remains open.

## Ratlaw 3.8 assets

Three original procedural instruments, covered lantern stage, benches, educational browse and fish bucket props, printed schedule canvas artwork. Original synthesized chords and melody via existing WebAudio engine; no third-party tracks or new dependencies. Actual appearance and sound pending real-browser acceptance.

## Ratlaw 3.9.1 assets

Procedural parking lot, car models, gates, ticket counter and staff gestures; player mouth pose animation; nested bench transform correction. Existing map and jazz audio extended without new dependencies. Real visual and audio validation pending.


## Ratlaw 3.13.1 cooperative avatar pass

Remote visitors now use the existing procedural Three.js geometry/material palette to render their transmitted skin tone, hair color/style, shirt, trousers, selected hat/scarf/pin/backpack cosmetics and pose. Movement and heading use client-side easing between network updates. No downloaded models, new libraries, paid APIs or external media added. Actual browser rendering, two-client appearance, pose and network motion remain unverified; held-item appearance is not yet synchronized.


## Ratlaw 3.13.2 — expandable map projection

No new imported assets, models, fonts or runtime dependencies. The canvas-based visitor brochure now computes its projection bounds from current district and attraction geometry; the physical held-map texture, detailed map and PDF share that drawing function. Click-to-destination uses the generated projection metadata. The actual connected/branched district map, elevation layers and path symbols have not yet been authored; real visual acceptance is pending.


## Ratlaw 3.13.3 — route-network and letter-object pass

No imported assets or dependencies added. Procedural end-wall gates and sloped walkway meshes now connect the left/right district promenades across all four existing seams; the map marks those connections and current elevation transitions. The existing folded notes use world-space interaction positions while remaining attached to benches. Mesh appearance, walking clearance, rendered map alignment and browser letter interaction remain unverified.


## Ratlaw 3.14.0 — shared visit and entrance bulletin board

Procedural timber posts, framed board, paper face and canvas-textured release notes are built with existing Three.js geometry/material helpers. The board is placed beside the admission area and uses the existing interaction panel. No external model, texture, font, media, library or service was added. Host-authoritative clock/event/discovery data use the existing PeerJS/WebRTC path. Browser rendering, board legibility, and Mac/Windows two-client networking remain unverified.


## Ratlaw 3.15.0 — calendar and Lantern Inn

Procedural Three.js Lantern Inn shell, front-desk interaction point, lobby/bed decorative geometry, weekly stage signage and CanvasTexture schedule board. Saturday jazz and Sunday brunch music are generated through the existing Web Audio synthesizer and reuse the existing modeled trio/stage; no recordings or external assets were added. No new dependency or network service. Building placement, path clearance, actual interior access, signage readability, audio rendering, Mac/Windows rendering and two-client behavior remain unverified.


## Ratlaw 3.15.1 — calendar startup repair

No new assets or dependencies. Moved the existing seven-day string table into early game-state initialization so the already-authored schedule-board canvas can render without a temporal-dead-zone error. Runtime startup and rendering remain unverified in a WebGL-enabled browser.

## 3.16.0 field season

- `sanctuary.webp` is original AI-generated title art depicting a fox above the sanctuary. It is a menu illustration.
- `biomes.webp` is an original AI-generated four-panel landscape atlas used as scenery behind modeled animals and for labeled offline views. The live camera sources are unchanged.
- `habitat.js` generates the forest, sky, light effects and water detail at runtime with Three.js. It adds no external services.

### B107 graphics startup dependency recovery
Root import map now reuses the existing exact Three.js 0.170.0 MIT minified distribution in wild/ (original notice retained), and vendors only the unmodified official CSS3DRenderer.js and Reflector.js from the same pinned npm version under vendor/three-0.170.0 with MIT license. No engine version change or original asset substitution.
