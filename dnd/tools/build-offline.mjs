// Write offline-manifest.json: every file the running game can need, with size and hash.
// The service worker downloads the offline package from this list. Run it before every publish.
//
//   node tools/build-offline.mjs                 write the list
//   node tools/build-offline.mjs --check         only say whether the list matches the files (exit code 1 if not)
//   node tools/build-offline.mjs --root <dir>    work on another copy of the game folder
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath, pathToFileURL } from 'node:url';

const OUT = 'offline-manifest.json';
const here = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const toRel = (root, abs) => path.relative(root, abs).split(path.sep).join('/');
function walk(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name.startsWith('.')) continue;
    const f = path.join(dir, e.name);
    if (e.isDirectory()) walk(f, out); else out.push(f);
  }
  return out;
}

/** All modules reachable from an entry file, static and dynamic imports alike. */
export function moduleGraph(entry) {
  const seen = new Set();
  const visit = (abs, from) => {
    if (seen.has(abs)) return;
    if (!fs.existsSync(abs)) throw new Error(`${from} imports ${abs}, which does not exist`);
    seen.add(abs);
    const src = fs.readFileSync(abs, 'utf8');
    const re = /(?:^[ \t]*(?:import|export)\b[^'"`;]*?\bfrom\s*|^[ \t]*import\s*|\bimport\(\s*)(['"])([^'"]+)\1/gm;
    let m;
    while ((m = re.exec(src))) if (m[2].startsWith('.')) visit(path.resolve(path.dirname(abs), m[2].split('?')[0]), abs);
  };
  visit(entry, 'start');
  return seen;
}

export async function buildManifest(root) {
  const files = new Set(['index.html', 'manifest.webmanifest']);
  const mods = new Set([...moduleGraph(path.join(root, 'js/app.js'))].map((f) => toRel(root, f)));
  for (const f of mods) files.add(f);
  // Pages, styles, pictures, fonts and icons: whole folders. Campaign folders that are not registered stay out.
  for (const d of ['css', 'assets', 'fonts']) for (const f of walk(path.join(root, d))) if (!/\.(md|txt|py|psd)$/i.test(f)) files.add(toRel(root, f));

  const problems = [];
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  const wanted = [...html.matchAll(/(?:href|src)="\.\/([^"?#]+)/g)].map((m) => m[1]);
  const manifest = JSON.parse(fs.readFileSync(path.join(root, 'manifest.webmanifest'), 'utf8'));
  for (const i of manifest.icons || []) wanted.push(i.src.replace(/^\.\//, ''));
  const { ART } = await import(pathToFileURL(path.join(root, 'js/data/art.js')).href);
  const dig = (v) => { if (typeof v === 'string') { if (/^assets\//.test(v)) wanted.push(v); } else if (v && typeof v === 'object') Object.values(v).forEach(dig); };
  dig(ART);
  for (const w of new Set(wanted)) if (!files.has(w)) problems.push(w);
  if (problems.length) throw new Error(`the game refers to files that are not there:\n  ${problems.join('\n  ')}`);

  const list = [...files].sort().map((p) => {
    const buf = fs.readFileSync(path.join(root, p));
    return { p, s: buf.length, h: crypto.createHash('sha256').update(buf).digest('hex') };
  });
  const version = crypto.createHash('sha256').update(list.map((f) => `${f.p} ${f.h}\n`).join('')).digest('hex').slice(0, 12);
  return { format: 1, version, date: '', total: list.reduce((n, f) => n + f.s, 0), files: list };
}

const readOld = (root) => { try { return JSON.parse(fs.readFileSync(path.join(root, OUT), 'utf8')); } catch { return null; } };
export function render(m) {
  return `{"format":1,"version":"${m.version}","date":"${m.date}","total":${m.total},"files":[\n${m.files.map((f) => JSON.stringify(f)).join(',\n')}\n]}\n`;
}

export async function writeManifest(root, today = new Date().toISOString().slice(0, 10)) {
  const old = readOld(root);
  const m = await buildManifest(root);
  m.date = old && old.version === m.version && old.date ? old.date : today;
  fs.writeFileSync(path.join(root, OUT), render(m));
  return { m, old };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const i = process.argv.indexOf('--root');
  const root = i > 0 ? path.resolve(process.argv[i + 1]) : here;
  const mb = (n) => (n / 1e6).toFixed(1) + ' MB';
  if (process.argv.includes('--check')) {
    const m = await buildManifest(root);
    const old = readOld(root);
    if (old && old.version === m.version) console.log(`offline-manifest.json is up to date: version ${m.version}, ${m.files.length} files, ${mb(m.total)}`);
    else { console.log('offline-manifest.json is out of date. Run: node tools/build-offline.mjs'); process.exitCode = 1; }
  } else {
    const { m, old } = await writeManifest(root);
    const before = new Set(old ? old.files.map((f) => f.h) : []);
    const fresh = m.files.filter((f) => !before.has(f.h));
    console.log(`offline-manifest.json: version ${m.version}, ${m.files.length} files, ${mb(m.total)}` +
      (old ? `; players who have the previous version fetch ${fresh.length} files, ${mb(fresh.reduce((n, f) => n + f.s, 0))}` : ''));
  }
}
