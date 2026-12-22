// Core engine smoke tests with a tiny in-memory data set. Run: node tools/test-core.mjs
import assert from 'node:assert/strict';
import * as R from '../js/core/rules.js';
import { evaluate, identifiers } from '../js/core/expr.js';
import { buildCharacter, newGame, makeGetter, exportCode, importCode, saveProblem, heroOf, setAscended } from '../js/core/state.js';
import { applyEffects, parseEffect, levelUp } from '../js/core/effects.js';
import { Engine } from '../js/core/engine.js';
import * as Combat from '../js/core/combat.js';
import { validateScenario } from './validate.mjs';

R.setRng(R.seededRng(42));

const db = {
  classes: {
    fighter: { id: 'fighter', name: '战士', hitDie: 10, primary: 'str', saves: ['str', 'con'], caster: null, tags: ['martial'],
      startEquip: { weapon: 'longsword', armor: 'chain', offhand: 'shield' }, startGold: 15,
      resources: { surge: { name: '动作如潮', max: 1, rest: 'short', minLevel: 2 } },
      features: { 1: ['second_wind'], 2: ['action_surge'], 5: ['extra_attack'] } },
    wizard: { id: 'wizard', name: '法师', hitDie: 6, primary: 'int', saves: ['int', 'wis'], caster: 'full', spellAbility: 'int', tags: ['caster'],
      startEquip: { weapon: 'staff' }, features: { 1: ['fire_bolt', 'magic_missile', 'sleep'], 3: ['scorch'], 5: ['fireball'] } },
    cleric: { id: 'cleric', name: '牧师', hitDie: 8, primary: 'wis', saves: ['wis', 'cha'], caster: 'full', spellAbility: 'wis', tags: ['caster', 'divine'],
      startEquip: { weapon: 'mace', armor: 'chain', offhand: 'shield' }, features: { 1: ['sacred_flame', 'cure_wounds', 'healing_word'] } },
  },
  races: { human: { id: 'human', name: '人类', abil: { str: 1, dex: 1, con: 1, int: 1, wis: 1, cha: 1 }, tags: ['human'] },
    elf: { id: 'elf', name: '精灵', abil: { dex: 2 }, tags: ['elf', 'longlived'], passives: { skill: { perception: 2 } } } },
  backgrounds: { soldier: { id: 'soldier', name: '老兵', profs: ['athletics', 'intimidation'] } },
  items: {
    longsword: { id: 'longsword', name: '长剑', weapon: { dmg: '1d8', type: 'slashing', props: ['versatile'] } },
    staff: { id: 'staff', name: '木杖', weapon: { dmg: '1d6', type: 'bludgeoning', props: [] } },
    mace: { id: 'mace', name: '钉头锤', weapon: { dmg: '1d6', type: 'bludgeoning', props: [] } },
    chain: { id: 'chain', name: '链甲', armor: { base: 16, dexCap: 0, type: 'heavy' } },
    shield: { id: 'shield', name: '盾牌', shield: 2 },
    potion: { id: 'potion', name: '治疗药水', use: { target: 'ally', heal: '2d4+2' } },
  },
  abilities: {
    second_wind: { id: 'second_wind', name: '回气', kind: 'feature', quick: true, target: 'self', heal: '1d10+lvl', cost: { uses: 1, per: 'short' } },
    action_surge: { id: 'action_surge', name: '动作如潮', kind: 'feature', quick: true, target: 'self', grantAction: true, cost: { res: 'surge', n: 1 } },
    extra_attack: { id: 'extra_attack', name: '额外攻击', kind: 'feature', passives: { extraAttack: 1 } },
    fire_bolt: { id: 'fire_bolt', name: '火焰箭', kind: 'spell', level: 0, target: 'enemy', attack: 'spell', dmg: '1d10', dmgByLevel: { 5: '2d10', 11: '3d10' }, dmgType: 'fire' },
    magic_missile: { id: 'magic_missile', name: '魔法飞弹', kind: 'spell', level: 1, cost: { slot: 1 }, target: 'enemy', dmg: '3d4+3', dmgType: 'force' },
    sleep: { id: 'sleep', name: '睡眠术', kind: 'spell', level: 1, cost: { slot: 1 }, target: 'enemies', maxTargets: 2, save: { abil: 'wis' }, apply: { cond: 'asleep', turns: 2 }, ai: 'control' },
    scorch: { id: 'scorch', name: '灼热射线', kind: 'spell', level: 2, cost: { slot: 2 }, target: 'enemy', attack: 'spell', hits: 3, dmg: '2d6', dmgType: 'fire' },
    fireball: { id: 'fireball', name: '火球术', kind: 'spell', level: 3, cost: { slot: 3 }, target: 'enemies', save: { abil: 'dex', half: true }, dmg: '8d6', dmgType: 'fire' },
    sacred_flame: { id: 'sacred_flame', name: '圣火', kind: 'spell', level: 0, target: 'enemy', save: { abil: 'dex' }, dmg: '1d8', dmgType: 'radiant' },
    cure_wounds: { id: 'cure_wounds', name: '疗伤术', kind: 'spell', level: 1, cost: { slot: 1 }, target: 'ally', heal: '1d8+mod', revive: true, ai: 'heal' },
    healing_word: { id: 'healing_word', name: '治愈真言', kind: 'spell', level: 1, cost: { slot: 1 }, quick: true, target: 'ally', heal: '1d4+mod', revive: true, ai: 'heal' },
  },
  conditions: {
    asleep: { id: 'asleep', name: '沉睡', bad: true, flags: { skip: true, advAgainst: true }, breakOnDamage: true },
    burning: { id: 'burning', name: '燃烧', bad: true, tick: { dmg: '1d4', type: 'fire' } },
    poisoned: { id: 'poisoned', name: '中毒', bad: true, flags: { disAttack: true }, endOn: 'save', saveAbil: 'con' },
  },
  enemies: {
    orc: { id: 'orc', name: '兽人战士', type: 'humanoid', hp: 15, ac: 13, init: 1, saves: { str: 3, con: 3 }, attacks: [{ name: '巨斧', hit: 5, dmg: '1d12+3', type: 'slashing' }], xp: 100 },
    goblin: { id: 'goblin', name: '地精', type: 'humanoid', hp: 7, ac: 14, init: 2, attacks: [{ name: '弯刀', hit: 4, dmg: '1d6+2', type: 'slashing' }, { name: '毒镖', hit: 4, dmg: '1d4+2', type: 'piercing', apply: { cond: 'poisoned', turns: 3, save: { abil: 'con', dc: 11 } } }], xp: 50, ai: 'cunning' },
  },
  companions: {
    ilse: { id: 'ilse', name: '伊尔瑟', race: 'human', cls: 'cleric', abil: { str: 12, dex: 10, con: 14, int: 10, wis: 16, cha: 12 }, profs: ['medicine', 'religion'], equip: { weapon: 'mace', armor: 'chain', offhand: 'shield' } },
  },
  codex: {},
};

const scenario = {
  id: 'test', era: 1444, coin: '金冠', startDate: '1444年11月11日',
  tracks: [{ key: 'order', name: '帝国秩序', start: 0, min: -5, max: 5 }],
  reputations: [{ key: 'empire', name: '帝国', start: 0 }],
  origins: [{ id: 'lorent', name: '洛伦特', startScene: 'a', start: { rep: { empire: 1 }, gold: 5 } }],
  factions: [],
  quests: { q1: { title: '第一桩差事' } },
  scenes: {
    a: { id: 'a', text: ['你好，{pc}。{?class == \'fighter\':你握紧了剑。|你握紧了法杖。}', { if: 'race == "elf"', text: '精灵专属段落。' }],
      first: ['quest q1 start', 'companion +ilse'],
      choices: [
        { text: '游说守卫', check: { skill: 'persuasion', dc: 10 }, ok: { text: '他让开了路。', effects: ['rep empire +1'], goto: 'b' }, fail: { text: '他不买账。', goto: 'fight' } },
        { text: '（战士）硬闯', req: "class == 'fighter'", reqText: '需要战士', goto: 'fight' },
        { text: '买药水', once: true, cost: { gold: 10 }, effects: ['item +potion 2'] },
        { text: '只有精灵看得见', if: "race == 'elf'", goto: 'b' },
      ] },
    fight: { id: 'fight', text: ['两个兽人拦住了去路。'], combat: { enemies: [{ id: 'orc', n: 2 }, { id: 'goblin', n: 1 }], win: { effects: ['world order +1'], goto: 'b' }, lose: 'dead',
      specials: [{ id: 'rock', name: '推落巨石', check: { skill: 'athletics', dc: 12 }, success: { text: '巨石滚落。', dmgAll: '2d6' }, fail: { text: '石头纹丝不动。' } }] } },
    b: { id: 'b', text: ['你到了城里。'], first: ['quest q1 done', 'level 3'], next: 'end' },
    dead: { id: 'dead', text: ['你死了。'], ending: 'death' },
    end: { id: 'end', text: ['故事结束。'], ending: 'good' },
  },
  endings: { good: { title: '好结局', text: ['不错。'] }, death: { title: '身亡', text: ['可惜。'] } },
  epilogues: [{ if: 'world.order > 0', title: '秩序', text: ['帝国稳住了。'] }, { if: 'world.order <= 0', title: '动荡', text: ['帝国晃了晃。'] }],
};

// --- expr
const g0 = (p) => ({ 'flag.a': true, 'rep.x': 3, class: 'wizard', level: 4 }[p]);
assert.equal(evaluate("flag.a && rep.x >= 2", g0), true);
assert.equal(evaluate("class in ['wizard','sorcerer'] && !(level < 3)", g0), true);
assert.equal(evaluate("flag.b || rep.x + 1 == 4", g0), true);
assert.equal(evaluate("class != 'wizard'", g0), false);
assert.equal(evaluate(undefined, g0), true);
assert.deepEqual(identifiers("flag.a && rep.x > 1"), ['flag.a', 'rep.x']);
assert.throws(() => evaluate("flag.a &&", g0));

// --- rules
assert.equal(R.abilMod(15), 2); assert.equal(R.abilMod(8), -1); assert.equal(R.profBonus(5), 3);
assert.ok(R.rollDice('2d6+3').total >= 5); assert.equal(R.rollDice('2d6+mod', { mod: 3 }, { max: true }).total, 15);
assert.deepEqual(R.slotsFor('full', 5), [4, 3, 2]);
assert.throws(() => parseEffect('bogus 1'));

// --- character
const pc = buildCharacter(db, { name: '阿尔文', cls: 'fighter', race: 'human', background: 'soldier', abil: { str: 15, dex: 13, con: 14, int: 10, wis: 12, cha: 8 }, profs: ['perception'] });
assert.equal(pc.abil.str, 16); assert.equal(pc.maxHp, 10 + 2); assert.equal(R.armorClass(pc, db), 18);
assert.ok(pc.profs.includes('athletics'));
const state = newGame(db, scenario, { originId: 'lorent', character: pc });
assert.equal(state.rep.empire, 1); assert.equal(state.gold, 20);
const eng = new Engine(db, scenario, state);
let v = eng.start();
assert.equal(v.type, 'scene'); assert.ok(v.paragraphs[0].text.includes('阿尔文') && v.paragraphs[0].text.includes('握紧了剑'));
assert.equal(v.paragraphs.length, 1);
assert.equal(v.choices.length, 3, 'elf-only choice hidden');
assert.ok(state.party.includes('ilse')); assert.equal(state.quests.q1.stage, 1);
// buy potions (hub choice stays in scene)
v = eng.choose(2);
assert.equal(state.inv.potion, 2); assert.equal(state.gold, 10); assert.equal(v.type, 'scene'); assert.equal(v.choices.length, 2);
// undo
assert.ok(eng.undo()); assert.equal(eng.state.gold, 20); assert.equal(eng.state.inv.potion, undefined);
eng.choose(2);
// save code round trip
const code = exportCode(eng.state); const back = importCode(code); assert.equal(back.pc.name, '阿尔文'); assert.equal(back.gold, 10);
// force fight
v = eng.choose(1);
assert.equal(v.type, 'scene'); assert.ok(v.fight);
v = eng.proceed();
assert.equal(v.type, 'combat');
let guard = 0;
while (!eng.state.combat.over && guard++ < 200) {
  const c = eng.state.combat;
  const acts = Combat.availableActions(eng.ctx);
  assert.ok(acts.attack);
  if (guard === 1) { const r = Combat.useSpecial(eng.ctx, 'rock', eng.combatCheck()); assert.ok(r); }
  else {
    const sw = acts.abilities.find((a) => a.id === 'second_wind' && !a.disabled);
    if (sw && eng.state.pc.hp < 6) Combat.useAbility(eng.ctx, Combat.currentUnit(c), 'second_wind');
    const foe = Combat.living(c, 'enemy')[0];
    if (foe) Combat.attackAction(eng.ctx, foe.uid);
  }
  if (!c.over) { Combat.endTurn(eng.ctx); Combat.runUntilPlayer(eng.ctx); }
}
assert.ok(eng.state.combat.over, 'combat finished');
console.log('combat result:', eng.state.combat.over, 'rounds:', eng.state.combat.round, 'log lines:', eng.state.combat.log.length);
console.log(eng.state.combat.log.slice(0, 14).map((l) => '  ' + l.text).join('\n'));
v = eng.finishCombat();
if (v.type === 'ending') { assert.equal(v.ending, 'death'); }
else {
  assert.equal(eng.state.scene, 'b'); assert.equal(eng.state.world.order, 1);
  assert.ok(eng.state.pc.pendingLevels >= 1);
  while (eng.state.pc.pendingLevels > 0) levelUp(eng.state, db, {});
  assert.equal(eng.state.pc.level, 3);
  v = eng.proceed();
  assert.equal(v.type, 'ending');
  const ep = eng.epilogue(); assert.equal(ep.title, '好结局'); assert.equal(ep.slides.length, 1); assert.equal(ep.slides[0].title, '秩序');
}
// wizard fight with spells, cheats
R.setRng(R.seededRng(7));
const wz = buildCharacter(db, { name: '梅拉', gender: 'f', cls: 'wizard', race: 'elf', level: 5, abil: { str: 8, dex: 14, con: 13, int: 16, wis: 12, cha: 10 } });
assert.deepEqual(wz.slots, [4, 3, 2]);
const st2 = newGame(db, scenario, { originId: 'lorent', character: wz });
const e2 = new Engine(db, scenario, st2);
v = e2.start();
assert.equal(v.choices.length, 4, 'elf sees the elf option; fighter option shown disabled');
assert.ok(v.choices.find((c) => c.disabled === '需要战士'));
assert.equal(v.paragraphs.length, 2);
e2.state.scene = 'fight'; e2.enter('fight'); e2.proceed();
const c2 = e2.state.combat;
guard = 0;
while (!c2.over && guard++ < 100) {
  const u = Combat.currentUnit(c2);
  const acts = Combat.availableActions(e2.ctx);
  const fb = acts.abilities.find((a) => a.id === 'fireball');
  if (fb && !fb.disabled) Combat.useAbility(e2.ctx, u, 'fireball'); else Combat.useAbility(e2.ctx, u, 'fire_bolt', (Combat.living(c2, 'enemy')[0] || {}).uid);
  if (!c2.over) { Combat.endTurn(e2.ctx); Combat.runUntilPlayer(e2.ctx); }
}
assert.ok(c2.over);
assert.ok(wz.slots[2] < 2, 'fireball spent a 3rd-level slot');
console.log('wizard combat:', c2.over, 'rounds', c2.round);
// cheats: god mode + one hit
const st3 = newGame(db, scenario, { originId: 'lorent', character: buildCharacter(db, { name: 'X', cls: 'fighter', race: 'human', abil: { str: 8, dex: 8, con: 8, int: 8, wis: 8, cha: 8 } }) });
st3.cheats.god = true; st3.cheats.oneHit = true;
const e3 = new Engine(db, scenario, st3);
e3.start(); e3.state.scene = 'fight'; e3.enter('fight'); e3.proceed();
guard = 0;
while (!e3.state.combat.over && guard++ < 100) { const foe = Combat.living(e3.state.combat, 'enemy')[0]; Combat.attackAction(e3.ctx, foe.uid); if (!e3.state.combat.over) { Combat.endTurn(e3.ctx); Combat.runUntilPlayer(e3.ctx); } }
assert.equal(e3.state.combat.over, 'win'); assert.equal(e3.state.pc.hp, e3.state.pc.maxHp, 'god mode: no damage taken');
// getter
const get = makeGetter(e3.state, db, scenario);
assert.equal(get('class'), 'fighter'); assert.equal(get('era'), 1444); assert.equal(get('is.martial'), true); assert.equal(get('skill.athletics'), -1);

// --- aftermath text and mid-fight beats
R.setRng(R.seededRng(11));
/** Start a fight by itself: 100 hp boss who cannot hurt anyone, one companion. Strikes are made with `hit`. */
const dummy = (id, hp) => ({ id, name: id === 'boss' ? '裂牙' : '杂兵', type: 'humanoid', hp, ac: 1, init: -50, saves: { wis: 30 }, attacks: [{ name: '推', hit: -50, dmg: '1' }], xp: 10 });
const bdb = { ...db, enemies: { ...db.enemies, boss: dummy('boss', 100), minion: dummy('minion', 10) } };
function brawl(enc) {
  const sc = { ...scenario, scenes: { ...scenario.scenes, brawl: { id: 'brawl', text: ['开打。'], combat: { enemies: [{ id: 'boss' }], win: 'b', ...enc } } } };
  const st = newGame(bdb, sc, { originId: 'lorent', character: buildCharacter(bdb, { name: '甲', cls: 'fighter', race: 'human', abil: { str: 10, dex: 10, con: 16, int: 10, wis: 10, cha: 10 } }) });
  const e = new Engine(bdb, sc, st);
  applyEffects(['companion +ilse'], e.ctx);
  st.companions.ilse.abil.dex = -200;   // hero first, then the boss, then her: nobody else lands a blow while the hero acts
  e.enter('brawl'); e.proceed();
  const c = st.combat;
  const unit = (k) => Object.values(c.units).find((u) => u.defId === k || u.sheet === k);
  // a blow of exactly n points, through the public ability call
  const strike = (from, to, n) => {
    bdb.abilities.t_hit = { id: 't_hit', name: '一击', kind: 'feature', target: to === 'foes' ? 'enemies' : 'enemy', dmg: String(n), dmgType: 'force' };
    Combat.useAbility(e.ctx, from, 't_hit', to === 'foes' ? null : unit(to).uid);
  };
  const shown = () => c.cards.map((x) => x.paragraphs.map((p) => p.text).join('/'));
  const read = () => { const s = shown(); while (c.cards.length) Combat.dismissCard(e.ctx); return s; };
  const round = () => { const n = c.round; for (let i = 0; i < 20 && c.round === n && !c.over; i++) { Combat.endTurn(e.ctx); } };
  return { e, st, c, unit, shown, read, round, hit: (to, n) => strike(unit('pc'), to, n), hurt: (to, n) => strike(unit('boss'), to, n) };
}
// malformed "when"
for (const w of ['round 2', 'foe 50%', 'foe:boss 30%', 'hero 25%', 'foes 1', 'ally down']) assert.ok(Combat.parseWhen(w), w);
for (const w of ['round', 'round 0', 'foe 50', 'foe 150%', 'foe: 50%', 'hero:x 5%', 'foes', 'ally', undefined]) assert.equal(Combat.parseWhen(w), null, String(w));
// intro as paragraphs: conditions, tokens and speakers work, and it is shown on a card
let b = brawl({ intro: ['{pc}站住了。', { if: 'flag.nope', text: '不该出现' }, { speaker: '裂牙', text: '来吧。' }] });
assert.deepEqual(b.read(), ['甲站住了。/来吧。']); assert.equal(b.c.log[1].text, '裂牙：来吧。');
b = brawl({ intro: '一句话。' }); assert.equal(b.c.cards.length, 0); assert.equal(b.c.log[0].text, '一句话。');
// round N; effects run before the text; each beat fires once
b = brawl({ beats: [{ when: 'round 1', text: '一' }, { when: 'round 2', effects: ['flag r2', 'gold +3'], text: [{ if: 'flag.r2', speaker: '裂牙', text: '二', cls: 'blow' }] }] });
assert.deepEqual(b.read(), ['一']); const gold0 = b.st.gold;
b.round(); assert.equal(b.c.cards[0].paragraphs[0].cls, 'blow'); assert.deepEqual(b.read(), ['二']); assert.equal(b.st.gold, gold0 + 3);
b.round(); assert.deepEqual(b.read(), []);
// foe N%: several thresholds in one blow go in order, whatever the order in the list
const steps3 = [{ when: 'foe 25%', text: '25' }, { when: 'foe 75%', text: '75' }, { when: 'foe 50%', text: '50' }];
b = brawl({ beats: steps3 });
b.hit('boss', 24); assert.deepEqual(b.read(), []);
b.hit('boss', 1); assert.deepEqual(b.read(), ['75']);
b.hit('boss', 60); assert.deepEqual(b.read(), ['50', '25']);
b.hit('boss', 5); assert.deepEqual(b.read(), []);
// a killing blow skips them, except those marked even_if_dead
b = brawl({ beats: [...steps3, { when: 'foe 10%', even_if_dead: true, text: '遗言' }] });
b.hit('boss', 100); assert.equal(b.c.over, 'win'); assert.deepEqual(b.shown(), ['遗言']);
// second phase: he gets up again
b = brawl({ beats: [{ when: 'foe 0%', even_if_dead: true, text: '再起', healFoe: '40' }, { when: 'foe 30%', text: '30' }] });
b.hit('boss', 100); assert.equal(b.c.over, null); assert.equal(b.unit('boss').hp, 40); assert.deepEqual(b.read(), ['再起']);
b.hit('boss', 15); assert.deepEqual(b.read(), ['30']);
// foe:<id> N%, foes N, summon (names stay distinct, also after loading a save in the middle of the fight)
b = brawl({ enemies: [{ id: 'boss' }, { id: 'minion' }], beats: [{ when: 'foe:minion 50%', text: '杂兵伤了' }, { when: 'foes 1', text: '只剩他', summon: [{ id: 'minion', n: 2 }] }, { when: 'foes 0', text: '清场' }] });
b.hit('boss', 60); assert.deepEqual(b.read(), []);
b.hit('minion', 5); assert.deepEqual(b.read(), ['杂兵伤了']);
b.hit('minion', 5); assert.deepEqual(b.read(), ['只剩他']);
assert.deepEqual(Combat.living(b.c, 'enemy').map((u) => u.name), ['裂牙', '杂兵甲', '杂兵乙']); assert.equal(new Set(b.c.order).size, b.c.order.length);
b.hit('foes', 99); assert.equal(b.c.over, 'win'); assert.deepEqual(b.shown(), ['清场']);
// hero N% and ally down
b = brawl({ beats: [{ when: 'hero 50%', text: '主角重伤' }, { when: 'ally down', text: '同伴倒下' }] });
b.hurt('pc', 1); assert.deepEqual(b.read(), []);
b.hurt('pc', Math.ceil(b.st.pc.maxHp / 2)); assert.deepEqual(b.read(), ['主角重伤']);
b.hurt('ilse', 99); assert.deepEqual(b.read(), ['同伴倒下']); assert.equal(b.c.over, null);
// conditions, damage and healing
b = brawl({ beats: [{ when: 'round 2', applyFoes: { cond: 'burning', turns: 3 }, applyParty: { cond: 'poisoned', turns: 2 }, dmgFoes: '20 fire', dmgParty: '1' }, { when: 'foe 50%', healFoe: '30' }] });
b.round();
assert.equal(b.unit('boss').hp, 80); assert.ok(b.unit('boss').conds.some((x) => x.id === 'burning')); assert.ok(b.unit('pc').conds.some((x) => x.id === 'poisoned'));
assert.equal(b.st.pc.hp, b.st.pc.maxHp - 1); assert.ok(b.c.log.some((l) => l.text.includes('20 点火焰伤害'))); assert.equal(b.c.cards.length, 0, 'a beat without text shows no card');
b.hit('boss', 35); assert.equal(b.unit('boss').hp, 75);
// end stops the fight at once, and later beats stay silent
for (const end of ['win', 'lose', 'fled']) {
  b = brawl({ beats: [{ when: 'foe 50%', text: '停手', end }, { when: 'foe 20%', text: '不该出现' }], lose: { goto: 'dead' }, fled: { goto: 'a' } });
  b.hit('boss', 90); assert.equal(b.c.over, end); assert.deepEqual(b.shown(), ['停手']);
}
// two ways to name the same enemy still go from high to low
b = brawl({ beats: [{ when: 'foe:boss 30%', text: '30' }, { when: 'foe 60%', text: '60' }] });
b.hit('boss', 80); assert.deepEqual(b.read(), ['60', '30']);
// thresholds jumped over by the blow that ended the first phase do not play in the second
b = brawl({ beats: [...steps3, { when: 'foe 0%', even_if_dead: true, text: '再起', healFoe: '40' }] });
b.hit('boss', 100); assert.deepEqual(b.read(), ['再起']);
b.hit('boss', 5); assert.deepEqual(b.read(), []);
b.hit('boss', 15); assert.deepEqual(b.read(), ['25']);
// a beat strikes down the one whose turn it is: hero and companion both stop, and nobody is left waiting
b = brawl({ beats: [{ when: 'foe 90%', dmgParty: '1' }] });
b.st.pc.hp = 1; b.hit('boss', 20); assert.equal(b.c.over, null); assert.equal(Combat.canAct(b.c), false);
b = brawl({ beats: [{ when: 'foe 99%', dmgParty: '500' }] });
b.st.cheats.immortal = true; Object.assign(b.st.companions.ilse, { cls: 'fighter', level: 12 });   // two or more strikes a turn
for (let i = 0; i < 6 && !b.unit('ilse').down; i++) { Combat.endTurn(b.e.ctx); Combat.runUntilPlayer(b.e.ctx); }
const fell = b.c.log.findIndex((l) => l.cls === 'down');
assert.ok(fell > 0, 'she fell to the beat'); assert.ok(!b.c.log.slice(fell).some((l) => l.text.startsWith(b.unit('ilse').name + '用')), 'and struck no more');
// healing effects in a beat get the fallen back on their feet
b = brawl({ beats: [{ when: 'ally down', effects: ['heal 2d8'], text: '起来' }] });
b.hurt('ilse', 99); assert.equal(b.unit('ilse').down, false); assert.ok(b.st.companions.ilse.hp > 0);
// a full field, reinforcements in the middle of a companion's turn, and names beyond the eighth
b = brawl({ enemies: [{ id: 'boss' }, { id: 'minion', n: 8 }], beats: [{ when: 'round 2', summon: [{ id: 'minion', n: 8 }] }] });
b.round(); assert.equal(Combat.living(b.c, 'enemy').length, 17); assert.equal(new Set(Combat.unitsOf(b.c, 'enemy').map((u) => u.name)).size, 17);
b.round(); assert.equal(b.c.round, 3);
// a queued beat after one that ends the fight; invincible and ascended heroes
b = brawl({ beats: [{ when: 'foe 50%', text: '走', end: 'fled' }, { when: 'foe 50%', text: '不该出现', summon: [{ id: 'minion' }] }], lose: { text: '退了。', goto: 'dead' } });
b.hit('boss', 60); assert.deepEqual(b.read(), ['走']); assert.equal(b.e.finishCombat().paragraphs[0].text, '退了。', 'fled falls back to lose');
b = brawl({ beats: [{ when: 'round 2', dmgParty: '500', applyParty: { cond: 'poisoned', turns: 2 }, text: '崩塌' }, { when: 'hero 50%', text: '不该出现' }] });
b.st.cheats.god = true; b.round(); assert.deepEqual(b.read(), ['崩塌']); assert.equal(b.st.pc.hp, b.st.pc.maxHp); assert.equal(b.unit('pc').conds.length, 0);
b = brawl({ beats: [{ when: 'round 2', dmgParty: '500', text: '崩塌' }] });
b.st.cheats.ascended = true; b.round(); b.read(); assert.equal(b.c.over, null); assert.equal(b.st.pc.hp, b.st.pc.maxHp);
// the fight waits while a card is on screen, also across a save
b = brawl({ beats: [{ when: 'round 1', text: '等等' }] });
const parked = importCode(exportCode(b.st)); assert.equal(parked.combat.cards.length, 1);
const turn = b.c.turn; Combat.runUntilPlayer(b.e.ctx); assert.equal(b.c.turn, turn); b.read(); assert.ok(Combat.currentUnit(b.c).isPc);
// a stunt may answer with story paragraphs, with conditions and speakers
b = brawl({ specials: [{ id: 'table', name: '掀桌子', success: { text: ['桌子翻了。', { if: 'flag.nobody', text: '不该出现' }, { speaker: '伊尔瑟', text: '{pc}，接着！' }] } }] });
b.read(); Combat.useSpecial(b.e.ctx, 'table', () => ({ success: true }));
assert.deepEqual(b.c.log.filter((l) => l.cls === 'special').slice(-2).map((l) => l.text), ['桌子翻了。', '伊尔瑟：甲，接着！']);
// tracks: the notice shows both values, a clock the player has not been shown stays silent
{
  const st = newGame(db, scenario, { originId: 'lorent', character: wz });
  const sc = { ...scenario, tracks: [{ key: 'left', name: '还剩几天', start: 7, min: 0, max: 7 }, { key: 'clock', name: '暗钟', start: 0, min: 0, max: 9, hidden: true, revealFlag: 'told' }, { key: 'fear', name: '五国怕你', start: 0, min: 0, max: 10, labels: ['没听说过', '当笑话讲', '绕着走', '不敢抬头', '听见名字就停手'] }] };
  st.world.left = 7; st.world.clock = 0; const run = (list) => applyEffects(list, { state: st, db, scenario: sc }).map((n) => n.text);
  assert.deepEqual(run(['world left -2', 'world clock +1']), ['局势：还剩几天 7 → 5']); assert.deepEqual(run(['world left -9', 'world left -1', 'flag told', 'world clock +2']), ['局势：还剩几天 5 → 0', '局势：暗钟 1 → 3']);
  // a track with words speaks in words, and in numbers only while the word stays the same
  st.world.fear = 0; assert.deepEqual(run(['world fear +2', 'world fear +1', 'world fear +7']), ['五国怕你：没听说过 → 当笑话讲', '局势：五国怕你 2 → 3', '五国怕你：当笑话讲 → 听见名字就停手']);
}
// aftermath: effects first, then the text on a result page, then goto
b = brawl({ win: { effects: ['flag won'], text: ['{pc}收了刀。', { if: 'flag.won', speaker: '伊尔瑟', text: '结束了。' }], goto: 'b' } });
b.hit('boss', 100); v = b.e.finishCombat();
assert.equal(v.type, 'result'); assert.deepEqual(v.paragraphs.map((p) => p.text), ['甲收了刀。', '结束了。']); assert.equal(b.st.scene, 'brawl');
assert.equal(new Engine(bdb, b.e.scenario, importCode(exportCode(b.st))).start().type, 'result', 'the page survives a reload');
v = b.e.proceed(); assert.equal(v.id, 'b');
b = brawl({ beats: [{ when: 'round 1', end: 'fled' }], lose: { text: '你退了回去。', goto: 'dead' } });
v = b.e.finishCombat(); assert.equal(v.type, 'result'); assert.equal(b.e.proceed().type, 'ending');
// the validator reports mistakes in the new fields instead of crashing on them
const wrong = (enc, re) => { const sc = { ...scenario, scenes: { ...scenario.scenes, brawl: { id: 'brawl', text: ['开打。'], combat: { enemies: [{ id: 'goblin' }], win: 'b', ...enc } } } }; const r = validateScenario(sc, db); assert.ok(r.errors.some((x) => re.test(x)), `${re}: ${r.errors}`); };
wrong({ beats: [null] }, /must be an object/);
wrong({ beats: [{ when: 'foe 50', text: '一' }] }, /bad when/);
wrong({ beats: [{ when: 'foe:nobody 50%', text: '一' }] }, /unknown enemy "nobody"/);
wrong({ beats: [{ when: 'round 2', summon: [null] }] }, /unknown enemy/);
wrong({ beats: [{ when: 'round 2', summon: [{ id: 'goblin', n: '两' }] }] }, /enemy count/);
wrong({ beats: [{ when: 'round 2', applyFoes: { cond: 'nothing' } }] }, /unknown condition "nothing"/);
wrong({ beats: [{ when: 'round 2', applyFoes: { cond: 'burning', turns: '两' } }] }, /turns/);
wrong({ beats: [{ when: 'round 2', effects: ['flg x'] }] }, /unknown effect/);
wrong({ lose: { text: '输了。' } }, /lose needs goto/);
// the chapter card belongs to the first arrival, not to every return to a hub after a choice
const hub = new Engine(db, { ...scenario, scenes: { ...scenario.scenes, hub: { id: 'hub', chapter: '第一幕 · 桥', text: ['桥。'], choices: [{ text: '看看', result: '水很急。' }] } } }, newGame(db, scenario, { originId: 'lorent', character: wz }));
assert.equal(hub.enter('hub').chapterOpens, true); hub.choose(0); assert.equal(hub.proceed().chapterOpens, false); assert.equal(hub.enter('hub').chapterOpens, false);

// --- a page announces only the codex entries it speaks of, and tokens may stand inside a condition
{
  const sc = { ...scenario, codex: { tower: { title: '白塔', text: ['…'] }, king: { title: '受慑者卡斯坦五十三世', text: ['…'] }, tide: { title: '绿潮', text: ['…'] } },
    scenes: { ...scenario.scenes, c1: { id: 'c1', first: ['codex tower', 'codex king', 'codex tide', 'gold +5'], text: ['卡斯坦五十三世抬起头。', { speaker: '他', text: '{?flag.met:{pc}，{ta}又来了，{?flag.twice:第三次|第二次}。|你是谁？}' }], choices: [{ text: '走', goto: 'b' }] } } };
  const e = new Engine(db, sc, newGame(db, sc, { originId: 'lorent', character: buildCharacter(db, { name: '甲', cls: 'fighter', race: 'human', abil: { str: 10, dex: 10, con: 10, int: 10, wis: 10, cha: 10 } }) }));
  let v = e.enter('c1'); assert.deepEqual(v.notes.map((n) => n.id || n.kind), ['king', 'good']); assert.ok(e.state.codex.tower && e.state.codex.tide, 'the others are filed all the same');
  assert.equal(v.paragraphs[1].text, '你是谁？'); e.state.flags.met = true; assert.match(e.view().paragraphs[1].text, /^[^{}|]+，[他她]又来了，第二次。$/); e.state.flags.twice = true; assert.match(e.view().paragraphs[1].text, /第三次。$/);
}

// --- staying in a scene: the answer and the options that are left share one page, and nothing is told twice
{
  const sc = { ...scenario, scenes: {
    s1: { id: 's1', text: ['门开着。', { if: '!flag.asked', text: '他在等你开口。' }, { if: 'flag.asked', text: '他扭过头去。' }, '灯灭了。'], choices: [
      { text: '问他', once: true, effects: ['flag asked'], result: ['“别问。”'] }, { text: '再问', once: true, goto: 's1', result: '“滚。”' },
      { text: '试试', once: true, check: { skill: 'stealth', dc: 1 }, ok: { text: '成了。' }, fail: { text: '没成。' } }, { text: '走', result: '你走了。', goto: 's2' }] },
    s2: { id: 's2', text: ['街上。'], choices: [{ text: '回去', goto: 's1' }] } } };
  const texts = (list) => list.map((p) => p.text);
  const e = new Engine(db, sc, newGame(db, scenario, { originId: 'lorent', character: wz }));
  let v = e.enter('s1'); assert.deepEqual(texts(v.paragraphs), ['门开着。', '他在等你开口。', '灯灭了。']); assert.equal(v.earlier, undefined); assert.equal(v.answer, undefined);
  v = e.choose(0); assert.equal(v.type, 'scene'); assert.deepEqual(texts(v.answer.paragraphs), ['“别问。”']); assert.deepEqual(texts(v.paragraphs), ['他扭过头去。'], 'only what is new');
  assert.deepEqual(texts(v.earlier), ['门开着。', '灯灭了。']); assert.deepEqual(v.choices.map((c) => c.i), [1, 2, 3]);
  const back = new Engine(db, sc, importCode(exportCode(e.state))).start(); assert.deepEqual([texts(back.answer.paragraphs), texts(back.paragraphs), texts(back.earlier)], [['“别问。”'], ['他扭过头去。'], ['门开着。', '灯灭了。']], 'the page survives a reload');
  v = e.choose(1); assert.deepEqual([texts(v.answer.paragraphs), v.paragraphs, e.state.visited.s1], [['“滚。”'], [], 2], 'an option that leads back into its own scene');
  v = e.choose(2); assert.ok(v.answer.roll); assert.equal(v.answer.outcome, v.answer.roll.success ? 'ok' : 'fail');
  assert.equal(e.undo(), true); assert.deepEqual(texts(e.view().answer.paragraphs), ['“滚。”'], 'undo brings back the page before');
  v = e.choose(3); assert.equal(v.type, 'result'); v = e.proceed(); assert.equal(v.id, 's2'); assert.equal(v.answer, undefined);
  v = e.choose(0); assert.equal(v.id, 's1'); assert.deepEqual(texts(v.paragraphs), ['灯灭了。'], 'back soon: the last line as a reminder'); assert.deepEqual(texts(v.earlier), ['门开着。', '他扭过头去。']);
  assert.equal(e.undo() && e.undo() && e.undo() && e.undo(), true); v = e.view(); assert.equal(v.earlier, undefined, 'undone means unread'); assert.equal(v.paragraphs.length, 3);
  for (let i = 0; i < 12; i++) { sc.scenes['far' + i] = { id: 'far' + i, text: ['路。'], choices: [{ text: '走', goto: i < 11 ? 'far' + (i + 1) : 's1' }] }; }
  e.choose(0); e.enter('far0'); for (let i = 0; i < 12; i++) v = e.choose(0);
  assert.equal(v.id, 's1'); assert.equal(v.earlier, undefined, 'after a long way round the scene is told in full again');
}

// --- saves from before a campaign was rewritten
const old = importCode(exportCode(newGame(db, scenario, { originId: 'lorent', character: wz })));
assert.equal(old.rev, 0); assert.equal(saveProblem(old, scenario), null);
assert.equal(saveProblem(old, { ...scenario, rev: 2 }), 'rev');
assert.equal(newGame(db, { ...scenario, rev: 2 }, { character: wz }).rev, 2);
delete old.rev; assert.equal(saveProblem(old, scenario), null, 'saves without rev still load'); assert.equal(saveProblem(old, { ...scenario, rev: 1 }), 'rev');
old.scene = 'gone'; assert.equal(saveProblem(old, scenario), 'scene');
old.pc.level = 9; old.pc.learned.push('fireball');
assert.equal(heroOf(old).level, 5, 'the hero as first created'); assert.deepEqual(heroOf(old).learned, []);
// a fight or a result page in the save may lead to a scene that is gone
b = brawl({ win: { text: '赢了。', goto: 'b' } });
const lost = { ...b.e.scenario, scenes: { ...b.e.scenario.scenes } }; delete lost.scenes.b;
assert.equal(saveProblem(b.st, b.e.scenario), null); assert.equal(saveProblem(b.st, lost), 'scene');
b.hit('boss', 100); b.e.finishCombat(); assert.equal(saveProblem(b.st, lost), 'scene');
assert.ok(buildCharacter(db, { ...heroOf(old), equip: { weapon: 'no_such_item' } }).equip.weapon in db.items, 'lost gear is replaced by the starting gear');
delete old.hero; const reborn = buildCharacter(db, heroOf(old));
assert.equal(reborn.level, 1); assert.equal(reborn.name, '梅拉'); assert.deepEqual(reborn.abil, wz.abil); assert.equal(reborn.equip.weapon, 'staff');

// --- the story so far
{
  const say = (text) => ({ text: [text], choices: [{ text: '走', goto: 'r2' }] });
  const sc = { ...scenario, scenes: {
    r1: { id: 'r1', chapter: '序章 · 桥', ...say('一') },
    r2: { id: 'r2', text: ['二'], choices: [{ text: '放人', effects: ['flag spared'], goto: 'r3' }, { text: '杀', goto: 'r3' }] },
    r3: { id: 'r3', chapter: '第一幕 · 城', text: ['三'], choices: [{ text: '走', goto: 'r4' }] },
    r4: { id: 'r4', text: ['四'], ending: 'fin' } },
  recap: { r1: '{pc}过了桥。', r2: [{ if: 'flag.spared', text: '你放了他。' }, { if: '!flag.spared', text: '你杀了他。' }], r3: '城门开了。', r4: '完了。' } };
  const e = new Engine(db, sc, newGame(db, scenario, { originId: 'lorent', character: wz }));
  e.enter('r1'); assert.deepEqual(e.recap(), [], 'the scene on screen is not told in advance');
  e.choose(0); if (e.state.phase === 'result') e.proceed();
  assert.deepEqual(e.recap().map((g) => [g.chapter, g.lines.map((l) => l.text)]), [['序章 · 桥', [`${wz.name}过了桥。`]]]);
  e.choose(0); if (e.state.phase === 'result') e.proceed();
  const saved = new Engine(db, sc, importCode(exportCode(e.state)));
  assert.deepEqual(saved.recap().map((g) => g.lines.map((l) => l.text)), [[`${wz.name}过了桥。`, '你放了他。']], 'the lines follow the choices and survive a save');
  e.choose(0); if (e.state.phase === 'result') e.proceed();
  assert.deepEqual(e.recap().map((g) => g.chapter), ['序章 · 桥', '第一幕 · 城']);
  assert.equal(e.recap()[1].lines.at(-1).text, '完了。', 'an ending counts as told');
  assert.deepEqual(new Engine(db, scenario, newGame(db, scenario, { originId: 'lorent', character: wz })).recap(), [], 'campaigns without lines have no story page');
  const bad = validateScenario({ ...sc, recap: { nowhere: '没有这一场。', r1: '{没有}' } }, db);
  assert.ok(bad.errors.some((x) => /recap nowhere: no such scene/.test(x)) && bad.errors.some((x) => /recap r1: unknown token/.test(x)) && bad.warnings.some((x) => /recap: 3 scene\(s\) without a line/.test(x)), `${bad.errors} ${bad.warnings}`);
}
// --- a fight that the clock ends as lost: a mortal loses it, a god does not
{
  const enc = { title: '三下', enemies: [{ id: Object.keys(db.enemies)[0], hpMult: 50 }], rounds: 1, roundsOutcome: 'lose', win: { goto: 'z2' }, lose: { goto: 'z3' } };
  const sc = { ...scenario, scenes: { z1: { id: 'z1', text: ['一'], choices: [{ text: '打', combat: enc }] }, z2: { id: 'z2', text: ['赢'], choices: [{ text: '走', goto: 'z1' }] }, z3: { id: 'z3', text: ['输'], choices: [{ text: '走', goto: 'z1' }] } } };
  for (const god of [false, true]) {
    const st = newGame(db, scenario, { originId: 'lorent', character: wz }); if (god) setAscended(st, db, true); else st.cheats.god = true;
    const e = new Engine(db, sc, st); e.enter('z1'); e.choose(0);
    for (let i = 0; i < 40 && !e.state.combat.over; i++) { Combat.endTurn(e.ctx); Combat.runUntilPlayer(e.ctx, false); }
    assert.equal(e.state.combat.over, god ? 'win' : 'lose', god ? 'a god is not beaten by the clock' : 'the clock beats a mortal');
  }
}

// --- a fight lost and fought again on the spot gets easier, so that nobody is stuck before the last boss
{
  const enc = { title: '那条腿', enemies: [{ id: Object.keys(db.enemies)[0], hpMult: 50 }], rounds: 1, roundsOutcome: 'lose', win: { goto: 'z1' }, lose: { goto: 'z1' } };
  const sc = { ...scenario, scenes: { z1: { id: 'z1', text: ['一'], choices: [{ text: '打', combat: enc }] } } };
  const st = newGame(db, scenario, { originId: 'lorent', character: wz }); st.cheats.god = true;
  const e = new Engine(db, sc, st); e.enter('z1'); const hp = [];
  for (let n = 0; n < 6; n++) {
    e.choose(0); const c = e.state.combat; hp.push(Object.values(c.units).find((u) => u.side === 'enemy').maxHp);
    assert.equal(c.log.some((l) => l.text.includes('上一场的伤')), n > 0, 'the log says so from the second time on');
    for (let i = 0; i < 40 && !c.over; i++) { Combat.endTurn(e.ctx); Combat.runUntilPlayer(e.ctx, false); }
    assert.equal(c.over, 'lose'); e.finishCombat(); if (e.state.phase === 'result') e.proceed();
  }
  const base = hp[0]; assert.ok(typeof db.enemies[Object.keys(db.enemies)[0]].hp !== 'number' || (Math.abs(hp[1] / base - 0.8) < 0.03 && Math.abs(hp[3] / base - 0.4) < 0.03 && hp[5] === hp[3]), `the foe keeps his wounds, but never below 40%: ${hp}`);
  assert.ok(hp[3] < hp[0], `${hp}`);
}

// --- a task that begins in the middle is announced as new, one he never had does not fail aloud
{
  const sc = { ...scenario, quests: { q9: { title: '找井', stages: ['一', '二', '三'] }, q8: { title: '别的', stages: ['一'] } }, scenes: { z1: { id: 'z1', text: ['一'], choices: [{ text: '走', effects: ['quest q9 stage 2', 'quest q9 stage 3', 'quest q8 fail'], goto: 'z1' }] } } };
  const e = new Engine(db, sc, newGame(db, scenario, { originId: 'lorent', character: wz })); e.enter('z1'); e.choose(0);
  const said = JSON.stringify([e.view(), e.state.view, e.state.lastNotes].map((x) => x || 0));
  assert.ok(said.includes('新任务：找井') && said.includes('任务更新：找井') && !said.includes('别的'), said.slice(0, 600));
}

// --- a hero with four legs wears no boots, everybody else keeps his own
{
  const sc = { ...scenario, scenes: { z1: { id: 'z1', text: ['他低头看你的靴子，又看看自己的靴子。', '有人拽了拽你的裤脚。你翻身上马。', '你把那块肉吐在他靴子上。', '你说：“你的靴子真干净。”他说：“你的靴子也是。”', { speaker: '{pc}', text: '脱了你的鞋。' }], choices: [{ text: '把纸塞进靴子', goto: 'z1' }] } } };
  const read = (race) => { const e = new Engine(db, sc, newGame(db, scenario, { originId: 'lorent', character: { ...wz, race, subrace: null } })); const v = e.enter('z1'); return [...v.paragraphs.map((p) => p.text), v.choices[0].text]; };
  assert.deepEqual(read('centaur'), ['他低头看你的蹄铁，又看看自己的靴子。', '有人拽了拽你的尾巴。你撒开四蹄。', '你把那块肉吐在他靴子上。', '你说：“你的靴子真干净。”他说：“你的蹄铁也是。”', '脱了你的鞋。', '把纸塞进鞍袋里']);
  assert.deepEqual(read('human'), ['他低头看你的靴子，又看看自己的靴子。', '有人拽了拽你的裤脚。你翻身上马。', '你把那块肉吐在他靴子上。', '你说：“你的靴子真干净。”他说：“你的靴子也是。”', '脱了你的鞋。', '把纸塞进靴子']);
}

// --- a god's early way out is announced
{
  const go = (text, goto) => ({ text, goto });
  const sc = { ...scenario, scenes: {
    a1_09: { id: 'a1_09', text: ['一'], choices: [go('现在就了结', 'gd_k_01'), go('往下走', 'a3k_01')] },
    a3k_01: { id: 'a3k_01', text: ['二'], choices: [go('了结', 'gd_k_01')] },
    gd_k_01: { id: 'gd_k_01', text: ['三'], choices: [go('走', 'gd_k_01')] } } };
  const e = new Engine(db, sc, newGame(db, scenario, { originId: 'lorent', character: wz }));
  e.enter('a1_09'); assert.deepEqual(e.view().choices.map((c) => !!c.skips), [true, false], 'only the option that jumps to the end says so');
  e.enter('a3k_01'); assert.deepEqual(e.view().choices.map((c) => !!c.skips), [false], 'late in the story there is nothing left to skip');
  e.enter('gd_k_01'); assert.deepEqual(e.view().choices.map((c) => !!c.skips), [false]);
}
console.log('ALL CORE TESTS PASSED');
