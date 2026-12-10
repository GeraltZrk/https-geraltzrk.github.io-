// List every option and paragraph that reacts to godhood (is.god) in a campaign, scene file by scene file.
//
//   node tools/list-god.mjs <scenarioId> [partFile.js ...] [--full]
//
// Default: one line per [神] option (text, condition, effects, target, start of the outcome) and the number of
// god-only paragraphs per scene.  --full prints the whole option objects and the god-only paragraphs.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const full = args.includes('--full');
const pos = args.filter((a) => !a.startsWith('--'));
if (!pos.length) { console.error('usage: node tools/list-god.mjs <scenarioId> [partFile.js ...] [--full]'); process.exit(2); }
const dir = path.resolve(here, '..', 'js', 'data', 'scenarios', pos[0]);
const plan = JSON.parse(fs.readFileSync(path.join(dir, 'plan.json'), 'utf8'));
const files = pos.length > 1 ? pos.slice(1) : Object.keys(plan.parts);
const isGod = (x) => x && typeof x === 'object' && (x.tag === '神' || (typeof x.if === 'string' && /is\.god/.test(x.if)));
const flat = (x) => (x == null ? '' : typeof x === 'string' ? x : Array.isArray(x) ? x.map(flat).join(' ') : typeof x === 'object' ? flat(x.text ?? x.result ?? '') : String(x));
let nOpt = 0, nPar = 0, nScenes = 0;
for (const file of files) {
  const fp = path.join(dir, file);
  if (!fs.existsSync(fp)) { console.log(`\n##### ${file}: (no such file)`); continue; }
  const SC = (await import(pathToFileURL(fp).href)).SCENES;
  const src = fs.readFileSync(fp, 'utf8').split('\n');
  const lineOf = (id) => { const re = new RegExp(`^\\s*["']?${id}["']?\\s*:\\s*\\{`); const i = src.findIndex((l) => re.test(l)); return i < 0 ? '?' : i + 1; };
  console.log(`\n##### ${file}`);
  for (const [id, sc] of Object.entries(SC)) {
    const pars = [].concat(sc.text || []).filter(isGod);
    const opts = (sc.choices || []).filter(isGod);
    if (!pars.length && !opts.length) continue;
    nScenes++; nOpt += opts.length; nPar += pars.length;
    console.log(`\n=== ${id}《${sc.title || ''}》 line ${lineOf(id)} · god-only paragraphs: ${pars.length} · god options: ${opts.length}`);
    if (full) for (const p of pars) console.log(`  [段落 if ${p.if}]${p.speaker ? ' ' + p.speaker + '：' : ' '}${flat(p)}`);
    for (const c of opts) {
      if (full) { console.log('  [选项] ' + JSON.stringify(c, null, 1).split('\n').join('\n  ')); continue; }
      const out = flat(c.result) || flat(c.check && (c.check.success || c.check.ok)) || '';
      console.log(`  [${c.tag || '-'}] ${c.text} | if ${c.if} | effects ${JSON.stringify(c.effects || [])} | → ${c.goto || c.next || (c.check ? 'check' : '(stay)')} | ${out.slice(0, 110)}`);
    }
  }
}
console.log(`\ntotal: ${nScenes} scenes react to godhood, ${nOpt} god options, ${nPar} god-only paragraphs`);
