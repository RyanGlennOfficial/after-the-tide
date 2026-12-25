# Batch 36 — Cottage laundry (Dec 25, 2026)

An actual cottage-yard laundry station for the miniature household: stable yard anchors, wash tub, washboard, basket, animated scrub, bubbles and visible folded bundle carried back home. Existing resident-owned save and task queue handle completion, cancellation and storage failure rollback. One load daily per resident, exactly 30 private minutes, no main-park clock, wallet, pantry or skill reward changes. Schema19 migrates existing versions 1–18. No replacement geography or external multiplayer/feed claim.

Verified final source:
- All 124 Node smoke files passed; Three actual laundry pointer-ray tests on desktop/compact/portrait and existing dishes ray regressions passed.
- Actual Chromium/Playwright desktop: real entry/room collision, station selection via mouse, visible scrub and carry, cancellation, failed-storage rollback, daily repeat rejection, exactly 30 private minutes, clean cold reload and nested return all passed. The original cold visual synchronization lag was corrected before the exact rerun.
- Actual final 640x480 landscape and 390x844 portrait touchscreen: two resident-owned loads via unobstructed stage targets, no wallet delta. Both completed and exited zero.
- Inspected desktop scrub and both touch screenshots: station and target are visible, adjacent route and yard furniture remain clear. The tiny UI and basic miniature art are still prototype-quality; later visual refinement remains needed.
