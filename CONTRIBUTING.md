# Contributing

## A theme of your own

Start with the **theme kit**, [lordbasex/lordos-theme-kit](https://github.com/lordbasex/lordos-theme-kit): a Claude Code
plugin that creates a theme, runs the same static checks LordOS runs, takes the theme tour's screenshots and fills in
the issue form. The full guide is LordOS's [`docs/THEMES-GUIDE.md`](https://github.com/lordbasex/LordOS/blob/main/docs/THEMES-GUIDE.md).

Share it with the **"New desktop style"** issue form in the LordOS repository
([open the form](https://github.com/lordbasex/LordOS/issues/new?template=new-desktop-style.yml)). A community theme
installs from its source `.zip` in Settings → Appearance → Install from a File…, where LordOS builds it itself and runs
it with a restricted API. Only the official themes live in this repository; community themes are collected in
[LordOS-themes-community](https://github.com/lordbasex/LordOS-themes-community).

Rules for every theme:

- **Its own name**, never "Lord …" (and no other product's or company's name).
- **A real author** in `theme.json`: `author`, and `email` and `organization` when there is one; a `license` as an
  SPDX expression.
- Visible text through `t()` with every language LordOS ships, or its own `theme-<id>` namespace.
- Right to left, light and dark, several displays: see the guide's checklist.
- Credit any work it was inspired by in its `PROVENANCE.md`.

## Changing an official theme

1. Change it here, in its folder (`flow/` is LordOS's id `default`; the others keep their names). The source is built
   inside a LordOS tree, so the usual way is to work there and copy back:
   `node tools/themes-sync.mjs --export <this clone>` in LordOS copies `themes/<id>/` into the folders here.
2. When it looks different, take new screenshots in LordOS (dark and light, its own wallpaper, Settings and the
   Calculator open, a demo identity): `server/tests/app_scene_headless.sh theme_shots_scene <out> <id> en dark` and
   `… light` with `SCENE_SIZE=1920x1080`, scaled to 1280 × 720 as `<folder>/screenshots/dark.png` and `light.png` (a
   theme whose wallpaper is a catalog picture bundles its 1080p copy under the catalog's id, as Luna does, so it shows
   headless too). The gallery lordos.org/themes/ shows is `<folder>/screenshots/dark-1.png` … `dark-4.png` and
   `light-1.png` … `light-4.png` (up to 8 per mode, numbered from 1 with no gap), full 1920 × 1080:
   `server/tests/theme_gallery_headless.sh <id> <out> en dark` and `… light` take the desktop, its launcher, its quick
   settings and two sets of apps with a demo identity, opened with a real pointer and keyboard through the test hooks
   (per-theme steps in `server/tests/theme_gallery_scene/plans.json`); look at every picture before committing it and
   keep each under 4 MB (a 256-colour PNG is plenty).
3. If what it does changed, update its `listing.json`: the categories, description and points that lordos.org and
   Settings → Appearance show (LordOS's `tools/themes-catalog.mjs` reads it). Every text in all 35 LordOS languages,
   as `tools/themes-catalog.mjs build --release` requires; the same number of points in each.
4. `node tools/catalog.mjs` (rewrites `catalog.json` and the README index), then `node tools/catalog.mjs --check`.
5. Commit signed off (`git commit -s`, DCO), English only.
6. In LordOS: `node tools/themes-sync.mjs --from <this clone> --ref <commit or tag>` moves the pin and copies the
   checked files; `npm run build`, its tests, and a commit of `themes/` there.

Never change an id: LordOS's settings store it.
