# LordOS themes

The official desktop styles of [LordOS](https://lordos.org): each one draws the whole desktop (bars, Dock or taskbar,
menus, window frames) as a React app that LordOS's own engine paints. They ship with LordOS and are chosen in
**Settings → Appearance → Desktop style**.

This repository is where they are developed, the way [LordOS-wallpapers](https://github.com/lordbasex/LordOS-wallpapers)
holds the wallpapers. LordOS pins one commit of it (`themes/upstream.json` in its tree), keeps a checked copy of that
commit's [`catalog.json`](catalog.json) (`themes/catalog.json`) and copies each theme's source into `themes/<id>/` with
`tools/themes-sync.mjs`, which refuses a file whose size or SHA-256 isn't the catalog's. LordOS's build then bundles
and signs them with the rest of its code, offline, from its own tree.

Themes have names of their own, never "Lord …", and each names its author. `catalog.json` and the table below are
written by `node tools/catalog.mjs` from each folder's `theme.json` and `themes.json`; never edit them by hand.

Each folder holds the theme's source (synced into LordOS), its `theme.json`, `README.md`, `LICENSE`, `PROVENANCE.md`
and `screenshots/` (taken headless with a demo identity). To make a theme of your own, see
[CONTRIBUTING.md](CONTRIBUTING.md).

| | Theme | Author | License | LordOS id | Version |
|---|---|---|---|---|---|
| [![Flow](flow/screenshots/desktop.png)](flow/) | **[Flow](flow/)** ★<br>Menu bar, magnifying dock, app launcher and Control Center. | Federico Pereira, IPERFEX | MIT | `default` | 0.8.9.6.2 (LordOS 0.8.9.6.2 or later) |
| [![Classic](classic/screenshots/desktop.png)](classic/) | **[Classic](classic/)** ★<br>A centered taskbar with a start menu, quick settings, a notification panel, window snapping and a task view. | Federico Pereira, IPERFEX | MIT | `classic` | 0.8.9.6.2 (LordOS 0.8.9.6.2 or later) |
| [![Workspaces](workspaces/screenshots/desktop.png)](workspaces/) | **[Workspaces](workspaces/)** ★<br>Activities with their own apps and layouts, a Context Spine, tiling per display and three effects styles. | Federico Pereira, IPERFEX | MIT | `workspaces` | 0.8.9.6.2 (LordOS 0.8.9.6.2 or later) |
| [![Celeste](celeste/screenshots/desktop.png)](celeste/) | **[Celeste](celeste/)** ★<br>A screen frame with a side bar and drawers that slide out of its edges. Inspired by Caelestia (caelestia-dots/shell). | Federico Pereira, IPERFEX | MIT | `celeste` | 0.8.9.6.2 (LordOS 0.8.9.6.2 or later) |
| [![Luna](luna/screenshots/desktop.png)](luna/) | **[Luna](luna/)** ★<br>A tribute to the desktops of 2001: blue title bars with rounded tops, a green start button on a blue taskbar, and Files with a task pane. | Federico Pereira, IPERFEX | MIT | `luna` | 0.8.9.6.2 (LordOS 0.8.9.6.2 or later) |

★ verified: an official theme, reviewed and signed with LordOS. Every file's size and SHA-256 is in [`catalog.json`](catalog.json).
