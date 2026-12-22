// 存档搬家: take all saves out as a file or a code, bring them in elsewhere.
import { h, button, modal, toast, confirmDialog, clear, field } from './dom.js';
import * as T from '../offline/transfer.js';
import { device } from '../offline/client.js';

const mb = (n) => (n < 1e6 ? `${Math.max(1, Math.round(n / 1000))} KB` : `${(n / 1e6).toFixed(1)} MB`);

function fileName() {
  const d = new Date();
  const p = (n) => String(n).padStart(2, '0');
  return `anbennar-saves-${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}-${p(d.getHours())}${p(d.getMinutes())}.txt`;
}

export async function copyText(text, area) {
  try { await navigator.clipboard.writeText(text); return true; } catch (e) { /* try the old way */ }
  if (area) { area.focus(); area.select(); area.setSelectionRange(0, text.length); try { if (document.execCommand('copy')) return true; } catch (e) { /* no */ } }
  return false;
}

export function openTransfer(app, onChange = null) {
  const m = modal({ title: '存档搬家', content: () => h('div'), onClose: () => { if (onChange) onChange(); } });
  const touch = device().os !== 'desktop';

  const main = async () => {
    const { code, count } = await T.exportAll(app);
    clear(m.body);
    m.body.append(h('p', { class: 'lead' }, '手机、电脑、主屏幕图标版和网页版各存各的，不会自动同步。换地方玩的时候，在这里把存档带过去。'));

    // out
    m.body.append(h('div', { class: 'section-title' }, '带出去'));
    const out = h('div', { class: 'list' });
    if (!count) out.append(h('p', { class: 'muted' }, '这里还没有存档可以带走。'));
    else {
      const area = h('textarea', { readonly: true, class: 'code', 'aria-label': '存档码', onfocus: (e) => e.target.select() });
      area.value = code;
      const blob = () => new File([code], fileName(), { type: 'text/plain' });
      const save = () => {
        const url = URL.createObjectURL(blob());
        const a = h('a', { href: url, download: fileName() });
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 60000);
        toast('已交给浏览器下载');
      };
      let share = false;
      try { share = touch && !!navigator.canShare && navigator.canShare({ files: [blob()] }); } catch (e) { /* no sharing here */ }
      const send = async () => { try { await navigator.share({ files: [blob()] }); } catch (e) { if (e.name !== 'AbortError') save(); } };
      out.append(h('p', { class: 'small' }, `共 ${count} 个存档，${mb(code.length)}。`),
        share ? button('发送或存成文件', send, { class: 'primary block', icon: 'save' }) : button('存成文件', save, { class: 'primary block', icon: 'save' }),
        button('复制存档码', async () => toast((await copyText(code, area)) ? '已复制，到另一边粘贴就行' : '没能自动复制。请长按下面的文字，全选后复制。'), { class: 'block' }),
        area,
        h('p', { class: 'muted small' }, '文件和存档码内容一样，用哪个都行。点了没反应的话，用另一个。'));
    }
    m.body.append(out);

    // in
    m.body.append(h('div', { class: 'section-title' }, '带进来'));
    const inn = h('div', { class: 'list' });
    if (!T.storageOk()) inn.append(h('p', { class: 'notice-bad' }, '这个浏览器不让本页保存内容，所以不能导入。请换一个浏览器，或者关掉无痕模式。'));
    else {
      const err = h('p', { class: 'notice-bad hidden', role: 'alert' });
      const paste = h('textarea', { class: 'code', placeholder: '把存档码粘贴在这里', 'aria-label': '粘贴存档码' });
      const look = async (text) => {
        err.classList.add('hidden');
        try { preview(await T.read(app, text)); } catch (e) {
          err.textContent = e instanceof T.TransferError ? e.message : '这份内容读不出来。';
          err.classList.remove('hidden');
          if (!(e instanceof T.TransferError)) console.error(e);
        }
      };
      const pick = h('input', { type: 'file', accept: '.txt,.json,text/plain', class: 'hidden', onchange: async (e) => {
        const f = e.target.files[0];
        e.target.value = '';
        if (!f) return;
        if (f.size > 40e6) { err.textContent = '这个文件太大，不像是存档。'; err.classList.remove('hidden'); return; }
        look(await f.text());
      } });
      inn.append(pick, button('选择存档文件', () => pick.click(), { class: 'primary block' }), paste,
        button('读取粘贴的存档码', () => look(paste.value), { class: 'block' }), err,
        h('p', { class: 'muted small' }, '先给你看里面有什么，确认以后才会写入。'));
      const last = T.lastImport();
      if (last) inn.append(button('撤销上一次导入', () => confirmDialog(`把${last.slots.map((s) => T.slotName(s.slot)).join('、')}换回导入以前的样子？`, () => { T.undoImport(); toast('已换回导入以前的存档'); main(); }), { class: 'ghost block', icon: 'undo' }));
    }
    m.body.append(inn);
    m.body.scrollTop = 0;
  };

  const preview = (incoming) => {
    const { plan, now, usable } = T.suggest(app, incoming);
    clear(m.body);
    m.body.append(h('p', { class: 'lead' }, `里面有 ${incoming.saves.length} 个存档。看一下各自放到哪里。`));
    const list = h('div', { class: 'list' });
    const selects = [];
    incoming.saves.forEach((s, i) => {
      if (s.problem) { list.append(h('div', { class: 'li' }, h('div', { class: 'grow' }, h('b', null, `第 ${i + 1} 个存档`), h('div', { class: 'd' }, `不能用：${s.problem}。`)))); return; }
      const d = T.describe(app, s.state, s.when);
      const note = h('div', { class: 'd over' });
      const sel = h('select', { 'aria-label': `${d.who}放到哪里`, onchange: () => mark() }, h('option', { value: 'skip', selected: plan[i] === 'skip' || plan[i] === 'same' }, '不导入'),
        usable.map((k) => h('option', { value: k, selected: plan[i] === k }, `${T.slotName(k)}${now[k] ? '（已有内容）' : '（空）'}`)));
      const mark = () => {
        const k = sel.value;
        const old = now[k];
        note.textContent = old ? `会盖掉原来的 ${T.describe(app, old.state).who}${old.when ? '，' + T.describe(app, old.state, old.when).when : ''}` : plan[i] === 'same' && k === 'skip' ? '这台设备上已经有一模一样的存档。' : plan[i] === 'skip' && k === 'skip' ? '没有空位了。要导入就选一个位置覆盖。' : '';
      };
      selects.push({ sel, s, mark });
      list.append(h('div', { class: 'li stack' }, h('div', null, h('b', null, d.who), h('span', { class: 'muted small' }, `　原来在${T.slotName(s.slot)}`), h('div', { class: 'd' }, [d.where, d.when].filter(Boolean).join('　'))), sel, note));
      mark();
    });
    const go = () => {
      const chosen = selects.filter((x) => x.sel.value !== 'skip').map((x) => ({ slot: x.sel.value, state: x.s.state, when: x.s.when }));
      const dup = chosen.find((x, i) => chosen.findIndex((y) => y.slot === x.slot) !== i);
      if (dup) { toast(`两个存档都选了${T.slotName(dup.slot)}，请改一个。`, 'bad'); return; }
      const write = () => {
        try { T.apply(app, chosen, incoming.meta); } catch (e) { toast(e.message, 'bad', 6000); return; }
        toast(chosen.length ? `导入了 ${chosen.length} 个存档` : incoming.saves.every((x) => x.problem) ? '没有能导入的存档' : '没有导入存档，结局和图鉴记录已合并', 'info', 3500);
        main();
      };
      const over = chosen.filter((x) => now[x.slot]);
      if (over.length) confirmDialog(`${over.map((x) => `${T.slotName(x.slot)}（${T.describe(app, now[x.slot].state).who}）`).join('、')}会被盖掉。确定导入？`, write, '覆盖并导入');
      else write();
    };
    m.body.append(list, h('div', { class: 'list', style: { marginTop: '14px' } }, button('导入', go, { class: 'primary block' }), button('返回，什么都不改', main, { class: 'ghost block' })));
    m.body.scrollTop = 0;
  };

  main();
  return m;
}
