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
