# B49 — AERO-BUB-018: Earth arrival landmark and physical mobile admission

Tested source candidate `87b0eca667d3cd3ee3b7f5c17a36cd3f6ea08ec7` (tree `74b97414511be3facd62aa21c75725006a67bf8b`), based on published `30ede8dd2b0ada3c5ca87583e554cab5076bde85`. This acceptance document changes no runtime code.

- Original illustrative 512×256 geographic graphic, tilted axis, chrome meridian and bracket. Bounded geometry; low-cost texture/segments, offscreen and reduced-motion pause. No external imagery or new collision/map geometry.
- Added only admission to the existing center-touch action allowlist. Desktop E remains intact. No new save schema, park time, reward, wallet rule or multiplayer changes.
- Full smoke regression: 135/135 PASS, including focused Earth geometry/motion smoke.
- Actual portrait touch (390×844): terminal PASS, exit 0. Actual initial parking spawn, rotating globe and reduced-motion freeze, three unobstructed sign rays, unchanged parked-car/pre-admission gate collision, physical route to real counter, center touch, orientation selection, actual named paid day pass, wallet $35→$30, gate opening and physical crossing into Wildlands. Four real WebGL screenshots inspected.
- Actual desktop (1280×800): terminal PASS, exit 0 using extended outer timeout. Same motion/reduced-motion, sign, collision and route checks, E interaction, actual selection and payment, and physical crossing. All four screenshots inspected. The earlier desktop 180-second run had reached crossing but timed out capturing the final screenshot; the completed replay used unchanged source.
- Visual review: globe legible over Classic sanctuary sign; no obvious new collision or misplaced prop in tested views. The lower globe is close to the existing sign bracket; close portrait framing crops surrounding signs. Legacy forecourt architecture and vegetation remain separate visual-polish work. Not a scientific map.
- Public deployment, external feeds, and public multiplayer not established by these local tests; verify separately. Preserve Classic movement, world geometry and stable saved identities.
