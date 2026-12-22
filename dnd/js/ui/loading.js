// Loading a campaign: a visible wait, a readable error and a retry.
import { h, button, clear } from './dom.js';

/** Runs load() until it works or the player gives up. Giving up rejects with an error marked quiet. */
export async function loadWithRetry(title, load) {
  const box = h('div', { class: 'frame loading-box', role: 'status', 'aria-live': 'polite' });
  const wrap = h('div', { class: 'modal-wrap loading-wrap' }, box);
  const show = () => { if (!wrap.isConnected) document.body.appendChild(wrap); };
  const quiet = () => Object.assign(new Error('已取消'), { quiet: true });
  let giveUp;
  const left = new Promise((resolve, reject) => { giveUp = () => reject(quiet()); });
  left.catch(() => {});
  try {
    for (let n = 1; ; n++) {
      clear(box).append(h('div', { class: 'spinner', 'aria-hidden': 'true' }), h('p', null, `正在载入《${title}》……`));
      const t1 = setTimeout(show, 180);
      const t2 = setTimeout(() => box.append(h('p', { class: 'muted small' }, '网有点慢，再等一下。'), button('不等了', giveUp, { class: 'ghost' })), 12000);
      try { return await Promise.race([load(), left]); } catch (e) {
        if (e.quiet) throw e;
        console.warn(e);
        await new Promise((resolve, reject) => {
          clear(box).append(h('h3', null, `《${title}》没有载入成功`),
            h('p', null, navigator.onLine === false ? '现在没有网，这个剧本也还没下载到这台设备上。连上网以后再试，或者先在“离线游玩”里下载离线包。' : '网络中断，或者服务器一时没有响应。存档不受影响。'),
            h('div', { class: 'list' },
              button('重试', resolve, { class: 'primary block' }),
              n > 1 ? button('重新打开游戏', () => location.reload(), { class: 'block' }) : null,
              button('返回', () => reject(quiet()), { class: 'ghost block' })));
          show();
        });
      } finally { clearTimeout(t1); clearTimeout(t2); }
    }
  } finally { wrap.remove(); }
}
