// catalog.mjs — writes catalog.json and the README index from the theme folders, so neither is edited by hand.
//
//   node tools/catalog.mjs            rewrite catalog.json and README.md (README.head.md, the table, README.foot.md)
//   node tools/catalog.mjs --check    exit 1 if either would change (CI, and before every commit)
//
// The fixed facts of each theme (its LordOS id, folder, version, minLordOS, verified star) are in themes.json; the rest
// comes from each folder: name, description, author, email, organization and license from its theme.json, and the size
// and SHA-256 of every file. A folder holds three kinds of file:
//   docs          README.md, LICENSE, PROVENANCE.md, listing.json (stay in this repository; listing.json holds the
//                 catalog texts lordos.org and Settings → Appearance show, in all 35 languages: LordOS's
//                 tools/themes-catalog.mjs reads it)
//   screenshots   screenshots/*.png (stay in this repository; listed in the README)
//   files         everything else: the theme's source, which LordOS's tools/themes-sync.mjs copies into themes/<id>/
// LordOS checks every file against this catalog before it copies it, and its build signs the bundle it makes.
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import fs from 'node:fs';
import path from 'node:path';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const check = process.argv.includes('--check');
const index = JSON.parse(fs.readFileSync(path.join(root, 'themes.json'), 'utf8'));
const DOCS = ['README.md', 'LICENSE', 'PROVENANCE.md', 'listing.json'];

const sha = (b) => createHash('sha256').update(b).digest('hex');
function walk(dir, rel = '') {
  const out = [];
  for (const e of fs.readdirSync(path.join(dir, rel), { withFileTypes: true })) {
    const r = rel ? `${rel}/${e.name}` : e.name;
    if (e.name.startsWith('.')) throw new Error(`${dir}/${r}: hidden files aren't allowed`);
    if (e.isDirectory()) out.push(...walk(dir, r)); else if (e.isFile()) out.push(r);
    else throw new Error(`${dir}/${r}: only plain files and folders`);
  }
  return out;
}
const byteOrder = (a, b) => Buffer.compare(Buffer.from(a.path), Buffer.from(b.path));
// PNG width and height, from its IHDR chunk
function pngSize(b) {
  return b.length > 24 && b.toString('ascii', 12, 16) === 'IHDR' ? { w: b.readUInt32BE(16), h: b.readUInt32BE(20) } : { w: 0, h: 0 };
}

const themes = index.themes.map((x) => {
  const dir = path.join(root, x.folder);
  const meta = JSON.parse(fs.readFileSync(path.join(dir, 'theme.json'), 'utf8'));
  const entry = (rel) => { const b = fs.readFileSync(path.join(dir, rel)); return { path: rel, size: b.length, sha256: sha(b) }; };
  const all = walk(dir);
  const files = [], docs = [], screenshots = [];
  for (const rel of all) {
    if (DOCS.includes(rel)) docs.push(entry(rel));
    else if (rel.startsWith('screenshots/')) {
      if (!rel.endsWith('.png')) throw new Error(`${x.folder}/${rel}: screenshots are PNG`);
      const e = entry(rel);
      const caption = (x.captions || {})[path.basename(rel, '.png')] || '';
      screenshots.push({ ...e, ...pngSize(fs.readFileSync(path.join(dir, rel))), caption });
    } else files.push(entry(rel));
  }
  for (const d of DOCS) if (!docs.some((e) => e.path === d)) throw new Error(`${x.folder}: needs ${d}`);
  if (!screenshots.length) throw new Error(`${x.folder}: needs at least one screenshot`);
  if (/^\s*Lord\b/.test(meta.name || '')) throw new Error(`${x.folder}: a theme has its own name, never "Lord …"`);
  for (const k of ['author', 'email', 'organization', 'license']) if (!meta[k]) throw new Error(`${x.folder}/theme.json: needs "${k}"`);
  return {
    id: x.id, folder: x.folder, name: meta.name, description: meta.description || '',
    author: meta.author, email: meta.email, organization: meta.organization, license: meta.license,
    version: x.version, minLordOS: x.minLordOS, verified: x.verified === true, official: x.official === true,
    files: files.sort(byteOrder), docs: docs.sort(byteOrder), screenshots: screenshots.sort(byteOrder),
  };
});
const catalog = `${JSON.stringify({ format: 1, repository: index.repository, themes }, null, 1)}\n`;

// README.md: the intro (README.head.md), one table row per theme with its dark and light screenshots side by side,
// and the credits (README.foot.md). No author or licence columns: every theme here is LordOS's own (each folder's
// README and theme.json name them).
const head = fs.readFileSync(path.join(root, 'tools', 'README.head.md'), 'utf8');
const foot = fs.readFileSync(path.join(root, 'tools', 'README.foot.md'), 'utf8');
const shotsOf = (t) => {
  const pick = ['dark.png', 'light.png'].map((n) => t.screenshots.find((x) => x.path === `screenshots/${n}`)).filter(Boolean);
  const list = pick.length ? pick : t.screenshots.slice(0, 1);
  return list.map((x) => `<a href="${t.folder}/"><img src="${t.folder}/${x.path}" width="220" alt="${t.name}, ${x.path.replace(/^screenshots\/|\.png$/g, '')} mode"></a>`).join(' ');
};
const rows = themes.map((t) => `| ${shotsOf(t)} | **[${t.name}](${t.folder}/)**${t.verified ? ' ★' : ''}<br>${t.description} | \`${t.id}\` | ${t.version} (LordOS ${t.minLordOS} or later) |`);
const readme = `${head.trimEnd()}\n\n| Dark and light | Theme | LordOS id | Version |\n|---|---|---|---|\n${rows.join('\n')}\n\n★ verified: an official theme, reviewed and signed with LordOS. Every file's size and SHA-256 is in [\`catalog.json\`](catalog.json).\n\n${foot.trim()}\n`;

let changed = false;
for (const [file, text] of [['catalog.json', catalog], ['README.md', readme]]) {
  const p = path.join(root, file);
  const old = fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : null;
  if (old === text) continue;
  changed = true;
  if (check) console.log(`${file} is out of date`); else { fs.writeFileSync(p, text); console.log(`wrote ${file}`); }
}
if (!changed) console.log(`catalog: ${themes.length} themes, ${themes.reduce((n, t) => n + t.files.length, 0)} source files, up to date`);
process.exit(check && changed ? 1 : 0);
