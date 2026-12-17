# Encounter Register — baseline 2.3

Existing deterministic interactive experiences (not a random-event system):

| ID pattern | Encounter | Trigger / prerequisite | Reward | Probability |
|---|---|---|---|---|
| visit-0..4 | Guest escort | Talk to marked guest, accept, accompany to exhibit | $6 + badge | Deterministic availability until completed |
| lost-0..4 | Lost rabbit doll | Accept, locate prop, return to guest | $6 + doll | Deterministic availability until completed |
| keeper-0..4 | Ambassador encounter | Talk to keeper, hold animal, return | $3 + badge | First completion only |
| quiz-0..4 | Discovery challenge | Correct answer | $4 + district item | First completion only |
| stamp-* | Discovery trail | Interact with station | $2 | First collection only |

Current code has ambient wandering and randomized call timing; no verified rare event framework, secrets, Easter eggs, probabilities or scheduled presentations. Maintain this register as encounters are implemented: stable ID, region, prerequisites, trigger, probability/cooldown, outcomes, reward, persistence, repeatability, asset dependencies and actual playtest evidence. No unbuilt encounter should be described to guests as accessible.

## 2.4 stability pass

All existing missions, stamps, quizzes and keeper encounters preserved. Reset repairs and held-item interruption guards improve existing encounter state. No new random encounters, quest types, rewards or probabilities added.

## 2.5 wildlife pass

No guest encounters, reward logic, secret content or missions added/removed. Bounded wildlife rest/walk decisions and idle motions are ambient simulation, not yet random encounters or photograph objectives. Existing keeper, lost-doll, food, journal and telescope regression checks passed in simulated runtime.

## 2.6 arrival-triggered presentations

IDs `presentation-0`–`presentation-4`: Farmyard rabbit introduction; Canopy parrot talk; Sea star touch-tank talk; Snake ambassador talk; Evening keeper encounter. Each begins preparing when the visitor enters a 13 m radius in the appropriate district. Preparation counts 8 seconds of nearby unmodal exploration; leaving pauses the countdown. Ready events never expire and can be joined or repeated via existing keeper interactions. Attendance flag saved in journey state. Existing keeper first-completion rewards remain unchanged; no duplicate rewards or new random-event claims. Night journey completion is a progression milestone, not a new show. Simulated preparation, pause, ready and attendance checks passed; actual playthrough pending.

## 2.7 player interactions

Existing keeper handoff, return and reward logic retained; actual held animal represented on player body and first-person hands, with souvenir restored after return. Food, journal, map and sitting interactions preserved and checked in mock runtime. Outfit mirrors are deterministic public amenities (no reward), flowers and daypack are merchandise, poses are free player actions. No new quests, random events or probabilities.

## 2.8 training observations

Eight deterministic discovery IDs: moon, saturn, jupiter, orion, pleiades, albireo, andromeda, cassiopeia. Aim/track, center, settle and record. One saved record per target with virtual time and zoom; no payout or new quest. Existing encounters retained; no new random or social encounters.

## 2.9 photography challenges

Nine permanent objectives: five bird types ($300), swimming penguin ($150), five ocean types ($250), three Hidden Kingdom types ($200), five museum installations ($150), and four district species collections ($1,000 each). Submit at any Field Photo Lab; globally unique discovery ledger. No new random encounters or behavior claims. Existing quests unchanged.

## 3.0 social requests

`social-<district>-<index>`: four new requests per district, based on existing animal photos, museum displays, court stamps, discovery quiz or Moon training observation. Quiz requests hidden until conversation; Moon request available from 19:00. Existing `visit-*` and `lost-*` retained, now concurrent. New rewards: photo $12 + postcard, museum $8 + guide, stamp $8 + pin, quiz $10 + badge, Moon $15 + star. Original $6 plus badge/doll retained. Quest completion ledger prevents repeated payout. Journal pinning limited to three HUD objectives, not active requests. Full real-browser route and reload testing pending.

## 3.1 collecting rewards

One-time regional penny completion $25, complete 40-design album $100. Positive social choices may yield one region-specific gift once per eligible NPC after affinity threshold. Symbolic adoption costs $30 farmyard/$50 exhibit animal and creates personalized record. Existing quests and feed restrictions unchanged.

## 3.2 recurring and hidden encounters

`diver-reef`: Kelp forest, five-second nearby preparation, 32-second virtual swim, 45-second cooldown; recognizable photography subject. `duck-0`–`duck-4`: one independently discoverable physical rubber duck per district, optional friendly NPC hints, first discovery $3 and saved journal record. No additional livestream or promised unbuilt event.

## 3.3 expansion activities

`expedition-W-065` through `expedition-W-068`: photograph relevant simulated animal, return to roaming guest, $15 plus postcard each. New Horizons submitted-photo challenge: four species, $200. P41–P44: $2 each, $20 once for the complete expansion set. Original collection requirements unchanged.

## 3.4 date-night activities

`lantern-wheel`: $5 paid 50-second ride, E/Esc early return, photo mode available, completed ride count saved. `wishing-fountain`: $1 private wish, animated coin, journal entry, last 30 saved. Petals & Lanterns sells $6 carryable bouquets. Activities optional, available without quests or overhead markers, and no change to progression clock except normal walking. No new random encounter rewards.

## 3.5 lakeside activities

`willow-swan-boats`: $8 self-guided rental, W/S propulsion and A/D steering, photo mode, E auto-dock; completed trip recorded once upon return. Willow Café sells seven consumables using existing bag/hand/consume flow; radio toggles local synthesized music. No new quest or payouts.

## 3.6 amusement and creative experiences

`play-ring`, `play-basket`, `play-claw`, `play-balloon`: $2/three attempts; timing and position determine success. One hit postcard, two pin, three themed item plus $3. Best scores and completed rounds saved. `play-pottery`: $6 per saved custom illustrated pottery design. `portrait-2`, `portrait-4`: free preview, $3 saved avatar JPEG; no research reward. No new quest markers.

## Ratlaw 3.7 reconciliation

Prior encounters preserved. Ordinary guests no longer automatically pause solely on player proximity; quest approach pause narrowed. Individual 245 ambient/random, 75 dialogue and 60 unconventional concept audit remains outstanding. No new events or multiplayer behavior claimed.

## Ratlaw 3.7.5 repeatable services

Shop purchases, carnival rounds, pottery and portrait interactions remain available after closing or completion; physical counter target anchors, repeat purchase controls and session cancellation reset. Single-discovery and same-item reward guards retained. Simulated repeat purchase and game lifecycle checks passed.

## Ratlaw 3.8 presentation encounters

`presentation-0`–`presentation-4` preserve ambassador encounters with educational talk scripts; `talk-<wildlife-id>` at African elephants, giraffes and African penguin colony; `diver-reef` scheduled aquarium maintenance; `lantern-trio` evening jazz. Time derived from visitor approach and monotonic clock, attendance saved once, optional encore, no extra payout. Contextual conversation branches retain all existing quest ownership and surprise gift guards.

## Ratlaw 3.9.1 ambient food and service encounters

Temporary eating/drinking smile, witnessed three-solid-snack check-in (two observed meals, 150-second window, cooldown, no player punishment). All 56 services assigned attendants. New arrival admission transaction is guarded against duplicate purchase. Existing encounters retained.

## Owner expansion — hidden conspiracy, Jewish seasonal celebrations and paranormal investigation

See [NIGHTGLASS_AND_SEASONAL_REGISTER.md](NIGHTGLASS_AND_SEASONAL_REGISTER.md) for proposed stable IDs NG-C01–02 (detectives), NG-01–09 (case chapters), SE-01–31 (hidden encounters/Easter eggs) and J01–J10 (Jewish calendar events). SC-01–SC-04 are binding owner requirements. These catalog entries are unimplemented unless separately verified; no spawn probability or reward amounts established yet. As each is built, register prerequisites, region, trigger, cooldown/frequency, reward, persistence, NPC assets, solo/co-op and actual test evidence here. Preserve existing encounter catalog. Conceal undiscovered locations and avoid spoilers.

## Discovery engine candidate catalog

[DISCOVERY_SYSTEM.md](DISCOVERY_SYSTEM.md) records HD-E01–15 proposed hidden-object and encounter ideas and reusable discovery mechanics. These supplement rather than replace every earlier encounter; no entries are claimed playable. Record actual prerequisites, paths, rewards, persistence, frequency and test evidence when built.

## 300-secret expansion catalog

[SECRET_CATALOG.md](SECRET_CATALOG.md) enumerates RS-001–300 with proposed distinct discovery mechanics and rewards, supplementing all previously listed encounters. Owner approves hundreds of secrets and indefinite addition via the [DISCOVERY_SYSTEM.md](DISCOVERY_SYSTEM.md) framework. All RS entries are planned/not started absent individual implementation/test evidence; record actual trigger, placement, prerequisite, ownership, reward, persistence, dependencies and status per ID. Preserve and reconcile overlaps, no silent removals or double-counting. Developer-facing only; never expose undiscovered secrets or global count.

## Hotel and rotating calendar encounter catalog

[GRAND_HOTEL_AND_LIVING_CALENDAR.md](GRAND_HOTEL_AND_LIVING_CALENDAR.md) adds 50 HT-R room concepts, 20 HT-S services, LV-E01–32 rotating encounter candidates and LV-W01–28 example weekly slots, plus venue/presentation formats. These supplement existing secret/encounter catalogs; exact timing, rewards, room assignment and implementation remain unverified/proposed. Register individual recurrence, safe location, actor prerequisites, occupancy/privacy, reward and test status when built, no public spoilers or fixed global secret count.

## Persistent actor and rare departure reference

[NPC_PERSISTENT_LIVES.md](NPC_PERSISTENT_LIVES.md) distinguishes regularly scheduled NPCs and rare event-only characters. EX-01 helicopter pickup and EX-02 cartoon pit exit/return are owner-requested; EX-03–08 are additional proposed gags. Track trigger, cooldown, exit, return, animation, actor identity and real playtest evidence. No public spoilers, no claim playable.

## Expanded quest and transport catalog

[RESORT_TRANSPORT_AND_QUESTS.md](RESORT_TRANSPORT_AND_QUESTS.md) contains 100 proposed QX quests across ten categories, and connected district/transport concepts. Reconcile overlaps with prior encounters and secret IDs without deleting any approved requirements. Track specific trigger, objectives, schedule, reward, ownership and actual playtest evidence before claiming implementation.

## Megaregion, expedition and time machine encounter reference

[MEGAREGIONS_AND_COMPANIONS.md](MEGAREGIONS_AND_COMPANIONS.md), [EXPEDITION_PROGRAM.md](EXPEDITION_PROGRAM.md), and [TIME_MACHINE_AND_ERA_LAYERS.md](TIME_MACHINE_AND_ERA_LAYERS.md) supplement prior RS/SE/NG/QX and encounter IDs. MW-01–09 and TM-01–06 are owner requirements, EP-001–042 and TE-01–16 are planned concepts including requested submarine and era portals. Track appearance, actual objectives, region/era, crew/actor, rewards, return, recurrence and browser/two-client evidence. No undiscovered map spoilers, no silent deletion or double counting.

## Runtime reward transaction — 3.15.13

Existing quest completions now issue a one-time owner-scoped claim `quest.<quest-id>.reward`; currency and the optional catalog item are applied together by `reward-transaction.js`. Duplicate claims cannot reapply that payout, and a persisted claim can reconcile completion without a second grant. This covers the current quest `finishQuest` payout path only. Existing photo claims remain in `photoLedger`; other stamp, event, gift, adoption, and collection award paths require their own stable claim IDs and migration/audit before being moved. Contract smoke checks pass; actual browser claim, save/reload and two-client tests remain open.


## 3.15.14 quest completion startup hotfix

The first live browser check of 3.15.13 found a cut-off `finishQuest` reward message that prevented the game module from parsing. The complete completion path and one-time owner-scoped reward transaction have been restored; the entrance bulletin records both the 3.15.13 feature and this hotfix, and the 3.15.13 failure remains in release history. The targeted function syntax check passed. GitHub Pages deployment succeeded, and the live page loaded 3.15.14 and progressed past JavaScript parsing to renderer initialization; this browser then reported `Error creating WebGL context`, so gameplay could not start here. Quest payout, save/reload, photography regression and two-client behavior remain untested in WebGL-capable clients.

## 3.15.15 Discovery Challenge reward transaction

The five existing district quiz IDs (`quiz-0`–`quiz-4`) now issue stable `activity.<quiz-id>.reward` claims through `reward-transaction.js`. Correct answers commit wallet, district item, claim and the existing completion flag together; a matching pre-existing claim reconciles completion without paying twice, and claim conflicts leave progress untouched. Wrong answers, reward values, existing IDs and historical completion flags remain unchanged; old flags are not retroactively treated as claims. Reward transaction smoke coverage includes the activity claim namespace. Browser quiz play, existing-save reconciliation and two-client co-op remain untested in a WebGL-capable browser. D00 remains active; next validate reward/save flows in a supported browser and continue auditing other one-time award paths.

## 3.15.16 discovery stamp reward transaction

Existing first-time stamp IDs retain their `completed` keys and $2 payout, now recorded as `stamp.<stamp-id>.reward` claims owned by the current player. Wallet and claim update together before the original completion flag is saved. If a claim exists while the completion flag is absent, the flag is reconciled without another payout; conflicts leave the stamp incomplete and unchanged. Historical completion flags are not inferred as claims. The reward transaction smoke suite now covers zero-item currency claims and duplicate stamp claims. Actual stamp play, old-save reconciliation, save/reload and two-client behavior remain untested in WebGL-capable clients. D00 remains active; next continue live acceptance when a WebGL browser is available and audit the remaining one-time award paths.
## Ratlaw 3.15.17 — discovery reward claims

| Existing experience | Stable reward claim | Preserved reward | Legacy behavior / acceptance |
|---|---|---|---|
| Hidden-room first discovery | discovery.<room-id>.reward | $1 and that room’s existing keepsake | Existing journaled rooms receive no retroactive payout; play, persistence, and co-op untested |
| Letter first read | discovery.<letter-id>.reward | One field guide | Existing read records receive no retroactive payout; play, persistence, and co-op untested |
| Rubber-duck Easter egg | discovery.<egg-id>.reward | One existing pin | Existing discovery records receive no retroactive payout; play, persistence, and co-op untested |

The world-level multiplayer discovery remains shared while each reward claim is personal to its owner. No entries or historical reward definitions were removed.


## Ratlaw 3.15.19 — ambassador payout transaction

The five registered `keeper-0`–`keeper-4` ambassador encounters retain their original talk → hold the animal → return it to the keeper flow and $3 + badge first-completion reward. Payouts now use the player's stable personal claim `encounter.<keeper-id>.reward`. A duplicate matching claim reconciles the existing completion flag without paying twice; a conflicting claim does not create progress or pay out. Historical completed flags are left intact and do not receive retroactive claims. The reward-transaction smoke suite covers one keeper claim and replay. Real interaction, save/reload and two-client acceptance remain open because the available browser cannot create a WebGL context.

## 3.15.32 scheduled keeper dialogue addendum

The five existing `presentation-0`–`presentation-4` events now prepend a brief keeper-voiced context line to the selected educational fact. Eligibility is filtered by stable keeper identity/role, scheduled-presentation channel and event ID, current waiting/show/ended state, daypart, region/setting and personality. The original `keeperPresentation(species)` fact text remains unchanged and is always displayed. No schedule, trigger, attendance flag, payout, completion or repeat behavior changed. Focused module tests pass; in-browser presentation and two-client behavior remain untested. This extends only scheduled keeper dialogue and does not complete encounter-channel coverage under R135/LW-07/NS-04.

## 3.15.33 ambassador keeper dialogue addendum

The existing `keeper-0`–`keeper-4` talk → hold → return flow now resolves the keeper’s hold offer and in-hand return request through the shared context service. Candidate lines are eligible by stable keeper ID/role, personality, `player-encounter` channel, encounter phase, park daypart, region and setting. Original authored offer/acknowledgement text is the fallback. Holding constraints, R-key and panel return controls, existing completion IDs, one-time personal $3 + badge award and model restoration are unchanged. Unit smoke coverage passes; real-browser and two-client encounter play remain untested. This is partial encounter dialogue coverage only.
