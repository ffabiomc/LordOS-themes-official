# Luna

A tribute to the desktops of 2001: glossy blue title bars with rounded tops, a green start button with a crescent moon on a blue taskbar, its own icons, pointers, sounds and font, and Files drawn as that era's explorer with its task pane (app skins in `skins/`).

| | |
|---|---|
| LordOS id | `luna` (Settings stores this id; the folder here is `luna/`) |
| Author | Federico Pereira, IPERFEX (fpereira@iperfex.com) |
| License | MIT ([LICENSE](LICENSE)) |
| Version | 0.8.9.6.2, for LordOS 0.8.9.6.2 or later |
| Status | Official, verified ★: reviewed and signed with LordOS |
| Wallpaper | Paper hills (`abstract-07-paper-hills`, from the wallpaper catalog; its 1080p copy is bundled in `assets/` until Settings → Wallpaper downloads the catalog's), while the person hasn't chosen one (`theme.json` `"wallpaper": { "id" }`, LordOS 0.8.9.6.3) |
| Since | LordOS 0.8.9.6.2 (in development) |

| Dark | Light |
|---|---|
| ![Dark mode: its own wallpaper, Settings → Appearance and the Calculator](screenshots/dark.png) | ![Light mode: its own wallpaper, Settings → Appearance and the Calculator](screenshots/light.png) |

*Its own wallpaper, Settings → Appearance in front and the Calculator behind, in dark and light mode (headless, demo identity).*

## Using it

Luna ships with LordOS: choose it in **Settings → Appearance → Desktop style**. Nothing to install.

## Building it

This folder is the theme's source, exactly as LordOS builds it. LordOS copies it into `themes/luna/` of its tree
(`tools/themes-sync.mjs`, which checks every file against [`catalog.json`](../catalog.json)) and `npm run build`
bundles it with React, the SDK and the apps; the bundle is then signed with the rest of LordOS's code. It imports
`@lordos/sdk` and `@lordos/runtime` from that tree. Classic's `Menu`, `QuickSettings` and `StartMenu` pins.

See [PROVENANCE.md](PROVENANCE.md) for where it comes from.
