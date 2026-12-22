// Service worker: offline play.
//
// Two layers.
// 1. Runtime cache. Code and pages come from the network first, the saved copy is used when there is no network.
//    Pictures come from the cache first and refresh in the background.
// 2. Full package. The page asks for it. offline-manifest.json (tools/build-offline.mjs) lists every file with its
//    size and hash. Files are stored under their hash, so an update fetches only what changed, a half-finished
//    download is simply continued, and the switch to the new version is one write at the very end.
//
// A page that was opened from the package keeps getting its code from the package, and a page that was opened from
// the network gets copies of that same version when the network drops. Old and new modules are never mixed on purpose.
const SCOPE = new URL('./', self.location.href);
const PREFIX = 'anbdnd-';               // other games may live on the same origin: touch only our own caches
const RUNTIME = PREFIX + 'runtime';
const STORE = PREFIX + 'files';         // content by hash
const META = PREFIX + 'meta';
const KEEP = [RUNTIME, STORE, META];
const MANIFEST = 'offline-manifest.json';
const CORE = ['index.html', 'css/main.css', 'js/app.js', 'manifest.webmanifest'];
const PARALLEL = 6;
const TRIES = 4;
const FILE_TIMEOUT = 45000;

const TYPES = {
  html: 'text/html; charset=utf-8', css: 'text/css; charset=utf-8', js: 'text/javascript; charset=utf-8', mjs: 'text/javascript; charset=utf-8',
  json: 'application/json; charset=utf-8', webmanifest: 'application/manifest+json; charset=utf-8',
  webp: 'image/webp', png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', gif: 'image/gif', svg: 'image/svg+xml', avif: 'image/avif', ico: 'image/x-icon',
  woff2: 'font/woff2', woff: 'font/woff', ttf: 'font/ttf', otf: 'font/otf', mp3: 'audio/mpeg', ogg: 'audio/ogg',
};
const typeOf = (path) => TYPES[path.split('.').pop().toLowerCase()] || 'application/octet-stream';
const isCode = (path) => /\.(html|js|mjs|css|json|webmanifest)$/.test(path);
const urlOf = (path) => SCOPE.href + path.split('/').map(encodeURIComponent).join('/');
const fileKey = (hash) => SCOPE.href + '__pkg/' + hash;
const metaKey = (name) => SCOPE.href + '__meta/' + name;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/** Path relative to the game folder, without the query string. null when the request is not ours. */
function pathOf(url) {
  if (url.origin !== SCOPE.origin || !url.pathname.startsWith(SCOPE.pathname)) return null;
  const p = url.pathname.slice(SCOPE.pathname.length);
  try { return decodeURIComponent(p) || 'index.html'; } catch { return p; }
}

// ---- small persistent notes ---------------------------------------------------
async function readMeta(name) {
  try { const r = await (await caches.open(META)).match(metaKey(name)); return r ? await r.json() : null; } catch { return null; }
}
async function writeMeta(name, value) {
  await (await caches.open(META)).put(metaKey(name), new Response(JSON.stringify(value), { headers: { 'Content-Type': 'application/json' } }));
}

const index = (m) => { if (m && !m.map) Object.defineProperty(m, 'map', { value: new Map(m.files.map((f) => [f.p, f])) }); return m; };
const notes = {};                       // name -> promise of a manifest ("ready": the finished package, "net": what the site serves now)
const note = (name) => (notes[name] = notes[name] || readMeta(name).then(index));

// Where each open page got its code from: 'pkg' or 'net'.
let modes = null;
const loadModes = () => (modes = modes || readMeta('modes').then((m) => m || { last: 'net', by: {} }));
async function modeOf(id) { const m = await loadModes(); return m.by[id] || m.last; }
async function setMode(id, mode) {
  const m = await loadModes();
  if (m.last === mode && (!id || m.by[id] === mode)) return;
  const open = new Set((await self.clients.matchAll({ type: 'window', includeUncontrolled: true })).map((c) => c.id));
  for (const k of Object.keys(m.by)) if (!open.has(k)) delete m.by[k];
  m.last = mode;
  if (id) m.by[id] = mode;
  await writeMeta('modes', m).catch(() => {});
}

// ---- life cycle -----------------------------------------------------------------
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(RUNTIME)
    .then((c) => Promise.all(CORE.map(async (p) => { const r = await fetch(urlOf(p), { cache: 'no-cache' }); if (r.status === 200) await c.put(urlOf(p), r); })))
    .catch(() => {})
    .then(() => self.skipWaiting()));
});
// Caches of earlier versions stay until a full package is complete: until then they may be all the player has.
self.addEventListener('activate', (e) => { e.waitUntil(self.clients.claim()); });

// ---- serving ----------------------------------------------------------------------
async function fromStore(file) {
  if (!file) return null;
  return (await (await caches.open(STORE)).match(fileKey(file.h))) || null;
}
const fromPackage = async (path) => { const m = await note('ready'); return m ? fromStore(m.map.get(path)) : null; };
const fromRuntime = async (path) => (await (await caches.open(RUNTIME)).match(urlOf(path), { ignoreSearch: true })) || null;
async function fromLegacy(path) {
  for (const k of await caches.keys()) {
    if (!k.startsWith(PREFIX) || KEEP.includes(k)) continue;
    const c = await caches.open(k);
    const r = (await c.match(urlOf(path), { ignoreSearch: true })) || (path === 'index.html' ? await c.match(SCOPE.href, { ignoreSearch: true }) : null);
    if (r) return r;
  }
  return null;
}
/** Best local copy for a page that was opened from the network. */
async function localCopy(path) {
  const net = await note('net');
  return (net && await fromStore(net.map.get(path))) || (await fromRuntime(path)) || (await fromPackage(path)) || fromLegacy(path);
}
function save(e, path, res) {
  if (res.status !== 200) return res;
  const copy = res.clone();
  e.waitUntil(caches.open(RUNTIME).then((c) => c.put(urlOf(path), copy)).catch(() => {}));
  return res;
}
const timed = (promise, ms) => (ms ? Promise.race([promise, sleep(ms).then(() => { throw new Error('timeout'); })]) : promise);

/** Remember which version the site serves right now, to find matching copies if the network drops later. */
async function noteNet() {
  if (!(await note('ready'))) return;
  const m = await fetchManifest().catch(() => null);
  const old = await note('net');
  if (!m || (old && old.version === m.version)) return;
  notes.net = Promise.resolve(index(m));
  await writeMeta('net', m).catch(() => {});
}

async function handlePage(e, path) {
  const ready = await note('ready');
  if (!ready || self.navigator.onLine !== false) {
    try {
      const res = await timed(fetch(e.request), ready ? 4000 : 0);
      if (res.status < 500 || !ready) {
        await setMode(e.resultingClientId, 'net');
        e.waitUntil(noteNet());
        return save(e, path, res);
      }
    } catch { /* no network */ }
  }
  const packed = await fromPackage(path);
  if (packed) { await setMode(e.resultingClientId, 'pkg'); return packed; }
  return (await localCopy(path)) || Response.error();
}

async function handleCode(e, path) {
  const ready = await note('ready');
  if (ready && (await modeOf(e.clientId)) === 'pkg') { const r = await fromPackage(path); if (r) return r; }
  try {
    const res = await timed(fetch(e.request), ready ? 10000 : 0);
    if (res.status === 200) return save(e, path, res);
    return (await localCopy(path)) || res;
  } catch { return (await localCopy(path)) || Response.error(); }
}

async function handleAsset(e, path) {
  const ready = await note('ready');
  if (ready) {
    const m = ((await modeOf(e.clientId)) === 'net' && await note('net')) || ready;
    const r = await fromStore(m.map.get(path));
    if (r) return r;
  }
  const cached = await fromRuntime(path);
  const fresh = fetch(e.request).then((res) => save(e, path, res));
  if (cached) { e.waitUntil(fresh.catch(() => {})); return cached; }
  try { const res = await fresh; return res.status === 200 ? res : (await localCopy(path)) || res; } catch { return (await localCopy(path)) || Response.error(); }
}

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const path = pathOf(new URL(e.request.url));
  if (path === null || path === MANIFEST || path === 'sw.js') return;
  e.respondWith(e.request.mode === 'navigate' ? handlePage(e, path) : isCode(path) ? handleCode(e, path) : handleAsset(e, path));
});

// ---- the package --------------------------------------------------------------------
class PackageError extends Error { constructor(code, detail = '') { super(code + (detail ? ': ' + detail : '')); this.code = code; this.detail = detail; } }

async function fetchManifest(signal) {
  let res;
  try { res = await fetch(`${SCOPE.href}${MANIFEST}?t=${Date.now()}`, { cache: 'no-store', signal }); } catch { throw new PackageError('network'); }
  if (res.status === 404) throw new PackageError('manifest', '404');
  if (res.status !== 200) throw new PackageError('network', String(res.status));
  let m;
  try { m = await res.json(); } catch { throw new PackageError('manifest', 'json'); }
  const ok = m && m.format === 1 && m.version && Array.isArray(m.files) && m.files.length
    && m.files.every((f) => f && typeof f.p === 'string' && /^[0-9a-f]{64}$/.test(f.h) && Number.isInteger(f.s))
    && m.files.some((f) => f.p === 'index.html');
  if (!ok) throw new PackageError('manifest', 'format');
  return m;
}

async function storedHashes() {
  const keys = await (await caches.open(STORE)).keys();
  return new Set(keys.map((r) => r.url.slice(r.url.lastIndexOf('/') + 1)));
}
/** Distinct files of a manifest that are not stored yet. */
function missingFrom(manifest, have) {
  const out = new Map();
  for (const f of manifest.files) if (!have.has(f.h)) out.set(f.h, f);
  return [...out.values()];
}
const sum = (files) => files.reduce((n, f) => n + f.s, 0);

async function sha256(buf) {
  const d = new Uint8Array(await crypto.subtle.digest('SHA-256', buf));
  let s = '';
  for (const b of d) s += b.toString(16).padStart(2, '0');
  return s;
}

async function fetchFile(file, store, signal) {
  let last = new PackageError('network');
  for (let i = 0; i < TRIES; i++) {
    if (i) await sleep([400, 1500, 4000][i - 1]);
    if (signal.aborted) throw new PackageError('cancelled');
    const one = new AbortController();
    const stop = () => one.abort();
    signal.addEventListener('abort', stop);
    const timer = setTimeout(stop, FILE_TIMEOUT);
    try {
      const res = await fetch(`${urlOf(file.p)}?pkg=${file.h.slice(0, 12)}${i ? '-' + i : ''}`, { cache: 'no-store', signal: one.signal });
      if (res.status !== 200) { last = new PackageError(res.status === 404 ? 'mismatch' : 'network', `${file.p} ${res.status}`); continue; }
      const buf = await res.arrayBuffer();
      if (buf.byteLength !== file.s || (await sha256(buf)) !== file.h) { last = new PackageError('mismatch', file.p); continue; }
      try {
        await store.put(fileKey(file.h), new Response(buf, { headers: { 'Content-Type': typeOf(file.p), 'Content-Length': String(file.s) } }));
      } catch (err) { throw new PackageError('quota', String((err && err.name) || err)); }
      return;
    } catch (err) {
      if (err instanceof PackageError) throw err;
      last = signal.aborted ? new PackageError('cancelled') : new PackageError('network', file.p);
    } finally { clearTimeout(timer); signal.removeEventListener('abort', stop); }
  }
  throw last;
}

let job = null;
const publicJob = (j) => ({ state: j.state, done: j.done, count: j.count, doneBytes: j.doneBytes, totalBytes: j.totalBytes, version: j.version, error: j.error || null, detail: j.detail || '' });

async function tell(j, force) {
  const now = Date.now();
  if (!force && now - j.told < 150) return;
  j.told = now;
  const msg = { type: 'pkg', job: publicJob(j) };
  for (const c of await self.clients.matchAll({ type: 'window', includeUncontrolled: true })) c.postMessage(msg);
}

async function runJob(j) {
  const signal = j.abort.signal;
  try {
    await tell(j, true);
    const manifest = await fetchManifest(signal);
    j.version = manifest.version;
    const have = await storedHashes();
    const queue = missingFrom(manifest, have);
    j.count = queue.length;
    j.totalBytes = sum(queue);
    await tell(j, true);
    if (self.navigator.storage && self.navigator.storage.estimate) {
      const { quota, usage } = await self.navigator.storage.estimate().catch(() => ({}));
      if (quota && quota - usage < j.totalBytes * 1.1) throw new PackageError('quota');
    }
    const store = await caches.open(STORE);
    let failure = null;
    const inner = new AbortController();
    signal.addEventListener('abort', () => inner.abort());
    const worker = async () => {
      while (queue.length && !failure && !signal.aborted) {
        const f = queue.shift();
        try {
          await fetchFile(f, store, inner.signal);
          j.done += 1;
          j.doneBytes += f.s;
          tell(j);
        } catch (err) { if (!failure) { failure = err; inner.abort(); } }
      }
    };
    await Promise.all(Array.from({ length: PARALLEL }, worker));
    if (signal.aborted) throw new PackageError('cancelled');
    if (failure) throw failure;
    // Every file must really be there before the package counts as ready.
    const left = missingFrom(manifest, await storedHashes());
    if (left.length) throw new PackageError('quota', `${left.length} missing`);
    await writeMeta('ready', manifest);
    notes.ready = Promise.resolve(index(manifest));
    await writeMeta('net', manifest);
    notes.net = notes.ready;
    await cleanUp(manifest);
    j.state = 'done';
  } catch (err) {
    j.state = err.code === 'cancelled' ? 'cancelled' : 'error';
    j.error = err.code || 'unknown';
    j.detail = err.detail || (err.code ? '' : String(err.message || err));
  }
  await tell(j, true);
  if (job === j) job = null;
  return publicJob(j);
}

/** Runs only after a package is complete: drop files the new version does not use, and all older caches. */
async function cleanUp(manifest) {
  try {
    const keep = new Set(manifest.files.map((f) => f.h));
    const store = await caches.open(STORE);
    for (const r of await store.keys()) if (!keep.has(r.url.slice(r.url.lastIndexOf('/') + 1))) await store.delete(r);
    for (const k of await caches.keys()) if (k.startsWith(PREFIX) && k !== STORE && k !== META) await caches.delete(k);
  } catch { /* leftovers do no harm */ }
}

async function status() {
  const ready = await note('ready');
  const have = await storedHashes();
  const missing = ready ? missingFrom(ready, have).length : 0;
  return {
    ready: !!ready && missing === 0,
    broken: !!ready && missing > 0,
    version: ready ? ready.version : null, date: ready ? ready.date || '' : '',
    total: ready ? ready.total : 0, count: ready ? ready.files.length : 0,
    partial: !ready && have.size > 0,
    job: job ? publicJob(job) : null,
  };
}

async function check() {
  const m = await fetchManifest();
  const need = missingFrom(m, await storedHashes());
  return { version: m.version, date: m.date || '', total: m.total, count: m.files.length, needFiles: need.length, needBytes: sum(need) };
}

self.addEventListener('message', (e) => {
  const { type } = e.data || {};
  const port = e.ports && e.ports[0];
  const reply = (p) => e.waitUntil(p.then((v) => ({ ok: true, value: v }), (err) => ({ ok: false, error: err.code || 'unknown', detail: err.detail || String(err.message || err) })).then((r) => { if (port) port.postMessage(r); }));
  if (type === 'pkg-status') reply(status());
  else if (type === 'pkg-check') reply(check());
  // Sent again every few seconds while the panel waits: keeps this worker alive, and restarts the job if it was killed.
  else if (type === 'pkg-download') {
    if (!job) { job = { state: 'running', done: 0, count: 0, doneBytes: 0, totalBytes: 0, version: null, told: 0, abort: new AbortController() }; job.promise = runJob(job); }
    if (port) port.postMessage({ ok: true, value: publicJob(job) });
    e.waitUntil(job.promise);
  } else if (type === 'pkg-cancel') { if (job) job.abort.abort(); reply(Promise.resolve(true)); }
  else if (type === 'pkg-remove') {
    reply((async () => {
      if (job) { job.abort.abort(); await job.promise; }
      const c = await caches.open(META);
      await c.delete(metaKey('ready')); await c.delete(metaKey('net'));
      delete notes.ready; delete notes.net;
      await caches.delete(STORE);
      return true;
    })());
  }
});
