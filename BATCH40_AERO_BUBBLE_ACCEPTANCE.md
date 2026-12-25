# Batch 40 — Willow Garden physical bubble release
2026-12-25. The existing Classic Willow Garden keeps its physical route and sculpture; the Aero demonstration adds a physical, temporary bubble cloud activated using E at the station. The current capture shows the translucent bubbles above the planter/button. No menu, reward, or save mutation is involved.

## Exact acceptance
Runtime/test commit 1588e5e96c190d7c3648ee490eeaae16c67fc9fe; tested tree b3aa028b91b9698d16f2a14d536375ee851af05a. All 127 smoke files passed (zero failures). Actual browser interaction passed using real keyboard E from the acquired target (about 1.37 m) after fixture positioning for route testing: eight visible meshes immediately, wallet unchanged at $35, panel hidden; real timeout reset hides the cloud, and repeat actual E releases it again. A separate actual E visual capture passed with eight visible meshes and the same no-menu/wallet checks; the captured scene was inspected. Separating visual readback from timing checks avoids browser rendering stalls without fabricating station state.

No world-map replacement, save format, wallet, or global tick changes. Classic is preserved. These checks establish the local behavior, not full aesthetic completion, live public deployment, public multiplayer, or external live-feed acceptance.
