// Offline test in a real browser (Playwright, Chromium). Prints one line per check, exit code 1 if any fails.
//
//   node tools/test-offline.mjs [--shots <dir>] [--steps 30] [--only package,saves,single,artifact]
//
// Works on a temporary copy of the game, served under a subpath like GitHub Pages does.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import http from 'node:http';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { writeManifest } from './build-offline.mjs';

const { chromium, devices } = createRequire(import.meta.url)('playwright');
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const arg = (name, def) => { const i = process.argv.indexOf(name); return i > 0 ? process.argv[i + 1] : def; };
const SHOTS = arg('--shots', null);
const STEPS = parseInt(arg('--steps', '30'), 10);
const ONLY = arg('--only', 'package,saves,single,artifact').split(',');
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'anb-offline-'));
const BASE = '/some-repo/dnd/';
if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });

let failed = 0;
function check(name, ok, detail = '') { if (!ok) failed++; console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}${detail ? ` (${detail})` : ''}`); return ok; }
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// ---- a plain static server that can be stopped and slowed, and that writes down what was asked for ----
const TYPES = { html: 'text/html; charset=utf-8', js: 'text/javascript', css: 'text/css', json: 'application/json', webmanifest: 'application/manifest+json', webp: 'image/webp', png: 'image/png' };
class Site {
  constructor(dir, base = '/') { this.dir = dir; this.base = base; this.port = 0; this.log = []; this.break = null; this.delay = 0; this.wrap = null; this.cache = 'max-age=600'; this.sockets = new Set(); }
  async start() {
    this.server = http.createServer(async (req, res) => {
      const url = new URL(req.url, 'http://x');
      let p = decodeURIComponent(url.pathname);
      this.log.push(p + url.search);
      if (this.delay) await sleep(this.delay);
      if (this.break && this.break(p)) { res.destroy(); return; }
      if (!p.startsWith(this.base)) { res.writeHead(404).end(); return; }
      p = p.slice(this.base.length) || 'index.html';
      const f = path.join(this.dir, p);
      if (!f.startsWith(this.dir) || !fs.existsSync(f) || !fs.statSync(f).isFile()) { res.writeHead(404).end('not found'); return; }
      let body = fs.readFileSync(f);
      if (p === 'index.html' && this.wrap) body = this.wrap(body.toString());
      res.writeHead(200, { 'Content-Type': TYPES[path.extname(f).slice(1)] || 'application/octet-stream', 'Cache-Control': this.cache }).end(body);
    });
    this.server.on('connection', (s) => { this.sockets.add(s); s.on('close', () => this.sockets.delete(s)); });
    await new Promise((r) => this.server.listen(this.port, '127.0.0.1', r));
    this.port = this.server.address().port;
    return `http://127.0.0.1:${this.port}${this.base}`;
  }
  async stop() { const done = new Promise((r) => this.server.close(r)); for (const s of this.sockets) s.destroy(); await done; }
}

// ---- driving the game ----
function watch(page) {
  const w = { problems: [], reset() { w.problems.length = 0; } };
  page.on('requestfailed', (r) => w.problems.push(`failed ${r.url().slice(0, 120)}`));
  page.on('response', (r) => { if (r.status() >= 400) w.problems.push(`${r.status()} ${r.url().slice(0, 120)}`); });
  page.on('pageerror', (e) => w.problems.push('error ' + e.message));
  page.on('console', (m) => { if (m.type() === 'error') w.problems.push('console ' + m.text().slice(0, 160)); });
  return w;
}
const wide = [];                        // screens that are broader than the phone
const shot = async (page, name) => {
  const over = await page.evaluate(() => { const b = document.querySelector('.modal-body'); return document.documentElement.scrollWidth > innerWidth + 1 || !!(b && b.scrollWidth > b.clientWidth + 1); });
  if (over) wide.push(name);
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, name + '.png') });
};

/** Load every picture the page shows right now. Returns [number, addresses of broken ones]. */
const pictures = (page, seen) => page.evaluate(async (known) => {
  const urls = new Set();
  for (const el of document.querySelectorAll('*')) {
    const m = /url\("(.+?)"\)/.exec(getComputedStyle(el).backgroundImage);
    if (m) urls.add(m[1]);
    if (el.tagName === 'IMG') urls.add(el.src);
  }
  const fresh = [...urls].filter((u) => !known.includes(u.slice(-120)));
  const bad = [];
  await Promise.all(fresh.map((u) => new Promise((r) => { const i = new Image(); i.onload = () => { if (!i.naturalWidth) bad.push(u); r(); }; i.onerror = () => { bad.push(u); r(); }; i.src = u; })));
  return { ok: fresh.map((u) => u.slice(-120)), bad: bad.map((u) => u.slice(0, 120)) };
}, [...seen]);

async function startCampaign(page, n) {
  await page.evaluate(() => window.__app.toTitle());
  await page.locator('.title-menu .btn', { hasText: '开始新游戏' }).click();
  await page.locator('.cards .card').nth(n).click();
  await page.waitForSelector('.steps span.on:has-text("出身")', { timeout: 30000 });
  for (let i = 0; i < 6; i++) {
    if (await page.locator('.steps span.on:has-text("出发")').count()) break;
    if (await page.locator('.cards .card').count()) await page.locator('.cards .card').first().click();
    else throw new Error('no ready-made character for the first origin');
    await sleep(60);
  }
  await page.locator('.sticky-foot .btn', { hasText: '开始冒险' }).click();
  await page.waitForSelector('.event, .combat');
}

async function play(page, steps) {
  const seen = new Set(); const bad = [];
  let done = 0, stuck = 0;
  const scenes = new Set();
  while (done < steps && stuck < 40) {
    const p = await pictures(page, seen);
    p.ok.forEach((u) => seen.add(u)); bad.push(...p.bad);
    scenes.add(await page.evaluate(() => window.__app.state.scene));
    const acted = await page.evaluate((k) => {
      const click = (el) => { if (!el) return false; el.click(); return true; };
      const q = (s, t) => [...document.querySelectorAll(s)].find((e) => !e.disabled && (!t || e.textContent.includes(t)));
      if (document.querySelector('.modal-box')) {
        const up = q('.modal-box .btn.primary', '确认升级');
        if (up) { const sub = q('.modal-box .pick-list .pick:not(.sel)'); if (sub && !document.querySelector('.modal-box .pick.sel')) sub.click(); for (let i = 0; i < 2; i++) { const plus = q('.modal-box .abil .pm button', '+'); if (plus) plus.click(); } const again = q('.modal-box .btn.primary', '确认升级'); if (again) return click(again); }
        return click(q('.modal-head .icon-btn'));
      }
      if (document.querySelector('.ending-head')) return 'end';
      if (document.querySelector('.combat')) {
        if (q('.beat-wrap .btn')) return click([...document.querySelectorAll('.beat-wrap .btn')].pop());   // a story card in the middle of the fight
        if (q('.combat .continue-row .btn')) return click(q('.combat .continue-row .btn'));
        const atk = q('.actions .btn', '攻击');
        if (atk) { atk.click(); const t = q('.unit.target'); if (t) t.click(); return true; }
        return click(q('.actions .btn', '结束回合'));
      }
      if (q('.continue-row .btn')) return click(q('.continue-row .btn'));
      const opts = [...document.querySelectorAll('.options .opt:not(.shop)')].filter((e) => !e.disabled);
      if (opts.length) return click(opts[k % opts.length]);
      return click(q('.options .btn'));                              // defeat screen: go back before the fight
    }, done);
    if (acted === 'end') break;
    if (acted) { done++; stuck = 0; } else stuck++;
    await sleep(25);
  }
  return { done, pics: seen.size, bad, scenes: scenes.size };
}

async function playThree(page, w, label, picks = [0, 5, 11]) {
  for (const n of picks) {
    w.reset();
    try {
      await startCampaign(page, n);
      const title = await page.evaluate(() => window.__app.scenario.title);
      const r = await play(page, STEPS);
      if (n === picks[0]) await shot(page, `${label.replace(/\W+/g, '-')}-playing`);
      check(`${label}: 《${title}》 ${r.done} steps`, r.done >= STEPS && r.scenes > 2 && !r.bad.length && r.pics > 1 && !w.problems.length, `${r.scenes} scenes, ${r.pics} pictures${[...r.bad, ...w.problems].length ? '; ' + [...r.bad, ...w.problems].slice(0, 3).join('; ') : ''}`);
    } catch (e) { check(`${label}: campaign ${n}`, false, e.message.split('\n')[0]); }
  }
}

const openPanel = async (page) => { await page.locator('.title-menu .btn', { hasText: '离线游玩' }).click(); await page.waitForSelector('.modal-box'); };
const closePanel = (page) => page.locator('.modal-head .icon-btn').last().click();
const iphone = { ...devices['iPhone 13'], viewport: { width: 360, height: 700 }, defaultBrowserType: undefined };   // a narrow phone
delete iphone.defaultBrowserType;
/** Pretend to be opened from the home-screen icon. */
const asIcon = (ctx) => ctx.addInitScript(() => { Object.defineProperty(navigator, 'standalone', { value: true }); });

const browser = await chromium.launch();

// ---- 1. the package --------------------------------------------------------------------------------
const siteDir = path.join(TMP, 'site');
for (const f of ['index.html', 'manifest.webmanifest', 'sw.js', 'css', 'js', 'assets']) fs.cpSync(path.join(ROOT, f), path.join(siteDir, f), { recursive: true });

if (ONLY.includes('package')) {
  const { m } = await writeManifest(siteDir);
  const site = new Site(siteDir, BASE);
  const url = await site.start();
  {
    const ctx = await browser.newContext(iphone);
    const page = await ctx.newPage();
    await page.goto(url);
    await openPanel(page);
    const text = await page.locator('.modal-body').innerText();
    check('iPhone in Safari: told to install first', /先把游戏装到主屏幕/.test(text) && /添加到主屏幕/.test(text));
    check('iPhone in Safari: Android steps folded', await page.locator('details.fold:not([open]) summary', { hasText: '安卓' }).count() === 1);
    await sleep(600);
    await shot(page, 'panel-iphone-safari');
    await ctx.close();
  }
  {
    const ctx = await browser.newContext({ ...devices['Pixel 7'], defaultBrowserType: undefined });
    const page = await ctx.newPage();
    await page.goto(url);
    await openPanel(page);
    await page.waitForSelector('text=下载离线包');
    check('Android: Android steps shown, iPhone steps folded', /安卓手机的步骤/.test(await page.locator('.modal-body').innerText()) && await page.locator('details.fold:not([open]) summary', { hasText: 'iPhone' }).count() === 1);
    await shot(page, 'panel-android');
    await ctx.close();
  }

  const ctx = await browser.newContext(iphone);
  await asIcon(ctx);
  const page = await ctx.newPage();
  const w = watch(page);
  site.cache = 'no-store';                 // the browser's own cache must not help from here on
  // Something an earlier version left behind, and a cache of another game on the same address.
  await page.goto(url);
  await page.evaluate(async () => { await (await caches.open('anbdnd-v2')).put('./index.html', new Response('old')); await (await caches.open('othergame-v1')).put('./x', new Response('x')); });
  await openPanel(page);
  await page.waitForSelector('text=这台设备还不能断网玩');
  await page.waitForFunction(() => /一共 .* MB/.test(document.querySelector('.modal-body').innerText));
  check('panel shows the size', true, (await page.locator('.offline-card').first().innerText()).replace(/\s+/g, ' ').match(/一共[^。]*/)[0]);
  await sleep(300);
  await shot(page, 'panel-icon-start');

  // the page was seen online once, but nothing was downloaded: a start without a network must say so
  await sleep(300);
  await site.stop();
  await page.reload();
  await page.waitForSelector('text=现在没有网', { timeout: 15000 }).catch(() => {});
  check('no package, no network: the page says what to do', /没有网|网络中断/.test(await page.locator('body').innerText()), (await page.locator('body').innerText()).split('\n')[0]);
  await shot(page, 'start-without-package');
  await site.start();
  await page.reload();
  await openPanel(page);
  await page.waitForFunction(() => /一共 .* MB/.test(document.querySelector('.modal-body').innerText));

  // the game is closed and the worker killed in the middle of the download
  const cdp = await ctx.newCDPSession(page);
  const kill = async () => { await cdp.send('ServiceWorker.enable'); await cdp.send('ServiceWorker.stopAllWorkers'); };
  site.delay = 40;
  await page.locator('.btn', { hasText: '下载离线包' }).click();
  await page.waitForFunction(() => parseInt((document.querySelector('.progress-text') || {}).textContent, 10) >= 5, null, { timeout: 60000 });
  await page.goto('about:blank');
  await kill();
  await sleep(300);
  site.delay = 0;
  await page.goto(url);
  await page.waitForSelector('.title-menu .chip:has-text("没下完")', { timeout: 15000 });
  await openPanel(page);
  await page.waitForSelector('.btn:has-text("接着下载")');
  await page.waitForSelector('.offline-card:has-text("还要下载")', { timeout: 15000 });
  check('closed in the middle of the download: the panel offers to go on', true, (await page.locator('.offline-card').first().innerText()).match(/还要下载[^。]*/)[0]);

  // too little storage
  await cdp.send('Storage.overrideQuotaForOrigin', { origin: new URL(url).origin, quotaSize: 9e6 });
  await page.locator('.btn', { hasText: '接着下载' }).click();
  await page.waitForSelector('text=空间不够', { timeout: 60000 });
  check('low storage: readable error', true);
  await shot(page, 'panel-low-storage');
  await cdp.send('Storage.overrideQuotaForOrigin', { origin: new URL(url).origin });

  // the network drops half way
  site.delay = 5;
  let served = 0;
  site.break = (p) => /\.(js|webp|css|png)$/.test(p) && ++served > 400;
  await page.locator('.modal-body .btn.primary', { hasText: '重试' }).click();
  await page.waitForFunction(() => /\d+%/.test((document.querySelector('.progress-text') || {}).textContent || ''));
  await shot(page, 'panel-progress');
  await page.waitForSelector('text=下载中断了', { timeout: 60000 });
  check('lost connection: readable error and retry', await page.locator('.btn', { hasText: '重试' }).count() === 1);
  await shot(page, 'panel-error');
  const stateNow = () => page.evaluate(async () => {
    const reg = await navigator.serviceWorker.ready;
    return new Promise((r) => { const c = new MessageChannel(); c.port1.onmessage = (e) => r(e.data.value); reg.active.postMessage({ type: 'pkg-status' }, [c.port2]); });
  });
  check('half a package does not count as ready', !(await stateNow()).ready);
  check('old cache kept until the package is complete', await page.evaluate(() => caches.has('anbdnd-v2')));
  // the phone is locked while the network is still away: no error, and it goes on by itself afterwards
  const seen = (v) => page.evaluate((s) => { Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => s }); document.dispatchEvent(new Event('visibilitychange')); }, v);
  await page.locator('.btn', { hasText: '重试' }).click();
  await page.waitForSelector('.progress');
  check('the progress is in view', await page.evaluate(() => { const r = document.querySelector('.offline-bar').getBoundingClientRect(); return r.top > document.querySelector('.modal-head').getBoundingClientRect().bottom && r.bottom < innerHeight; }));
  await seen('hidden');
  for (let i = 0; i < 100 && ((await stateNow()).job || i < 3); i++) await sleep(300);
  check('connection lost while the phone is locked: no error', await page.locator('.progress').count() === 1);
  site.break = null;
  site.log = [];
  await seen('visible');
  await page.waitForSelector('text=可以断网玩了', { timeout: 120000 });
  const second = site.log.filter((l) => l.includes('?pkg=')).length;
  check('back in front: continues by itself where it stopped', second > 0 && second < m.files.length - 400, `${second} of ${m.files.length} files fetched`);
  const st = await stateNow();
  check('package complete', st.ready && st.version === m.version && st.count === m.files.length, `${st.count} files, ${(st.total / 1e6).toFixed(1)} MB, version ${st.version}`);
  check('old cache removed, other game untouched', await page.evaluate(async () => !(await caches.has('anbdnd-v2')) && await caches.has('othergame-v1')));
  await sleep(300);
  await shot(page, 'panel-ready');

  await site.stop();
  w.reset();
  await page.reload();
  await page.waitForSelector('.title-menu');
  await page.waitForSelector('.title-menu .chip', { timeout: 10000 });
  check('server stopped: the game opens', !w.problems.length, w.problems.slice(0, 3).join('; '));
  await shot(page, 'title-offline');
  const q = await page.evaluate(async () => { const r = await fetch('./js/data/items.js?v=123'); const mod = await import(new URL('./js/data/codex.js?v=9', location.href).href); return r.ok && !!mod.CODEX; });
  check('query strings on module addresses work offline', q);
  await playThree(page, w, 'offline');
  await page.evaluate(() => window.__app.toTitle());
  await openPanel(page);
  await page.waitForSelector('text=查不了有没有新版本');
  check('panel without network: ready, says it cannot check for updates', true);
  await closePanel(page);

  // the site is there but useless: error pages, then no answer at all
  await site.start();
  for (const [name, how] of [['error pages', () => { site.base = '/moved/'; }], ['no answer', () => { site.base = BASE; site.delay = 60000; }]]) {
    how();
    const t = Date.now();
    await page.reload();
    await page.waitForSelector('.title-menu', { timeout: 20000 }).catch(() => {});
    const ms = Date.now() - t;
    check(`package ready, site gives ${name}: the game opens at once`, await page.locator('.title-menu').count() === 1 && ms < 3000, `${ms} ms`);
  }
  site.delay = 0;

  // one file is gone from the package
  const lose = (p) => page.evaluate(async (h) => (await caches.open('anbdnd-files')).delete(new URL('./__pkg/' + h, location.href).href), p);
  const hashOf = (p, list) => list.files.find((f) => f.p === p).h;
  const lost = 'js/core/rules.js';
  check('a file is taken out for the test', await lose(hashOf(lost, m)));
  await site.stop();
  await page.reload();
  await page.waitForSelector('#boot-why', { timeout: 15000 }).catch(async () => { await shot(page, 'debug'); console.log(await page.locator('body').innerText()); });
  check('package lost a file, no network: readable message', await page.locator('.btn', { hasText: '重新载入' }).count() === 1);
  await shot(page, 'start-damaged-package');
  await site.start();
  await page.locator('.btn', { hasText: '重新载入' }).click();
  await page.waitForSelector('.title-menu', { timeout: 15000 });
  check('package lost a file: put back at the next start with a network', (await stateNow()).ready);
  const rules = fs.readFileSync(path.join(siteDir, lost));
  fs.appendFileSync(path.join(siteDir, lost), '\n// newer\n');
  await lose(hashOf(lost, m));
  await page.reload();
  await sleep(1500);
  site.log = [];
  await page.reload();
  await page.waitForSelector('.title-menu', { timeout: 15000 });
  check('package lost a file and the site is newer: the game comes from the network', site.log.some((l) => l.endsWith('js/app.js')) && !(await stateNow()).ready);
  fs.writeFileSync(path.join(siteDir, lost), rules);
  await openPanel(page);
  await page.waitForSelector('text=离线包缺了文件');
  await page.locator('.btn', { hasText: '接着下载' }).click();
  await page.waitForSelector('text=可以断网玩了', { timeout: 30000 });
  check('package lost a file: the panel repairs it', (await stateNow()).ready);
  await site.stop();

  // update: one file changes
  const changed = 'js/data/scenarios/s1444/meta.js';
  fs.appendFileSync(path.join(siteDir, changed), '\n// changed by the test\n');
  const up = await writeManifest(siteDir);
  site.log = [];
  await site.start();
  await page.reload();
  await page.waitForSelector('.title-menu .chip:has-text("有更新")', { timeout: 15000 });
  await openPanel(page);
  await page.waitForSelector('text=另外有新版本');
  await sleep(200);
  await shot(page, 'panel-update');
  site.log = [];
  await page.locator('.btn', { hasText: '更新离线包' }).click();
  await page.waitForSelector('text=重新打开游戏', { timeout: 30000 });
  const got = site.log.filter((l) => l.includes('?pkg='));
  check('update: only the changed file is fetched', got.length === 1 && got[0].startsWith(BASE + changed), got.join(', ').slice(0, 200));
  const st2 = await stateNow();
  check('update: new version ready', st2.ready && st2.version === up.m.version);
  await site.stop();
  w.reset();
  await Promise.all([page.waitForEvent('load'), closePanel(page)]);
  check('update: closing the panel starts the new version', true);
  await page.waitForSelector('.title-menu');
  const text = await page.evaluate(async (p) => (await fetch(p)).text(), './' + changed);
  check('update: offline game uses the new file', text.includes('changed by the test') && !w.problems.length, w.problems.slice(0, 2).join('; '));

  // a page opened online whose network drops in the middle of the session
  await site.start();
  await page.reload();
  await page.waitForSelector('.title-menu');
  await sleep(500);
  await site.stop();
  w.reset();
  await playThree(page, w, 'network lost while playing', [3]);
  await ctx.close();
}

// ---- 2. saves ------------------------------------------------------------------------------------------
if (ONLY.includes('saves')) {
  const site = new Site(siteDir, BASE);
  const url = await site.start();
  const a = await (await browser.newContext(iphone)).newPage();
  const b = await (await browser.newContext({ viewport: { width: 1280, height: 850 }, acceptDownloads: true })).newPage();
  for (const p of [a, b]) { await p.goto(url); await p.waitForSelector('.title-menu'); }
  const make = async (page, n, name, slots) => { await startCampaign(page, n); await play(page, 6); await page.evaluate(([nm, sl]) => { window.__app.state.pc.name = nm; for (const s of sl) window.__app.save(s); window.__app.autosave(); window.__app.toTitle(); }, [name, slots]); };
  await make(a, 0, '甲方', ['1', '3']);
  await make(b, 4, '乙方', ['1']);
  const dump = (p) => p.evaluate(() => Object.fromEntries(Object.keys(localStorage).filter((k) => /save\.|index/.test(k)).sort().map((k) => [k, localStorage[k]])));
  const openTransfer = async (p) => { await openPanel(p); await p.locator('.btn', { hasText: '存档搬家' }).click(); await p.waitForSelector('text=带进来'); };
  await openTransfer(a);
  await a.waitForSelector('textarea.code[readonly]');
  await sleep(300);
  await shot(a, 'transfer-iphone');
  const code = await a.locator('textarea.code[readonly]').inputValue();
  check('export: one code with all saves', code.startsWith('ANBALL1:'), `${(code.length / 1000).toFixed(0)} KB`);
  await openTransfer(b);
  const [dl] = await Promise.all([b.waitForEvent('download'), b.locator('.btn', { hasText: '存成文件' }).click()]);
  const mine = path.join(TMP, 'b.txt');
  await dl.saveAs(mine);
  check('export: file', fs.readFileSync(mine, 'utf8').startsWith('ANBALL1:'), dl.suggestedFilename());

  const before = await dump(b);
  const paste = async (t) => { await b.locator('textarea.code:not([readonly])').fill(t); await b.locator('.btn', { hasText: '读取粘贴的存档码' }).click(); await sleep(250); };
  let quietFail = '';
  for (const [name, t] of Object.entries({ cut: code.slice(0, -400), altered: code.slice(0, 200) + (code[200] === 'A' ? 'B' : 'A') + code.slice(201), noise: 'hello', head: 'ANBALL1:z:00', json: '{"app":"anbdnd","format":1,"saves":[{"slot":"1","state":{"scenario":"s1022"}}]}', empty: '' })) {
    await paste(t);
    if (name === 'json') { if (!/不能用/.test(await b.locator('.modal-body').last().innerText())) quietFail += name + ' '; await b.locator('.btn', { hasText: '导入' }).first().click(); await b.waitForSelector('text=带进来'); await sleep(200); } else if (!(await b.locator('.notice-bad[role=alert]:not(.hidden)').count())) quietFail += name + ' ';
  }
  check('import: broken codes are refused with a message', !quietFail, quietFail);
  check('import: broken codes change nothing', JSON.stringify(await dump(b)) === JSON.stringify(before));
  await shot(b, 'transfer-desktop-error');

  const file = path.join(TMP, 'a.txt');
  fs.writeFileSync(file, code);
  await b.locator('input[type=file]').setInputFiles(file);
  await b.waitForSelector('text=看一下各自放到哪里');
  await shot(b, 'transfer-preview');
  await b.locator('.modal-box').last().locator('.btn.primary', { hasText: '导入' }).click();
  await b.waitForSelector('text=撤销上一次导入');
  const after = await dump(b);
  const names = (d) => Object.keys(d).filter((k) => k.includes('save.')).map((k) => k.split('.').pop() + JSON.parse(d[k]).pc.name).join(' ');
  check('import: default places never overwrite', Object.keys(before).filter((k) => k.includes('save.')).every((k) => after[k] === before[k]) && (names(after).match(/甲方/g) || []).length >= 2, names(after));
  await b.locator('.btn', { hasText: '撤销上一次导入' }).click();
  await b.locator('.confirm .btn.primary').click();
  await sleep(200);
  check('import: undo', JSON.stringify(Object.entries(await dump(b)).filter(([k]) => k.includes('save.'))) === JSON.stringify(Object.entries(before).filter(([k]) => k.includes('save.'))));

  await paste(code);
  await b.locator('.modal-box').last().locator('select').last().selectOption('1');
  await b.locator('.modal-box').last().locator('.btn.primary', { hasText: '导入' }).click();
  check('import: overwriting asks first', await b.locator('.confirm', { hasText: '会被盖掉' }).count() === 1 && (await dump(b))['anbdnd.save.1'] === before['anbdnd.save.1']);
  await shot(b, 'transfer-confirm');
  const dupOrOk = b.locator('.confirm .btn.primary');
  await dupOrOk.click();
  await sleep(200);
  check('import: after confirming, the save is there and opens', JSON.parse((await dump(b))['anbdnd.save.1']).pc.name === '甲方' && await b.evaluate(async () => { const S = await import('./js/core/state.js'); return window.__app.resume(S.loadSlot('1')); }));
  // a save that passes the check but breaks while it is drawn
  await b.evaluate(() => window.__app.toTitle());
  const back = await b.evaluate(async () => {
    const S = await import('./js/core/state.js');
    const st = S.loadSlot('1'); st.party = null; st.log = [null]; st.pc.abil = null; st.quests = null; st.inv = null; st.flags = null;
    const ok = await window.__app.resume(st);
    return { ok, menu: document.querySelectorAll('.title-menu').length, engine: !!window.__app.engine };
  });
  check('a damaged save does not leave an empty page', !back.ok && back.menu === 1 && !back.engine, JSON.stringify(back));
  // full storage: all or nothing
  await b.evaluate(() => { window.__app.toTitle(); });
  await b.reload();
  await b.waitForSelector('.title-menu');
  const full = await dump(b);
  await b.evaluate(() => { localStorage.removeItem('anbdnd.importBackup'); let n = 400000; while (n > 50) { try { localStorage.setItem('fill' + n + Math.random(), 'x'.repeat(n)); } catch (e) { n = Math.floor(n / 2); } } });
  await openTransfer(b);
  await paste(code);
  for (const s of await b.locator('.modal-box').last().locator('select').all()) await s.selectOption('skip');
  await b.locator('.modal-box').last().locator('select').first().selectOption('6');
  await b.locator('.modal-box').last().locator('.btn.primary', { hasText: '导入' }).click();
  await b.waitForSelector('.toast-bad');
  check('import: full storage leaves every save as it was', JSON.stringify(await dump(b)) === JSON.stringify(full));
  await a.context().close(); await b.context().close();
  await site.stop();
}

// ---- 3. the single file ----------------------------------------------------------------------------------
const build = (dir, ...flags) => execFileSync(process.execPath, [path.join(ROOT, 'tools/build-standalone.mjs'), dir, ...flags], { encoding: 'utf8' });
if (ONLY.includes('single')) {
  const dir = path.join(TMP, 'single');
  build(dir, '--single');
  const file = path.join(dir, 'anbennar-dnd.html');
  for (const [label, init] of [['single file', null], ['single file, no DecompressionStream', () => { delete window.DecompressionStream; delete window.CompressionStream; }], ['single file, no storage', () => { Object.defineProperty(window, 'localStorage', { get() { throw new Error('denied'); } }); }]]) {
    const ctx = await browser.newContext({ ...iphone, offline: true });
    if (init) await ctx.addInitScript(init);
    const page = await ctx.newPage();
    const w = watch(page);
    const asked = [];
    page.on('request', (r) => { if (!/^(data|blob):/.test(r.url())) asked.push(r.url()); });
    await page.goto(pathToFileURL(file).href);
    await page.waitForSelector('.title-menu');
    if (label.endsWith('storage')) {
      check(`${label}: clear notice`, await page.locator('.title-warn').isVisible());
      await shot(page, 'single-no-storage');
      await playThree(page, w, label, [2]);
      await page.evaluate(() => { for (let i = 0; i < 6; i++) { const b = document.querySelector('.beat-wrap .btn'); if (b) b.click(); } });   // the walk may have stopped at a story card
      await page.locator('.bottom-nav button', { hasText: '系统' }).click();
      await page.locator('.modal-box .tabs button', { hasText: '存档' }).click();
      await page.locator('.btn', { hasText: '带走全部存档' }).click();
      await page.waitForSelector('textarea.code[readonly]');
      check(`${label}: running game can still be exported`, (await page.locator('textarea.code[readonly]').inputValue()).startsWith('ANBALL1:'));
    } else {
      await playThree(page, w, label, init ? [7] : [0, 5, 11]);
      await page.reload();
      await page.waitForSelector('.title-menu');
      check(`${label}: saves survive a reload`, await page.locator('.btn', { hasText: '继续上次游戏' }).count() === 1);
      if (!init) { await openPanel(page); await sleep(200); await shot(page, 'panel-single'); }
    }
    check(`${label}: asks for nothing but itself`, asked.every((u) => u.startsWith('file:') && u.includes('anbennar-dnd.html')), asked.filter((u) => !u.includes('anbennar-dnd.html')).slice(0, 2).join(', '));
    await ctx.close();
  }
  console.log(`     single file ${(fs.statSync(file).size / 1e6).toFixed(1)} MB`);
}

// ---- 4. the artifact build ---------------------------------------------------------------------------------
if (ONLY.includes('artifact')) {
  const dir = path.join(TMP, 'artifact');
  build(dir, '--artifact');
  const kb = fs.statSync(path.join(dir, 'index.html')).size;
  check('artifact: index.html below 4 MB', kb < 4e6, `${(kb / 1e6).toFixed(2)} MB`);
  const site = new Site(dir);
  site.wrap = (body) => `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"></head><body>${body}</body></html>`;
  const url = await site.start();
  const ctx = await browser.newContext(iphone);
  const page = await ctx.newPage();
  const w = watch(page);
  await page.goto(url);
  await page.waitForSelector('.title-menu');
  check('artifact: campaigns are not loaded up front', !site.log.some((l) => l.includes('campaign-')));
  await openPanel(page);
  await sleep(200);
  check('artifact: panel says it cannot be installed and shows the address', /不能离线玩/.test(await page.locator('.modal-body').innerText()) && await page.locator('.address').count() === 1);
  await shot(page, 'panel-artifact');
  await closePanel(page);
  site.delay = 900;
  site.break = (p) => p.includes('campaign-');
  await page.locator('.btn', { hasText: '开始新游戏' }).click();
  await page.locator('.cards .card').nth(1).click();
  await page.waitForSelector('text=正在载入');
  await shot(page, 'loading');
  await page.waitForSelector('text=没有载入成功');
  check('artifact: loading state, then a readable error', true);
  await shot(page, 'loading-error');
  site.break = null; site.delay = 0;
  await page.locator('.loading-box .btn', { hasText: '重试' }).click();
  await page.waitForSelector('.steps span.on:has-text("出身")');
  check('artifact: retry works', true);
  await playThree(page, w, 'artifact');
  await ctx.close();
  await site.stop();
}

check('no screen is broader than the phone', !wide.length, wide.join(', '));
await browser.close();
fs.rmSync(TMP, { recursive: true, force: true });
console.log(failed ? `${failed} checks failed` : 'all checks passed');
process.exit(failed ? 1 : 0);   // open connections would keep the process alive for half a minute
