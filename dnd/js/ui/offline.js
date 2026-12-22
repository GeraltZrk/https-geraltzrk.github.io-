// 离线游玩: can this device play without a network, download the package, and what to do next.
import { h, button, icon, modal, toast, confirmDialog, clear, bar } from './dom.js';
import * as C from '../offline/client.js';
import { openTransfer, copyText } from './transfer.js';
import { INSTALL_URL } from '../data/site.js';

const mb = (n) => (n < 1e6 ? `${Math.max(1, Math.round(n / 1000))} KB` : `${(n / 1e6).toFixed(1)} MB`);

const ERRORS = {
  network: ['下载中断了', '网络断开或者太慢。已经下好的部分都留着，重试会接着下。'],
  mismatch: ['服务器上的文件还没更新完', '游戏可能刚发布了新版本。过几分钟再点重试，已经下好的部分都留着。'],
  manifest: ['没找到离线包的文件清单', '这个网址上的游戏还没有生成离线包。发布的人需要先运行一次 tools/build-offline.mjs。'],
  quota: ['空间不够', '手机或浏览器给这个游戏的空间不够。清出一些空间再重试，已经下好的部分都留着。'],
  cancelled: ['已暂停', '已经下好的部分都留着，随时可以接着下。'],
  noworker: ['浏览器没让离线功能启动', '请关掉这个页面重新打开一次。如果开着无痕模式，先退出无痕模式。'],
  unknown: ['下载出错了', '请重试一次。还是不行的话，关掉游戏重新打开。'],
};
ERRORS.silent = ERRORS.noworker;

const WHY = {
  artifact: ['这个页面不能离线玩', '你现在打开的是 claude.ai 上的页面版。这种页面必须联网，也装不到主屏幕上。'],
  inapp: ['在这里装不了', '你是从别的 App 里面打开的网页。请把网址复制到 Safari（iPhone）或 Chrome（安卓）里打开。'],
  notsafari: ['请换成 Safari 打开', '这个浏览器不能把游戏存下来离线玩。请复制网址，到 Safari 里打开。'],
  insecure: ['这个网址不能离线玩', '离线功能只在 https 开头的网址上可用。'],
  browser: ['这个浏览器不支持离线', '可能是开着无痕模式，也可能是浏览器版本太旧。先退出无痕模式，或者更新浏览器再试。'],
};

const STEPS = {
  ios: { name: 'iPhone 和 iPad ', items: [
    ['用 Safari 打开这个页面', '微信里打开的不行。别的浏览器步骤不一样，用 Safari 最稳。'],
    ['点分享按钮', '一个方框，上面有向上的箭头。较新的系统把它收在右下角的“…”里。'],
    ['往下翻，点“添加到主屏幕”', '看到“作为网页 App 打开”就让它开着，再点“添加”。'],
    ['从主屏幕的新图标打开游戏', '这一次也要有网。图标版和 Safari 里的网页各存各的，所以要在图标版里下载。'],
    ['在图标版里点“离线游玩”，下载离线包', '等进度走完，中途不要锁屏。'],
    ['打开飞行模式试一次', '先从屏幕底部上滑，把游戏划掉，再从图标打开。能开始游戏就成了。'],
  ] },
  android: { name: '安卓手机', items: [
    ['用 Chrome 打开这个页面', '微信里打开的不行。'],
    ['在“离线游玩”里下载离线包', '等进度走完，中途不要锁屏。'],
    ['点右上角的菜单，选“添加到主屏幕”或“安装应用”', '图标版和 Chrome 里的内容是同一份，不用重新下载。'],
    ['打开飞行模式试一次', '从图标打开，能开始游戏就成了。'],
  ] },
  desktop: { name: '电脑', items: [
    ['在上面点“下载离线包”', '等进度走完。'],
    ['想要一个图标的话', 'Mac 上用 Safari 选“文件”菜单里的“添加到程序坞”，Chrome 点地址栏右边的安装按钮。装好以后从图标打开，再下载一次。'],
    ['断开网络试一次', '还是打开这个网址，能开始游戏就成了。'],
  ] },
};

function stepList(os, doneUpTo = 0) {
  return h('ol', { class: 'steps-list' }, STEPS[os].items.map(([t, d], i) => h('li', { class: i < doneUpTo ? 'done' : i === doneUpTo ? 'now' : '' },
    h('span', { class: 'no' }, i < doneUpTo ? icon('check', 15) : String(i + 1)),
    h('div', null, h('b', null, t), d && i >= doneUpTo ? h('div', { class: 'd' }, d) : null))));
}
const fold = (title, ...body) => h('details', { class: 'fold' }, h('summary', null, title), h('div', { class: 'fold-body' }, body));

function card(kind, ic, title, ...body) {
  return h('div', { class: 'offline-card ' + kind }, h('div', { class: 'ic' }, icon(ic, 26)), h('div', { class: 'grow' }, h('b', null, title), body.map((b) => (typeof b === 'string' ? h('div', { class: 'd' }, b) : b))));
}

function addressRow(url) {
  return h('div', { class: 'list' }, h('a', { class: 'address', href: url, target: '_blank', rel: 'noopener' }, url),
    button('复制网址', async () => toast((await copyText(url)) ? '网址已复制' : '没能自动复制，请长按上面的网址'), { class: 'block' }));
}

export function openOffline(app) {
  let open = true;
  let view = { state: 'checking' };       // checking | idle | running | error
  const dev = C.device();
  const m = modal({ title: '离线游玩', content: () => h('div'), onClose: () => { open = false; app.offlineBadge = null; if (view.fresh) { location.reload(); return; }   // go on with the version that is stored now
    if (app.screen === 'title') app.refresh(); } });
  let info = null;                        // what the worker says about the package on this device
  let kept = null;                        // has the browser promised to keep it
  let latest = null;                      // what the site offers now, or { error }

  const savesBlock = () => [h('div', { class: 'section-title' }, '存档'),
    h('p', { class: 'small' }, !C.obstacle() && dev.os === 'ios' && !dev.standalone ? 'Safari 里的存档不会自己跑到图标版里，要用“存档搬家”带过去。'
      : !C.obstacle() && dev.os === 'android' ? '手机和电脑的存档是分开的。换设备之前，把存档带上。' : '手机、电脑、图标版和网页版的存档是分开的。换地方玩之前，把存档带上。'),
    button('存档搬家', () => openTransfer(app), { class: 'block', icon: 'save' })];

  const guides = (first, doneUpTo, folded = false) => {
    const rest = Object.keys(STEPS).filter((k) => k !== first && k !== 'desktop');
    const mine = folded ? [fold(`${STEPS[first].name}的安装步骤`, stepList(first))] : [h('div', { class: 'section-title' }, `${STEPS[first].name}的步骤`), stepList(first, doneUpTo)];
    return [h('div', { class: 'gap' }), ...mine,
      rest.map((k) => fold(`${STEPS[k].name}怎么装`, stepList(k)))];
  };

  // ---- no service worker here -------------------------------------------------------
  const drawBlocked = (why) => {
    const kind = C.buildKind();
    if (kind === 'single' || kind === 'folder' || why === 'file') {
      m.body.append(card('good', 'check', '这一份本来就不用联网', '你打开的是存在这台设备上的文件，断网也能玩。'),
        storageNote(),
        h('p', { class: 'small' }, 'iPhone 的“文件”只能预览这种网页，游戏跑不起来。想在 iPhone 上玩，用下面能装到主屏幕的网页版。'), addressRow(INSTALL_URL));
    } else {
      const [t, d] = WHY[why] || WHY.browser;
      m.body.append(card('warn', 'info', t, d));
      m.body.append(h('div', { class: 'section-title' }, why === 'artifact' ? '能离线玩的版本' : '网址'),
        why === 'artifact' ? h('p', { class: 'small' }, '在手机上打开下面的网址，照步骤装到主屏幕，就能断网玩。这里的存档用“存档搬家”带过去。') : '',
        addressRow(why === 'artifact' ? INSTALL_URL : location.href.split('#')[0]));
    }
    m.body.append(...savesBlock());
    const os = dev.os === 'desktop' ? 'ios' : dev.os;
    if (why === 'artifact') m.body.append(...guides(os, 0).flat());
    else for (const k of ['ios', 'android']) m.body.append(fold(`${STEPS[k].name}怎么装`, stepList(k)));
  };
  const storageNote = () => (app.storageOk ? '' : h('p', { class: 'notice-bad' }, '不过这个浏览器不让本页保存进度，关掉页面存档就没了。离开前用“存档搬家”把进度带走，或者换一个浏览器打开。'));

  // ---- the package ------------------------------------------------------------------
  const start = async () => {
    view = { state: 'running', job: info && info.job };
    draw();
    try {
      const job = await C.download((j) => { if (view.state === 'running') { view.job = j; if (j.state === 'running') tick(); } });
      if (job.state === 'done') { view = { state: 'idle', fresh: true }; toast('离线包下载好了'); } else view = { state: 'error', code: job.error, detail: job.detail };
    } catch (e) { view = { state: 'error', code: e.code || 'unknown', detail: e.message }; }
    await reload(view.fresh);
  };

  let ui = null;
  const tick = () => {
    if (!ui || !ui.box.isConnected) return;
    const j = view.job;
    const pct = j && j.totalBytes ? Math.floor((j.doneBytes / j.totalBytes) * 100) : 0;
    ui.fill.style.width = pct + '%';
    ui.fill.parentNode.setAttribute('aria-valuenow', pct);
    ui.text.textContent = !j || !j.count ? '正在核对文件……' : `${pct}%　${mb(j.doneBytes)} / ${mb(j.totalBytes)}`;
  };
  const progress = () => {
    const b = bar(0, 100, 'offline-bar');
    ui = { fill: b.firstChild, text: h('div', { class: 'progress-text' }), box: h('div', { class: 'progress' }) };
    ui.box.append(b, h('div', { class: 'row between' }, ui.text, button('暂停', () => C.cancel().catch(() => {}), { class: 'small ghost' })));
    queueMicrotask(tick);
    return ui.box;
  };

  const drawPackage = (to) => {
    const update = info.ready && latest && !latest.error && latest.version !== info.version;
    const size = latest && !latest.error ? latest : null;
    const sizeText = size ? (info.ready || info.partial ? `还要下载 ${mb(size.needBytes)}。` : `一共 ${mb(size.total)}，${size.count} 个文件。`) : '';
    if (view.state === 'running') to.append(card('busy', 'save', info.ready ? '正在更新离线包' : '正在下载离线包', '开着这个页面等一会儿，不要锁屏。中断了也没关系，会接着下。'), progress());
    else if (view.state === 'error') {
      const [t, d] = ERRORS[view.code] || ERRORS.unknown;
      to.append(card(view.code === 'cancelled' ? 'busy' : 'bad', 'info', t, d, info.ready ? '原来的离线包没有动，照样能玩。' : ''),
        button(view.code === 'cancelled' ? '接着下载' : '重试', start, { class: 'primary block' }));
      if (view.code === 'unknown' && view.detail) to.append(h('p', { class: 'muted small' }, `错误信息：${view.detail}`));
    } else if (info.ready) {
      to.append(card('good', 'check', update ? '可以断网玩，另外有新版本' : '可以断网玩了',
        `全部内容都在这台设备上，${mb(info.total)}。${info.date ? `${info.date} 的版本。` : ''}`,
        update ? `新版本是 ${latest.date || latest.version} 的，要下载 ${mb(latest.needBytes)}。` : latest && !latest.error ? '已经是最新版本。' : latest ? '现在连不上网，查不了有没有新版本。' : ''));
      if (kept === false) to.append(h('p', { class: 'muted small' }, '浏览器没有保证一直留着这些内容，空间很紧的时候可能会清掉。隔一阵子用“存档搬家”存一份存档。'));
      if (update) to.append(button(`更新离线包（${mb(latest.needBytes)}）`, start, { class: 'primary block' }));
      else if (view.fresh) to.append(button('重新打开游戏', () => location.reload(), { class: 'primary block' }));
    } else {
      to.append(card('warn', 'info', info.broken ? '离线包缺了文件' : '这台设备还不能断网玩', info.broken ? '系统清掉了一部分内容，需要补下载。' : '先下载离线包，全部剧本和图片都在里面。', latest && latest.error ? '现在连不上网，等有网了再下载。' : sizeText),
        button(info.partial || info.broken ? '接着下载' : '下载离线包', start, { class: 'primary block', disabled: !!(latest && latest.error === 'network') }));
      if (latest && latest.error) to.append(latest.error === 'network' ? button('有网了，再查一次', () => reload(), { class: 'block' }) : h('p', { class: 'notice-bad' }, ERRORS[latest.error] ? ERRORS[latest.error].join('。') : ERRORS.unknown[1]));
    }
  };

  let drawn = 'checking';
  const draw = () => {
    if (!open) return;
    const y = view.state === drawn ? m.body.scrollTop : 0;      // a new state is told at the top: go there
    drawn = view.state;
    clear(m.body);
    const why = C.obstacle();
    if (why) { drawBlocked(why); return; }
    const needsIcon = dev.os === 'ios' && !dev.standalone;
    if (needsIcon) {
      // Safari and the icon keep separate storage, so the download belongs in the icon version.
      m.body.append(card('warn', 'info', '先把游戏装到主屏幕', '你现在是在浏览器里打开的。装到主屏幕以后，从图标打开，再在那里下载离线包。'), ...guides('ios', 1).flat());
      const inner = h('div', { class: 'list' });
      m.body.append(h('details', { class: 'fold', open: view.state === 'running' || view.state === 'error' || !!(info && info.ready) }, h('summary', null, '不想装，就在 Safari 里离线玩'),
        h('div', { class: 'fold-body' }, h('p', { class: 'd' }, '也能玩，不过几天不打开的话，Safari 可能会清掉下载的内容和存档。'), inner)));
      if (info) drawPackage(inner); else inner.append(h('p', { class: 'muted' }, '正在检查……'));
      m.body.append(...savesBlock());
      m.body.scrollTop = y;
      return;
    }
    if (!info) m.body.append(card('busy', 'info', '正在检查这台设备……'));
    else {
      drawPackage(m.body);
      if (view.state === 'idle') {
        if (C.canInstall() && !dev.standalone) m.body.append(button('把游戏装到主屏幕', async () => { if (await C.install()) toast('装好了，以后从图标打开'); draw(); }, { class: 'block' }));
        const next = info.ready
          ? (dev.standalone ? '下一步：打开飞行模式，把游戏划掉，再从图标打开一次，确认能进游戏。' : dev.os === 'android' ? '下一步：打开飞行模式，重新打开这个网址试一次。装到主屏幕以后更好找。' : '断网以后，还是打开这个网址就能玩。')
          : (dev.standalone ? '你是从图标打开的，位置对了。点上面的按钮下载，等进度走完。' : '');
        if (next) m.body.append(h('p', { class: 'next' }, next));
      }
    }
    const ready = !!(info && info.ready);
    const at = dev.os === 'ios' ? (ready ? 5 : 4) : dev.os === 'android' ? (ready ? (dev.standalone ? 3 : 2) : 1) : ready ? 1 : 0;
    m.body.append(...savesBlock(), ...guides(dev.os, at, ready && dev.standalone).flat());
    if (info && (info.ready || info.partial) && view.state !== 'running') {
      m.body.append(h('div', { class: 'offline-foot' }, button('删除离线包', () => confirmDialog('删除下载的离线包？存档不会动。删除以后要联网才能玩。', async () => { try { await C.remove(); toast('离线包已删除'); } catch (e) { toast('没有删掉，请再试一次', 'bad'); } view = { state: 'idle' }; reload(); }), { class: 'small ghost' })));
    }
    m.body.scrollTop = y;
  };

  const reload = async (quick) => {
    kept = await C.kept();
    try { info = await C.status(); } catch (e) { info = { ready: false }; view = { state: 'error', code: e.code || 'unknown', detail: e.message }; draw(); return; }
    if (view.state === 'checking') view = { state: 'idle' };
    if (info.job && view.state !== 'running') { start(); return; }
    if (quick) latest = { version: info.version, date: info.date, total: info.total, count: info.count, needBytes: 0, needFiles: 0 };
    draw();
    if (quick) return;
    try { latest = await C.check(); } catch (e) { latest = { error: e.code || 'unknown' }; }
    if (view.state !== 'running') draw();
  };

  draw();
  if (!C.obstacle()) reload();
  return m;
}

/** A few words about offline play for the title screen, or null. */
export async function offlineBadge() {
  if (C.obstacle()) return null;
  const s = await C.status();
  if (s.job) return { text: '下载中' };
  if (!s.ready) return s.partial || s.broken ? { text: '没下完' } : null;
  try { const l = await C.check(); if (l.version !== s.version) return { text: '有更新' }; } catch (e) { /* no network */ }
  return { text: '已就绪', good: true };
}
