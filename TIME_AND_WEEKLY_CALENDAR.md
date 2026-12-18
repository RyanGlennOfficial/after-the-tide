## Ratlaw Classic 3.16.20 · Stable region schedule filters · December 18, 2026

Weekly schedule filters and region names now resolve through the stable region IDs in the shared world graph. Existing Classic show directions continue to use the current zone adapter. Event occurrence IDs, personal reminders, park time and shared rest behavior are unchanged.

## Ratlaw Classic 3.16.19 · Weekly schedule · December 18, 2026

Menu → Weekly schedule opens all districts. Physical boards start with their own district selected. A reminder identifies one occurrence by event ID and absolute park minute. It follows the personal save and is independent of the shared clock. The Lantern Inn offers a wake-up 15 park minutes before the pinned event when that time is still in the future. Shared rest uses the existing host proposal and partner consent. Skipping past a show clears its reminder without granting attendance.

## Ratlaw 3.16.3 · Lantern Inn · December 17, 2026

The Classic desk accepts quarter-hour targets up to one week ahead and derives public wake-up calls from park events. A shared proposal expires after 30 seconds. The host commits the clock after acceptance. Each visitor remains in place and keeps personal navigation and inventory. Full room stays and quest-specific schedule previews remain open.

# Ratlaw — Continuous Day/Night, Weekly Calendar, Rotating Events & Hotel

Owner direction, December 10, 2026 (local date). Read with GAME_DESIGN.md, CURRENT_OWNER_PRIORITIES.md, DEVELOPMENT_TRACKER.md, LIVING_WORLD_EXPANSION.md, NPC_SOCIAL_SIMULATION.md, NIGHTGLASS_AND_SEASONAL_REGISTER.md, DISCOVERY_SYSTEM.md and SECRET_CATALOG.md. This is a development specification and brainstorm, not an implementation report.

## Active owner requirements (TC-01–TC-06)
- TC-01 Replace the old geographically progression-driven clock with a normal continuous repeating day/night cycle, including a weekday/week counter. Owner originally suggested approximately one real hour per full in-game day; the later TC-07 clarification supersedes that rate with 120 real active minutes per game day, tune after playtesting. Time advances without moving through districts; no permanent night finale. Preserve all earlier features and route progress independently of time. The newer owner directive supersedes the earlier requirement that time depend on geographic progression, not the earlier events, lighting, access or enjoyment requirements.
- TC-02 Day-only and night-only events, characters, occurrences, encounters, quests and secrets. Time-specific availability must recur on predictable or fair schedules, not permanently missable; offer contextual clues and preserve ordinary free exploration.
- TC-03 Weekly recurring rotating schedules for physical stages, performers, keepers, animal demonstrations, rides, shops and other activities. Different acts and schedules by weekday and hour, including owner examples Saturday 8 PM jazz and Sunday 10 AM brunch gospel. These are musical programming examples, not non-Jewish holiday celebrations or mandatory religious participation. Preserve Jewish-only holiday-themed seasonal policy.
- TC-04 A physical hotel where players can rest to advance time. Resting is intentional, not automatic; solo and two-person modes, clear time destination, safe return, no inventory loss and no skip-based reward farming. Hotel remains a place to visit, not merely a settings menu.
- TC-05 Adapt the existing clock, lighting, scheduled presentations, jazz stage, instrument/audience animations, fountain/fireworks, weather, NPC routines, quests, rides, map/journal and co-op to the new calendar; retain all functional content, existing on-demand encore/access options and real livestream integrity. Update stale design/tracker references without deleting historical requirements.
- TC-06 Design all future districts, characters, attractions and secrets for recurring time/weekday availability, new schedule entries without custom clock code, and coherent shared world simulation. No paid service or forced online requirement.

## Existing implementation audit (source inspection, not runtime acceptance)
- index.html journeyMinute(progress) maps geographic z/furthest progress from 8 AM to 9 PM; advanceJourney() sets permanent finale; journeyTick() approaches geographic target and stops. saveLife() records journey.furthest/finale/events, not a full repeating clock. Separate progression from absolute simulation time, preserve legacy progress and migrate old saves.
- smoothLight() uses 8 AM–9 PM interpolation keys. Retain colors and indoor blend; extend through midnight/dawn, ensure wrap continuity and lighting/night sky/weather assets update even without travel.
- weatherTick() currently ties Wildlands rain/rainbow to furthest progress (148–178/178–196). Convert to repeatable calendar/seeded weather episodes while preserving the rain/rainbow visuals, sound, controls and accessibility.
- eventTick() currently starts events once when journey.minute passes event.minute, can mark ended; jazz pauses elapsed when distant and supports on-demand set/encore. Preserve existing stage, keeper talks, animal handlers, scheduled diver, jazz audience/instrument set-down/exit, fountain/fireworks and Hanukkah. Move scheduling to recurring occurrence IDs, preserve manual educational talks/encores as fallback or clearly separate unscheduled performances.
- buildJazzStage() uses geographic showMinute(); migrate stage signs, performer rosters, schedule boards, event UI and map markers. Existing jukeboxes stay independently usable. Staff/visitor patrols are mostly location-driven; add shifts, schedules, arrival and departure without breaking quests.
- talkPanel()/isQuest() use a minimum journey.minute; migrate to recurring calendar predicates, preserve active quests and completed IDs. Existing photo/astronomy/discovery timestamps, journal, scrapbook and attendance need absolute day/weekday/time. Existing saves/rewards must remain intact.
- Hanukkah code checks actual Hebrew date using Intl. Keep religious calendar independent from fast fictional weekdays, validate sunset boundaries and diaspora dates; no acceleration-induced real holiday rollover or non-Jewish holiday celebrations.
- Current multiplayer is incomplete; shared clock/event state and safe rest must be genuinely synchronized, not merely local clocks or remote avatars.

## Proposed time model
- Absolute simulation minutes (nonnegative monotonic counter), derived dayIndex, weekIndex, weekday, minuteOfDay, phase, sun/light. Suggested start Monday 8 AM for new saves (owner may change); legacy saves map old minute to same local phase and preserve progress, attendance, balances, discoveries and inventory. Full day 1,440 sim minutes / 7,200 real seconds = 0.2 sim minute per real second = five real minutes per sim hour. Week seven game days = 14 real active hours without rest. No movement-driven time advancement.
- Advance while actively playing, including normal walking, riding, conversations and sitting. Proposed solo pause when explicitly paused, not every menu; no offline wall-clock catch-up by default; resume saved time. Co-op shared room continues if one opens personal menus, pause/skip only with mutual consent. Avoid giant dt from hidden tab, device suspend or reconnection; use authoritative elapsed-time anchor and explicit catch-up policy. Save versioned clock with periodic checkpoints and rest transitions.
- Phases proposed dawn 05–07, morning 07–11, midday 11–15, afternoon 15–18, sunset 18–20, evening 20–22, late night 22–02, overnight 02–05. Smooth cyclical sun/moon, shadows, sky colors, stars, lamps, indoor illumination, ambience, wildlife behavior, guest density and night safety. Distinct real livestream time stays real and never presented as synchronized simulated wildlife time.
- A fictional weekday cycle is independent of real-world weekdays, Hebrew calendar, Shabbat dates and seasonal religious celebrations. Jewish religious content uses accurate actual calendar context and optional respectful observance; no implication that fictional speed is actual halachic time. Neutral weekend brunch, original gospel-style music and year-round concerts do not create a non-Jewish holiday event. Do not require player worship.

## Proposed recurring schedule framework
- Reusable event definitions: stable event/venue IDs, weekday set or recurrence rule, start minute, end/duration (including overnight wrap), performers/keeper role IDs, preparation and arrival time, venue capacity, assets, audience, weather alternatives, admission/access policy, activity type, occurrence state, attendance and reward policy, replay/fallback, secret visibility, dependencies, co-op mode and accessibility. Each instance stable occurrence ID eventID+absolute day/start; event identity stable across weeks. Handle overlaps, staff double booking, stage changeover, missed starts and skip/reconnect.
- State: upcoming -> setup/queue -> active -> finale -> cleanup -> ended; cancellations/reschedules have clear signage. For recurring events derive active state from absolute time, not one-time state stuck at ended. A skipped window should not replay every missed performance or issue phantom attendance/rewards. Rest/fast-forward settles actors and props to destination state. Optional manual encore/educational interaction stays available when appropriate, distinguish scheduled lineup from on-demand reprise.
- Event windows should be playable at accelerated scale; e.g. 1 sim hour = five real minutes, reserve enough window for travel/boarding, show duration and conversation. Support schedules starting in advance and late arrival, replay next occurrence, optional reminders and accessible alternative for critical quest clues. Avoid flooding player with notifications.
- Public physical schedule boards at entrances/venues, hotel desk, map/journal calendar, optional filters today/tomorrow/week, current/next show, actual real time until start based on clock, route/estimated walk time, personal bookmarks and opt-in reminders. Secret events do not show on public schedule before discovery. No forced teleports or player chasing every event.

## Sample weekly entertainment schedule (illustrative, not actual implemented acts)
All original/authorized music. Start times fictional, acts can rotate on one venue; show types and exact times subject to refinement. Add separate stage/performer registry, real band model variants/instruments, setup and teardown, performer travel/rest, audience routines. Existing Lantern Trio is preserved, not replaced.
| Day | 10 AM | 2 PM | 5 PM | 8 PM | 11 PM |
|---|---|---|---|---|---|
| Monday | Acoustic breakfast | Wildlife storyteller | Folk duo | Lantern Trio jazz | Solo piano |
| Tuesday | Classical garden recital | Puppet theater | Bluegrass | Swing dance | Observatory ambient set |
| Wednesday | Singer-songwriter brunch | Magic show | Open mic | Americana concert | Late acoustic session |
| Thursday | Garden chamber ensemble | Keeper Q&A | Doo-wop | Rockabilly dance | Blues club |
| Friday | Acoustic folk | Art demonstration | Early instrumental garden set | Quiet listening room / respectful optional calendar-specific programming | Late stargazing |
| Saturday | Instrumental brunch | Carnival performers | Big band | Saturday Night Jazz / Lantern Trio or rotating guest band | Late-night blues |
| Sunday | Gospel-style brunch concert | Family magic | String band | Sunday songwriter circle | Relaxed piano |
- Additional stages: Retro Row diner/drive-in, lakeside boardwalk, listening room, botanical gazebo, main amphitheater, observatory stage. Separate concurrent sets allowed only if resources and performers available. Real instruments visible on NPCs, authentic style and original/authorized music, independent venue audio/volume, shared performance state. Show durations configurable in sim minutes and real playback, no cutting existing enjoyable set midphrase unnecessarily. Rotating artist lineup (stable names and authored appearances, varied setlists), seasonal Jewish programming only where appropriate.

## Sample recurring park operations
| Time | Proposed operations |
|---|---|
| 05:00–07:00 | groundskeepers arrive, sunrise birdwatching, night crew handover, bakery breakfast prep |
| 07:00–09:00 | hotel breakfast, first tram, rides open after safety checks, zoo keeper rounds |
| 09:00–11:00 | elephant/giraffe talks, farmyard encounters, aquarium feeding/dive presentation |
| 11:00–14:00 | cafés lunch, animal enrichment demos, carnival booths, rotating workshops |
| 14:00–17:00 | keeper Q&A, diver rotations, races, museum talks, shift change, performers soundcheck |
| 17:00–20:00 | dinner service, lake boats last boarding if appropriate, sunset rides, early concerts |
| 20:00–22:00 | jazz/other headliner, illuminated Ferris wheel, fountain show, nightly fireworks (existing), observatory |
| 22:00–02:00 | jazz/blues listening rooms, late café, nocturnal guided tours, mystery encounters |
| 02:00–05:00 | night security, hotel/quiet paths, astronomy, nocturnal animals, rare fictional anomalies |
- Rotating keeper shifts: stable identities, expertise, uniforms, duties, breaks, actual walking/vehicles/props, handover conversations and clear substitute for essential care/talk. Animal care and safe viewing independent of player's attendance; no biological claims based on simulated behaviors. Real stream feeds remain available subject to provider.
- Rides use attraction-specific schedule, opening/prep/boarding/last ride/closed/maintenance; some daytime-only (e.g. petting/boat operations when appropriate), some night-friendly illuminated rides, selected late-night rides. Never strand rider at closure, finish safely, refund/cancel only per transaction rules, public reopen time. Maintain reasonable always-open alternatives. Existing ferris wheel, swan boats, arcade/carnival, pottery, flower shop and cafés are not removed.
- Guest population shifts: families/school groups and early birders mornings, crowds afternoon, couples/performers evening, night owls/investigators/security late; generic and authored NPCs participate, sleep/off-duty and return. Needs, social simulation, attire, equipment and knowledge influence schedules. Off-duty keeper can be seen drinking coffee or visiting an attraction. Quest giver leaving midquest preserves progress and clear next opportunity or alternate contact.

## Time-specific encounters and quests (proposed examples)
- Dawn: rare birdwatcher, keeper's early field notes, sunrise photography challenge (nonfarmable), early gardener, bakery delivery.
- Day: school group puzzle, supervised animal presentations, scavenger hunt requiring sunlight/shadow, artist portrait session, antique market finds, timed racing qualifiers.
- Sunset: photograph a specific fictional silhouette, lantern-lighting staff, secret garden opening, couples' scenic ride.
- Night: Nightglass agents investigate alien lights with flashlights, nighttime forest evidence, UV markings, nocturnal wildlife observations, midnight cowboy, late jazz, observatory cases, concealed door at simulated midnight.
- Weekdays: traveling NPC visits on Tuesday, rotating musician Wednesday, collectors' market Thursday, special weekend racing tournament, Saturday jazz/sunday brunch set. One-time secrets remain discoverable on recurring window or fair alternative, do not expose undiscovered marker. Distinct rare occurrence IDs and cooldown; no guaranteed reward each repeat.
- Secret schedules private until clues reveal; a rumor may mention a time without map spoilers. No global secret total. Active quest progress survives midnight and hotel skips; if window closes, resume next occurrence, alternative clue or handoff. Avoid countdown penalties on relaxing dates.

## Hotel (proposed name: The Lantern Inn)
- Physical lobby, staffed reception, elevator/stairs, rooms with bed, seating, bathroom decorative assets, windows with actual park/time view, mirrors, room service, lobby lounge/restaurant, balcony, optional room types (solo/double/suite) and keys. Include NPC guests and staff using the same items; allow daytime visits, dining, relaxation, overnight stays. Preserve safe access at all hours; no mandatory fee for basic time control (free/affordable rest option, prices subject to owner balancing). No real purchases.
- Rest controls from bed/front desk: nap 1/2/4 in-game hours, sleep until next morning, advance to selected weekday/time (future only) or shortly before a bookmarked public event. Show current and destination weekday/time, elapsed, any known relevant schedule/quest impacts without secret spoilers. Cancel before committing. Fade and restore same room or safe agreed spawn; no physical clipping. No automatic admission/payment reset or lost inventory. Optional paid room amenity is cosmetic/comfort, never required to skip hours.
- Co-op: host proposes specific target, both players explicitly accept; either can decline/cancel, no one forced ahead, no skip while partner is on a ride/in transaction/quest-critical action; both safe, synchronized time/event/actor reset, separate inventories. Allow compatible consensual shared room with separate controls. Solo instantly chooses valid future target, no second person required. Offline single-player never blocked. Avoid clock divergence on disconnect/reconnect; cancel incomplete vote.
- Hotel fast-forward never grants missed attendance/quest rewards or respawns one-time collectibles; update recurring states and weather deterministically at destination, close or safely finish in-flight activities, reset daily/weekly occurrence state only as appropriate. No real-time waiting to access content. Alternative short rest bench or accessibility time skip may be considered for players unable to reach hotel; do not spoil secrets.

## Technical and acceptance plan
1. Preserve backup and inventory of current content, existing save format and event IDs. Introduce clock adapter/absolute time while preserving spatial progression independent; migrate legacy save, update HUD and timestamps, test 24h wrap, weekday/week rollovers, no movement coupling, pause/reload.
2. Cycle lighting, sky, weather, animal/guest ambience, path lighting; test midnight/dawn, indoors, rain/rainbow, real streams unchanged, accessibility.
3. Migrate event definitions and recurring states, original keeper/diver/jazz/fountain/fireworks/Hanukkah; test start/end/repeat, late arrival, manual encore, missed windows, actor setup/cleanup, daily and weekly schedules, no duplicate rewards. Build venue/actor registry and physical schedule UI.
4. Add hotel site in accessible geography, desk/room interaction and advance-time transaction, preserve saves and active quests. Test all skip modes, full week wrap, no farming, safe position and repeat use.
5. Add time predicates to NPC/quest/secret systems and public operating hours, staff rotations and additional performers/attractions in batches. No gate locks or missing primary content; preserve full day and night free roam, real livestreams.
6. Authoritative shared room clock anchor (host/server or validated equivalent), synchronize calendar/weather/event occurrences, actor roster and closure state, join/reconnect; hotel skip consent protocol, no separate local time changes. Test two actual clients at midnight, weekly boundary, show start, ride closure, pause/menu, rest vote decline/accept, disconnect/reconnect and solo fallback.
7. Maintain item-level tracker, release backups and full preservation audit. Test actual browser visuals, audio, paths, saves and real two-client interactions; mocks are supplemental. Record blockers and do not claim finished based on schedule rows. Future districts/attractions/characters use registry and add weekly/day/night content without hard-coded clock logic.

## Detailed living calendar expansion

[GRAND_HOTEL_AND_LIVING_CALENDAR.md](GRAND_HOTEL_AND_LIVING_CALENDAR.md) extends TC-01–06 with LV-01–05 and detailed room, exhibit presentation, stage, weekly programming and encounter catalogs. Every hotel room must have distinct meaningful content, wildlife presentations must vary by exhibit, and new content uses shared recurrence and NPC systems. Preserve the rest consent/time skip rules, old feature migration and Jewish-only holiday policy. Names and sample schedules are proposals, not shipped features.

## Actor availability and persistent schedules

Integrate [NPC_PERSISTENT_LIVES.md](NPC_PERSISTENT_LIVES.md): regular NPCs have full daily/weekly lives, day/night/weekend/resident and other availability, actual arrival/departure via cars and hotel, and coherent time skip/room state. Rare genuinely event-only Easter egg NPCs use trigger/exit/cooldown rather than full routines. Preserve quests, IDs, shared clock and earlier requirements.

## Transport operating schedule extension

Integrate [RESORT_TRANSPORT_AND_QUESTS.md](RESORT_TRANSPORT_AND_QUESTS.md) with shared calendar: actual scheduled trips, route/stop and opening/closure state, safe time advance, NPC travel buffers, departure/resume and co-op synchronization. Preserve earlier events and hotel rest rules.

## Owner clarification — slower park clock (TC-07)

Default full in-game day: 120 real active minutes (two hours), replacing the earlier 60-minute proposal. One in-game hour takes five real minutes; one in-game minute takes five real seconds. Keep continuous precise monotonic simulation time for lighting, weather, schedules, travel, actor decisions, rest, save and co-op; do not jump internal time by half-hour increments. The normal HUD displays the current time rounded DOWN to the previous 15-minute mark, updating only when the displayed value changes (approximately every 75 real seconds). Label this as approximate or use a clear clock face; show exact minute in the phone/clock detail and event countdowns, and preserve exact event start times, journal timestamps and hotel skip destinations. Do not round underlying time or use the display value to trigger events. A 30-minute display interval is an optional later accessibility/UX preference, not the default. One shared rate per session, not per player; preserve day/week/time and IDs in existing saves, no retroactive time scaling or missed/duplicate events. Keep hotel rest/intentional fast-forward and mutual co-op consent requirements, no offline catch-up or forced long waits. Verify schedule start/end, travel buffers, NPC availability, event duration and weather under the slower rate; separate real-second action/animation timings and real livestream/Jewish calendar from simulated clock. Test rollover, exact vs coarse display, save/reload, rest and two real clients. Revisit pace after actual playtesting; 120 minutes and 15-minute HUD are developer-selected defaults authorized by owner, not claims of tested tuning.


## Source pacing audit — 3.15.23

The approved target above is still pending in runtime. The current source adds 0.4 simulated minute per active real second, or about a 60-real-minute full game day at 60 fps. The next B2 implementation should change the rate to the approved 120-real-minute day (0.2 simulated minute per real second), retain continuous exact internal time, and floor only the normal HUD to 15-minute intervals. Saved times, event triggers, weekly slots, intentional rest and co-op authority must remain exact; browser/save/two-client acceptance has not been completed.


## Implementation checkpoint — 3.15.24 (partial TC-07)

The runtime now advances by 0.2 simulated minute per active real second, retaining the pre-existing long-frame clamp. The normal HUD floors the continuous minute to the preceding 15-minute mark and visibly marks it approximate; its accessible label/title and existing schedule details expose the exact minute. Event start checks and saved calendar values still use the unrounded clock, and no save migration was introduced. This rate is mathematically a 120-real-minute full day under normal active frame cadence. Browser play, rollover, shared reconnect, weather, intentional rest, event-duration alignment and two-client timing are unverified. Existing presentation elapsed timers remain real-second counters in this slice. Do not mark TC-07 accepted until these cases are tested and any mismatch resolved.
