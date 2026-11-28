# Classic

A centered taskbar with a start menu (search, pinned apps, All apps A–Z or by category), a tray with quick settings and a notification panel, window snapping with layouts and a task view.

| | |
|---|---|
| LordOS id | `classic` (Settings stores this id; the folder here is `classic/`) |
| Author | Federico Pereira, IPERFEX (fpereira@iperfex.com) |
| License | MIT ([LICENSE](LICENSE)) |
| Version | 0.8.9.6.2, for LordOS 0.8.9.6.2 or later |
| Status | Official, verified ★: reviewed and signed with LordOS |
| Wallpaper | Royal Waves (`royal-waves`), while the person hasn't chosen one (`theme.json` `"wallpaper": { "id" }`, LordOS 0.8.9.6.3) |
| Since | LordOS 0.8.3 |

| Dark | Light |
|---|---|
| ![Dark mode: its own wallpaper, Settings → Appearance and the Calculator](screenshots/dark.png) | ![Light mode: its own wallpaper, Settings → Appearance and the Calculator](screenshots/light.png) |

*Its own wallpaper, Settings → Appearance in front and the Calculator behind, in dark and light mode (headless, demo identity).*

## Using it

Classic ships with LordOS: choose it in **Settings → Appearance → Desktop style**. Nothing to install.

## Building it

This folder is the theme's source, exactly as LordOS builds it. LordOS copies it into `themes/classic/` of its tree
(`tools/themes-sync.mjs`, which checks every file against [`catalog.json`](../catalog.json)) and `npm run build`
bundles it with React, the SDK and the apps; the bundle is then signed with the rest of LordOS's code. It imports
`@lordos/sdk` and `@lordos/runtime` from that tree. Its `components/Menu.jsx`, `QuickSettings.jsx`, `NotificationCenter.jsx`, `StartMenu.jsx` and `glyphs.jsx` are also used by Workspaces and Luna.

See [PROVENANCE.md](PROVENANCE.md) for where it comes from.
