# Celeste

A frame around each display with rounded inner corners, a bar on its thick side (running apps, status items, privacy indicators, clock) and drawers that slide out of its edges (dashboard, launcher, session, a sidebar with the notifications). Five colour schemes and four surfaces.

| | |
|---|---|
| LordOS id | `celeste` (Settings stores this id; the folder here is `celeste/`) |
| Author | Federico Pereira, IPERFEX (fpereira@iperfex.com) |
| License | MIT ([LICENSE](LICENSE)) |
| Version | 0.8.9.6.2, for LordOS 0.8.9.6.2 or later |
| Status | Official, verified ★: reviewed and signed with LordOS |
| Since | LordOS 0.8.9.5 |

![The desktop: a frame around the display and its side bar](screenshots/desktop.png)
*The desktop: a frame around the display and its side bar*

![Text Editor in front, Calculator behind](screenshots/windows.png)
*Text Editor in front, Calculator behind*

![Characters: a sidebar, a search field and a selection](screenshots/sidebar.png)
*Characters: a sidebar, a search field and a selection*

## Using it

Celeste ships with LordOS: choose it in **Settings → Appearance → Desktop style**. Nothing to install.

## Building it

This folder is the theme's source, exactly as LordOS builds it. LordOS copies it into `themes/celeste/` of its tree
(`tools/themes-sync.mjs`, which checks every file against [`catalog.json`](../catalog.json)) and `npm run build`
bundles it with React, the SDK and the apps; the bundle is then signed with the rest of LordOS's code. It imports
`@lordos/sdk` and `@lordos/runtime` from that tree. Classic's `Menu`.

See [PROVENANCE.md](PROVENANCE.md) for where it comes from.
