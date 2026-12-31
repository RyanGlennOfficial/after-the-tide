# B107 — recover the public park graphics dependency path

On Dec 31 at 14:07 CT the actual public Pages browser had loaded B106's index and its new Screenbreak modules byte-for-byte (index 348d16129de5ea361561286af347648509426190, screenbreak b625a91557522a998878faec161c0cc87bc478ba, water screen fae44a64229bb503aafff5b432b6f8da4cd9af72). The page's own startup guard nevertheless disabled Enter and reported “Graphics modules could not load.” A bounded reload attempt timed out. This proves an observed public-browser failure, not that every visitor is affected.

The live root previously imported Three.js, CSS3DRenderer and Reflector exclusively through a third-party CDN. Remove that startup dependency without replacing any rendering, movement, map, assets or saved state. The existing Wild build already contains the exact Three.js 0.170.0 minified MIT distribution (Git blob 282d1087068fab752a7e59b65aaa61c8b0a4be8c), byte-for-byte identical to the installed official pinned package. The root import map now uses that same-origin build and two unmodified addons copied from the exact official pinned package under vendor/three-0.170.0, with the applicable MIT notice. Historical classic-3.16 snapshot remains unchanged. No change to PeerJS signaling or third-party feeds, no new audio.

- The new local graphics smoke asserts exact versioned entries, same-origin paths, files and MIT notices.
- 155/155 exact source smoke checks passed.
- Actual unmodified root HTML boot tested through a browser route serving only repository bytes and blocking all external requests: all three graphics modules loaded from the same origin; desktop mouse clicked Enter, escaped to The Wildlands, with $35 and no page errors.
- Actual unmodified 390×844 portrait touch also loaded all three exact same-origin graphics modules, tapped Enter, escaped into The Wildlands with $35 and no page error. Desktop and portrait actual captures inspected; original world/HUD/entry guidance visible.
- Public Pages verification is separate from the tested commit and is required before asserting an actual public playable launch.

This startup recovery takes priority over AERO-DEV-021. No Living Desktop functionality is claimed.

Exact final local desktop Screenbreak world regression PASS using same-origin graphics: physical off/on gate, entry, bounded real motion, rejected distant return, exact normal/emergency pose, original Ocean Rest swim pocket and wallet/bag invariance.
