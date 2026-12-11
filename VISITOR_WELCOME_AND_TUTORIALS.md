# Ratlaw — Visitor Welcome Center and Lifelong In-World Tutorials

Owner approved December 10, 2026 (local date). Extends the existing GAME_DESIGN.md Natural In-World Tutorial requirement (tracker R41), not a replacement. Read DEVELOPMENT_ROADMAP.md active A–F order, FEATURE_EXPANSION_CONTRACT.md, PHONE_ROOMS_AND_VR.md, NPC_PERSISTENT_LIVES.md and prior registers. Existing 3.9.1 entrance guide is a partial foundation; current code has entryGuidePanel(), admission help and a welcome guide. No new implementation or runtime acceptance claimed.

## WC-01–06 owner-approved direction
- WC-01 Build an optional physical Visitor Welcome Center around the beginning of the master map, near parking, admission, transport exchange and first wildlife path. Preserve arrival sequence, admission, existing entrance guide, physical maps, changelog bulletin board and return/departure routes. Players can enter the park without completing a mandatory course or long text screen.
- WC-02 Give new visitors hands-on, contextual practice with essential controls and core gameplay before they explore, including optional character customization, practice photography/portrait booth, introductory quest, demonstration pressed-penny machine, complimentary souvenir, smartphone and navigation. Teach through actual working shared actions and NPCs, not separate fake tutorial mechanics.
- WC-03 Teach advanced mechanics at their natural locations through qualified NPCs and concise practice tasks; preserve original entrance employee, wildlife photographer, zookeeper, souvenir employee, researcher and observatory employee teaching roles. Every new mechanic/major district must include appropriate optional first-use guidance, not force every lesson into arrival.
- WC-04 Returning players may skip, repeat or ask questions at any time through staff, contextual prompts and a smartphone Help/Guide app. Persist personal tutorial completion, opt-out and preferences; never reset old players or repeatedly interrupt them. Add new optional lessons with new systems without requiring a new visit or erasing old completion.
- WC-05 Tutorials support solo and genuine two-player use with independent progress, optional joint practice, accessible controls and safe exit. Staff have identities, schedules, tools, breaks and substitute coverage, using the normal NPC system. No tutorial spoiler for hidden areas, rare encounters or Nightglass; no farming through repeat rewards.
- WC-06 Build reusable lesson/first-use/help framework during Stage B, using current entrance as testbed; place and build permanent Welcome Center during master geography/arrival district work in stages C/D. Add contextual lessons with each new system/district package in Stage E/F. Preserve earlier requirements and avoid backwork.

## Proposed Welcome Center layout and learning sequence
- Arrival forecourt: actual welcome attendant, admission counter and open route to park; optional clearly signposted practice loop, not a locked gate.
- Information desk: map, wayfinding, transport board, calendar, printed visitor guide, assistance and controls. Learn movement, looking, interaction (E), physical map, journal and camera shortcuts; show current actual keybindings.
- Customization nook: mirror, appearance/outfits, optional sample wardrobe and NPC-compatible item demonstration; no forced appearance change.
- Photography corner: actual practice subject and themed portrait booth, camera, photograph review/gallery, photo challenge and legitimate submission; teach difference between portrait and wildlife photo claim. Use canonical rewards/deduplication; practice is not a repeatable money source.
- Souvenir counter: physical penny press demonstration, stamp station, gift item, collectible album and a complimentary one-time welcome souvenir (proposed keepsake). Use existing item/ownership/placement actions and existing collection IDs where appropriate; do not change legacy completion.
- First quest: short optional introductory request from a welcoming NPC, e.g. locate a public display, take a photograph, return to guide and receive a keepsake. Teach dialogue, journal, optional pinning, completion and safe abandonment. No compulsory collection or purchase.
- Smartphone desk: actual held phone, home screen, map, calendar, quests, wallet, gallery, contacts and Help. Optional fictional contact with guide, notification controls, how to decline or mute; no real phone data.
- Rest/social space: seats, accessible practice paths, optional drink/snack, conversation, solo/partner interaction, no forced co-op.
- Transport plaza: actual tram stop, schedule and boarding instruction when transportation is implemented; explain difference between local travel and own-car departure/save/title screen. Existing park entry/exit routes remain accessible.

Exact layout, names and reward design are implementation proposals. Keep introduction brief and modular; player chooses only desired lessons, can leave immediately, and can resume later. Teach essential safety/exit controls when relevant without needless interruption.

## Distributed tutorial catalog (proposed)
| ID | Location / mentor | Lesson |
|---|---|---|
| WC-L01 | Entrance employee | Admission, navigation, map, schedule, controls, help |
| WC-L02 | Photographer | Physical camera, actual subjects, nonfarmable challenges, booths and gallery |
| WC-L03 | Keeper | Safe animal interaction, presentations, feeding only where already approved |
| WC-L04 | Souvenir staff | Pennies, stamps, collection pages, shops and gifts |
| WC-L05 | Researcher | Field journal, discoveries, education and observations |
| WC-L06 | Observatory employee | Telescope, sky tools, real stream vs simulated display |
| WC-L07 | Hotel concierge | Booking, room privacy, resting and consented time advance |
| WC-L08 | Furniture shop employee | Place, rotate, move, display and retrieve owned items |
| WC-L09 | Adoption counselor | Virtual companion adoption, care, follow/recall, housing and safe travel |
| WC-L10 | Tram attendant | Timetables, boarding, destination, exit and local connections |
| WC-L11 | Rental staff | Bikes, carts, kayaks/boats, safe recovery and return |
| WC-L12 | Kart instructor | Game steering, race rules, reset and spectator/solo/co-op options |
| WC-L13 | Musician | Instruments, performance, rhythm and original music activities |
| WC-L14 | Arcade attendant | Game controls, scoring, NPC opponent, restart and exit |
| WC-L15 | Flight instructor | Fictional assisted civilian flight gameplay, not real flight instruction |
| WC-L16 | Marine research crew | Fictional submarine station controls, role selection, mission and safe return |
| WC-L17 | Expedition mentor | Briefing, tools, roles, checkpoints, abort and journal |
| WC-L18 | In-game VR venue staff | Fictional headset equip/remove, ordinary browser controls and safe simulated-world return |
| WC-L19 | Craft instructor | Material handling, creation, saving, gifting and displaying |
| WC-L20 | Social guide | NPC contacts, texts/calls, invitations, privacy and quiet mode |

Teach time-machine and secret-area safety only after legitimate discovery, without advertising hidden routes. New tutorial IDs added alongside new mechanics and attractions. Period layers may use appropriate printed guides/mentors while essential accessible help remains available.

## Shared lesson model and integration
Stable lesson ID, version, capability/action IDs, venue/mentor, prerequisite or first-use trigger, short contextual prompt, practice task and actual success predicate, opt-in/skip/revisit, fallback help, accessibility, personal/shared progress, one-time reward ID and test evidence. Register by capability rather than hardcoded district/actor. Update guidance when actual controls or rules change, retain completed lesson history, optionally offer a refresher. Help app searches known public lessons, does not reveal undiscovered secrets. Actual NPC mentors may travel or rotate shifts; important guidance remains available through a substitute, signage or help app. Player/NPC item parity, real browser and two-client testing, current saves, no paid service.

## Acceptance
- New player can reach welcome center, skip and freely explore, or perform each essential practice action using current shared gameplay.
- Existing player save opens without repeated tutorial or reset; skipped/replayed lessons are independently controllable; welcome reward issued at most once.
- Physical photo booth, penny press, item, quest and phone use actual game systems; original features and collection progress preserved.
- Contextual lessons appear only when appropriate, remain accessible later and accurately reflect current controls; staff schedules never block critical help.
- Two players can learn independently or together, no forced partner progression. Test browser input, privacy, save/reload and reconnect, accessible help and safe departure. Record actual results, not mock-only claims.

## Ongoing idea intake
New ideas are added permanently to the relevant feature/catalog register with stable IDs and linked status; map each to the active A–F roadmap dependency and the appropriate district package, rather than automatically placing it last in implementation order. If a new core capability is needed, schedule a reusable representative slice before dependent mass content; if it extends an existing capability, add it with the relevant district. Add first-use guidance for new capabilities. Preserve all prior ideas and completed work, no silent backlog deletion.
