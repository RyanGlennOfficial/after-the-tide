## Physical garden-rest target contract — Ratlaw 3.15.100 (partial)

Garden-rest targets now use stable per-district, per-bench venue IDs. The same registration pattern can support future physical leisure targets without changing group history or network projection schemas.

## Garden-rest group activity contract — Ratlaw 3.15.99 (partial)

The existing leisure.garden-rest capability is now a runnable shared activity with stable venue IDs, target points and a supported social topic. Future activity lanes can follow the same registration path without changing group plan, history or network projection schemas.

## Four-person group-outing contract — Ratlaw 3.15.98 (partial)

Group plans, history records and network projections now accept a bounded participant range of three to four stable NPC identities. Pairwise relationship checks remain a runtime policy, while the contract preserves room for future larger-party rules without conflating guest projections with authority.

## Group-outing projection diagnostics — Ratlaw 3.15.97 (partial)

Diagnostic output now preserves the distinction between local host outing state and read-only network group-outing metadata. Future co-op tooling can consume the same distinction without treating guest projections as authoritative plans or reservations.

## NPC group-outing network projection — Ratlaw 3.15.96 (partial)

The social snapshot contract now has a bounded groupOutings collection with stable outing ID, district, supported activity, stable venue ID, phase and three participant actor projections. The field is deliberately a read-only host projection and remains separate from reservation ownership and relationship persistence, leaving room for future co-op authority without granting guests mutation rights.

## NPC group-plan intent contract — Ratlaw 3.15.95 (partial)

The group-outing history contract now distinguishes planned intent from final outcomes. Restore deliberately translates unresolved planned records to reloaded-abandoned, preserving auditability while avoiding stale route or reservation state. A future active-plan migration can add explicit world rehydration without changing the current history schema's stable participant and venue fields.

## NPC group-outing history contract — Ratlaw 3.15.94 (partial)

The group-outing module now exposes a bounded history contract keyed by stable outing ID. Each record carries three participant identities, a supported activity, stable venue ID, simulated minute and outcome. The contract is intentionally separate from active route/reservation state, allowing future migration to durable plans without restoring stale world claims. Larger groups, active-plan snapshots, player invitations and guest-authoritative co-op synchronization remain open.

## NPC group-outing foundation — Ratlaw 3.15.93 (partial)

The group-outing slice introduces a small reusable plan contract: stable NPC identities, one of the existing social activity topics, a matching activity capability, a stable venue ID, capacity, planning-window ID and bounded planned minute. Runtime selection is kept separate from the contract so future authored group behaviors can supply different eligibility and ranking rules. The current contract intentionally caps groups at three and leaves larger parties, durable active-plan snapshots, player invitations and guest-authoritative co-op synchronization open.

## NPC keepsake exchange foundation — Ratlaw 3.15.92 (partial)

A reusable NPC-only exchange registry now accepts stable item IDs, topic tags, bounded quantities, atomic transfer and replay-safe history. Role/activity seeds can be replaced by future authored inventories without changing the social conversation path. Current keepsakes are deliberately public and non-economic; secret, quest and player-owned items remain outside this slice. Full item registry parity, player transfer and browser/co-op acceptance remain open.

## Public place knowledge — 3.15.91

Public, enabled venues with runnable registered activity targets can be learned through the existing local observation path. Wildlife and refreshment targets participate in relevant social conversations. Additional targets can use the same stable venue IDs and bounded knowledge records. Secret and private venues are excluded. Other knowledge types and topic mappings remain open.

## Shared NPC social state — 3.15.90

New eligible NPCs can use the existing stable identity, schedule, social profile and venue registrations to participate in host-owned social behavior. Conversation snapshots carry bounded visual state and speech. Shared outing positions use the existing activity snapshot fields. Quest-bearing NPCs stay outside shared social behavior during co-op. Relationship memory is saved by the host. Other NPC behaviors and full co-op persistence remain open.

## Shared guest outings — 3.15.89

The shared planner can send eligible visitors to existing registered wildlife and refreshment targets. New districts can participate through their existing activity targets, compatible venue capabilities and capacity. Separate positions and routes are checked locally before both guests book a common start. Other outing types, cross-district trips and co-op synchronization remain open.

## NPC conversation memory — 3.15.88

The social profile builder accepts authored topic interests and incorporates existing activity preferences. New actors can supply `socialInterests` and `socialImportant` to influence topics and retention. The shared conversation selector uses local themes and recent pair history. Relationship records use stable NPC identities and bounded local save data. Future districts can use the same runtime without individual conversation scripts. Shared plans, item exchanges, knowledge transfer and co-op synchronization remain open.

## Ambient guest conversations — Ratlaw 3.15.87 (partial)

The shared social loop can pair eligible nearby guests in any currently active player/followed district, select lines from their personality, and frame them with the live daypart and district. Existing actors need no individual dialogue script. New authored dialogue can join through the shared `npc-social` resolver channel; ordinary role/event/routine exclusions and bounded activity history remain centralized. This adds no persistent relationship model, cross-district propagation or co-op synchronization.

## Scheduled Keeper care rounds — Ratlaw 3.15.86 (partial)

The existing `Keeper` actor role inherits a flexible daytime `work.animal-care` template. At world construction, non-handler Keepers with no route receive a compact loop from locally validated points; assigned show actors pause during their active presentation, while animal handlers remain at their stations. Future Keeper actors can inherit schedule intent from the same role template, and future district builders can use the route helper after adding safe paths. A district that cannot produce three valid points leaves its Keeper unchanged. This does not add new animals, presentation venues, cross-district care routes, or a complete Keeper daily life.

## Schedule-selected routine targets — Ratlaw 3.15.85 (partial)

Generic routine actors now prefer local targets carrying their active schedule activity ID. Adding a new scheduled activity and matching local targets makes them eligible automatically; absent matches preserve the actor's existing routine target fallback. Current Groundskeeper destinations now identify as scheduled groundskeeping, connecting its role template to executable local movement without hand-authored actor-specific target selection. New districts still need their venue, route, target and population registrations.

## Live activity-registry replanning — Ratlaw 3.15.82 (partial)

Waiting visitors include schedule, runnable-capability and local-target revisions in their planning-window identity. When future content registers a matching runnable handler and local target, eligible waiting actors reconsider their latent preferences in the same park hour; unavailable activities remain filtered and ordinary preferences remain the fallback. Existing travel or work finishes before the new plan begins. This removes a stale-plan delay for the current visitor routine adapter; future districts still need their own registered venues/targets, routes and population integration.

## Live-event context for NPC dialogue — Ratlaw 3.15.67 (partial)

Actors assigned to Keeper or Lantern Stage events receive current presentation context while those existing events are running. The shared resolver uses actor-to-event assignment and live state, so later matching presentations can use the same dialogue framing without hard-coded lines per actor. Inactive events leave the actor's other context untouched.

## Scheduled event activity evidence — Ratlaw 3.15.66 (partial)

Existing event definitions can now be associated with actor history when the assigned Keeper or stage musician starts, completes or is interrupted during an event. The inspector resolves the active event from stable actor identity and the diagnostic report stores a bounded event summary. Event state remains with the existing runtime; history persistence and network replication remain future work.

## Event-derived NPC schedule inputs — Ratlaw 3.15.65 (partial)

The reusable event-to-schedule adapter projects assigned Keeper event commitments after authored park events are built, including weekday-specific time and duration variants. Future Keeper presentation content participates by assigning the actor to its event definition; no individual schedule edit or second event runner is needed. Event execution remains with the existing park event runtime. The adapter does not cover non-event work or complete NPC lives.

## Full-week schedule inspection — Ratlaw 3.15.64 (partial)

The developer inspector now serializes all current-week schedule occurrences for a selected actor, including runnable/fallback status and commitment details. Schedule-coverage counts are explicitly scoped to registration presence, not completeness of the actor's life or future content.

## Live schedule cache invalidation — Ratlaw 3.15.63 (partial)

Route schedule eligibility now tracks schedule-template and runnable-capability revisions. Adding, replacing, or removing schedule content, and registering/enabling/disabling activity handlers, refreshes the patrol decision on the next update. The schedule inspection itself remains skipped until the park minute or relevant registry revision changes, preserving a cheap live-content path.

## Scheduled Park guide patrol — Ratlaw 3.15.62 (partial)

The existing Park guide route behavior now follows a shared role template and checks its runnable guidance handler during local and offscreen updates. This demonstrates role-scheduled use of an existing patrol; no placeholder venue or future activity is made runnable. Job and event routes preserve precedence.

## Schedule coverage by NPC role — Ratlaw 3.15.61 (partial)

The schedule coverage audit now groups actors by role and highlights roles with missing templates or classifications. This gives the authoring workflow a roster-wide feedback loop while preserving latent future activities and safe runtime availability checks. No schedule is fabricated for an uncovered role.

## Role-based schedule execution — Ratlaw 3.15.59 (partial)

The schedule gate now controls both Visitor leisure and Groundskeeper maintenance. Each actor role resolves a shared template, while the current activity planner/routine still requires an executable local handler and target. New actors using either established role path inherit schedules automatically. Adding new activity types or roles still requires registering their capabilities, handlers, role templates and applicable geography/access rules; no universal schedule is claimed.

## Role-based visitor schedule execution — Ratlaw 3.15.58 (partial)

A reusable Visitor role template supplies a flexible daily local-leisure window, and the routine planner observes the active schedule before acting. The actor's stable personality weights and local registry-backed target set still determine the runnable activity. New actors using the regular Visitor role path inherit the same schedule without schedule copies. A future district still needs its geography, routes, venues, handlers and target registration, and this slice does not move NPCs between regions.

## Late-bound visitor enrollment — Ratlaw 3.15.54 (partial)

A runtime reconciliation pass discovers eligible route-based visitors without routines and enrolls them when their current built district has a runnable registered target. That handles visitors created after initial world construction and actors who were waiting for content registration. The target registry remains the source of venue choices, so no per-actor list is copied. Future districts still require their geography, routes, activity handlers, target registration, and actor transfer/loading integration.

## District-scoped dynamic activity targets — 3.15.53 (partial)

Each runnable venue can register one stable movement target with its district. Existing eligible visitor planners look up those targets dynamically on the next normal planning boundary; adding a target does not require editing each visitor. A new district still needs its geometry, routes, venues, handlers and actor presence integration registered. Cross-district NPC travel and dynamic expansion while a session is already running remain open.

## Shared weekly schedule templates — 3.15.52 (partial)

Stable role-based schedule templates separate recurring weekly intent from individual actor identity. Multiple actors can inherit the same template; explicit hard commitments can override it. Activity IDs remain semantic, so venue availability is checked at runtime and missing optional content can remain dormant. New districts still register their actual regions, routes, venues and handlers. The current Lantern performer template names a fixed venue; dynamically selecting later venues for existing schedules, flexible cross-district execution and full life schedules remain open. Role templates are an authoring foundation, not complete schedule automation.

## Observed-district simulation scope — 3.15.51 (partial)

The observer scope is a reusable district contract: active simulation includes the player's current district plus the followed actor's district, while presentation visibility includes neighboring districts around both. Existing scene groups remain the content source; preference, schedule and population contracts are unchanged. This supplies a testable foundation for future streaming geography without claiming generated/unbuilt districts are implemented.

# Ratlaw — Forward-Compatible Content and NPC Preference Profiles

Owner approved December 11, 2026 (local date). Binding additive architecture clarification, not a new chronological phase or removal of any earlier requirement. Read DEVELOPMENT_ROADMAP.md, CATALOG_DEPTH_EXPANSION.md (CE-SYS-02), NPC_PERSISTENT_LIVES.md, NPC_SOCIAL_SIMULATION.md, FEATURE_EXPANSION_CONTRACT.md and DEVELOPMENT_TRACKER.md. The current 3.15.22 capability-based venue registry is useful groundwork; this specification does not claim the new preference or fallback system is implemented.

## FC-01 — Separate planned capabilities from available content
Define stable semantic capability/activity IDs that may be declared before any venue, asset, activity handler or district exists. Use the existing catalog IDs/tags and documented aliases where possible, not a second conflicting registry. An authored preference, interest, skill or conditional future goal can reference a planned capability without creating a runtime dependency. A capability definition is not an executable instance. Runtime availability requires a registered, implemented and enabled activity/venue, appropriate action handler/assets, a valid accessible route, opening window, permissions, equipment, capacity, reservation and time/travel feasibility as applicable. Disabled, absent, unfinished, unloaded/unreachable or incompatible content must never be selected as an executable task; distinguish temporary scene loading from genuinely unavailable content. No phantom venues, placeholders counted as gameplay, hard imports of nonexistent modules, null dereferences or startup failure when planned content is absent. Preserve declared preferences across releases and save migrations.

## FC-02 — Authored forward-compatible NPC preference profiles
Each recurring actor can have authored positive/negative or zero preference weights for semantic activities, cuisines, music, environments, hobbies, transport, purchases, social settings and other compatible categories. Profiles may include future documented activities immediately, regardless of runtime availability. Use weekday/weekend, time-of-day, season and other contextual weight overrides as appropriate. Define optional meaningful leisure decision windows/frequency, not percentages of all time spent in park. Preserve distinct identities, home/lore, relationships, hard commitments and preferences; do not force every NPC to visit every new place. Weights are relative nonnegative selection weights within a particular decision/context; zero excludes from that selection; explicit hard exclusions stay hard. Use a documented deterministic default for missing weights, not accidental equal attraction to every new item. A character's named favorite activity should not need any actor definition edit when its first compatible venue later registers.

Illustrative approved behavior (Eddie's exact other weights, profile names and time windows are proposals):
| Leisure activity capability | Weekday weight | Weekend weight |
|---|---:|---:|
| Bowling | 50 | 90 |
| Miniature golf | 30 | 5 |
| Wildlife watching | 10 | 3 |
| Relaxing in gardens | 10 | 2 |

These are relative selection weights, not guaranteed absolute daily frequencies or hours. When all four options are equally eligible, the weights sum to 100 and produce the stated probabilities. If neither bowling nor mini golf exists, weekday probabilities are 50/50 between the two present alternatives; weekend probabilities 60/40. When bowling alone becomes available in addition to the existing two, weekday probabilities are 50/70, 10/70, 10/70 and weekend probabilities 90/95, 3/95, 2/95. The missing preferences remain unchanged and latent, not removed or overwritten. With all four available, bowling has 50% weekday / 90% weekend selection probability under otherwise equal conditions. Bowling becoming available must not require editing Eddie's identity/profile or migrating saved preference weights.

## FC-03 — Filter, choose, execute, safely recover
At a meaningful planning boundary, query the existing capability and venue registries for runnable eligible options, filter hard constraints first, then normalize positive finite weights among eligible activity categories. Choose activity type once, then choose a suitable venue instance by route, reservations, affinity, equipment, travel and other relevant criteria; adding multiple bowling alleys must not accidentally multiply Eddie's activity-type preference. Use seeded/shared authoritative decisions where appropriate so two clients agree, not independent per-frame random rolls. If no eligible positive-weight candidate remains, use a known supported safe fallback (e.g. idle/rest or reachable stroll); if even that is impossible, stable safe idle with bounded retry, not an exception, infinite retry, NaN probability, inaccessible destination or stalled world clock. No mandatory placeholder venue or job: unresolved future assignments remain dormant; optional existing supported substitute or defer activation of an actor when appropriate. Keep this technical requirement independent of authored realism; do not block foundational implementation on inventing temporary jobs. Never cancel active commitments simply because new content arrives. Re-evaluate future flexible slots on next normal planning event; safely replan when a selected venue becomes unavailable before/during travel or action. Handle reservations and release on failure.

## FC-04 — Universal incomplete-content resilience
Every reusable system must function with zero, one or many implemented instances of its content category, including valid planned references not yet built. Apply to NPCs, quests, minigames/date activities, items/shops, collections, pets, transport, housing, music, calendar, phone, portals/expeditions and fictional in-game VR. Optional unavailable content is dormant or omitted from actionable choices, never required by initialization. Explicit prerequisites for genuinely locked quests/areas stay enforced; no softlock, fake completion, duplicate reward, or spoiler of hidden content. Validate actual registered definitions strictly; tolerate unresolved *declared planned* references in profiles/blueprints, and distinguish these from invalid/typo IDs through diagnostics and catalog validation. Preserve stable IDs and data; new content registers through existing interfaces, without changing original character or core implementation except justified feature extension. No dependency on future map geometry, no second public game.

## FC-05 — Dependency stage and acceptance
Stage B1: extend capability/venue/action/registry contracts for planned semantic IDs vs actual runnable instances, optional reference validation, stable IDs and safe empty lookup. Adapt 3.15.22 registry rather than create a rival. B2: shared clock/state and deterministic/authoritative decisions. B3: implement and test reusable weighted profile selection, fallback and replanning with existing park as testbed; coordinate with reservation/travel-buffer slices. Stage C/D/E/F: register new venues and activities as built; author more profiles and options, keep old preferences valid. This is a gate for mass NPC/district content, not an instruction to stop unrelated urgent repairs or complete future attractions early.

Minimum deterministic test coverage (report actual results):
- Profile declaring bowling and miniature golf before either has a venue validates and loads; current actors act normally; no startup import or lookup failure.
- Zero eligible activities, zero/invalid weights, one eligible activity, many eligible activities, all preferred options unavailable; safe bounded fallback with no invalid selection. Distinguish malformed/unknown undeclared ID from valid future capability.
- Weekday/weekend weight normalization (Eddie example), exact eligibility filtering, seeded sampling or statistical distribution sanity; two same-type venues do not double the activity category's weight.
- Add bowling venue in a new connected region after actor definition, without editing actor or old save; eligible preference becomes selectable at next planning window. Unconnected, closed, disabled, missing handler/equipment, secret/inaccessible or full venue remains excluded. Venue disappearance or route failure safely replans.
- Future job/quest dependencies remain dormant until registered; optional unrelated activities and old saves keep functioning. No retroactive duplicate rewards.
- Verify actual actor movement, activity lifecycle and fallback in a WebGL-capable browser, old save/reload and two real clients, once runtime slices exist; do not claim those tests from synthetic registry matches alone.


## Implementation checkpoint — 3.15.23 (FC-01 partial)

The adapted 3.15.22 venue registry now declares stable semantic capability IDs separately from executable handler instances. Capability declarations retain catalog references (including MG-031/MG-032 and DN-051/DN-052), so a profile can reference a valid activity while its venue or handler is absent. Actor-profile validation reports unknown IDs and malformed weights; venue eligibility requires an enabled handler with an implementation reference and required asset tags, plus capability/equipment fit, hours and a reachable permitted graph route. The current Lantern Stage is bound to its existing event record and performance-stage asset tag. Synthetic checks validate the latent Eddie preference profile and future connected venue activation. FC-02 weighted choice, FC-03 fallback/replanning, runtime NPC movement, browser save behavior and two-client acceptance remain open. The approved 120-real-minute day/15-minute HUD clock target is not implemented in 3.15.23.


## Owner clarification — example character

Eddie is an illustrative FC-02 preference profile, not a required or hard-coded Ratlaw character. The latent capability and preference system applies generically to any authored NPC. Bowling preferences remain dormant until actual compatible content is registered; no profile should require that Eddie exist or that bowling be built for the foundational systems to function.


## Implementation checkpoint — 3.15.27 (capacity reservation and travel buffer)

The current Wildlands visitor slice now checks venue capacity and reserves a flexible slot before travel. It estimates route time using the shared calendar rate and actor movement speed, includes a two-game-minute arrival buffer, checks opening eligibility at the proposed activity start, and searches up to twenty game minutes in five-minute increments. The service tracks reserved, arrived, active, completed, released and expired states and supports revisioned snapshot import/export with stale/capacity-conflict validation. The service is wired to one existing visitor routine, but its snapshots are not yet carried through the live network channel; no host-authoritative multiplayer acceptance is claimed.

## Implementation checkpoint — 3.15.26 (bounded existing-routine integration)

The deterministic planner now drives one pre-existing Wildlands visitor at a one-game-hour boundary. Stable NPC identity, existing route movement and existing camera/drink presentation are reused. Registered venue records point only to current habitat-viewing approaches and the current shop refreshment stop; an allowed-venue list prevents the planner from selecting an activity this routine cannot execute. A generic profile retains latent bowling, mini-golf and garden-rest weights; only wildlife viewing and refreshment are runnable in this slice. Missing eligibility waits safely for the next planning window, while target/path failures use a three-attempt bound. Other visitors, staff and their routines are unchanged.

This does not complete FC-02/03: preferences are not persisted for all actors, reservations/capacity and travel buffers are absent, runtime actor state is not host-authoritative, and no cross-district route is activated. Browser/WebGL and two-client acceptance are still required.

## Implementation checkpoint — 3.15.25 (B2 deterministic choice slice)

`activity-decision.js` now provides a deterministic category-then-venue planning contract over the existing registry. It uses positive profile weights only after filtering runnable handlers, compatible venue capabilities/equipment/assets, opening windows, access and connected routes. Weekday/weekend relative weights are normalized over eligible categories; same-category venue count cannot increase category weight. A shared seed, actor ID and planning-window ID make a choice reproducible across clients given the same registry snapshot. Valid future interests are retained as dormant data, while invalid undeclared IDs receive diagnostics and no eligible choices produce a safe idle decision.

Smoke coverage validates absent-to-present bowling, connected future-region registration without profile edits, disabled/unconnected/closed/incompatible filtering through the existing venue registry, deterministic output, distribution sanity, duplicate venue independence and zero-option fallback. This is not an active NPC schedule, authoritative multiplayer service, travel/booking reservation, movement/action executor, save migration or browser acceptance. Those remain staged for B2/B3 and D00.


## Implementation checkpoint — 3.15.28 (host-authoritative activity slice)

The selected Wildlands visitor's activity and active reservation snapshots now use the existing shared-world transport. A bounded schema-1 actor snapshot carries stable NPC identity, zone, position/heading, supported routine state/task, activity/venue target, reservation and planning-window references. The host is authoritative; guests reject stale or malformed records, pause their local planner for this actor, and interpolate the host pose. The reservation service exports only active records for this transport while retaining its full local bounded history. Session exit resets guest routine/reservation state. Other NPCs, actor profiles, saved schedules, cross-district routes and non-activity NPC behavior are unchanged. This is source/test evidence only: WebGL movement, reconnect/disconnect recovery and two-client acceptance remain open.

## Personality-shaped visitor preference templates — 3.15.50 (partial)

`visitor-leisure-profiles.js` supplies immutable weekday/weekend weights keyed by the existing stable visitor personality labels. The five semantic interest IDs remain present whether runnable or latent. Routine actors still use stable identity and planning-window seeds, available-only category selection and the current local target allowlist; no future activity becomes executable from profile data alone. The original Wildlands demonstration visitor retains the earlier baseline. Profile templates currently cover four generic visitor voices and do not yet author unique named-character interests, profiles for staff/performers, saved profile edits or context beyond weekday/weekend.
