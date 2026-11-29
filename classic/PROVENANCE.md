# Classic: provenance

- **Author:** Federico Pereira (fpereira@iperfex.com), IPERFEX, with the LordOS contributors.
- **License:** MIT, the same as LordOS.
- **Origin:** written for LordOS in its own repository, [lordbasex/LordOS](https://github.com/lordbasex/LordOS), as
  `themes/classic/` (first commit 2026-10-18, the first public import of LordOS); moved to this repository in LordOS 0.8.9.6.2 with its history kept
  there. Its name was Lord Classic from 0.8.5 to 0.8.9.6.1: themes have names of their own, never "Lord …".
- **Art:** No images: every glyph is drawn in `glyphs.jsx`.
- **Shared code:** Its `components/Menu.jsx`, `QuickSettings.jsx`, `NotificationCenter.jsx`, `StartMenu.jsx` and `glyphs.jsx` are also used by Workspaces and Luna.
- **Screenshots:** `screenshots/dark.png` and `light.png` are taken headless by LordOS's `server/tests/app_scene_headless.sh
  theme_shots_scene` (1920 × 1080 scaled to 1280 × 720, English), with a demo identity: no real account, host name or machine shows.
- **Integrity:** every file's size and SHA-256 is in [`catalog.json`](../catalog.json); LordOS refuses a copy that
  doesn't match.
