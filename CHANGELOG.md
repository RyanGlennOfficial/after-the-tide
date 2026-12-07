# Changelog — After the Tide

## 2026-12-07 — Master design baseline (documentation only)

- Imported complete owner-provided master design; initialized six companion documents.
- Preserved source commit `88b999b03468c0f10da2974a63380c3dd5b1771e` on backup branch `backup/park-life-2.3-before-master-plan`.
- Inventory from current source: 64 wildlife exhibit entries, 30 museum entries, four sky sources and two ISS camera entries. Existing livestock, shops, missions, held items, journal and local saves unchanged.
- No gameplay phase authorized in this pass; no features added or removed, no new livestreams, no animal model changes, no new dependencies.
- Source audit only. Actual rendering, live playback, attribution, performance and save regression remain unverified. Previous mock-runtime checks are not browser acceptance tests.

## Park Life 2.3 — preceding build

- Physical held food with three bites/sips, hand-held journal with page animation, keeper model transfers and return limits, stationary conversational NPCs and connected dialogue. Earlier simulated startup and interaction checks passed; actual visual quality remains unverified.

## Earlier Park Life builds

- 2.2: crosshair prompts, quest markers, entrance quest givers and court stamps.
- 2.0–2.1: wearables, guest quests, bench use, shop expansion, procedural foreground animals, positional YouTube volume, observatory controls and spacecraft terminal.
- Living Sanctuary 1.1: repaired missing sand material; introduced ambience, visitors, farmyard, gifts and ice cream.
- Sanctuary Grounds / Living Habitats: integrated roofs, boundaries, connected courts and recessed wildlife windows; preserved original live-source catalog.

Historical entries summarize previous work and are not blanket confirmations of real-browser functionality.

## 2026-12-07 — Park Life 2.4 / Priority 1 stability

- Centralized modal input, automatic pointer release/reacquire attempt, resume fallback, keyboard navigation and close; eliminated stale drag and duplicate purchase callbacks.
- Existing shop items retained; validated catalog purchases, saved partially eaten snacks and audio preferences on original localStorage key, fixed reset clearing held food/animals and quest expressions. Added interruption guards.
- Reduced three continuous filtered-noise layer gains to 70% of prior levels; five independent sliders for existing audio categories. Preserved discrete calls and crowd/footstep sound design.
- Added directly operated, animated previous/next telescope buttons; dome remains stationary as master §40 requires. No new sky sources or models. Existing linked screen retained; fixed jumping during telescope slew.
- Added enlarged livestream player, retry and provider-error handling with original source links; no changes to configured sources. Existing ambient embedded audio muted during enlarged view.
- Preservation: unchanged wildlife/museum/sky JSON and ISS definitions; 2.3 backup remains recoverable. No new wildlife models, species, quests, dialogue trees, random encounters, or dependencies.
- QA: 18 simulated checks passed on initial 2.4 commit `4618ddd61002a22258e66c8f5cab53f9bf9946d1`; follow-up guard fix `5d8a19b6dabd6dbf8c652ec4b48d52710de28556` syntax validated. Actual browser, playback, authorization, audio mix, rendering, performance and reload testing outstanding. Priority 1 remains in development pending acceptance; remaining priorities unchanged.
