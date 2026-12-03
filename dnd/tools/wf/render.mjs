// Render each part of a scenario as plain reading text, and lint every string against the v3 rules.
import fs from 'node:fs'; import path from 'node:path'; import { pathToFileURL } from 'node:url';
import { HARD, SOFT, TEMPL, hits, strip, choppy, runon } from './lint-v3.mjs';
const [id, outDir] = process.argv.slice(2); fs.mkdirSync(outDir, { recursive: true }); const dir = path.resolve('js/data/scenarios', id);
const plan = JSON.parse(fs.readFileSync(path.join(dir, 'plan.json'), 'utf8'));
const CJK = /[一-鿿]/; const SKIPK = new Set(['id', 'if', 'goto', 'next', 'art', 'skill', 'alt', 'portrait', 'ending', 'enemies', 'allies', 'effects', 'first', 'then', 'else', 'tag', 'flag']);
const label = (p) => { const s = p.join('.'); let m;
  if (p[0] === 'text') return typeof p[1] === 'number' && p[2] === 'text' ? '台词/条件段' : '旁白';
  if ((m = s.match(/^choices\.(\d+)\.text$/))) return '选项' + m[1]; if ((m = s.match(/^choices\.(\d+)\.(ok|success)/))) return '成功' + m[1]; if ((m = s.match(/^choices\.(\d+)\.fail/))) return '失败' + m[1];
  if ((m = s.match(/^choices\.(\d+)\.result/))) return '结果' + m[1]; if ((m = s.match(/^choices\.(\d+)\..*why$/))) return '理由' + m[1]; if ((m = s.match(/^choices\.(\d+)\./))) return '选项' + m[1] + '附属'; return p.filter((x) => typeof x !== 'number').slice(-2).join('.'); };
let hard = 0, soft = 0, templ = {}, chop = 0, run = 0, total = 0; const hardList = [];
const lint = (t, where) => { total += strip(t).length; const h = hits(HARD, t); if (h.length) { hard++; hardList.push(where + ' ' + h.map((x) => x[0]).join(',') + ' | ' + t.slice(0, 50)); } if (hits(SOFT, t).length) soft++; for (const [n, c] of hits(TEMPL, t)) templ[n] = (templ[n] || 0) + c; if (choppy(t)) chop++; if (runon(t)) run++; };
for (const [file, ids] of Object.entries(plan.parts)) {
  const mod = await import(pathToFileURL(path.join(dir, file)).href); const SC = mod.SCENES; const lines = [];
  const order = [...ids, ...Object.keys(SC).filter((k) => !ids.includes(k))].filter((k) => SC[k]);
  order.sort((a, b) => a.replace(/[a-z]$/, '').localeCompare(b.replace(/[a-z]$/, '')) || a.localeCompare(b));
  for (const sid of order) { const sc = SC[sid]; lines.push(`\n=== ${sid}《${sc.title || ''}》${sc.loc ? '　地点：' + sc.loc : ''}${sc.date ? '　日期：' + sc.date : ''}`);
    const walk = (v, p, sp, cond) => { if (typeof v === 'string') { if (!CJK.test(v) || SKIPK.has(String(p[p.length - 1])) || p.includes('effects') || p.includes('first')) return; if (['title', 'loc', 'date', 'chapter', 'speaker'].includes(String(p[p.length - 1]))) return; lint(v, sid); lines.push(`[${label(p)}${sp ? ' ' + sp : ''}${cond ? ' ?' + cond : ''}] ${v}`); }
      else if (Array.isArray(v)) v.forEach((x, i) => walk(x, p.concat(i), sp, cond)); else if (v && typeof v === 'object') { const sp2 = v.speaker || sp; const c2 = v.if || cond; for (const k of Object.keys(v)) walk(v[k], p.concat(k), k === 'text' ? sp2 : sp, c2); } };
    for (const k of Object.keys(sc)) if (!['id', 'title', 'loc', 'date', 'chapter', 'art', 'first'].includes(k)) walk(sc[k], [k], null, null); }
  fs.writeFileSync(path.join(outDir, file.replace('.js', '.txt')), `# ${id} ${file}` + lines.join('\n') + '\n');
}
for (const f of ['meta.js', 'codex.js', 'enemies.js', 'items.js']) { const mod = await import(pathToFileURL(path.join(dir, f)).href); const walk = (v, p) => { if (typeof v === 'string') { if (CJK.test(v) && v.length >= 8) lint(v, f); } else if (Array.isArray(v)) v.forEach((x, i) => walk(x, p.concat(i))); else if (v && typeof v === 'object') for (const k of Object.keys(v)) walk(v[k], p.concat(k)); }; for (const e of Object.values(mod)) walk(e, []); }
console.log(`chars ${total}; strings with hard hits ${hard}; soft ${soft}; templates ${JSON.stringify(templ)}; choppy ${chop}; run-on ${run}`); for (const x of hardList.slice(0, 12)) console.log('  ' + x);
