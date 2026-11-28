# Workspaces

The desktop organized by activities, each with its own apps and a layout per display (up to 36 in groups); a Context Spine on the side, tiling per display, Search, a Control Atlas, high contrast and three effects styles (Opaque, Translucent, Crystal).

| | |
|---|---|
| LordOS id | `workspaces` (Settings stores this id; the folder here is `workspaces/`) |
| Author | Federico Pereira, IPERFEX (fpereira@iperfex.com) |
| License | MIT ([LICENSE](LICENSE)) |
| Version | 0.8.9.6.2, for LordOS 0.8.9.6.2 or later |
| Status | Official, verified ★: reviewed and signed with LordOS |
| Wallpaper | Cyberpunk City HD's panorama (`cyberpunk-panorama`), while the person hasn't chosen one (`theme.json` `"wallpaper": { "id" }`, LordOS 0.8.9.6.3) |
| Since | LordOS 0.8.9 |

| Dark | Light |
|---|---|
| ![Dark mode: its own wallpaper, Settings → Appearance and the Calculator](screenshots/dark.png) | ![Light mode: its own wallpaper, Settings → Appearance and the Calculator](screenshots/light.png) |

*Its own wallpaper, Settings → Appearance in front and the Calculator behind, in dark and light mode (headless, demo identity).*

## Using it

Workspaces ships with LordOS: choose it in **Settings → Appearance → Desktop style**. Nothing to install.

## Building it

This folder is the theme's source, exactly as LordOS builds it. LordOS copies it into `themes/workspaces/` of its tree
(`tools/themes-sync.mjs`, which checks every file against [`catalog.json`](../catalog.json)) and `npm run build`
bundles it with React, the SDK and the apps; the bundle is then signed with the rest of LordOS's code. It imports
`@lordos/sdk` and `@lordos/runtime` from that tree. Classic's `Menu`, `NotificationCenter` and glyphs, Flow's `minimize.js` (as `../default/minimize.js`), and LordOS's `sdk/browserprofilemodel.js` and `sdk/thememeta.js` (as `../../../sdk/`).

See [PROVENANCE.md](PROVENANCE.md) for where it comes from.
