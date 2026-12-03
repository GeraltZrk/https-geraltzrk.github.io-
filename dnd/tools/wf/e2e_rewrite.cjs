// Browser check: start 潮信, open the cheat menu, (optionally ascend), jump to a rewrite chapter and click through to the ending.
const { chromium } = require('playwright');
(async () => {
  const [file, chapter, god] = process.argv.slice(2);
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 430, height: 900 } });
  const errs = []; p.on('pageerror', (e) => errs.push(String(e).slice(0, 200))); p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text().slice(0, 200)); });
  await p.goto('file://' + file); await p.waitForTimeout(1200);
  const click = async (re) => { const el = p.getByText(re).first(); if (await el.count()) { await el.click({ timeout: 3000 }).catch(() => {}); await p.waitForTimeout(450); return true; } return false; };
  const inPlay = async () => (await p.locator('.options button.opt, .continue-row button').count()) > 0;
  await click(/开始新游戏|新的战役/); await click(/潮信/);
  for (let i = 0; i < 12 && !(await inPlay()); i++) { const go = p.getByRole('button', { name: /开始冒险/ }); if (await go.count()) { await go.first().click(); await p.waitForTimeout(900); continue; } for (const re of [/边军/, /守土/, /奥特兰|莉丝贝特/, /下一步|继续|确定/]) await click(re); }
  if (!(await inPlay())) { console.log('FAILED to reach the play screen'); await b.close(); return; }
  await p.getByText('作弊', { exact: true }).last().click(); await p.waitForTimeout(500);
  if (god === 'god') { await p.locator('.tabs button', { hasText: '神格' }).click(); await p.waitForTimeout(300); await p.getByRole('button', { name: '升神' }).click(); await p.waitForTimeout(400); }
  await p.locator('.tabs button', { hasText: '剧情' }).click(); await p.waitForTimeout(300);
  const row = p.locator('.li', { hasText: chapter }); console.log('chapter rows found:', await row.count());
  await row.first().getByText('跳转').click(); await p.waitForTimeout(700);
  const first = (await p.evaluate(() => document.body.innerText)).replace(/\s+/g, ' ');
  console.log('AFTER JUMP:', first.slice(0, 160));
  let steps = 0, ending = null;
  for (; steps < 400; steps++) {
    if (await p.locator('.ending-head h2').count()) { ending = await p.locator('.ending-head h2').first().innerText(); break; }
    const win = p.getByText('作弊：直接获胜'); if (await win.count()) { await win.first().click(); await p.waitForTimeout(250); continue; }
    const cont = p.locator('.continue-row button'); if (await cont.count()) { await cont.first().click(); await p.waitForTimeout(120); continue; }
    const fresh = p.locator('.options button.opt:not([disabled]):not(.seen):not(.shop)'); const any = p.locator('.options button.opt:not([disabled]):not(.shop)');
    if (await fresh.count()) await fresh.first().click(); else if (await any.count()) await any.last().click(); else { const anyBtn = p.getByRole('button', { name: /继续|确定|关闭/ }); if (await anyBtn.count()) await anyBtn.first().click(); else break; }
    await p.waitForTimeout(120);
  }
  const t = (await p.evaluate(() => document.body.innerText)).replace(/\s+/g, ' ');
  console.log('ENDING:', ending, '| steps:', steps, '| page:', t.slice(0, 230));
  console.log('ERRORS:', errs.length, errs.slice(0, 3).join(' | '));
  if (process.argv[5]) await p.screenshot({ path: process.argv[5] });
  await b.close();
})();
