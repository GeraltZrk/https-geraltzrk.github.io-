// Page side of offline play: what device this is, whether a service worker can run here, and talking to it.

/** 'site' for the normal game, or the kind of build made by tools/build-standalone.mjs: 'folder', 'single', 'artifact'. */
export const buildKind = () => window.__BUILD || 'site';

export function device() {
  const ua = navigator.userAgent || '';
  const ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  const android = !ios && /Android/i.test(ua);
  const inApp = /MicroMessenger|QQ\/|Weibo|DingTalk|FBAN|FBAV|Instagram|Line\//i.test(ua);
  const iosSafari = ios && !inApp && /Safari\//.test(ua) && !/CriOS|FxiOS|EdgiOS|OPiOS|OPT\/|DuckDuckGo|MQQBrowser|UCBrowser|baidu/i.test(ua);
  let standalone = navigator.standalone === true;
  try { standalone = standalone || ['standalone', 'fullscreen', 'minimal-ui'].some((m) => window.matchMedia(`(display-mode: ${m})`).matches); } catch (e) { /* keep */ }
  return { os: ios ? 'ios' : android ? 'android' : 'desktop', mac: !ios && /Macintosh/.test(ua), inApp, iosSafari, standalone };
}

/** null when offline play can be set up here, otherwise the reason why not. */
export function obstacle() {
  const kind = buildKind();
  if (kind !== 'site') return kind;
  if (location.protocol === 'file:') return 'file';
  if (!window.isSecureContext) return 'insecure';
  if (device().inApp) return 'inapp';          // some of these have service workers, but none opens an address without a network
  if (!('serviceWorker' in navigator) || !('caches' in window)) {
    const d = device();
    return d.os === 'ios' && !d.iosSafari && !d.standalone ? 'notsafari' : 'browser';
  }
  return null;
}

let registering = null;
/** Register the worker. https, or this computer itself for testing. */
export function register() {
  if (registering) return registering;
  if (obstacle()) return (registering = Promise.resolve(null));
  try {
    registering = navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).catch(() => null);
  } catch (e) { registering = Promise.resolve(null); }
  return registering;
}

let promptEvent = null;
window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); promptEvent = e; });
export const canInstall = () => !!promptEvent;
export async function install() {
  const e = promptEvent;
  promptEvent = null;
  if (!e) return false;
  e.prompt();
  const r = await e.userChoice;
  return r.outcome === 'accepted';
}

const wait = (ms) => new Promise((r) => setTimeout(r, ms));
async function worker() {
  const reg = await register();
  if (!reg) return null;
  const ready = await Promise.race([navigator.serviceWorker.ready, wait(10000)]);
  return ready ? ready.active : null;
}

/** Ask the worker something. Resolves with its answer, rejects with an Error that has a code. */
export async function ask(type, ms = 20000) {
  const w = await worker();
  const fail = (code, detail) => Object.assign(new Error(detail || code), { code });
  if (!w) throw fail('noworker');
  return new Promise((resolve, reject) => {
    const ch = new MessageChannel();
    const timer = setTimeout(() => reject(fail('silent')), ms);
    ch.port1.onmessage = (e) => { clearTimeout(timer); ch.port1.close(); if (e.data.ok) resolve(e.data.value); else reject(fail(e.data.error, e.data.detail)); };
    w.postMessage({ type }, [ch.port2]);
  });
}

export const status = () => ask('pkg-status');
export const check = () => ask('pkg-check', 30000);
export const cancel = () => ask('pkg-cancel');
export const remove = () => ask('pkg-remove', 60000);

export async function persist() {
  try { return !!(navigator.storage && navigator.storage.persist && await navigator.storage.persist()); } catch (e) { return false; }
}

/** Has the browser promised to keep what is stored here? null when it does not say. */
export async function kept() {
  try { return await navigator.storage.persisted(); } catch (e) { return null; }
}

/** Download or update the package. onProgress gets the job; resolves with the last one ('done', 'cancelled' or 'error'). */
export async function download(onProgress) {
  persist();
  let lock = null;
  const awake = async () => { try { if (document.visibilityState === 'visible') lock = await navigator.wakeLock.request('screen'); } catch (e) { /* the screen may sleep */ } };
  awake();
  let beat = null, onMessage = null, onShow = null;
  let wasHidden = document.visibilityState !== 'visible';
  try {
    return await new Promise((resolve, reject) => {
      onMessage = (e) => {
        if (!e.data || e.data.type !== 'pkg') return;
        // A locked phone cuts the connections. That is no reason to stop: go on as soon as the game is back in front.
        if (e.data.job.state === 'error' && e.data.job.error === 'network' && wasHidden) {
          if (document.visibilityState === 'visible') { wasHidden = false; go().catch(() => {}); }
          return;
        }
        onProgress(e.data.job);
        if (e.data.job.state !== 'running') resolve(e.data.job);
      };
      navigator.serviceWorker.addEventListener('message', onMessage);
      // Asking again keeps the worker alive, and restarts the job where it stopped if the system had closed the worker.
      const go = () => ask('pkg-download').then(onProgress);
      onShow = () => { if (document.visibilityState === 'visible') { go().catch(() => {}); awake(); } else wasHidden = true; };
      document.addEventListener('visibilitychange', onShow);
      beat = setInterval(() => { if (document.visibilityState === 'visible') go().catch(() => {}); }, 8000);
      go().catch(reject);
    });
  } finally {
    clearInterval(beat);
    navigator.serviceWorker.removeEventListener('message', onMessage);
    document.removeEventListener('visibilitychange', onShow);
    if (lock) lock.release().catch(() => {});
  }
}
