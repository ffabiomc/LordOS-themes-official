# LordOS-themes-official

The official desktop styles of [LordOS](https://lordos.org): **Flow**, **Classic**, **Workspaces** and **Luna**. Each one
draws the whole desktop (bars, Dock or taskbar, menus, window frames) as a React app that LordOS's own engine paints.
They ship with LordOS and are chosen in **Settings → Appearance → Desktop style**. Each has its own wallpaper, shown
while the person hasn't chosen one (`theme.json` `"wallpaper": { "id" }`, LordOS 0.8.9.6.3).

This repository was called LordOS-themes until 2026-11-28; GitHub sends the old address here. Desktop styles made by
the community are in **[LordOS-themes-community](https://github.com/lordbasex/LordOS-themes-community)** (Celeste, by
u/ExcuseOutside4981, moved there in LordOS 0.8.9.6.3).

## How a theme reaches LordOS

- **Official themes (this repository): bundled.** LordOS pins one commit of this repository (`themes/upstream.json` in
  its tree), keeps a checked copy of that commit's [`catalog.json`](catalog.json) (`themes/catalog.json`) and copies
  each theme's source into `themes/<id>/` with `tools/themes-sync.mjs`, which refuses a file whose size or SHA-256 isn't
  the catalog's. LordOS's build then bundles and signs them with the rest of its code, offline, from its own tree: they
  have the whole SDK and are updated with LordOS.
- **Community themes: installed by the person.** Today a community theme installs from its source `.zip` in
  Settings → Appearance → Install from a File…: LordOS checks and builds it itself (in a sandbox) and runs it in an
  isolated realm with a restricted API, after a one-time confirmation that names its author. From LordOS 0.8.9.6.3 (in
  development), Settings → Appearance also lists them from LordOS's **signed catalog**
  ([lordos.org/themes](https://lordos.org/themes/)), so they install with one click.

Themes have names of their own, never "Lord …". `catalog.json` and the table below are written by
`node tools/catalog.mjs` from each folder's `theme.json` and `themes.json`; never edit them by hand. Each folder holds the
theme's source (synced into LordOS), its `theme.json`, `README.md`, `LICENSE`, `PROVENANCE.md` and `screenshots/`
(dark and light, taken headless with a demo identity). To change one, see [CONTRIBUTING.md](CONTRIBUTING.md).
