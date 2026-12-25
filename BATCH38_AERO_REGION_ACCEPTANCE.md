# Batch 38 — bounded Aero visitor materials and regional portability

Runtime commit: `0c1743f431a6b404b26762e25c28a01cce62b4b4`. Additional real-browser test at `939237de74b59611fda47c803bfca522f8d1d71b`. This is a small material/style foundation, not a completed Frutiger Aero world or full geography redesign.

- Explicit stable region IDs resolve visitor-tier style presets; habitats remain protected. Unknown future regions stay legacy/default unless explicitly authored. World Ocean's existing rest court gets water/enamel/ceramic surface treatments; no new map geometry, lighting/time, reward, save, or wildlife changes.
- 126 Node smoke files passed on the exact runtime, including region-style and legacy geography checks. No runtime changes after that run.
- Real local Chromium Classic + test-only sixth region regression passed (exit 0). Existing Classic rest-court placements and all six Observatory arrival meshes retained; known region material counts checked, unknown region excluded. New fixture region route walkable, center collision retained, and actual authored aquatic decor placed.
- Existing Ocean rest court actual route points [40.5,416], [42,411.5], [45.4,412.54] walkable, blocked center preserved. Normal target resolved to Ocean Rest Court; actual E interaction passed, wallet stayed 35. The test renders the actual scene into a PNG before using a test-only lightweight frame renderer for the keyboard-interaction phase.
- Actual scene capture inspected: aqua ceramic and water finish visible; legacy bench, chunky geometry, dark corridor, cropped sign and close camera framing remain unmistakably legacy. This is a modest finish change, not visual polish acceptance for the whole Ocean district. Broader composition, signage, lighting and expansive portably authored Aero map are outstanding.
- No claim of public Pages deployment, public WebRTC, external feeds, or full B3 world demonstration. Public deployment must be verified separately.
