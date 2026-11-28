# Flow

A menu bar at the top, a Dock that magnifies under the pointer, an app launcher and a Control Center. Windows have their buttons on the left.

| | |
|---|---|
| LordOS id | `default` (Settings stores this id; the folder here is `flow/`) |
| Author | Federico Pereira, IPERFEX (fpereira@iperfex.com) |
| License | MIT ([LICENSE](LICENSE)) |
| Version | 0.8.9.6.2, for LordOS 0.8.9.6.2 or later |
| Status | Official, verified ★: reviewed and signed with LordOS |
| Wallpaper | Lumo Celestial (`lumo-celestial`), while the person hasn't chosen one (`theme.json` `"wallpaper": { "id" }`, LordOS 0.8.9.6.3) |
| Since | LordOS 0.8.0 |

| Dark | Light |
|---|---|
| ![Dark mode: its own wallpaper, Settings → Appearance and the Calculator](screenshots/dark.png) | ![Light mode: its own wallpaper, Settings → Appearance and the Calculator](screenshots/light.png) |

*Its own wallpaper, Settings → Appearance in front and the Calculator behind, in dark and light mode (headless, demo identity).*

## Using it

Flow ships with LordOS: choose it in **Settings → Appearance → Desktop style**. Nothing to install.

## Building it

This folder is the theme's source, exactly as LordOS builds it. LordOS copies it into `themes/default/` of its tree
(`tools/themes-sync.mjs`, which checks every file against [`catalog.json`](../catalog.json)) and `npm run build`
bundles it with React, the SDK and the apps; the bundle is then signed with the rest of LordOS's code. It imports
`@lordos/sdk` and `@lordos/runtime` from that tree. Nothing from other themes.

See [PROVENANCE.md](PROVENANCE.md) for where it comes from.
