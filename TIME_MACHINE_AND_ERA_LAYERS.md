# Ratlaw — The Time Machine and Era Layers

Owner directive, December 10, 2026 (local date). Read with MEGAREGIONS_AND_COMPANIONS.md, EXPEDITION_PROGRAM.md, SECRET_CATALOG.md, DISCOVERY_SYSTEM.md, NIGHTGLASS_AND_SEASONAL_REGISTER.md, NPC_PERSISTENT_LIVES.md, GAME_DESIGN.md, WORLD_BIBLE.md and DEVELOPMENT_TRACKER.md. Owner requests a random time-machine encounter that gates the district it appears in to an alternate time period, and subtle explanation of anachronistic greasers, Abraham Lincoln and other period figures. Named requirements below are binding; working names, precise eras, narrative mechanics and individual ideas are proposals, not implemented gameplay.

## Mandatory requirements (TM-01–06)
- TM-01 Rare hidden time-machine encounter: an actual physical machine/portal can manifest in a district under authored or seeded conditions. Discover through exploration, optional clues, and fair repeatable opportunities. No undiscovered map pin, public countdown or global total. Not a standard fast-travel menu.
- TM-02 Enter the same geographic region in another era. Keep stable underlying district identity, terrain and recognizable landmarks where appropriate; change period architecture, street layout, vegetation, inhabitants, shops, attractions, vehicles, outfits, music, lighting and activities. Distinct explorable historical or fictional future layer, not just recolored sky. Existing present-day region stays intact.
- TM-03 Subtle narrative linkage: time anomalies help explain why greasers, Abraham Lincoln and other period-specific figures appear in the present park. Preserve their existing personality, fixed outfits and encounters. Avoid a single exhaustive explanation or mandatory lore revelation; some anomalies remain funny and ambiguous. Period-specific regular NPCs retain schedules, rare Easter egg characters retain encounter-only exception. Lincoln is a fictional in-game portrayal, not authentic historical testimony.
- TM-04 Safe exit and return: stable return gate/anchor while visiting, explicit return choice, safe recall if encounter despawns, save/reload/reconnect support, no irreversible loss, inventory reset or compulsory real-time waiting. Present-day discoveries remain intact; alternate era journals and compatible souvenirs persist. No farming by repeatedly crossing gates.
- TM-05 Meaningful solo/co-op: one can explore alone; both can consent to enter same era, independently use valid gates, and reunite via safe return. Synchronize era/region and NPC/quest/event state; separate ownership and personal discoveries. No forced partner teleport or leaving game.
- TM-06 Expand era layers indefinitely with region/era registry, shared portals and asset variants. Integrate quest, discovery, transport, pet, schedule, map, Nightglass and actual-browser/two-client testing. Preserve all earlier owner requirements, real streams, Jewish-only holiday-themed seasonal policy, calendar and geography. No real footage misrepresented as historical or time-shifted.

## Proposed encounter mechanics
Machine might be an old booth, strange cabinet, elevator, mobile machine, or weathered door that appears where no object stood yesterday. Choose original design, not a copy of existing media. Physical approach and interact, inspect odd display, select available destination only after discovery, step in, short optional cinematic and arrive at matched safe counterpart anchor. Time periods are curated content, not arbitrary generated dates. Some machines are short random encounters; discovery unlocks reliable revisit or clue-based route so progress cannot be permanently stranded. Machine occurrence ID and persistent discovery ID differ; repeat encounters do not duplicate rewards. Localized era instances are loaded as needed; no entire world duplication required.

## Era-layer candidates (illustrative alternate fictional history, not verified historical claims)
| ID | Region | Era / alternate layer | Activities and clues |
|---|---|---|---|
| TE-01 | Retro Row | 1950s | Diner, greasers, doo-wop, vintage arcade precursor, Johnny Two-Tone's earlier story |
| TE-02 | Wildlands | 1860s-inspired countryside | Early naturalists, fictional Lincoln encounter, field sketches; no real battle or attack reenactment |
| TE-03 | Lake Ratlaw | Early 1900s-inspired lake village | Steam launch, first pier, founder's journal |
| TE-04 | Ocean coast | 1920s-inspired seaside resort | Vintage boardwalk, lighthouse keeper, original music |
| TE-05 | Grand hotel | 1930s-inspired opening-era hotel | Early guest records, ballroom, original piano performances |
| TE-06 | Underground city | 1950s pre-sealing fictional neighborhood | Compare municipal records and residents' inherited account; no real attack details |
| TE-07 | Airport | 1960s-inspired civil aviation terminal | Vintage passenger lounge, original aircraft models, baggage mystery |
| TE-08 | Observatory | Early 1900s-inspired research station | Replica telescope, astronomer NPC, early fictional observation notebook |
| TE-09 | Skytower | 1980s-inspired opening celebration | Architectural model, old observation deck, retro music |
| TE-10 | Ratlaw HQ | Earlier institutional era | Historic map, records, contradictory Nightglass timeline |
| TE-11 | Music village | 1950s-inspired recording district | Original doo-wop/rockabilly, studio activity, vintage records |
| TE-12 | Railway hub | Early steam era-inspired station | Historic-inspired train rides, passenger stories, fictional archive |
| TE-13 | Adventure woods | Pre-park landscape | Early trails, naturalist camps, clues to older landmarks |
| TE-14 | Aquarium | Early fictional aquarium | Old display designs, educational contrast, preserve real modern exhibits |
| TE-15 | Central lake | Far future | Floating research settlement, new transit and unusual virtual companions |
| TE-16 | HQ / observatory | Far future | Fictional time research station, conflicting accounts, optional mystery |
Use historically inspired design and research specific factual claims before implementation. Historical prejudices and harms should not become caricature attractions. Avoid real attack operational details; real figures treated as fictionalized cameos. No actual livestream shown as past/future. Era-specific original/authorized media, animals, artifacts and NPCs. Preserve existing modern attractions.

## Technical framework
World node keys regionID+eraID; portal definition source/destination anchor, appearance predicate, recurrence, ownership, unlock and fallback. Shared base terrain/landmark references and era asset manifests with overrides, separate spawn/transport/quest/secret registries. Store present world simulation clock independently from era-specific fictional calendar; time travel is not hotel time skip or real religious calendar change. Use a clear save checkpoint/return anchor, versioned migration, robust path/geometry and occupancy checks. Preserve personal items, pets, quest state, player style, current-world relationships; era variants distinguish individual/ancestor/time-displaced character as authored, no accidental duplicate identities. Moving between eras does not rewrite existing saves or invalidate completed quests. Optional harmless causal puzzles use explicit tracked branches or local visual variants only, no destructive timeline rewrite.

## Narrative possibilities (proposed)
Greasers recognize a diner that no longer exists; Lincoln makes an offhand remark about an earlier landscape; the time traveler has a receipt from a future hotel; an archived photograph shows a present-day character; a historical stage has a band member who recognizes a current tune; an underground city resident sees a contradictory pre-sealing record; HQ records refer to eras inconsistently; submarine/observatory encounters reveal related fictional anomalies. Some period visitors may physically cross through a gate in rare authored scenes, retain persistent identity, and return by their own schedules. Others may be actors, eccentric visitors or unexplained coincidences. Do not spoil mystery with public exposition.

## Acceptance
One vertical slice: machine actually appears, discover, enter same district in distinct era, interact with at least one original NPC/quest/physical attraction, return with keepsake and prior progress intact. Test rare recurrence and reliable revisit, no undiscovered public markers, location/terrain/era consistency, safe return after machine disappears, save/reload, pet and inventory compatibility, two actual clients and solo fallback, no duplicate rewards or NPCs. Add more TE IDs without fixed ceiling. Track TM-01–06 and each era/encounter individually, no claim of implementation from this document.

## Owner addition — OG Version 13 time capsule

[FEATURE_EXPANSION_CONTRACT.md](FEATURE_EXPANSION_CONTRACT.md) requires a rare gate to the original Version 13 park. TE-17 / FX-01: provisional reference 3.13.0 corrected source cccd237e27a11e25500ae6516c9ddd07e1ba5e2e before connected map changes. Recreate geography, signage and atmosphere via modern era manifest, not an old executable or second canonical deployment. Preserve saves, original IDs and collection rewards, modern return/accessibility/co-op, authentic current feed labeling. Proposed vintage pennies, stamps, photo challenges, documents and souvenirs; expand all relevant features via EXF matrix. Confirm exact snapshot if owner specifies another. Earlier era candidates remain intact.

## Era-specific integration

Apply [PHONE_ROOMS_AND_VR.md](PHONE_ROOMS_AND_VR.md) and [DEVELOPMENT_ROADMAP.md](DEVELOPMENT_ROADMAP.md): distinctive era photo booths, frames, photographs, collectible display items, period-compatible communication flavor while preserving core accessible tools, stable shared action/state and safe return. Keep older sets and existing OG map requirements intact.
