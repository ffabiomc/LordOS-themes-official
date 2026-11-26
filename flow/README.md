# Flow

A menu bar at the top, a Dock that magnifies under the pointer, an app launcher and a Control Center. Windows have their buttons on the left.

| | |
|---|---|
| LordOS id | `default` (Settings stores this id; the folder here is `flow/`) |
| Author | Federico Pereira, IPERFEX (fpereira@iperfex.com) |
| License | MIT ([LICENSE](LICENSE)) |
| Version | 0.8.9.6.2, for LordOS 0.8.9.6.2 or later |
| Status | Official, verified ★: reviewed and signed with LordOS |
| Since | LordOS 0.8.0 |

![The desktop: menu bar, Dock and wallpaper](screenshots/desktop.png)
*The desktop: menu bar, Dock and wallpaper*

![Text Editor in front, Calculator behind](screenshots/windows.png)
*Text Editor in front, Calculator behind*

![Characters: a sidebar, a search field and a selection](screenshots/sidebar.png)
*Characters: a sidebar, a search field and a selection*

## Using it

Flow ships with LordOS: choose it in **Settings → Appearance → Desktop style**. Nothing to install.

## Building it

This folder is the theme's source, exactly as LordOS builds it. LordOS copies it into `themes/default/` of its tree
(`tools/themes-sync.mjs`, which checks every file against [`catalog.json`](../catalog.json)) and `npm run build`
bundles it with React, the SDK and the apps; the bundle is then signed with the rest of LordOS's code. It imports
`@lordos/sdk` and `@lordos/runtime` from that tree. Nothing from other themes.

See [PROVENANCE.md](PROVENANCE.md) for where it comes from.
