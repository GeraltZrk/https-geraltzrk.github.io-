// Prove that an ending can be reached, and show how.
// Plays with random picks and goes back to an earlier fork whenever the wanted ending (or a wanted scene) is out of reach
// (lib-seek.mjs), then prints the origin, faction, seed and - with --trace - every scene and option of the game it found.
//
//   node tools/reach.mjs <scenarioId> <endingId> [--god | --mortal] [--origin=<id>] [--faction=<id>]
//        [--via=<sceneId>[,…]]    the run must pass through all of these scenes; options leading to them are preferred
//        [--want=<flag>[,…]]      prefer options that set these flags
//        [--up=<track>[,…]] [--down=<track>[,…]]   prefer options that raise / lower these world tracks
//        [--avoid=<sceneId>[,…]]  shun options that lead to these scenes
//        [--at=<sceneId>]         take the options that lead to the --via scenes only while standing in this scene
//                                 (elsewhere they are shunned), and require the run to pass through it: use it to
//                                 prove one particular entry into a route that has several
//        [--tries=3000] [--trace]
//
// --mortal (default): no godhood, no immortality.  --god: ascended from the first scene (is.god).
// Exit code 0 when a run was found, 1 otherwise (then the endings that were reached are listed).
import { DB, mergeScenarioData } from '../js/data/index.js';
import { resolveScenarios } from './lib-scenarios.mjs';
import * as R from '../js/core/rules.js';
import { playOnce } from './lib-play.mjs';
import { Seeker } from './lib-seek.mjs';

const args = process.argv.slice(2);
const pos = args.filter((a) => !a.startsWith('--'));
const opt = (k) => { const a = args.find((x) => x.startsWith(`--${k}=`)); return a ? a.slice(k.length + 3) : null; };
const list = (k) => (opt(k) ? opt(k).split(',').map((x) => x.trim()).filter(Boolean) : []);
if (pos.length < 2) { console.error('usage: node tools/reach.mjs <scenarioId> <endingId> [--god|--mortal] [--origin=] [--faction=] [--via=] [--want=] [--up=] [--down=] [--avoid=] [--tries=3000] [--trace]'); process.exit(2); }
const [scId, endingId] = pos;
const asGod = args.includes('--god');
const via = list('via'), want = list('want'), up = list('up'), down = list('down'), avoid = list('avoid');
const TRIES = parseInt(opt('tries') || '3000', 10);
const at = opt('at');
const esc = (x) => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const any = (xs, f) => (xs.length ? new RegExp(xs.map((x) => f(esc(x))).join('|')) : null);
const reWant = any(want, (x) => `flag ${x}(?![\\w])`);
const reVia = any(via, (x) => `"${x}"`);
const reAvoid = any(avoid, (x) => `"${x}"`);
const reUp = any(up, (x) => `world ${x} \\+`);
const reDown = any(down, (x) => `world ${x} -`);

function pick(open, st, def, rnd) {
  if (!def || !def.choices) return null;
  const scored = open.map((c) => {
    const src = JSON.stringify(def.choices[c.i] || {});
    let w = c.seen ? 0.3 : 1;
    if (reWant && reWant.test(src)) w += 40;
    if (reVia && reVia.test(src)) { if (!at || st.scene === at) w += 80; else w *= 0.001; }
    if (reUp && reUp.test(src)) w += 4;
    if (reDown && reDown.test(src)) w += 4;
    if (reAvoid && reAvoid.test(src)) w *= 0.02;
    return [c, w];
  });
  let r = rnd() * scored.reduce((a, [, w]) => a + w, 0);
  for (const [c, w] of scored) { r -= w; if (r <= 0) return c; }
  return scored[scored.length - 1][0];
}

async function main() {
  const entry = resolveScenarios([scId])[0];
  const sc = (await entry.load()).default;
  if (!sc.endings || !sc.endings[endingId]) { console.error(`no ending "${endingId}" in ${scId}; endings: ${Object.keys(sc.endings || {}).join(', ')}`); process.exit(2); }
  for (const s of [...via, ...avoid, ...(at ? [at] : [])]) if (!sc.scenes[s]) { console.error(`no scene "${s}" in ${scId}`); process.exit(2); }
  const db = { ...DB, companions: {}, enemies: { ...DB.enemies }, items: { ...DB.items }, abilities: { ...DB.abilities }, conditions: { ...DB.conditions } };
  mergeScenarioData(db, sc);
  const origins = sc.origins.filter((o) => !opt('origin') || o.id === opt('origin'));
  if (!origins.length) { console.error(`no origin "${opt('origin')}"; origins: ${sc.origins.map((o) => o.id).join(', ')}`); process.exit(2); }
  const seen = {};
  let problems = 0, steps = 0; const closed = new Set();
  for (let i = 0; i < TRIES; i++) {
    const origin = origins[i % origins.length];
    const facs = (sc.factions || []).filter((f) => (!f.origins || f.origins.includes(origin.id)) && (!opt('faction') || f.id === opt('faction')));
    const fac = facs.length ? facs[Math.floor(i / origins.length) % facs.length] : null;
    const seed = 500009 + i * 7919;
    const run = (more) => playOnce(db, sc, origin, fac, seed, { god: asGod, ascended: asGod, pick, noEpilogue: true, ...more });
    const seek = new Seeker(sc, endingId, { via: [...via, ...(at ? [at] : [])], known: { 'is.god': asGod, origin: origin.id }, seed });
    if (!seek.possible(origin.startScene)) { closed.add(origin.id); if (closed.size === origins.length) break; continue; }
    const found = run({ seek });
    steps += seek.steps - seek.left;
    for (const [e, n] of Object.entries(seek.passed)) seen[e] = (seen[e] || 0) + n;
    if (found.problem) { if (!/not found/.test(found.problem)) problems++; if (steps > 40 * TRIES) break; continue; }
    const res = run({ path: found.path, trace: args.includes('--trace') });
    if (res.problem) { console.log(`problem in the game that was found: ${res.problem}`); problems++; continue; }
    console.log(`REACHED ${scId}/${endingId} as ${asGod ? 'a god' : 'a mortal'} on try ${i + 1}: origin=${origin.id} faction=${fac ? fac.id : '-'} class=${res.cls} race=${res.race} seed=${seed} steps=${res.steps} end level=${res.level}${via.length ? ' via ' + via.join(',') : ''}${at ? ' entered at ' + at : ''}`);
    if (args.includes('--trace')) console.log(res.trace.join('\n'));
    R.setRng(null);
    return 0;
  }
  if (closed.size) console.log(`no option anywhere leads there for ${[...closed].join(', ')}${via.length ? `: the ending cannot follow after ${via.join(', ')}, or these scenes are closed` : ''}`);
  console.log(`NOT REACHED ${scId}/${endingId} as ${asGod ? 'a god' : 'a mortal'} in ${TRIES} tries${via.length ? ' (via ' + via.join(',') + ')' : ''}. endings reached: ${JSON.stringify(seen)}; runs with problems: ${problems}`);
  R.setRng(null);
  return 1;
}

main().then((c) => { process.exitCode = c; });
