// s1751《庙心》/ enemies.js：本剧本专用的十一种敌人（大纲第 16.2 节）。格式见 docs/DATA_GUIDE.md。
// 数值照抄大纲，是首轮骨架配置，整合试玩时由主控调平衡。未列的免疫、抗性一律为空，不加通用的构装体或亡灵免疫。
// 补给与中段装备沿用通用物品（大纲第 16.5 节），不在这里。
const S = (str, dex, con, int, wis, cha) => ({ str, dex, con, int, wis, cha });

export const ENEMIES = {
  s1751_mistling: {
    id: 's1751_mistling', name: '蓝雾小灵', en: 'Blue Mistling', type: 'elemental', level: 1,
    desc: '卫星庙失守以后从结界缝里漏出来的小灵，一团贴着地走的蓝雾。它碰到哪里，哪里就结一层白霜。刀砍得散它。',
    hp: 10, ac: 11, init: 2, saves: S(-1, 2, 0, -2, 1, 0), xp: 25, ai: 'cunning',
    resist: [], immune: [], traits: {},
    attacks: [
      { name: '冷雾触碰', hit: 3, dmg: '1d4+1', type: 'cold', multi: 1, weight: 3, text: '{name}贴着地面卷了过来。' },
    ],
  },
  s1751_ward_echo: {
    id: 's1751_ward_echo', name: '结界残响', en: 'Ward Echo', type: 'construct', level: 2,
    desc: '高庙结界坏掉的一角，还在照着旧的规矩反复弹动。它只是一段失了准头的机关，撞上去会挨一下震。',
    hp: 18, ac: 12, init: 0, saves: S(1, 0, 2, -2, 0, -2), xp: 50, ai: 'brute',
    resist: [], immune: [], traits: {},
    attacks: [
      { name: '震击', hit: 4, dmg: '1d6+1', type: 'force', multi: 1, weight: 3, text: '空气里嗡的一声，{name}弹了一下。' },
    ],
  },
  s1751_drill_hireling: {
    id: 's1751_drill_hireling', name: '钻队雇工', en: 'Drill Crew Hireling', type: 'humanoid', level: 3,
    desc: '盗庙团按天雇来搬货、挖土的人，手里拿的是撬棍。他们多半不知道要钻的是什么地方。',
    hp: 26, ac: 13, init: 1, saves: S(2, 1, 2, 0, 0, 0), xp: 75, ai: 'cunning',
    resist: [], immune: [], traits: {},
    attacks: [
      { name: '撬棍', hit: 4, dmg: '1d6+2', type: 'bludgeoning', multi: 1, weight: 3 },
    ],
  },
  s1751_chamber_guard: {
    id: 's1751_chamber_guard', name: '残缺庙卫', en: 'Broken Temple Guardian', type: 'construct', level: 3,
    desc: '守庙的石像，缺了一条腿的轴，只剩一条石臂还转得动。它认不出来人是谁，只知道有人靠近。',
    hp: 30, ac: 14, init: 0, saves: S(3, 0, 3, -2, 0, -2), xp: 100, ai: 'brute',
    resist: [], immune: [], traits: {},
    attacks: [
      { name: '石臂', hit: 4, dmg: '1d8+2', type: 'bludgeoning', multi: 1, weight: 3, text: '{name}的残轴咯吱响了一声，石臂抡了过来。' },
    ],
  },
  s1751_drill_raider: {
    id: 's1751_drill_raider', name: '盗庙团枪手', en: 'Temple Raider Gunman', type: 'humanoid', level: 4,
    desc: '盗庙团里拿火绳枪的人，替钻机守路。离得远就开枪，凑近了拔短刃。',
    hp: 34, ac: 14, init: 2, saves: S(1, 3, 2, 1, 1, 0), xp: 125, ai: 'cunning',
    resist: [], immune: [], traits: {},
    attacks: [
      { name: '火绳枪', hit: 5, dmg: '1d10+2', type: 'piercing', multi: 1, weight: 3, text: '{name}吹了吹火绳，端起枪来。' },
      { name: '近身短刃', hit: 4, dmg: '1d6+2', type: 'slashing', multi: 1, weight: 2 },
    ],
  },
  s1751_chain_acolyte: {
    id: 's1751_chain_acolyte', name: '血锁信徒', en: 'Blood-Chain Acolyte', type: 'humanoid', level: 5,
    desc: '替庙祝看管血锁的人，袖子里缠着一截嵌了黑魔晶的锁链。锁链勒上谁，谁的气就顺着链子流到他身上。',
    hp: 45, ac: 14, init: 1, saves: S(2, 1, 3, 1, 3, 1), xp: 200, ai: 'caster',
    resist: [], immune: [], traits: {},
    attacks: [
      { name: '血索', hit: 5, dmg: '2d6+2', type: 'necrotic', multi: 1, lifesteal: true, weight: 3, text: '{name}甩出锁链，链节一下子红了。' },
    ],
  },
  s1751_liho_guard: {
    id: 's1751_liho_guard', name: '灵域护阵兵', en: 'Lingyuk Ward Soldier', type: 'humanoid', level: 6,
    desc: '梨花巫女操练出来的兵，持长矛结阵，守在灵域的码头和粮道上。他们是被组织起来的普通人，听的是巫女的号令。',
    hp: 54, ac: 15, init: 2, saves: S(2, 3, 3, 1, 3, 1), xp: 250, ai: 'cunning',
    resist: [], immune: [], traits: {},
    attacks: [
      { name: '长矛', hit: 6, dmg: '1d8+3', type: 'piercing', multi: 2, weight: 3 },
    ],
  },
  s1751_blood_priest: {
    id: 's1751_blood_priest', name: '抽气祭司', en: 'Breath-Draining Priest', type: 'humanoid', level: 7,
    desc: '庙祝手下管抽气的祭司。他用锁索把别人的气抽出来存进盏里，存满了就点成灵焰。',
    hp: 76, ac: 15, init: 1, saves: S(2, 2, 4, 3, 4, 2), xp: 450, ai: 'caster',
    resist: [], immune: [], traits: {},
    attacks: [
      { name: '抽气索', hit: 6, dmg: '2d6+3', type: 'necrotic', multi: 1, lifesteal: true, weight: 3, text: '{name}把锁索一收，对手身上的热气顺着索子走了。' },
      { name: '灵焰', dmg: '2d6', type: 'fire', aoe: { save: { abil: 'dex', dc: 14, half: true } }, recharge: 5, minRound: 2, text: '{name}打翻了一盏存气的灯，青白的火铺了开来。' },
    ],
  },
  s1751_risen: {
    id: 's1751_risen', name: '灵域起兵亡灵', en: 'Risen of Lingyuk', type: 'undead', level: 7,
    desc: '被引灵旗唤起来的旧兵尸骨，还套着旧军装，提着生锈的长戟。旗绳一断，它们就散了。',
    hp: 72, ac: 15, init: 0, saves: S(4, 0, 4, -2, 1, -2), xp: 450, ai: 'brute',
    resist: [], immune: [], traits: {},
    attacks: [
      { name: '旧军戟', hit: 6, dmg: '1d10+3', type: 'piercing', multi: 2, weight: 3 },
    ],
  },
  s1751_bound_spirit: {
    id: 's1751_bound_spirit', name: '被抽气的灵', en: 'Bound Spirit', type: 'elemental', level: 8,
    desc: '被血锁拴住、气被抽了一半的灵。它疼得认不清人，谁靠近就抽谁。砸掉锁上的石楔，它就能走。',
    hp: 84, ac: 15, init: 3, saves: S(1, 4, 4, 1, 3, 2), xp: 500, ai: 'cunning',
    resist: [], immune: [], traits: {},
    attacks: [
      { name: '灵鞭', hit: 7, dmg: '2d8+3', type: 'force', multi: 1, weight: 3 },
      { name: '哀鸣', dmg: '2d6', type: 'psychic', aoe: { save: { abil: 'wis', dc: 14, half: true } }, recharge: 5, minRound: 2, text: '{name}叫了一声，那声音直接钻进了脑子里。' },
    ],
  },
  s1751_horned_guard: {
    id: 's1751_horned_guard', name: '鬼居护锁武士', en: 'Azjakuma Chain Warden', type: 'giant', level: 8,
    desc: '鬼居派来看庙的随员，长着角，提一把重刃，奉命守在血锁的支架旁边。他听庙祝的，不归龙令管。',
    hp: 94, ac: 16, init: 1, saves: S(5, 1, 5, 0, 2, 1), xp: 600, ai: 'brute',
    resist: [], immune: [], traits: {},
    attacks: [
      { name: '重刃', hit: 7, dmg: '2d6+4', type: 'slashing', multi: 2, weight: 3, text: '{name}双手握住刀柄，横着劈了过来。' },
    ],
  },
};
