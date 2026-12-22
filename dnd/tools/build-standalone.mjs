// Build standalone copies of the game that run without ES-module loading.
//
//   node tools/build-standalone.mjs <outDir> [--artifact | --single]
//
// Default:    <outDir>/index.html is a complete page that also opens from a local folder (double-click).
//             Portraits come from portraits.js, each campaign from its own campaign-<id>.js, both plain scripts.
// --artifact: <outDir>/index.html is a page body for a claude.ai artifact (the host adds the doctype/head/body
//             skeleton). Portraits come from portraits.json via fetch, campaigns from campaign-<id>.js.
// --single:   one file, <outDir>/anbennar-dnd.html, with everything inside: pictures as data, campaigns compressed
//             and unpacked when they are opened. Runs from file:// without a network.
//
// Every module that the start screen needs goes into the page. What only a dynamic import() reaches (a campaign)
// becomes a part of its own.
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.resolve(process.argv.slice(2).find((a) => !a.startsWith('--')) || 'dist');
const ARTIFACT = process.argv.includes('--artifact');
const SINGLE = process.argv.includes('--single');
if (ARTIFACT && SINGLE) throw new Error('choose either --artifact or --single');
const KIND = ARTIFACT ? 'artifact' : SINGLE ? 'single' : 'folder';
const SINGLE_NAME = 'anbennar-dnd.html';

// ---- bundle -----------------------------------------------------------------
const modules = new Map(); // rel path -> { code, deps, lazy }
const rel = (abs) => path.relative(ROOT, abs).split(path.sep).join('/');

function resolveFrom(fromAbs, spec) {
  if (!spec.startsWith('.')) throw new Error(`bare import "${spec}" in ${rel(fromAbs)}`);
  return path.resolve(path.dirname(fromAbs), spec);
}

function transform(abs) {
  const id = rel(abs);
  if (modules.has(id)) return;
  modules.set(id, null);
  let src = fs.readFileSync(abs, 'utf8');
  const exported = [];
  const deps = [];
  const lazy = [];
  const req = (spec) => { const a = resolveFrom(abs, spec); deps.push(a); return JSON.stringify(rel(a)); };

  // import { a, b as c } from './x.js';   (may span lines)
  src = src.replace(/^[ \t]*import\s*\{([^}]*)\}\s*from\s*'([^']+)';?/gm, (m, names, spec) => {
    const parts = names.split(',').map((n) => n.trim()).filter(Boolean).map((n) => {
      const [a, b] = n.split(/\s+as\s+/);
      return b ? `${a.trim()}: ${b.trim()}` : a.trim();
    });
    return `const { ${parts.join(', ')} } = __req(${req(spec)});`;
  });
  // import * as R from './x.js';
  src = src.replace(/^[ \t]*import\s*\*\s*as\s+([A-Za-z_$][\w$]*)\s*from\s*'([^']+)';?/gm, (m, name, spec) => `const ${name} = __req(${req(spec)});`);
  // import X from './x.js';
  src = src.replace(/^[ \t]*import\s+([A-Za-z_$][\w$]*)\s+from\s*'([^']+)';?/gm, (m, name, spec) => `const ${name} = __req(${req(spec)}).default;`);
  // import './x.js';
  src = src.replace(/^[ \t]*import\s*'([^']+)';?/gm, (m, spec) => `__req(${req(spec)});`);
  // dynamic import('./x.js')
  src = src.replace(/\bimport\(\s*'([^']+)'\s*\)/g, (m, spec) => { const a = resolveFrom(abs, spec); lazy.push(a); return `__load(${JSON.stringify(rel(a))})`; });
  // export default ...
  src = src.replace(/^export\s+default\s+/gm, '__exports.default = ');
  // export function / async function / class / const / let / var
  src = src.replace(/^export\s+(async\s+function\*?|function\*?|class|const|let|var)\s+([A-Za-z_$][\w$]*)/gm, (m, kw, name) => { exported.push(name); return `${kw} ${name}`; });
  if (/^\s*export\s/m.test(src)) throw new Error(`unhandled export form in ${id}: ${src.match(/^\s*export\s.*$/m)[0]}`);
  if (/^\s*import\s/m.test(src)) throw new Error(`unhandled import form in ${id}: ${src.match(/^\s*import\s.*$/m)[0]}`);
  if (/import\.meta/.test(src)) throw new Error(`import.meta in ${id}`);

  const getters = exported.map((n) => `__get(__exports, ${JSON.stringify(n)}, () => ${n});`).join('\n');
  modules.set(id, { deps: deps.map(rel), lazy: lazy.map(rel), code: `__def(${JSON.stringify(id)}, function (__exports, __req, __load) {\n${getters}\n${src}\n});` });
  for (const d of [...deps, ...lazy]) transform(d);
}

transform(path.join(ROOT, 'js/app.js'));

// ---- which module goes where ----------------------------------------------------
const closure = (id, out = new Set()) => { if (!out.has(id)) { out.add(id); modules.get(id).deps.forEach((d) => closure(d, out)); } return out; };
const main = closure('js/app.js');
const parts = new Map(); // entry id -> { name, ids }
for (let changed = true; changed;) {
  changed = false;
  parts.clear();
  const seenIn = new Map();
  for (const { lazy } of modules.values()) for (const id of lazy) {
    if (main.has(id) || parts.has(id)) continue;
    const ids = [...closure(id)].filter((x) => !main.has(x));
    parts.set(id, { name: path.basename(path.dirname(id)), ids });
    for (const x of ids) seenIn.set(x, (seenIn.get(x) || 0) + 1);
  }
  // shared by two parts: keep one copy, in the page
  for (const [x, n] of seenIn) if (n > 1) { closure(x).forEach((y) => main.add(y)); changed = true; }
}
if (new Set([...parts.values()].map((p) => p.name)).size !== parts.size) throw new Error('two parts have the same name');
const safe = (js) => js.replace(/<\/script/gi, '<\\/script').replace(/<!--/g, '<\\!--');
const codeOf = (ids) => [...ids].map((id) => modules.get(id).code).join('\n');
const partFile = (name) => `campaign-${name}.js`;
const partSource = (p) => `window.__anbPart(${JSON.stringify(p.name)}, function (__def, __get) {\n'use strict';\n${codeOf(p.ids)}\n});\n`;

const runtime = `
var __mods = {}, __cache = {}, __arrived = {};
var __parts = ${JSON.stringify(Object.fromEntries([...parts].map(([id, p]) => [id, p.name])))};
function __def(id, fn) { __mods[id] = fn; }
function __get(o, k, g) { Object.defineProperty(o, k, { enumerable: true, get: g }); }
function __req(id) {
  if (__cache[id]) return __cache[id];
  if (!__mods[id]) throw new Error('missing module ' + id);
  var ex = __cache[id] = {};
  __mods[id](ex, __req, __load);
  return ex;
}
window.__anbPart = function (name, fill) { fill(__def, __get); __arrived[name] = true; };
function __load(id) {
  var name = __parts[id];
  return Promise.resolve(name && !__arrived[name] ? __fetchPart(name) : null).then(function () {
    if (name && !__arrived[name]) throw new Error('part ' + name + ' did not load');
    return __req(id);
  });
}
${SINGLE ? `function __fetchPart(name) {
  var el = document.getElementById('part-' + name);
  var pack = __req('js/offline/pack.js');
  return new Promise(function (r) { setTimeout(r, 30); }).then(function () {
    return pack.inflate(pack.fromBase64(el.textContent));
  }).then(function (bytes) {
    var s = document.createElement('script');
    s.textContent = new TextDecoder().decode(bytes);
    document.head.appendChild(s);
    s.remove();
    el.remove();
  });
}` : `function __fetchPart(name) {
  return new Promise(function (resolve, reject) {
    var s = document.createElement('script');
    s.src = 'campaign-' + name + '.js';
    s.onload = function () { s.remove(); resolve(); };
    s.onerror = function () { s.remove(); reject(new Error('campaign-' + name + '.js')); };
    document.head.appendChild(s);
  });
}`}`;

const START = {
  artifact: `function getPortraits(n) {
  return fetch('portraits.json').then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .catch(function (e) { if (n > 2) throw e; return new Promise(function (r) { setTimeout(r, 600 * n); }).then(function () { return getPortraits(n + 1); }); });
}
getPortraits(1).then(usePortraits).catch(function () {}).then(start);`,
  folder: 'usePortraits(window.__PORTRAITS || {}); start();',
  single: `var pics = JSON.parse(document.getElementById('pictures').textContent);
document.getElementById('pictures').remove();
(function put(o) { for (var k in o) { if (typeof o[k] === 'string') { if (pics[o[k]]) o[k] = pics[o[k]]; } else if (o[k] && typeof o[k] === 'object') put(o[k]); } })(art);
start();`,
}[KIND];
const bundle = safe(`(function () {\n'use strict';\nwindow.__BUILD = ${JSON.stringify(KIND)};\n${runtime}\n${codeOf(main)}\n` +
`var art = __req('js/data/art.js').ART;
function start() { __req('js/app.js').boot(); }
function usePortraits(map) { for (var k in map) if (art.portraits[k]) art.portraits[k].src = map[k]; }
${START}
})();`);

// ---- assets -------------------------------------------------------------------
// Empty the folder only when it holds an earlier build. Anything else (a desktop, a home folder) is left alone.
if (!SINGLE && fs.existsSync(OUT) && fs.readdirSync(OUT).length) {
  const has = (f) => fs.existsSync(path.join(OUT, f));
  if (!(has('index.html') && has('assets/ev') && (has('portraits.js') || has('portraits.json')))) { console.error(`${OUT} is not empty and is not an earlier build. Choose a new folder.`); process.exit(1); }
  fs.rmSync(OUT, { recursive: true, force: true });
}
fs.mkdirSync(OUT, { recursive: true });
const copyDir = (d) => { fs.cpSync(path.join(ROOT, d), path.join(OUT, d), { recursive: true }); };
if (!SINGLE) {
  for (const d of ['assets/art', 'assets/ev', 'assets/flags']) copyDir(d);
  for (const p of parts.values()) fs.writeFileSync(path.join(OUT, partFile(p.name)), partSource(p));
}

const portraitDir = path.join(ROOT, 'assets/portraits');
const pack = {};
for (const f of fs.readdirSync(portraitDir).sort()) {
  if (!f.endsWith('.webp')) continue;
  pack[f.replace(/\.webp$/, '')] = 'data:image/webp;base64,' + fs.readFileSync(path.join(portraitDir, f)).toString('base64');
}
if (ARTIFACT) fs.writeFileSync(path.join(OUT, 'portraits.json'), JSON.stringify(pack));
else if (!SINGLE) fs.writeFileSync(path.join(OUT, 'portraits.js'), 'window.__PORTRAITS = ' + JSON.stringify(pack) + ';\n');

// ---- page ---------------------------------------------------------------------
const css = fs.readFileSync(path.join(ROOT, 'css/main.css'), 'utf8');
const { GAME } = await import(path.join(ROOT, 'js/data/credits.js'));
const title = `${GAME.title}：${GAME.subtitle}`;
const body = `<div id="backdrop" aria-hidden="true"></div>
<div id="app"><div class="title-screen"><div class="logo"><div class="over">正在展开卷轴……</div></div></div></div>
<noscript><p style="padding:2em;color:#eee">这个游戏需要启用 JavaScript。</p></noscript>`;
const dataUrl = (f) => `data:image/${path.extname(f).slice(1).replace('jpg', 'jpeg')};base64,${fs.readFileSync(f).toString('base64')}`;
const style = `<style>\n:root { color-scheme: dark; }\n${css}\n</style>`;
let html;
if (ARTIFACT) {
  html = `<title>${title}</title>\n${style}\n${body}\n<script>\n${bundle}\n</script>\n`;
} else {
  let scripts;
  if (SINGLE) {
    const { ART } = await import(path.join(ROOT, 'js/data/art.js'));
    const pics = {};
    (function dig(o) { for (const v of Object.values(o)) { if (typeof v === 'string') { if (v.startsWith('assets/')) pics[v] = dataUrl(path.join(ROOT, v)); } else if (v && typeof v === 'object') dig(v); } })(ART);
    const packed = [...parts.values()].map((p) => `<script type="text/plain" id="part-${p.name}">${zlib.deflateRawSync(partSource(p), { level: 9 }).toString('base64')}</script>`);
    scripts = `<script type="application/json" id="pictures">${JSON.stringify(pics)}</script>\n${packed.join('\n')}`;
  } else scripts = '<script src="portraits.js"></script>';
  const icon = path.join(ROOT, 'assets/ui/icon-192.png');
  html = `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#0c1418">
<title>${title}</title>
<link rel="icon" href="${dataUrl(icon)}">
${style}
</head>
<body>
${body}
${scripts}
<script>
${bundle}
</script>
</body>
</html>
`;
}
const PAGE = SINGLE ? SINGLE_NAME : 'index.html';
fs.writeFileSync(path.join(OUT, PAGE), html);

// ---- report -------------------------------------------------------------------
const bytes = (f) => fs.statSync(path.join(OUT, f)).size;
const size = (f) => (bytes(f) / 1e6).toFixed(2) + ' MB';
if (SINGLE) console.log(`modules ${modules.size}; ${path.join(OUT, PAGE)} ${size(PAGE)}, ${parts.size} campaigns packed inside`);
else {
  const count = (d) => fs.readdirSync(path.join(OUT, d)).length;
  const files = [...parts.values()].map((p) => partFile(p.name));
  const largest = files.slice().sort((a, b) => bytes(b) - bytes(a))[0];
  console.log(`modules ${modules.size}; index.html ${size('index.html')}; ${files.length} campaign files, largest ${largest} ${size(largest)}; ` +
    `portraits ${size(ARTIFACT ? 'portraits.json' : 'portraits.js')} (${Object.keys(pack).length}); art ${count('assets/art')}, ev ${count('assets/ev')}, flags ${count('assets/flags')} files`);
}
if (ARTIFACT) {
  const big = ['index.html', 'portraits.json', ...[...parts.values()].map((p) => partFile(p.name))].filter((f) => bytes(f) > (f === 'index.html' ? 4e6 : 16e6));
  if (big.length) { console.error('too large for the host: ' + big.join(', ')); process.exitCode = 1; }
}
