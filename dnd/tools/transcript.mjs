// Write down one whole playthrough exactly as a player reads it: every paragraph, the options on screen, what was picked,
// the dice, the story lines inside fights, the ending and the after-story cards. For proofreading in playing order.
//
//   node tools/transcript.mjs <scenarioId> [--ending=<id>] [--origin=<id>] [--god [--early | --jump=2]] [--cross=yes|no] [--race=<id>] [--start=<n>] [--tries=4000] [--out=file]
//
// It plays with random picks (never an option that says the story ends here). With --ending a game that can no longer get
// there goes back to an earlier fork (lib-seek.mjs), so every --start=<n> gives another game that ends as wanted.
// A god plays all acts; with --early he takes the first option that leads straight to the closing chapter,
// with --jump=2 he waits for the one in act 2. --cross says whether the player changes sides after act 2.
import fs from 'node:fs';
import { DB, mergeScenarioData } from '../js/data/index.js';
import { resolveScenarios } from './lib-scenarios.mjs';
import * as R from '../js/core/rules.js';
import { playOnce } from './lib-play.mjs';
import { Seeker } from './lib-seek.mjs';

const args = process.argv.slice(2);
const scId = args.find((a) => !a.startsWith('--'));
const opt = (k, d) => { const a = args.find((x) => x.startsWith(`--${k}=`)); return a ? a.slice(k.length + 3) : d; };
const wanted = opt('ending', null), asGod = args.includes('--god'), early = args.includes('--early'), jumpAct = opt('jump', null), cross = opt('cross', null), race = opt('race', null);
const TRIES = +opt('tries', 4000), START = +opt('start', 0);

/** Look at everything new first, never walk out of the story, leave a hub after a few looks. */
function pick(open, st, def, rnd) {
  const leaves = (c) => JSON.stringify(((def || {}).choices || [])[c.i] || '').includes('"flag crossed"');
  const jump = open.filter((c) => c.skips && (!jumpAct || st.scene.startsWith('a' + jumpAct)));
  if ((early || jumpAct) && jump.length) return jump[Math.floor(rnd() * jump.length)];
  const away = open.filter(leaves);
  if (cross === 'yes' && away.length) return away[Math.floor(rnd() * away.length)];
  const stay = open.filter((c) => !c.skips && !(cross === 'no' && leaves(c)) && !/故事到此结束|故事就此结束/.test(c.text));
  const pool = stay.length ? stay : open;
  const fresh = pool.filter((c) => !c.seen);
  const from = fresh.length ? fresh : pool;
  return from[Math.floor(rnd() * from.length)];
}

function writer() {
  const out = [];
  const say = (list) => { for (const p of list || []) out.push(p.speaker ? `${p.speaker}：“${p.text}”` : p.text); };
  let last = null;
  const tell = (kind, x) => {
    if (kind === 'start') out.push(`主角：${x.ch.name}，${x.ch.gender === 'f' ? '女' : '男'}，种族 ${x.ch.race}，职业 ${x.ch.cls}，出身 ${x.origin.id}《${x.origin.name}》${asGod ? '，开局就是神' : ''}`, '');
    if (kind === 'view') {
      const v = x;
      if (v.type === 'result') { if (v.roll) out.push(`〔${v.roll.label}检定${v.roll.success ? '成功' : '失败'}〕`); say(v.paragraphs); out.push(''); return; }
      if (v.type === 'gameover') { out.push('〔战斗失败，读档重来〕', ''); return; }
      if (v.chapterOpens) out.push('', `════ ${v.chapter} ════`);
      const again = last === v.id; last = v.id;
      const told = v.answer;   // the answer to the last option opens the page when the player stays in the scene
      if (told) { if (told.roll) out.push(`〔${told.roll.label}检定${told.roll.success ? '成功' : '失败'}〕`); say(told.paragraphs); }
      if (told && again) out.push(`　（还在这一场〔${v.id}〕${v.earlier ? '，前面读过的不再重放' : ''}）`);
      else out.push('', `【${v.title || ''}】${v.earlier ? '（来过，读过的不再重放）' : ''} ${v.location || ''}　${v.date || ''}　〔${v.id}〕`);
      say(v.paragraphs);
      if (v.notes && v.notes.length) out.push(`　（页面提示：${v.notes.map((n) => (typeof n === 'string' ? n : n.text || '')).filter(Boolean).join('，')}）`);
      const texts = (v.choices || []).map((c) => c.text + (c.skips ? '（直接进入终章，中间几幕不再发生）' : '') + (c.disabled ? `（选不了：${c.disabled}）` : ''));
      if (texts.length) out.push(`　可选：${texts.map((t, i) => `${i + 1}. ${t}`).join('　')}`);
    }
    if (kind === 'pick') out.push(`▶ 选了：${x.text}`);
    if (kind === 'fight') {
      out.push(`〔战斗《${x.enc.title || ''}》〕`);
      for (const l of x.log) if (['intro', 'beat', 'special'].includes(l.cls)) out.push('　' + l.text);
      out.push(`〔${{ win: '打赢了', lose: '打输了', fled: '逃掉了' }[x.result] || x.result}，${x.round} 个回合〕`);
    }
    if (kind === 'epilogue') {
      out.push('', `════ 结局《${x.title}》${x.subtitle ? '：' + x.subtitle : ''} ════`); say(x.paragraphs);
      x.slides.forEach((s, i) => { if (i === 8 && x.slides.length > 10) out.push('', `　（以下 ${x.slides.length - 8} 张折着，点“再看”才展开）`); out.push('', `【后日谈】${s.title || ''}`); say(s.paragraphs); });
    }
  };
  return { out, tell };
}

async function main() {
  const entry = resolveScenarios([scId])[0];
  const sc = (await entry.load()).default;
  const db = { ...DB, companions: {}, enemies: { ...DB.enemies }, items: { ...DB.items }, abilities: { ...DB.abilities }, conditions: { ...DB.conditions } };
  mergeScenarioData(db, sc);
  const target = wanted && Object.keys(sc.endings).find((e) => e === wanted || (sc.endingScenes || {})[e] === wanted);
  if (wanted && !target) { console.error(`no ending "${wanted}"; endings: ${Object.keys(sc.endings).join(', ')}; scenes: ${Object.values(sc.endingScenes || {}).join(', ')}`); return 2; }
  const origins = sc.origins.filter((o) => !opt('origin') || o.id === opt('origin'));
  if (!origins.length) { console.error(`no such origin; origins: ${sc.origins.map((o) => o.id).join(', ')}`); return 2; }
  const reached = {}, closed = new Set(); let steps = 0; const LIMIT = 40 * TRIES;   // gives up after so many steps in vain
  for (let i = START; i < START + TRIES; i++) {
    const origin = origins[i % origins.length];
    const facs = (sc.factions || []).filter((f) => !f.origins || f.origins.includes(origin.id));
    const fac = facs.length ? facs[Math.floor(i / origins.length) % facs.length] : null;
    const seed = 700001 + i * 7919 + [...`${target}${origin.id}`].reduce((a, x) => a * 31 + x.charCodeAt(0), 7) % 1000003;   // another hero for every ending
    const go = (more) => playOnce(db, sc, origin, fac, seed, { god: asGod, ascended: asGod, race, pick, ...more });
    const seek = target ? new Seeker(sc, target, { seed, known: { 'is.god': asGod, origin: origin.id } }) : null;
    if (seek && !seek.possible(origin.startScene)) { closed.add(origin.id); if (closed.size === origins.length) { console.error(`no option anywhere leads to ${wanted} for ${asGod ? 'a god' : 'a mortal'} from ${[...closed].join(', ')}`); return 1; } continue; }
    const found = go({ seek });
    for (const [e, n] of Object.entries(seek ? seek.passed : { [found.ending]: 1 })) reached[e] = (reached[e] || 0) + n;
    steps += seek ? seek.steps - seek.left : found.steps;
    if (found.problem) { if (steps > LIMIT) break; continue; }
    const w = writer(); const res = go({ tell: w.tell, path: found.path });
    if (res.ending !== found.ending) throw new Error(`the game played again ended in ${res.ending || res.problem}, not in ${found.ending} (seed ${seed})`);
    const text = `# ${sc.id}《${sc.title}》 origin=${origin.id} ending=${res.ending} ${asGod ? 'god' : 'mortal'} try=${i} seed=${seed}\n${w.out.join('\n')}\n`;
    if (opt('out')) fs.writeFileSync(opt('out'), text); else console.log(text);
    console.error(`${sc.id} origin=${origin.id} ending=${res.ending} class=${res.cls} race=${res.race} steps=${res.steps} fights=${res.fights} lost=${res.losses} try=${i} characters=${text.length}`);
    R.setRng(null);
    return 0;
  }
  console.error(`not reached: ${wanted}; reached instead: ${JSON.stringify(reached)}`);
  return 1;
}

main().then((c) => { process.exitCode = c; });
