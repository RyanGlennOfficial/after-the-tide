# B89 — AERO-BUB-025 bounded bubble transit wayfinding and progress

Based on verified remote main B88 `9f10ae0fb1d24a86c5c2ed0221998c1fadcc6476`.

- The existing two physical Garden and Canopy landings now show distinct high-contrast route signs, destination and eleven-second ride length. Cabin travel retains the existing physical approach, boarding, moving camera and audited accessible return points.
- A compact accessible progress HUD identifies the current origin and destination, updates elapsed progress, blocks premature normal exit, enables exit at arrival and offers cancellation. The ride freezes the visitor's underlying pose, clock, wallet and reward state until normal arrival; cancellation safely restores the origin.
- The targeted actual browser test now uses real entry-button bounds and keyboard or touch input rather than leaving the introduction overlay open. Actual sequential desktop and 390×844 portrait touch session 67075 both exited 0. Verified approach, sign data, board, motion, early exit blocked, arrived state, reverse cancellation, save/reload while riding and real browser pagehide restoration. Desktop sign, cabin and HUD screenshots and portrait HUD inspected; portrait sign is partially cropped at the fixed approach camera angle but remains a physical sign that can be viewed by turning toward it. No claim of district-wide accessibility or finished visual polish.
- Regression session 88116: all 146 smoke files passed; actual default Classic Willow Garden and full Lantern Inn circulation each exited 0. Diff check clean.
- Partial: additional stops, routes, district-scale design, public two-device multiplayer and broader accessibility/visual polish remain open. Source publication and public Pages deployment are separate checks.
