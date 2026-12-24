# Batch 08 acceptance — 2026-12-24 UTC

Base: 928a520a7184eab43b4e491e2a63476c4ef25608. This incremental release preserves Classic and the permanent park geography.

- Café/shop purchases: actual Classic entry and physical interaction; stale menu at another district refused without stock or wallet mutation; paid order appears in hand; simulation-timed sips consume exactly three portions; partial and final cold reloads preserve the correct balance and inventory. Browser exit 0, zero page errors.
- Dollhouse schema 9: private pantry grocery purchases, cancellation retains material, timed meal survives reload and consumes one pantry portion, ordinary meals remain free, park wallet unaffected. Actual browser passed.
- Camera Room: four screens physically aligned; external requests denied offline, blank/timeout fallback; retry replaces all four resources and does not award a discovery twice; local photo-mode occlusion without capture permission; physical exit tears down monitors. Actual browser passed. No successful external stream or public multiplayer connection is claimed.
- All 81 Node smoke scripts passed. This is an incremental milestone, not completion of every district, minigame, live feed, or expansion-map redesign.
