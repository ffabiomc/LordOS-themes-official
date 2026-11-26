# Luna

A tribute to the desktops of 2001: glossy blue title bars with rounded tops, a green start button with a crescent moon on a blue taskbar, its own icons, pointers, sounds and font, and Files drawn as that era's explorer with its task pane (app skins in `skins/`).

| | |
|---|---|
| LordOS id | `luna` (Settings stores this id; the folder here is `luna/`) |
| Author | Federico Pereira, IPERFEX (fpereira@iperfex.com) |
| License | MIT ([LICENSE](LICENSE)) |
| Version | 0.8.9.6.2, for LordOS 0.8.9.6.2 or later |
| Status | Official, verified ★: reviewed and signed with LordOS |
| Since | LordOS 0.8.9.6.2 (in development) |

![The desktop: a blue taskbar with a green start button](screenshots/desktop.png)
*The desktop: a blue taskbar with a green start button*

![Text Editor in front, Calculator behind](screenshots/windows.png)
*Text Editor in front, Calculator behind*

![Characters: a sidebar, a search field and a selection](screenshots/sidebar.png)
*Characters: a sidebar, a search field and a selection*

## Using it

Luna ships with LordOS: choose it in **Settings → Appearance → Desktop style**. Nothing to install.

## Building it

This folder is the theme's source, exactly as LordOS builds it. LordOS copies it into `themes/luna/` of its tree
(`tools/themes-sync.mjs`, which checks every file against [`catalog.json`](../catalog.json)) and `npm run build`
bundles it with React, the SDK and the apps; the bundle is then signed with the rest of LordOS's code. It imports
`@lordos/sdk` and `@lordos/runtime` from that tree. Classic's `Menu`, `QuickSettings` and `StartMenu` pins.

See [PROVENANCE.md](PROVENANCE.md) for where it comes from.
