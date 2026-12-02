// Compact outline of a campaign's scene graph: one line per scene and one per option (target, flags set, tracks moved).
// For planning work on a campaign without reading the scene files in full.
//
//   node tools/outline.mjs <scenarioId> [partFile.js ...] [--from=<sceneId>] [--to=<sceneId>]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const pos = args.filter((a) => !a.startsWith('--'));
const opt = (k) => { const a = args.find((x) => x.startsWith(`--${k}=`)); return a ? a.slice(k.length + 3) : null; };
if (!pos.length) { console.error('usage: node tools/outline.mjs <scenarioId> [partFile.js ...] [--from=<sceneId>] [--to=<sceneId>]'); process.exit(2); }
const dir = path.resolve(here, '..', 'js', 'data', 'scenarios', pos[0]);
const plan = JSON.parse(fs.readFileSync(path.join(dir, 'plan.json'), 'utf8'));
const files = pos.length > 1 ? pos.slice(1) : Object.keys(plan.parts);
const flat = (x) => (x == null ? '' : typeof x === 'string' ? x : Array.isArray(x) ? x.map(flat).join('') : typeof x === 'object' ? flat(x.text ?? '') : String(x));
const walk = (x, f) => { if (Array.isArray(x)) x.forEach((y) => walk(y, f)); else if (x && typeof x === 'object') { f(x); Object.values(x).forEach((y) => walk(y, f)); } };
function summary(c) {
  const gotos = new Set(), flags = new Set(), moves = new Set(), others = new Set();
  walk(c, (o) => {
    for (const k of ['goto', 'next']) if (typeof o[k] === 'string') gotos.add(o[k]);
    if (o.ending) gotos.add('ENDING:' + o.ending);
    for (const k of ['effects', 'first', 'then', 'else']) for (const e of [].concat(o[k] || [])) {
      if (typeof e !== 'string') continue;
      let m;
      if ((m = e.match(/^flag (\S+)/))) flags.add(m[1]);
      else if ((m = e.match(/^(world|rep|var) (\S+) ([+-]?\d+)/))) moves.add(`${m[2]}${m[3]}`);
      else if ((m = e.match(/^(companion|join|leave|level|quest|ending) .*/))) others.add(e);
    }
  });
  const chk = c.check ? ` 检定${c.check.skill || ''}${c.check.dc ? c.check.dc : ''}` : '';
  const fight = JSON.stringify(c).includes('"enemies"') ? ' 战斗' : '';
  return `${chk}${fight}${gotos.size ? ' → ' + [...gotos].join('/') : ''}${flags.size ? ' ｜标记 ' + [...flags].join(',') : ''}${moves.size ? ' ｜' + [...moves].join(' ') : ''}${others.size ? ' ｜' + [...others].join('; ') : ''}`;
}
let on = !opt('from');
for (const file of files) {
  const fp = path.join(dir, file);
  if (!fs.existsSync(fp)) continue;
  const SC = (await import(pathToFileURL(fp).href)).SCENES;
  const src = fs.readFileSync(fp, 'utf8').split('\n');
  const lineOf = (id) => { const re = new RegExp(`^\\s*["']?${id}["']?\\s*:\\s*\\{`); const i = src.findIndex((l) => re.test(l)); return i < 0 ? '?' : i + 1; };
  console.log(`\n##### ${file}`);
  for (const [id, sc] of Object.entries(SC)) {
    if (!on && id === opt('from')) on = true;
    if (!on) continue;
    const top = { first: sc.first, next: sc.next, ending: sc.ending, fight: sc.fight };
    console.log(`\n${id}《${sc.title || ''}》 L${lineOf(id)}${sc.loc ? ' ' + sc.loc : ''}${sc.date ? ' ' + sc.date : ''}${sc.if ? ' if ' + sc.if : ''}${summary(top)}`);
    console.log(`  ${flat(sc.text).replace(/\s+/g, '').slice(0, 70)}…`);
    (sc.choices || []).forEach((c) => {
      const cond = [c.if && `if ${c.if}`, c.req && `req ${c.req}`].filter(Boolean).join(' ; ');
      console.log(`  - ${c.tag ? '[' + c.tag + '] ' : ''}${String(c.text).slice(0, 34)}${cond ? ' (' + cond.slice(0, 80) + ')' : ''}${summary(c)}`);
    });
    if (id === opt('to')) on = false;
  }
}
