# B75 — Private AquaOS physical power switch

Baseline: clean B74 local `6833cb7b0df4e1507245893178a2c30ebe113f21`, remote main `64dc3a77bae7e13c727cd1e79a2203866504ca28`; B74 public source verified. Latest Library roadmap and Work handoff unchanged.

## Implemented and verified
- Bounded separate illuminated power switch on the physical private AquaOS bezel; off mode darkens screen and indicator, disables all seven other physical inputs and freezes other animations. Restart opens the desktop with existing autosaved files unchanged; room exit explicitly clears visit-local off state. Public kiosk has no manual power switch and the previous behavior/mesh budget is retained. No ownership, reward, wallet, public layout, or save schema change.
- Actual desktop and portrait touch sessions both exited 0: physical switch, dark screen, input gating, restart, public switch isolation, chair sit/stand, existing artwork, puzzles, aquarium, file/app workflows, safe leave/cold reload and foreign-owner rejection. Both rendered on/off screenshots inspected; portrait close-up crops the left of the display while preserving the switch. No claim of completed general public furnishings.
- 145/145 full smoke suite passed; actual default Classic Willow Garden route/bubble repeat and Lantern Inn connected circulation/showrooms/direct guest access exited 0. No deployed gameplay claim.

Reproduction: `NODE_PATH=/tmp/ratlaw-dot/deps/node_modules RATLAW_CHROMIUM=/tmp/chromium node tests/personal-aquaos-playwright.mjs`; set `RATLAW_PERSONAL_TOUCH=1` for portrait. Evidence logs b75-desktop.log, b75-touch.log, b75-smoke.log, b75-garden.log, b75-inn.log. AERO-DEV-004 remains partial for broader public seating and device interaction.
