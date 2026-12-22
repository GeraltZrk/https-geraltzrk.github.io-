// Finds a game that ends in a wanted ending without playing hundreds of random ones. When a game can no longer get there
// it goes back to an earlier fork and takes another way: to one where the missing flag, value or item was on offer, or else
// to one of the last forks, then to earlier and earlier ones. The game that comes out is a normal one from the first page
// to the last: lib-play.mjs plays it again from the recorded picks.
import * as R from '../js/core/rules.js';
import { compile } from '../js/core/expr.js';
import { serialise } from '../js/core/state.js';

/** Every scene a piece of content mentions, so that nothing possible is ever missed. */
function leadsOf(sc, part, out = new Set()) {
  if (typeof part === 'string') {
    if (sc.scenes[part]) out.add(part);
    const end = /^ending (\S+)/.exec(part); const to = end && (sc.endingScenes || {})[end[1]]; if (to) out.add(to);
  } else if (part && typeof part === 'object') for (const v of Object.values(part)) leadsOf(sc, v, out);
  return out;
}

/** true, false, or undefined when it depends on what happens in the game. known: { 'is.god': false, origin: 'gate' } */
function certain(n, known) {
  if (n.k === 'lit') return n.v;
  if (n.k === 'id') return known[n.v];
  if (n.k === 'not') { const v = certain(n.v, known); return v === undefined ? undefined : !v; }
  if (n.k !== 'bin') return undefined;
  const a = certain(n.l, known), b = certain(n.r, known);
  if (n.op === '&&') return a === false || b === false ? false : a === undefined || b === undefined ? undefined : true;
  if (n.op === '||') return a === true || b === true ? true : a === undefined || b === undefined ? undefined : false;
  if (n.op === 'in' && a !== undefined && n.r.k === 'list') return n.r.v.some((x) => x.v === a);
  if (a === undefined || b === undefined) return undefined;
  return n.op === '==' ? a === b : n.op === '!=' ? a !== b : undefined;
}
const never = (part, known) => ['if', 'req'].some((k) => typeof part[k] === 'string' && certain(compile(part[k]), known) === false);

/** For every scene that can still get to one of the wanted ones, how many scenes away it is. Options this hero can never take do not count. */
export function distances(sc, wanted, known = {}) {
  const from = {};
  for (const [id, s] of Object.entries(sc.scenes)) for (const t of leadsOf(sc, { ...s, choices: (s.choices || []).filter((c) => !never(c, known)) })) (from[t] ||= []).push(id);
  const far = new Map(wanted.map((id) => [id, 0]));
  for (const id of far.keys()) for (const f of from[id] || []) if (!far.has(f)) far.set(f, far.get(id) + 1);   // a Map walks on over what is added
  return far;
}

export const scenesOf = (sc, ending) => [...new Set([(sc.endingScenes || {})[ending], ...Object.keys(sc.scenes).filter((id) => sc.scenes[id].ending === ending)].filter(Boolean))];

/** What a closed condition asks for: [['flag.x', 1], ['world.y', -1], …] */
function needs(n, yes, out = []) {
  if (n.k === 'id') out.push([n.v, yes ? 1 : -1]);
  else if (n.k === 'not') needs(n.v, !yes, out);
  else if (n.k === 'bin' && (n.op === '&&' || n.op === '||')) { needs(n.l, yes, out); needs(n.r, yes, out); }
  else if (n.k === 'bin' && n.l.k === 'id') out.push([n.l.v, (n.op[0] === '<' || n.op === '!=') === yes ? -1 : 1]);
  return out;
}

/** The effects that bring it (or spoil it), as a pattern over the source of an option. */
function pattern([id, dir]) {
  const kind = id.slice(0, id.indexOf('.')), name = id.slice(id.indexOf('.') + 1).replace(/[^\w一-鿿]/g, ''), sign = dir > 0 ? '\\+' : '-';
  if (kind === 'flag') return new RegExp(`"flag ${name}[ "]`);
  if (['world', 'var', 'rep', 'approval'].includes(kind)) return new RegExp(`"${kind} ${name} ${sign}`);
  if (kind === 'item') return new RegExp(`"item ${sign}${name}`);
  return ['comp', 'party', 'companion'].includes(kind) ? new RegExp(`"(?:companion|party) ${sign}${name}`) : null;
}

export class Seeker {
  /** ending: the wanted one; via: scenes the game must pass; known: what is fixed for this hero; steps: how long to look before giving up. */
  constructor(sc, ending, { via = [], known = {}, steps = 6000, seed = 1 } = {}) {
    this.sc = sc; this.ending = ending; this.via = via; this.known = known; this.steps = this.left = steps; this.rnd = R.seededRng(seed ^ 0x5bd1e995);
    this.end = distances(sc, scenesOf(sc, ending), known); this.toVia = via.map((id) => [id, distances(sc, [id], known)]);
    this.path = []; this.saved = []; this.epoch = 0; this.fails = 0; this.want = new Map(); this.shun = new Map(); this.passed = {}; this.force = null; this.cache = new Map();
  }

  /** Is there a way at all for a game that opens with this scene, whatever the player does? */
  possible(start) { return this.open(start, {}) && this.via.every((id) => this.end.has(id)); }

  /** Can the ending, and every scene still to be passed, be reached from this one? */
  open(id, visited) { return this.end.has(id) && this.toVia.every(([v, far]) => visited[v] || far.has(id)); }
  wrong(v, st) {
    if (v.type !== 'ending') return !this.open(st.scene, st.visited);
    const right = v.ending === this.ending && this.via.every((id) => st.visited[id]);
    if (!right) this.passed[v.ending] = (this.passed[v.ending] || 0) + 1;
    return !right;
  }

  about(part) { let a = this.cache.get(part); if (!a) { a = { src: JSON.stringify(part) || '', to: [...leadsOf(this.sc, part)] }; this.cache.set(part, a); } return a; }
  far(ch, st) {
    const { to } = this.about(ch); if (!to.length) return this.end.get(st.scene);
    return Math.min(Infinity, ...to.filter((id) => this.open(id, st.visited)).map((id) => this.end.get(id)));
  }
  has(ch, list) { const a = this.about(ch); for (const re of list.values()) if (re.test(a.src) || a.to.some((id) => re.test(this.about(this.sc.scenes[id]).src))) return true; return false; }
  ask(ch, want = this.want, shun = this.shun) {
    for (const cond of [ch.if, ch.req]) if (typeof cond === 'string') for (const n of needs(compile(cond), true)) { const re = pattern(n); if (re) (n[1] < 0 && n[0].startsWith('flag.') ? shun : want).set(n.join(), re); }
  }

  choose(open, def, st, step, pick) {
    const way = open.filter((c) => this.far(def.choices[c.i], st) < Infinity); const best = Math.min(Infinity, ...way.map((c) => this.far(def.choices[c.i], st)));
    const at = this.saved[this.saved.length - 1];
    at.shut = def.choices.map((ch, i) => i).filter((i) => !open.some((c) => c.i === i) && !never(def.choices[i], this.known));
    at.block = at.shut.filter((i) => this.far(def.choices[i], st) < best);
    if (!way.length) return null;
    const forced = this.force !== null && way.find((c) => c.i === this.force); this.force = null; let from = way;
    if (!forced) {
      const clean = from.filter((c) => !this.has(def.choices[c.i], this.shun)); if (this.shun.size && clean.length) from = clean;
      if (this.want.size && this.rnd() < 0.6) { const good = from.filter((c) => !c.seen && this.has(def.choices[c.i], this.want)); if (good.length) from = good; }
    }
    const c = forced || pick(from); this.path[step].i = at.took = c.i; at.rest = way.filter((x) => x.i !== c.i).map((x) => x.i);
    return c;
  }

  save(step, state) { this.saved.push({ step, scene: state.scene, snap: serialise(state), rest: [], shut: [], block: [], took: null }); }

  /** Where to go on after a game went wrong; null when it is time to give up. */
  back() {
    if (this.left <= 0 || !this.saved.length) return null;
    this.fails += 1; this.epoch += 1; let k = -1; const opt = (p, i) => this.sc.scenes[p.scene].choices[i];
    const last = [...this.saved].reverse().find((p) => p.block.length); // the last page with an option that led on and was closed
    if (last) { this.want.clear(); this.shun.clear(); for (const i of last.block) this.ask(opt(last, i)); for (const p of this.saved) for (const i of p.shut) if (p !== last && this.has(opt(p, i), this.want) && this.rnd() < 0.3) this.ask(opt(p, i)); }
    if ((this.want.size || this.shun.size) && this.rnd() < 0.7) {
      const at = [];
      this.saved.forEach((p, i) => { const good = p.rest.filter((c) => this.has(opt(p, c), this.want)); if (good.length || (p.took !== null && this.shun.size && p.rest.length && this.has(opt(p, p.took), this.shun))) at.push([i, good]); });
      if (at.length) { const [i, good] = at[Math.floor(this.rnd() * at.length)]; k = i; this.force = good.length ? good[Math.floor(this.rnd() * good.length)] : null; }
    }
    if (k < 0) k = Math.max(0, this.saved.length - 1 - Math.floor(this.rnd() * (3 + this.fails * 1.5)));
    const to = this.saved[k]; this.saved.length = k; this.path.length = to.step; return to;
  }
}
