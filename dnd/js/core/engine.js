// Story engine: walks the scene graph, resolves checks, hands off to combat, tracks endings.
import * as R from './rules.js';
import { evaluate } from './expr.js';
import { applyEffects } from './effects.js';
import { makeGetter, partySheets, serialise, migrate, divineTitle } from './state.js';
import * as Combat from './combat.js';
import { fourLegs } from './body.js';

const HISTORY_MAX = 25;
const READ_SCENES = 12;   // for so many scenes the save remembers which paragraphs the player has read

/** A short fingerprint of a paragraph, for the list of what has been read. */
function mark(p) {
  let n = 2166136261;
  for (const c of `${p.speaker || ''}|${p.text}`) n = Math.imul(n ^ c.codePointAt(0), 16777619);
  return (n >>> 0).toString(36);
}

/** Does a text speak of a codex entry? Half of the title in one piece is enough: 受慑者卡斯坦五十三世 is meant by 卡斯坦五十三世. */
const speaksOf = (text, title) => {
  const t = title.replace(/（.*?）/g, '');
  const need = Math.min(t.length, Math.max(2, Math.ceil(t.length / 2)));
  for (let i = 0; i + need <= t.length; i++) if (text.includes(t.slice(i, i + need))) return true;
  return false;
};

export class Engine {
  constructor(db, scenario, state) {
    this.db = db;
    this.scenario = scenario;
    this.state = state;
    this.listeners = [];
  }

  get ctx() { return { state: this.state, db: this.db, scenario: this.scenario, say: (list) => this.paragraphs(list) }; }
  on(fn) { this.listeners.push(fn); }
  emit(type, data) { for (const fn of this.listeners) fn(type, data); }
  getter() { return makeGetter(this.state, this.db, this.scenario); }
  test(cond) {
    try { return evaluate(cond, this.getter()); } catch (e) { console.warn('bad condition', cond, e); return false; }
  }
  scene(id) {
    const s = this.scenario.scenes[id || this.state.scene];
    if (!s) throw new Error(`missing scene "${id || this.state.scene}"`);
    return s;
  }

  // ---- text -------------------------------------------------------------
  interpolate(text, who = {}) {
    const st = this.state;
    const pc = st.pc;
    const race = this.db.races[pc.race];
    const cls = this.db.classes[pc.cls];
    const origin = (this.scenario.origins || []).find((o) => o.id === st.origin);
    const own = (s) => () => String(s).replace(/[{}|]/g, '');   // names are typed in by the player
    let s = String(text)
      .replace(/\{m:([^|{}]*)\|f:([^{}]*)\}/g, (m, a, b) => (pc.gender === 'f' ? b : a))
      .replace(/\{pc\}/g, own(pc.name))
      .replace(/\{god\}/g, own(divineTitle(st)))
      .replace(/\{ta\}/g, pc.gender === 'f' ? '她' : '他')
      .replace(/\{race\}/g, own(race ? race.name : pc.race))
      .replace(/\{cls\}/g, own(cls ? cls.name : pc.cls))
      .replace(/\{origin\}/g, own(origin ? origin.name : ''))
      .replace(/\{nation\}/g, own(origin ? (origin.nationName || origin.name) : ''));
    // conditions from the inside out: they may hold a name, a pronoun or another condition
    for (let was = ''; s !== was && s.includes('{?');) { was = s; s = s.replace(/\{\?([^:{}]+):([^|{}]*)(?:\|([^{}]*))?\}/g, (m, cond, a, b) => (this.test(cond.trim()) ? a : (b || ''))); }
    if (pc.race === 'centaur') s = fourLegs(s, who);
    return s;
  }

  paragraphs(list) {
    const out = [];
    for (const p of list || []) {
      if (typeof p === 'string') { out.push({ text: this.interpolate(p) }); continue; }
      if (!p) continue;
      if (p.if !== undefined && !this.test(p.if)) continue;
      const texts = Array.isArray(p.text) ? p.text : [p.text];
      const hero = p.speaker === '{pc}' || p.speaker === '你';
      for (const t of texts) out.push({ text: this.interpolate(t, { hero }), speaker: p.speaker ? this.interpolate(p.speaker) : null, cls: p.cls || null });
    }
    return out;
  }

  // ---- scene flow ---------------------------------------------------------
  /** Enter a scene: run its effects, record the visit, autosave. */
  enter(id, opts = {}) {
    const st = this.state;
    const sc = this.scene(id);
    st.scene = id;
    st.phase = 'scene';
    st.pending = opts.answer || null;   // an option may lead back into its own scene: its answer opens the page
    const firstVisit = !st.visited[id];
    st.visited[id] = (st.visited[id] || 0) + 1;
    st.stats.scenes += 1;
    if (sc.date) st.date = sc.date;
    if (sc.loc) st.location = sc.loc;
    let notes = opts.notes || [];
    if (firstVisit && sc.first) notes = notes.concat(applyEffects(sc.first, this.ctx));
    if (sc.enter) notes = notes.concat(applyEffects(sc.enter, this.ctx));
    st.notes = notes;
    if (sc.ending) { st.phase = 'ending'; st.ending = sc.ending; if (!st.endings.includes(sc.ending)) st.endings.push(sc.ending); }
    this.emit('enter', { id, firstVisit });
    return this.view();
  }

  /** The story so far in plain words: one line for every scene the player has left behind, oldest first, grouped by chapter. */
  recap() {
    const st = this.state;
    const lines = this.scenario.recap || {};
    const groups = [];
    for (const id of Object.keys(st.visited)) {   // the keys keep the order of the first visits
      const sc = (this.scenario.scenes || {})[id];
      if (!sc) continue;
      if (sc.chapter || !groups.length) groups.push({ chapter: sc.chapter || null, lines: [] });
      if (id === st.scene && st.visited[id] === 1 && st.phase !== 'ending') continue;   // still on screen: its line would give it away
      const text = lines[id] ? this.paragraphs(Array.isArray(lines[id]) ? lines[id] : [lines[id]]).map((p) => p.text).join('') : '';
      if (text) groups[groups.length - 1].lines.push({ id, text });
    }
    return groups.filter((g) => g.lines.length);
  }

  start() {
    if (!this.state.stats.startedAt) this.state.stats.startedAt = Date.now();
    if (this.state.phase === 'combat' && this.state.combat) return this.view();
    if (this.state.visited[this.state.scene]) return this.view();
    return this.enter(this.state.scene);
  }

  choiceState(sc, ch, i) {
    const st = this.state;
    const key = `${sc.id}#${i}`;
    if (ch.once && st.picked[key]) return null;
    const cheats = st.cheats;
    if (ch.if !== undefined && !this.test(ch.if)) {
      if (!(cheats.revealHidden || cheats.unlockAll)) return null;
    }
    let disabled = null;
    if (ch.req !== undefined && !this.test(ch.req)) disabled = ch.reqText || '条件不足';
    if (ch.cost && ch.cost.gold && st.gold < ch.cost.gold && !cheats.freeShop) disabled = `需要 ${ch.cost.gold} ${this.scenario.coin || '金币'}`;
    if (ch.cost && ch.cost.item && !(st.inv[ch.cost.item] > 0)) disabled = `需要 ${(this.db.items[ch.cost.item] || {}).name || ch.cost.item}`;
    if (cheats.unlockAll) disabled = null;
    const out = { i, key, text: this.interpolate(ch.text, { option: true }), tag: ch.tag || null, disabled, seen: !!st.picked[key], hiddenByIf: ch.if !== undefined && !this.test(ch.if) };
    if (ch.check) out.check = this.previewCheck(ch.check);
    if (ch.cost && ch.cost.gold) out.costText = `${ch.cost.gold} ${this.scenario.coin || '金币'}`;
    if (ch.combat) out.combat = true;
    // A god can settle everything early. Tell him before he taps that the acts in between fall away.
    if (/^gd_/.test(ch.goto || '') && /^a[12]/.test(sc.id)) out.skips = true;
    return out;
  }

  /** What stands on the page now. It announces only the codex entries it speaks of, the others are filed without a word. */
  view() {
    const v = this.page();
    if (v.notes && v.notes.some((n) => n.kind === 'codex' && n.title)) {
      const said = [...(v.paragraphs || []), ...(v.earlier || []), ...((v.answer && v.answer.paragraphs) || [])].map((p) => `${p.speaker || ''} ${p.text}`).concat(v.title || '', (v.choices || []).map((c) => c.text)).join(' ');
      v.notes = v.notes.filter((n) => n.kind !== 'codex' || !n.title || speaksOf(said, n.title));
    }
    return v;
  }

  page() {
    const st = this.state;
    if (st.phase === 'combat' && st.combat) return { type: 'combat', combat: st.combat };
    const sc = this.scene();
    const base = {
      id: sc.id, title: sc.title ? this.interpolate(sc.title) : null, chapter: sc.chapter || null, chapterOpens: !!sc.chapter && st.visited[sc.id] === 1 && !Object.keys(st.picked).some((k) => k.startsWith(sc.id + '#')), art: sc.art || null,
      date: st.date, location: st.location, notes: st.notes || [],
    };
    if (st.phase === 'result' && st.pending) {
      return Object.assign(base, { type: 'result', roll: st.pending.roll || null, paragraphs: st.pending.paragraphs || [], outcome: st.pending.outcome || null });
    }
    if (st.phase === 'ending') {
      return Object.assign(base, { type: 'ending', ending: st.ending, paragraphs: this.paragraphs(sc.text) });
    }
    const choices = [];
    (sc.choices || []).forEach((ch, i) => { const c = this.choiceState(sc, ch, i); if (c) choices.push(c); });
    // Whoever stays in a scene or comes back to it soon reads only what is new. The rest is folded away in `earlier`.
    const known = new Set((st.read || {})[sc.id] || []);
    const all = this.paragraphs(sc.text);
    const earlier = all.filter((p) => known.has(mark(p)));
    const paragraphs = all.filter((p) => !known.has(mark(p)));
    if (earlier.length && !paragraphs.length && !st.pending) paragraphs.push(earlier.pop());   // nothing new at all: the last line says where we are
    const v = Object.assign(base, { type: 'scene', paragraphs, choices });
    if (earlier.length) v.earlier = earlier;
    if (st.pending) v.answer = { roll: st.pending.roll || null, paragraphs: st.pending.paragraphs || [], outcome: st.pending.outcome || null };
    if (sc.shop && (sc.shop.if === undefined || this.test(sc.shop.if))) v.shop = this.shopView(sc.shop);
    if (sc.combat) v.fight = { label: sc.combat.label || '战斗！' };
    else if (!choices.length && sc.next) v.next = true;
    else if (!choices.length) v.deadEnd = true;
    return v;
  }

  /** The player acts on the page he has in front of him, so he has read its paragraphs. */
  markRead(sc) {
    const st = this.state;
    const read = st.read || (st.read = {});
    const marks = new Set(read[sc.id] || []);
    for (const p of this.paragraphs(sc.text)) marks.add(mark(p));
    delete read[sc.id];
    read[sc.id] = [...marks];   // the latest scene comes last
    const ids = Object.keys(read);
    for (const id of ids.slice(0, Math.max(0, ids.length - READ_SCENES))) delete read[id];
  }

  // ---- shops ------------------------------------------------------------
  shopView(shop) {
    const st = this.state;
    const mult = shop.markup || 1;
    const stock = [];
    for (const entry of shop.stock || []) {
      const id = typeof entry === 'string' ? entry : entry.id;
      const it = this.db.items[id];
      if (!it) continue;
      if (typeof entry === 'object' && entry.if !== undefined && !this.test(entry.if)) continue;
      const price = st.cheats.freeShop ? 0 : Math.max(1, Math.round(((typeof entry === 'object' && entry.price) || it.value || 10) * mult));
      stock.push({ id, name: it.name, desc: it.desc || '', price, owned: st.inv[id] || 0, affordable: st.gold >= price });
    }
    return { name: shop.name || '商人', blurb: shop.blurb || '', stock, buyback: shop.sell === false ? 0 : (shop.buyback || 0.5) };
  }

  buy(id) {
    const st = this.state;
    const sc = this.scene();
    if (!sc.shop) return false;
    const item = this.shopView(sc.shop).stock.find((x) => x.id === id);
    if (!item || st.gold < item.price) return false;
    st.gold -= item.price;
    st.inv[id] = (st.inv[id] || 0) + 1;
    return true;
  }

  sellPrice(id) {
    const sc = this.scene();
    const it = this.db.items[id];
    if (!sc.shop || !it || !it.value || it.relic || it.quest) return 0;
    const rate = sc.shop.sell === false ? 0 : (sc.shop.buyback || 0.5);
    return Math.floor(it.value * rate);
  }

  sell(id) {
    const st = this.state;
    const price = this.sellPrice(id);
    if (!price || !(st.inv[id] > 0)) return false;
    const equipped = partySheets(st).filter((c) => Object.values(c.equip).includes(id)).length;
    if (st.inv[id] - equipped <= 0) return false;
    st.inv[id] -= 1;
    if (st.inv[id] <= 0) delete st.inv[id];
    st.gold += price;
    return true;
  }

  snapshot() {
    const st = this.state;
    const snap = serialise(st);
    st.history.push(snap);
    if (st.history.length > HISTORY_MAX) st.history.shift();
  }

  canUndo() { return this.state.history.length > 0; }
  undo() {
    const st = this.state;
    if (!st.history.length) return false;
    const hist = st.history;
    const snap = hist.pop();
    const restored = migrate(JSON.parse(snap));
    restored.history = hist;
    restored.cheats = Object.assign({}, st.cheats);
    this.state = restored;
    this.emit('undo', {});
    return true;
  }

  // ---- checks -------------------------------------------------------------
  /** Work out who rolls, with what bonus. */
  checkSetup(check) {
    const st = this.state;
    const db = this.db;
    const skills = [check.skill, ...(check.alt || [])].filter(Boolean);
    let best = null;
    const sheets = check.party ? partySheets(st) : [st.pc];
    for (const ch of sheets) {
      if (skills.length) {
        for (const sk of skills) {
          const b = R.skillBonus(ch, db, sk);
          if (!best || b > best.bonus) best = { who: ch, skill: sk, bonus: b, label: R.SKILLS[sk].name };
        }
      } else {
        const abil = check.abil || 'str';
        const pas = R.passivesOf(ch, db);
        const b = check.save ? R.saveBonus(ch, db, abil, pas) : R.abilMod(R.abilScore(ch, abil, pas));
        if (!best || b > best.bonus) best = { who: ch, skill: null, abil, bonus: b, label: R.ABIL_NAMES[abil] + (check.save ? '豁免' : '') };
      }
    }
    const mods = [];
    for (const m of check.mods || []) if (this.test(m.if)) mods.push({ n: m.n, why: m.why || '' });
    const pas = R.passivesOf(best.who, db);
    let adv = check.adv !== undefined && check.adv !== false && (check.adv === true || this.test(check.adv));
    let dis = check.dis !== undefined && check.dis !== false && (check.dis === true || this.test(check.dis));
    if (best.skill && pas.skillAdv.includes(best.skill)) adv = true;
    if (check.save && pas.saveAdv.includes(best.abil)) adv = true;
    const total = best.bonus + mods.reduce((s, m) => s + m.n, 0);
    const mode = adv && !dis ? 'adv' : dis && !adv ? 'dis' : 'normal';
    return { ...best, mods, total, mode, dc: check.dc };
  }

  previewCheck(check) {
    const s = this.checkSetup(check);
    return { label: s.label, who: s.who === this.state.pc ? null : s.who.name, dc: s.dc, bonus: s.total, mode: s.mode, chance: R.successChance(s.total, s.dc, s.mode) };
  }

  rollCheck(check) {
    const st = this.state;
    const s = this.checkSetup(check);
    let force = null;
    if (st.cheats.fixedRoll) force = st.cheats.fixedRoll;
    if (st.cheats.autoSuccess) force = 20;
    const roll = R.d20({ adv: s.mode === 'adv', dis: s.mode === 'dis', force });
    const total = roll.kept + s.total;
    const crit = roll.kept === 20;
    const fumble = roll.kept === 1;
    const success = crit || (!fumble && total >= s.dc);
    st.stats.rolls += 1;
    if (crit) st.stats.nat20 += 1;
    if (fumble) st.stats.nat1 += 1;
    if (success) st.stats.checksPassed += 1; else st.stats.checksFailed += 1;
    return {
      label: s.label, skill: s.skill, who: s.who.name, isPc: s.who === st.pc, dice: roll.dice, kept: roll.kept, mode: roll.mode,
      bonus: s.bonus, mods: s.mods, total, dc: s.dc, success, crit, fumble, divine: !!st.cheats.ascended,
      text: `${s.label} d20[${roll.kept}]${R.fmtMod(s.total)}=${total} 对 DC ${s.dc}`,
    };
  }

  // ---- choosing -----------------------------------------------------------
  choose(i) {
    const st = this.state;
    if (st.phase !== 'scene') return this.view();
    const sc = this.scene();
    const ch = (sc.choices || [])[i];
    if (!ch) return this.view();
    const cs = this.choiceState(sc, ch, i);
    if (!cs || cs.disabled) return this.view();
    this.snapshot();
    this.markRead(sc);
    st.pending = null;
    st.picked[cs.key] = (st.picked[cs.key] || 0) + 1;
    st.log.push({ t: 'choice', text: cs.text, scene: sc.id, date: st.date });
    if (st.log.length > 300) st.log.shift();
    let notes = [];
    if (ch.cost && !st.cheats.freeShop) {
      if (ch.cost.gold) notes = notes.concat(applyEffects([`gold -${ch.cost.gold}`], this.ctx));
      if (ch.cost.item) notes = notes.concat(applyEffects([`item -${ch.cost.item}`], this.ctx));
    }
    let branch = ch;
    let roll = null;
    if (ch.check) {
      roll = this.rollCheck(ch.check);
      branch = roll.success ? (ch.ok || {}) : (ch.fail || {});
      if (roll.crit && ch.crit) branch = ch.crit;
      if (roll.fumble && ch.fumble) branch = ch.fumble;
    }
    if (ch.check && ch.effects) notes = notes.concat(applyEffects(ch.effects, this.ctx));
    notes = notes.concat(applyEffects(branch.effects, this.ctx));
    const combat = branch.combat || (!ch.check && ch.combat) || null;
    const goto = branch.goto || (ch.check ? null : ch.goto) || null;
    // outcome prose: ok/fail branches use `text`; plain choices use `result` (their `text` is the button label)
    const outText = ch.check ? branch.text : ch.result;
    const paragraphs = this.paragraphs(outText ? (Array.isArray(outText) ? outText : [outText]) : []);
    if (roll || paragraphs.length) {
      const answer = { roll, paragraphs, goto, combat, outcome: roll ? (roll.success ? 'ok' : 'fail') : null };
      if (!combat && !st.pendingEnding && (!goto || goto === sc.id)) {   // we stay here: the answer and the options that are left share one page
        answer.goto = null;
        if (goto) return this.enter(goto, { notes, answer });
        st.phase = 'scene';
        st.pending = answer;
        st.notes = notes;
        this.emit('result', { stay: true });
        return this.view();
      }
      st.phase = 'result';
      st.pending = answer;
      st.notes = notes;
      this.emit('result', {});
      return this.view();
    }
    return this.follow(goto, combat, notes);
  }

  /** After a result screen. */
  proceed() {
    const st = this.state;
    if (st.phase === 'result' && st.pending) {
      const { goto, combat } = st.pending;
      st.pending = null;
      return this.follow(goto, combat, []);
    }
    if (st.phase === 'scene') {
      const sc = this.scene();
      if (sc.combat || sc.next) { this.snapshot(); this.markRead(sc); st.pending = null; }
      if (sc.combat) return this.beginCombat(sc.combat);
      if (sc.next) return this.enter(sc.next);
    }
    return this.view();
  }

  follow(goto, combat, notes) {
    const st = this.state;
    if (combat) return this.beginCombat(combat, notes);
    if (st.pendingEnding) { const id = st.pendingEnding; delete st.pendingEnding; const target = this.scenario.endingScenes && this.scenario.endingScenes[id]; if (target) return this.enter(target, { notes }); }
    if (goto) return this.enter(goto, { notes });
    // stay in the same scene (hub): re-render with notices
    st.phase = 'scene';
    st.notes = notes;
    return this.view();
  }

  // ---- combat -------------------------------------------------------------
  beginCombat(enc, notes) {
    const st = this.state;
    st.phase = 'combat';
    st.notes = notes || [];
    Combat.startCombat(this.ctx, enc);
    Combat.runUntilPlayer(this.ctx, this.manualCompanions);
    this.emit('combat', {});
    return this.view();
  }

  combatCheck() {
    return (check) => this.rollCheck(check);
  }

  /** Called by the UI once the player dismisses the end-of-combat summary. */
  finishCombat() {
    const st = this.state;
    const c = st.combat;
    if (!c || !c.over) return this.view();
    const enc = c.enc;
    const result = c.over;
    let out = result === 'win' ? enc.win : result === 'fled' ? (enc.fled || enc.lose) : enc.lose;
    let notes = (c.notes || []).slice();
    st.combat = null;
    st.phase = 'scene';
    if (result === 'win' && enc.reward) notes = notes.concat(applyEffects(enc.reward, this.ctx));
    if (out === undefined || out === null) {
      if (result === 'lose') { st.phase = 'gameover'; st.notes = notes; this.emit('gameover', {}); return { type: 'gameover', notes }; }
      st.notes = notes;
      return this.view();
    }
    if (typeof out === 'string') out = { goto: out };
    notes = notes.concat(applyEffects(out.effects, this.ctx));
    const paragraphs = this.paragraphs(out.text ? [].concat(out.text) : []);
    if (paragraphs.length) {
      st.phase = 'result';
      st.pending = { roll: null, paragraphs, goto: out.goto || null, combat: null, outcome: null };
      st.notes = notes;
      this.emit('result', { fight: result });
      return this.view();
    }
    if (out.goto) return this.enter(out.goto, { notes });
    st.notes = notes;
    return this.view();
  }

  // ---- endings ------------------------------------------------------------
  epilogue() {
    const sc = this.scenario;
    const id = this.state.ending;
    const def = (sc.endings && sc.endings[id]) || { title: '终章', text: [] };
    const slides = [];
    for (const s of sc.epilogues || []) {
      if (s.if !== undefined && !this.test(s.if)) continue;
      slides.push({ title: s.title ? this.interpolate(s.title) : null, art: s.art || null, paragraphs: this.paragraphs(Array.isArray(s.text) ? s.text : [s.text]) });
    }
    return { id, title: def.title, subtitle: def.subtitle || '', art: def.art || null, paragraphs: this.paragraphs(def.text), slides };
  }
}
