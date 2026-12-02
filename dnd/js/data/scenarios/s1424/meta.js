// s1424《潮信》/ meta.js：除场景和图鉴以外的全部定义。内容照 BIBLE.md 第 4–10、13、16 节。
// 写场景的人不改这个文件；要改先改圣经，再由统稿的人同步到这里。

// ---- 作弊菜单“跳到章节”用的效果。每一章的效果都从头写全，跳转后可以直接往下玩。
const JUMP_ACT1 = [
  'level 2', 'flag heard_prelude', 'flag proof_strong', 'quest q_main start',
  'codex khugdihr', 'codex dead_carts', 'codex gurukk',
  { if: "origin == 'march'", then: ['companion +gerin', 'quest q_gerin start', 'codex gerin', 'flag m_counted_fires', 'flag m_leave_granted', { if: 'item.cart_plank < 1', then: ['item +cart_plank'] }] },
  { if: "origin == 'gate'", then: ['flag gate_ledger', 'flag met_gerin_early', 'var legacy =1', { if: 'item.hold_ledger < 1', then: ['item +hold_ledger'] }, { if: 'item.gate_horn < 1', then: ['item +gate_horn'] }] },
  { if: "origin == 'eye'", then: ['companion +caero', 'quest q_caero start', 'codex caero', 'codex trial_by_chivalry', 'codex sapphire_eye', 'flag e_verdict_shared', { if: 'item.witness_writ < 1', then: ['item +witness_writ'] }] },
];

const JUMP_ACT2 = [
  ...JUMP_ACT1,
  'level 4',
  'codex gerin', 'codex caero', 'codex bronis', 'codex uho', 'codex trial_by_chivalry', 'codex sapphire_eye', 'codex castonath', 'codex white_walls', 'codex wynstan', 'codex great_dookan', 'codex dragonforge', 'codex balgarsmiths', 'codex ozarm_chadash', 'codex cave_goblins', 'codex hunters_folly',
  'companion +gerin', 'quest q_gerin start', 'quest q_gerin stage 2', 'flag set_gerin_arm',
  'companion +caero', 'quest q_caero start', 'quest q_caero stage 2', 'flag caero_told_truth',
  'companion +bronis', 'quest q_bronis start', 'flag forge_charges',
  'companion +uho', 'quest q_uho start', 'flag uho_freed',
  'flag knows_wall_gap', 'flag council_convinced', 'flag knows_creed', 'flag learned_duel_law',
  'flag lower_ready', 'flag tunnel_mapped', 'flag with_levy', 'flag rearguard_led',
  { if: 'item.royal_warrant < 1', then: ['item +royal_warrant'] },
  'world warning =7', 'world host =5', 'world exodus =1', 'world tide =7',
  'quest q_main stage 2',
];

const JUMP_ACT3 = [
  ...JUMP_ACT2,
  'level 6',
  'codex patricians', 'codex castellos', 'codex korgus', 'codex grama', 'codex castellyr_address', 'codex eswall', 'codex hookpole', 'codex neighbors', 'codex marrhold', 'codex blademarches',
  'flag pact_denounced', 'flag forge_scuttled_early', 'flag forge_destroyed', 'flag norbun_alive',
  'flag lower_evacuated', 'flag heard_address', 'flag square_hold', 'flag soldiers_split', 'flag gurukk_recalled',
  { if: 'item.pattern_casket < 1', then: ['item +pattern_casket', 'var legacy +1'] },
  'world warning =7', 'world host =3', 'world exodus =4', 'world tide =6',
  'quest q_legacy start', 'quest q_bronis stage 2', 'quest q_caero stage 3', 'quest q_main stage 5',
];

const JUMP_FINALE = [
  ...JUMP_ACT3,
  'level 8',
  'codex khaara', 'codex marchbridge', 'codex arbaran', 'codex lilac_wars', 'codex lothane',
  'flag carts_wounded', 'flag slow_column', 'flag goblins_taken', 'flag knows_khaara',
  'flag crossing_children_first', 'flag duel_champion_pc', 'flag stake_life', 'flag duel_terms_good',
  'flag duel_won', 'flag khaara_spared', 'flag ambush_forbidden',
  'flag terms_tenants', 'flag arms_kept', 'flag settle_marsh', 'flag goblins_in',
  'world warning =7', 'world host =3', 'world exodus =6', 'world tide =5',
  'quest q_gerin stage 3', 'quest q_caero stage 4', 'quest q_bronis stage 3',
  'quest q_uho stage 2', 'quest q_uho stage 3', 'quest q_legacy stage 2', 'quest q_main stage 7',
];

// 改写线的两个跳转：从第二幕的开局接着补。凡人线要过门槛（懂夺斗、军势 4、警讯 7），这里都给足。
const JUMP_RW = [
  ...JUMP_ACT2,
  'level 6',
  'codex patricians', 'codex castellos', 'codex korgus', 'codex grama', 'codex neighbors',
  'flag forge_arms', 'flag coralinde_alive', 'flag ikom_duel', 'flag a2_wall_held', 'flag embassy_stopped',
  'flag envoy_adenica', 'flag envoy_marrhold', 'flag letters_strong', 'flag beacon_lit',
  'flag rw_ikom_walks', 'flag rw_named_gurukk', 'flag rw_mustered',
  'world warning =8', 'world host =6', 'world exodus =2', 'world tide =6',
  'quest q_main stage 3', 'quest q_legacy start',
  'date 1424年苏伦月10日',
];

// 神的改写线：城还没有破（gd_siege）。跳转不会替玩家升神，note 里提醒先在作弊菜单里升神。
const JUMP_GD = [
  ...JUMP_ACT2,
  'level 6',
  'codex patricians', 'codex castellos', 'codex korgus', 'codex grama', 'codex neighbors',
  'flag coralinde_alive', 'flag a2_wall_held', 'flag god_revealed', 'flag gd_siege',
  { if: "origin == 'gate'", then: ['flag harlun_alive'] },
  'world warning =8', 'world host =5', 'world exodus =2', 'world tide =7',
  'quest q_main stage 3', 'quest q_legacy start',
  'date 1424年苏伦月10日',
];

export const META = {
  id: 's1424',
  era: 1424,
  title: '潮信',
  coin: '金冠',
  startDate: '1424年花始月27日',

  intro: [
    '灰元 1424 年春，东坎诺。四百年来，这里的王国靠骑士比武了断争端，没有打过一场灭国的仗。都城卡斯托纳斯的人相信，有白墙在，墙里永远太平。',
    '这年春天，被兽人围了九年的矮人山堡玛瑙之门陷落了。兽人让俘虏拉着一车车尸首下山，带来一句话：这只是序曲。接下来轮到你们，你们的国，你们的神。后来的人把这支兽人大军叫作绿潮。',
    '你是最早看见这些车的人之一。你要把消息送进王都，还要在王国崩塌的几个月里决定救谁、守哪里。看见那些车的时候，你是什么人？',
  ],

  tracks: [
    { key: 'warning', name: '警讯', desc: '有多少人相信绿潮要来，并且做了准备。', start: 1, min: 0, max: 10, labels: ['无人相信', '将信将疑', '半城戒备', '远近皆知', '家家有备'] },
    { key: 'host', name: '王国军势', desc: '卡斯泰利尔还剩多少能打的兵。', start: 7, min: 0, max: 10, labels: ['溃散', '残部', '折损过半', '阵列尚全', '全军在握'] },
    { key: 'exodus', name: '撤离', desc: '有多少平民走出了兽人够得着的地方。', start: 0, min: 0, max: 10, labels: ['困在城里', '零星出逃', '成队上路', '大半脱身', '举城西行'] },
    { key: 'tide', name: '绿潮势头', desc: '兽人推进得有多快。数值越高越糟。', start: 5, min: 0, max: 10, labels: ['受阻', '放缓', '推进', '汹涌', '没顶'] },
  ],

  reputations: [
    { key: 'crown', name: '卡斯泰利尔王廷', desc: '国王、元帅和王家的军官。王国没了以后，是跟着卡莱昂伯爵南下的人。', start: 0 },
    { key: 'patricians', name: '卡斯托纳斯世家', desc: '城里世代相传的望族，管着粮仓、船和账。他们打算留下。', start: 0 },
    { key: 'eye', name: '蓝宝石之眼', desc: '见证骑士裁决的骑士团，和相信他们那套规矩的骑士。', start: 0 },
    { key: 'smiths', name: '矮人与匠团', desc: '玛瑙之门的幸存者、城里的岩石矮人、看守龙炉的巴尔加匠团。', start: 0 },
    { key: 'folk', name: '难民与平民', desc: '下城的住户、沿路的村民、纵队里走路的人。', start: 0 },
    { key: 'neighbors', name: '邻国诸王', desc: '阿德尼卡、刀锋边区、马尔霍德，还有帝国边境上的领主。', start: 0 },
  ],

  origins: [
    {
      id: 'march', name: '边军斥候', region: '卡斯泰利尔王国 · 蛇脊边区', flag: 'B55', nationName: '卡斯泰利尔',
      blurb: '你在蛇脊山脚的哨堡当斥候，守着矮人下山的那条路。这天清早，路上来了一串车，拉车的是矮人，车上装的也是矮人。',
      tags: ['本地人', '军人', '第一个看见'],
      startScene: 'p_march_01',
      start: { rep: { crown: 1, folk: 1 }, world: {}, flags: [], items: { scout_badge: 1, bandage: 1 }, gold: 15 },
    },
    {
      id: 'gate', name: '狼门的人', region: '蛇脊山脉 · 玛瑙之门', nationName: '玛瑙之门',
      blurb: '兽人在矮人山堡玛瑙之门外围了九年。你在门里守了九年，或者被困了九年。今天是最后一天，你还不知道。',
      tags: ['矮人', '守军或匠人', '亲历者'],
      startScene: 'p_gate_01',
      start: { rep: { smiths: 2 }, world: {}, flags: [], items: { krakzol_ale: 1 }, gold: 10 },
    },
    {
      id: 'eye', name: '见证官', region: '东坎诺 · 蓝宝石之眼骑士团', nationName: '蓝宝石之眼',
      blurb: '你是蓝宝石之眼骑士团的见证官。两国争一座磨坊，各派一名骑士比武，你到场作证，四百年来都是这么办的。今天这场比武没能比完。',
      tags: ['骑士团', '懂规矩的人', '有身份'],
      startScene: 'p_eye_01',
      start: { rep: { eye: 2, neighbors: 1 }, world: {}, flags: [], items: { witness_seal: 1 }, gold: 25 },
    },
  ],

  factions: [
    {
      id: 'hold', name: '守土', motto: '让出去的地，再也拿不回来。',
      blurb: '你认为城墙和关口不能丢。人可以退，退到没有地方站的时候，就什么都谈不上了。',
      tags: ['城墙', '王旗'],
      start: { rep: { crown: 1, eye: 1 }, world: {}, flags: [] },
    },
    {
      id: 'shelter', name: '护民', motto: '地能再夺，人死不能复生。',
      blurb: '你认为先让人活下来。城丢了可以再打回来，种地的人死光了，打回来也是空的。',
      tags: ['平民', '撤离'],
      start: { rep: { folk: 2 }, world: {}, flags: [] },
    },
    {
      id: 'legacy', name: '存续', motto: '把让东坎诺成为东坎诺的东西带出去。',
      blurb: '你认为要保住的是圣物、手艺、图样和谱牒。有这些东西在，活下来的人才知道自己是谁。',
      tags: ['圣物', '手艺'],
      start: { rep: { smiths: 1, patricians: 1 }, world: {}, flags: [] },
    },
  ],

  premades: [
    {
      id: 'ottran', name: '玛瑙路的奥特兰', gender: 'm', race: 'human', subrace: 'escanni', cls: 'ranger', background: 'hunter',
      abil: { str: 13, dex: 16, con: 13, int: 10, wis: 15, cha: 8 },
      profs: ['perception', 'animal', 'nature'],
      portrait: 'gen_human_rogue_m',
      blurb: '在玛瑙路上打了二十年猎，认得每一道山梁。',
      bio: '奥特兰的父亲给矮人的商队带过路。围城以后商队不来了，他改当边军斥候，每月上山看一次山口的烟。今年开春，烟多得数不清。',
      tags: ['简单上手'], origins: ['march'],
    },
    {
      id: 'lisbet', name: '莉丝贝特', gender: 'f', race: 'human', subrace: 'escanni', cls: 'rogue', background: 'soldier',
      abil: { str: 9, dex: 16, con: 14, int: 12, wis: 14, cha: 10 },
      profs: ['stealth', 'perception', 'investigation', 'acrobatics'],
      portrait: 'gen_human_rogue_f',
      blurb: '灰岩哨的夜哨，耳朵比眼睛好用。',
      bio: '莉丝贝特十六岁顶着哥哥的名字进了边军，三年后才被发现。哨长托马尔没有赶她走，只把夜班全排给她。她听得出山风里多了什么。',
      tags: ['潜行'], origins: ['march'],
    },
    {
      id: 'dalmund', name: '达尔蒙德·阿兹库格', gender: 'm', race: 'dwarf', subrace: 'remnant_dwarf', cls: 'fighter', background: 'soldier',
      abil: { str: 15, dex: 13, con: 16, int: 9, wis: 12, cha: 10 },
      profs: ['perception', 'history'],
      portrait: 'dwarven_commandant',
      blurb: '在外门的闸厅里站了九年，没有让过一步。',
      bio: '围城那年达尔蒙德刚成年，今年头发已经白了一半。他这一队原先有四十个人，如今剩七个。他记得每一个人是在哪一级台阶上倒下的。',
      tags: ['简单上手'], origins: ['gate'],
    },
    {
      id: 'anvi', name: '安薇', gender: 'f', race: 'dwarf', subrace: 'remnant_dwarf', cls: 'artificer', background: 'scribe',
      abil: { str: 10, dex: 13, con: 16, int: 16, wis: 12, cha: 8 },
      profs: ['arcana', 'history'],
      portrait: 'dwarven_trader_f',
      blurb: '账房里的符文匠，山堡的每一袋粮食都经过她的手。',
      bio: '玛瑙矮人管了几千年的账，安薇是总账官莫丽的学生。她算过山堡还能撑多久，答案是今年秋天。兽人没有等到秋天。',
      tags: ['施法者'], origins: ['gate'],
    },
    {
      id: 'clarya', name: '克拉莉亚爵士', gender: 'f', race: 'human', subrace: 'escanni', cls: 'paladin', background: 'squire',
      abil: { str: 16, dex: 11, con: 13, int: 8, wis: 13, cha: 14 },
      profs: ['persuasion', 'insight'],
      portrait: 'gen_human_knight_f',
      blurb: '骑士团最年轻的见证官，见证过十一场裁决。',
      bio: '克拉莉亚出身卡斯泰利尔的小贵族，十四岁到蓝宝石望当扈从。她相信一场公平的比武能替两国省下一场战争，这话她对很多人说过。',
      tags: ['简单上手'], origins: ['eye'],
    },
    {
      id: 'taelar', name: '泰拉尔', gender: 'm', race: 'half_elf', cls: 'bard', background: 'scribe',
      abil: { str: 8, dex: 15, con: 13, int: 12, wis: 10, cha: 17 },
      profs: ['persuasion', 'history', 'performance'],
      portrait: 'sun_elf_diplomat',
      blurb: '替骑士团写见证书的人，法拉内安来的半精灵。',
      bio: '泰拉尔不会用骑枪，他的本事是把一场比武写成两国都肯盖印的文书。他在骑士团待了三十年，经手的裁决没有一场被推翻过。',
      tags: ['施法者', '能说会道'], origins: ['eye'],
    },
  ],

  companions: {
    gerin: {
      id: 'gerin', name: '盖林·裂兽者', gender: 'm', race: 'human', subrace: 'escanni', cls: 'ranger',
      abil: { str: 12, dex: 16, con: 14, int: 10, wis: 15, cha: 8 },
      profs: ['survival', 'stealth', 'perception', 'nature'],
      equip: { weapon: 'shortsword', armor: 'leather', offhand: null, trinket: null },
      portrait: 'gen_human_rogue_m',
      blurb: '卡斯泰利尔北部的猎户，四十三岁，在山里杀了半辈子兽人。他摔断了右臂，在山洞里看着玛瑙之门陷落。他不信任何规矩，只讲兽人接下来会怎么做。',
    },
    caero: {
      id: 'caero', name: '斗枪郡的凯罗', gender: 'm', race: 'human', subrace: 'escanni', cls: 'fighter', subclass: 'fighter_knight',
      abil: { str: 16, dex: 12, con: 14, int: 10, wis: 11, cha: 13 },
      profs: ['athletics', 'animal', 'persuasion'],
      equip: { weapon: 'longsword', armor: 'chain_mail', offhand: 'shield', trinket: null },
      portrait: 'gen_human_knight_m',
      blurb: '阿德尼卡的年轻骑士，二十二岁。他哥哥照骑士的规矩向兽人下战书，被拖下马杀死。他想弄明白，哥哥信的那套规矩到底还算不算数。',
    },
    bronis: {
      id: 'bronis', name: '布罗妮丝·阿兹巴尔', gender: 'f', race: 'dwarf', subrace: 'stone_dwarf', cls: 'artificer', subclass: 'artificer_runesmith',
      abil: { str: 13, dex: 10, con: 16, int: 16, wis: 12, cha: 8 },
      profs: ['arcana', 'investigation', 'history'],
      equip: { weapon: 'warhammer', armor: 'chain_shirt', offhand: 'shield', trinket: null },
      portrait: 'dwarven_natural_scientist_f',
      blurb: '巴尔加匠团的匠师，在龙炉管了九十年符文水道。她的主张有先后：龙炉不能落到兽人手里，然后才是把手艺和图样带出去。',
    },
    uho: {
      id: 'uho', name: '乌霍', gender: 'f', race: 'goblin', cls: 'rogue', subclass: 'rogue_shadowhand',
      abil: { str: 8, dex: 18, con: 12, int: 14, wis: 13, cha: 10 },
      profs: ['stealth', 'sleight', 'perception', 'survival', 'deception'],
      equip: { weapon: 'dagger', armor: 'leather', offhand: null, trinket: null },
      portrait: 'exodus_goblin_spymaster_f',
      blurb: '洞穴地精，原先是被兽人赶在阵前挡箭的奴隶，后来逃了出来。她只想活着，不信兽人，也不信人类。兽人内部的规矩，只有她讲得清。',
    },
  },

  quests: {
    q_main: {
      title: '潮信',
      desc: '玛瑙之门陷落了，兽人要下山。把消息送到说了算的人面前，再带着能带走的人活下去。',
      stages: [
        '把你看见的事送到卡斯托纳斯。',
        '王军在愚猎谷败了。回城。',
        '城守不了几天。定下先救什么。',
        '出城了。在白墙南门外清点人数。',
        '带着纵队往西走。',
        '穿过阿德尼卡，到帝国的边境去。',
        '进了帝国。让这些人安顿下来。',
        '冬营。选你自己往后的路。',
      ],
      doneText: '你把信送到了。收到信的人里，有很多因此活了下来。',
    },
    q_gerin: {
      title: '白墙挡得住',
      desc: '盖林说白墙挡得住兽人，他歇两个星期就回山里。',
      stages: [
        '盖林说白墙挡得住。带他去看看玛瑙路是从哪里下山的。',
        '盖林看过了北要塞外的山谷，白墙的事他不再提。',
        '界桥之后，盖林要伏击撤走的战帮。准不准，由你决定。',
      ],
      doneText: '他回山里去了。',
    },
    q_caero: {
      title: '战书',
      desc: '凯罗的哥哥照规矩向兽人下战书，没有人应战。凯罗要把这封战书送到该送的人手里。',
      stages: [
        '他哥哥的战书没有人应。',
        '骑士团在愚猎谷下的战书也没有人应。',
        '军团广场：让他带骑兵冲锋，还是下马守住地道口。',
        '界桥：照兽人的规矩再下一次战书。',
      ],
      doneText: '战书送到了，有人应了。',
    },
    q_bronis: {
      title: '图样匣',
      desc: '龙炉不能落到杜坎森手里。炉子毁了以后，手艺和图样要有人带出去。',
      stages: [
        '定下龙炉怎么办：赶造兵器，还是先备好毁炉的料。',
        '炉子毁了。把匠人和图样带出城。',
        '图样匣太重，过河时得想办法。',
      ],
      doneText: '铁砧有了放的地方。',
    },
    q_uho: {
      title: '箭垛',
      desc: '乌霍的亲族还拴在兽人的辎重队里，打仗时被赶在最前面挡箭。',
      stages: [
        '乌霍讲清了兽人的规矩。她的亲族还在辎重队里。',
        '逃来的地精里有她的亲族。收不收留他们，由你决定。',
        '帝国的边境不让地精进门。',
      ],
      doneText: '她走了她自己选的路。',
    },
    q_legacy: {
      title: '带出去的东西',
      desc: '王旗、钥匙、图样、裁决录、总账。城保不住，这些东西能带出去几样算几样。',
      stages: [
        '城破之前，能带出去几样算几样。',
        '它们过了古溪。清点一下还剩什么。',
      ],
      doneText: '清点完了。带出来的每一样都有了去处。',
    },
  },

  chapters: [
    { title: '序章 · 运尸车', note: '1 级，一个人。你是灰岩哨的斥候，运尸车刚从山上下来。', scene: 'p_march_01', if: "origin == 'march'" },
    { title: '序章 · 狼门九年', note: '1 级，一个人。玛瑙之门被围的第九年，外门今夜要破。', scene: 'p_gate_01', if: "origin == 'gate'" },
    { title: '序章 · 最后一场裁决', note: '1 级，一个人。你在界桥见证一场骑士裁决，运尸车就要到了。', scene: 'p_eye_01', if: "origin == 'eye'" },
    { title: '第一幕 · 白墙', note: '2 级。你带着证据到了卡斯托纳斯，城里还没有人知道山上出了什么事。', scene: 'a1_01', effects: JUMP_ACT1 },
    { title: '第二幕 · 山洪', note: '4 级，四个同伴都在队。王军在愚猎谷败了，兽人到了城下。', scene: 'a2_01', effects: JUMP_ACT2 },
    { title: '第三幕 · 西行', note: '6 级。卡斯托纳斯陷落，龙炉已毁，你带着难民纵队往西走。', scene: 'a3_01', effects: JUMP_ACT3 },
    { title: '终章 · 潮信', note: '8 级。纵队在界桥赢了夺斗，以佃户的身份进了帝国，眼下在守夜堡外过冬。', scene: 'f_01', effects: JUMP_FINALE },
    { title: '改写线 · 回信的人', note: '6 级，四个同伴都在队。苏伦月十日，兽人围着王都，大酋长杜坎森到了城北的营里。你要照兽人自己的规矩点他的名，在两军阵前赢他。', scene: 'rw_01', effects: JUMP_RW },
    { title: '神的改写线 · 潮头', note: '请先在作弊菜单里升神，再跳到这里。6 级，四个同伴都在队。苏伦月十日，城还没有破，你一个人走出北墙的缺口，去把这场仗了结。', scene: 'gd_01', effects: JUMP_GD },
  ],

  flagNotes: {
    heard_prelude: "亲耳听过运尸车带来的那句话",
    m_saved_hauler: "救活了拉车的矮人布兰玛",
    m_leave_granted: "边区伯爵准你上山侦察",
    m_hunter_trail: "找到了猎人走的小路",
    m_counted_fires: "估清了山口外营火的数目",
    set_gerin_arm: "替盖林接正了断臂",
    tomar_carried: "把哨长托马尔的遗体背下了山",
    proof_strong: "带到王都的证据过硬",
    m_deserted: "没有得到伯爵的准许，擅自离开了边区",
    gate_key: "破门那天取走了主锻炉的钥匙",
    gate_ledger: "破门那天抢出了山堡总账",
    gate_stair: "破门那天选了守大梯",
    g_counted_host: "在山坡上数清了古鲁克的人马",
    g_freed_haulers: "放走了一队拉车的矮人",
    met_gerin_early: "矮人出身在山下见过盖林",
    e_fair_lists: "验枪时换掉了有暗裂的那杆",
    e_two_seals: "两位领主在证词上盖了印",
    e_caero_spared: "劝住了阿尔莫斯，没让凯罗跟上山",
    e_trial_void: "界桥那场裁决记作“中断，无果”",
    e_verdict_adenica: "界桥那场裁决判给了阿德尼卡",
    e_verdict_shared: "界桥那场裁决判平，磨坊共管",
    e_buried_dwarves: "埋葬了运尸车上的矮人",
    knows_wall_gap: "知道白墙只围了三面，玛瑙路从墙内下山",
    late_audience: "觐见拖了三天",
    council_convinced: "御前会议相信了你的证词",
    caero_told_fool: "对凯罗说他哥哥做了蠢事",
    caero_told_right: "对凯罗说规矩没有错",
    caero_told_truth: "对凯罗说规矩没错，只是对面不认",
    forge_arms: "龙炉全力赶造了兵器",
    forge_charges: "龙炉事先备好了毁炉的料",
    knows_forge_runes: "看懂了龙炉的符文水道",
    patterns_copied: "请匠团抄了一份图样",
    granary_fraud: "查出世家私囤官粮",
    lower_ready: "下城事先备好了车和干粮",
    warehouses_opened: "凭王命手令打开了世家的私仓",
    envoy_adenica: "向阿德尼卡送了信",
    envoy_blade: "向刀锋边区送了信",
    envoy_empire: "向帝国送了信",
    envoy_marrhold: "向马尔霍德送了信",
    letters_strong: "求援信措辞得当",
    ikom_duel: "给了俘虏伊科姆一场决斗",
    knows_creed: "弄清了大杜坎教义要毁的是神殿和巴尔加尔的造物",
    learned_duel_law: "知道兽人的夺斗规矩",
    uho_freed: "第一幕把乌霍带出了地牢",
    temple_warned: "大祭司同意把圣物装箱备着",
    levy_drilled: "教会了征召兵扎刺猬阵",
    pass_works: "在玛瑙路的谷口设了壕和木桩",
    fraud_exposed: "把世家囤粮的事公之于众",
    patrician_deal: "世家答应出钱雇船、开水闸",
    smugglers_hired: "雇了走私贩带路",
    tunnel_mapped: "探明了一条通到南门外的地下通道",
    oath_banner: "当众向白龙旗起过誓",
    with_king: "出征时跟着国王的亲卫",
    with_levy: "出征时跟着征召的步兵",
    with_wagons: "出征时跟着辎重和医官的车",
    coralinde_alive: "见证长科拉琳德在愚猎谷活了下来",
    king_alive: "国王被活着救回（a2_11 可能取消）",
    king_body: "带回了国王的遗体",
    rearguard_led: "带住了断后的步兵",
    saved_banner: "抢回了白龙旗（界桥押旗输掉则取消）",
    wounded_saved: "救出了医官车上的伤员",
    embassy_stopped: "拦下了世家派去见兽人的使者",
    pact_denounced: "当众揭穿了世家的交易",
    patrician_pact: "默许世家留下同兽人打交道",
    uho_refused: "两次都没有收留乌霍",
    bronis_left: "布罗妮丝因龙炉的事离队",
    forge_defended: "主张守住龙炉不许毁",
    forge_destroyed: "龙炉已毁（史实，必设）",
    forge_last_day: "让龙炉多炼了一天",
    forge_scuttled_early: "提早毁了龙炉",
    norbun_alive: "大匠师诺尔本活了下来",
    smiths_out: "先送走了匠师、家眷和图样",
    osric_out: "劝动大祭司离开了神殿",
    temple_people_saved: "带走了神殿的孤儿和病人",
    lower_evacuated: "下城的人从水闸撤了出去",
    treasury_taken: "装走了王家金库",
    beacon_lit: "点燃了焦塔的烽火",
    king_leaves: "国王上了担架南下",
    royal_seal: "国王的小印在你手里",
    crags_held: "守住了峭壁区的楼",
    bridge_cut: "提前断了银瀑桥",
    king_fell_tower: "国王死守焦塔",
    bronis_dead: "布罗妮丝死在炉里",
    heard_address: "听到了卡斯泰利尔宣言（必设）",
    caero_dead: "凯罗战死",
    square_charge: "军团广场选了冲锋",
    square_hold: "军团广场选了守地道口",
    tunnel_carts_left: "在地下通道弃了车",
    saved_corina: "亲手把东墙的红发孩子抱了出来",
    saw_agrados_shrine: "认出了那间屋里的阿格拉多斯神龛",
    knows_hookpole: "弄懂了长杆钩锤的用法和破法",
    blade_open: "刀锋边区愿意收留卡斯泰利尔人",
    griffon_children: "狮鹫带走了孩子和重伤员",
    griffon_loan: "马尔霍德的狮鹫骑士替你办过一件事",
    griffon_relic: "狮鹫带走了一件要紧的东西",
    griffon_scout: "狮鹫替你看清了追兵",
    soldiers_south: "把兵都给了南下的卡莱昂",
    soldiers_split: "兵对半分",
    soldiers_west: "把兵都留给了西行的纵队",
    gurukk_recalled: "古鲁克被派回山里（史实，必设）",
    carts_goods: "车装了带出来的东西",
    carts_grain: "车装了粮",
    carts_wounded: "车给了伤员",
    village_joined: "罗希本的村民跟着走了",
    village_robbed: "强征了罗希本村民的粮",
    left_dying: "把垂死的人留在了磨坊",
    slow_column: "带着所有病人，走得慢",
    goblins_fed: "给了地精一袋粮，让他们进山",
    goblins_taken: "收留了逃来的地精",
    uho_left: "乌霍离队",
    adenica_passage: "阿德尼卡准许纵队走大道并卖粮",
    knows_khaara: "弄清了追兵是卡拉·碎蹄的战帮",
    crossing_carts_first: "界桥让车先过",
    crossing_children_first: "界桥让老人孩子先过",
    duel_champion_caero: "界桥由凯罗上场",
    duel_champion_pc: "界桥由主角上场",
    duel_terms_good: "战书喊得好，约定到次日日出",
    stake_banner: "押上了白龙旗",
    stake_life: "押上了上场者的命和兵器",
    duel_lost: "夺斗输了",
    duel_won: "夺斗赢了",
    khaara_dead: "杀了卡拉",
    khaara_spared: "放卡拉走了",
    last_trial_written: "这场夺斗被记成了骑士团的最后一份见证书",
    law_broken: "在兽人眼里你坏了夺斗的规矩",
    ambush_done: "准许盖林伏击",
    ambush_forbidden: "不准盖林伏击",
    caero_left: "凯罗因伏击的事离队",
    gerin_left: "盖林提前回了山",
    patterns_burned: "烧掉了一半图样",
    rear_lost: "最后一段丢了队尾",
    arms_hidden: "兵器藏了起来",
    arms_kept: "兵器保留，编成边境民兵",
    arms_surrendered: "兵器全部上交",
    imperial_writ: "有去帝国宫廷陈情的路引",
    settle_camp: "落脚在弗里塞斯提尔城外的营地",
    settle_dispersed: "分散落脚",
    settle_marsh: "落脚在艾伦河边的荒地",
    terms_free: "入境身份：自由垦户",
    terms_split: "入境身份：分给各庄园做工",
    terms_tenants: "入境身份：七年佃户",
    goblins_in: "地精以“矮人的仆役”的名义进了帝国",
    gerin_parted_well: "盖林临走留下了他的绳套",
    caero_east: "凯罗跟剑之誓约东去",
    caero_guard: "凯罗留下护着难民",
    caero_home: "凯罗回了阿德尼卡",
    bronis_camp_forge: "布罗妮丝在营地支起了铁砧",
    bronis_silverforge: "布罗妮丝去了银锻炉",
    uho_stays: "乌霍留在营地",
    uho_tunnels: "乌霍回了地道",
    camp_held: "冬营那一夜守住了",
    hold_blade: "《孤堡》选了刀锋堡",
    hold_marrhold: "《孤堡》选了马尔霍德",
    hold_oldhaven: "《孤堡》选了旧日庇护地",
    god_revealed: "主角在人前显过神迹",
    tomar_alive: "神救活了哨长托马尔，他带着哨堡和山脚的村子撤了出来",
    god_held_stair: "神一个人守住了大梯",
    god_ruled_trial: "神以自己的名义裁决了界桥之争",
    god_proclaimed: "大祭司宣告神王的化身回来了，全城照你的话备好了行装",
    god_answered: "神在愚猎谷走到两军中间，把见证长领回了本阵",
    god_held_wall: "神一个人守住了北墙，踩塌了兽人的坑道",
    god_fought_korgus: "旧版标记，已停用（原为：神在宣言那天对杜坎森动了手）",
    god_tithe: "神叫罗希本的村民带着粮和麦种一起走",
    god_duel: "神在界桥折断了卡拉的钩锤，她认输退走",
    god_gate_opened: "神替守夜堡守边，里卡德开门立了契",
    harlun_alive: "神留在井底砍绳，守门长哈尔伦活着出了山堡",
    god_rescued_four: "神在愚猎谷口把国王、王旗、步兵和伤员全带了出来",
    god_forge_sealed: "神独自下到炉底封了龙炉，匠团一个人也没有少",
    rw_ikom_walks: "照夺斗的规矩放俘虏伊科姆走了",
    rw_named_gurukk: "在愚猎谷照兽人的规矩点过古鲁克的名",
    rw_mustered: "把城里的散兵和下城的壮丁编成了一阵",
    rw_line: "走上了凡人改写线：向杜坎森本人下战书",
    rw_bells: "是在北城钟响以后才去点名的",
    rw_stake_key: "夺斗押上了纳斯红宝石钥匙",
    rw_stake_banner: "夺斗押上了白龙旗",
    rw_terms_good: "战书送得好：约在次日日出，墙下，全军观战",
    rw_second_set: "已经选定站在圈边的人",
    rw_second_gerin: "站在圈边的是盖林（背靠城墙的办法）",
    rw_second_caero: "站在圈边的是凯罗（骑枪的办法）",
    rw_second_bronis: "站在圈边的是布罗妮丝（炉钢盾的办法）",
    rw_second_uho: "站在圈边的是乌霍（圈线的办法）",
    rw_slaves_ready: "乌霍带人摸到了辎重队，箭垛们等着信号",
    rw_walls_manned: "下城的人站满了北墙的垛口",
    rw_kings_champion: "国王把你立为卡斯泰利尔的勇士",
    rw_read_korgus: "开打以前看出了杜坎森出拳的习惯",
    rw_r1: "夺斗第一合占了上风",
    rw_r2: "夺斗第二合占了上风",
    rw_way_alone: "一个人进圈，赢了杜坎森",
    rw_way_band: "带着同伴进圈，赢了杜坎森",
    rw_way_wall: "背靠北墙，让杜坎森的拳头打在了巴尔加尔的石头上",
    rw_way_lance: "骑着凯罗的马，用他哥哥的骑枪赢了杜坎森",
    rw_way_forge: "用布罗妮丝打的炉钢盾接下了杜坎森的拳头",
    rw_way_line: "照乌霍教的办法，让杜坎森自己冲出了圈线",
    rw_way_god: "以神的身份站着让杜坎森打，他打废了自己的手",
    rw_maimed: "夺斗给你留下了一处好不了的伤",
    rw_korgus_dead: "夺斗之后杀了杜坎森",
    rw_korgus_walks: "夺斗之后让杜坎森走了",
    rw_diehards_broken: "打垮了布罗格带来冲缺口的死硬战帮",
    rw_costly: "死硬的战帮冲进了缺口，守军伤亡很重",
    rw_slaves_freed: "辎重队里的两千多个地精砸了铁环",
    rw_pact_stone: "在玛瑙之门立碑：兽人可以不带兵器下山做买卖",
    rw_gate_shut: "重修玛瑙之门并关上，山里山外不通往来",
    rw_title_warden: "接下了东境守护的差事，守谷口的新墙",
    rw_title_tribune: "推掉封地，做了卡斯托纳斯的护民官",
    rw_title_keeper: "掌管红宝石钥匙和裁决录",
    rw_title_none: "什么封赏都没有要，回了原来的差事",
    gd_line: "走上了神的改写线",
    gd_folly: "神在愚猎谷就出了手，王军没有败",
    gd_siege: "神在城破以前出了北墙的缺口",
    gd_late: "神是在卡斯托纳斯陷落以后回头的",
    gd_gurukk_guides: "神让古鲁克在前面带路",
    gd_gurukk_broken: "神折断了古鲁克的战旗",
    gd_korgus_kneels: "杜坎森当着全军跪下了",
    gd_korgus_dead: "杜坎森死在神的手里",
    gd_pass_sealed: "神封死了玛瑙之门背后通往地底的大道",
    gd_pact_sworn: "各氏族在玛瑙之门前向神立了誓",
    gd_host_kept: "神把兽人的大军留下，叫他们把毁掉的修回去",
    gd_crowned: "神戴上了卡斯泰利尔的王冠",
    gd_crown_returned: "神把王冠推了回去",
    gd_forge_relit: "神把封死的龙炉重新点着了",
  },

  endings: {
    turnback: {
      title: '回头的人',
      subtitle: '东坎诺，1425 年以后',
      art: 'ev_excalibur',
      text: [
        '你回到了东边。王国没有了，可是古溪以东从此有了一条走得通的路：哪口井能喝，哪个村子里还藏着人，都是你一处一处探出来的。',
        '往后二十年，从西边摸回来的人越来越多：找亲人的，送信的，替流亡的领主探路的。他们都听说过，过了古溪以后，有一个认路的人可以找。',
      ],
    },
    knocker: {
      title: '敲门的人',
      subtitle: '安本纳尔帝国，1425 年以后',
      art: 'ev_hre',
      text: [
        '你去了西边，在帝国的宫廷、议会和神殿里讲东坎诺的事，一处一处地讲。听的人都很客气，兵一时抽不出来。可是你讲过的每一座厅堂里，都有人把东边的事记下了。',
        '帝国自己的仗一直打到 1443 年。那一年终于有人带兵东去，出发的时候，他们已经知道该往哪里走，要打的是谁。',
      ],
    },
    holdfast: {
      title: '孤堡',
      subtitle: '一座还守得住的城，1425 年以后',
      text: [
        '你进了一座还没有陷落的城，把剩下的力气都用在它的城墙上。',
        '东坎诺的王国一个接一个地倒下去。还立着的城越来越少，每一座都在等西边的消息。你守的那一段墙从来没有丢过，墙里的人因此多活了许多年。',
      ],
    },
    guide: {
      title: '带路的人',
      subtitle: '阿巴兰侯国，1425 年以后',
      text: [
        '你留在了难民里。分地、立约、办丧事、教孩子认字，这些事没有一样比打仗容易。',
        '他们后来被帝国的人叫作流亡者。在营地里出生的孩子没有见过卡斯托纳斯，只听大人讲过那座城。',
      ],
    },
    // 神的改写线结局（rewrite_god.js 的 gd_end）。正文由该线的写手照 docs/design/s1424/rewrite.md 3.3 写。
    crest: {
      title: '潮头',
      subtitle: '蛇脊山口，1424 年',
      art: 'load_10',
      divine: true,
      text: [
        '1424 年，绿潮到你面前为止。那场本该冲出蛇脊山脉、毁掉整个东坎诺的大祸，在这一年被你一个人了结了。{?flag.gd_folly:王军九千人，一个也没有死在愚猎谷。|}{?flag.gd_siege:卡斯托纳斯的北墙没有翻过一个兽人。|}{?flag.gd_late:卡斯托纳斯丢了，你用一个上午把它拿了回来。|}兽人大酋长科尔古斯·杜坎森带出山的五万多人，照他们自己的规矩归了你，被你领回了山里。卡斯泰利尔没有亡国，东坎诺一国也没有亡，后来的人没有听说过“沦陷的二十年”。',
        '{?flag.gd_korgus_kneels:科尔古斯当着全军跪下以后，独自回了地底，再没有人叫他杜坎森。|科尔古斯·杜坎森站着死在你面前，氏族们把他烧了，骨灰撒在山门里面。}他打了你一个时辰，你没有还手，然后把他的铁链解了下来，这件事五万多人都看见了。盲眼先知格拉玛的那句话传遍了山里：她当年看见的那道光，大概不是杜坎的。从此没有哪个萨满再说诸神躲在石像后面不敢露面。',
        { if: 'flag.gd_pass_sealed', text: '玛瑙之门背后那条通往地底的大道，你把它封上了，同几千年前矮人的国王穆尼尔九世封过的一样，只是这一次没有人挖得开。山堡还给了矮人。兽人的氏族留在山的那一侧，接着过他们自己的日子。' },
        { if: 'flag.gd_pact_sworn', text: '二十一个战帮的头领在玛瑙之门的门柱上按过手，起过誓：不带兵器不下山。门柱上你按的那个手印有半指深。山堡还给了矮人，门外后来有了集市，兽人下山来换盐和铁锅，斧子挂在门里面的铁钩上。' },
        { if: 'flag.gd_host_kept', text: '三万多兽人留了下来，归你管。他们修好了北要塞和玛瑙路，又在愚猎谷口垒起一道墙，给白墙补上了第四面。山堡还给了矮人。活干完以后，愿意留在东坎诺的兽人照你定的规矩落了户。' },
        '{?flag.gd_crowned:卡斯泰利尔的王冠戴在你头上。|卡斯泰利尔的王冠你推了回去，国照常由他们管，大事来问你。}1425 年，泛神会议在卡斯托纳斯开会，给你定了神号。安本纳尔帝国的皇帝洛萨恩三世亲自东来，在白墙西门外等了三天，因为排在他前面的人还没有把事情说完。后人管 1424 年叫退潮之年。东坎诺人直接叫你{god}，兽人叫你接拳头的。',
      ],
    },
    // 凡人改写线结局（rewrite_mortal.js 的 rw_end）。正文由该线的写手照 docs/design/s1424/rewrite.md 2.4 写。
    answer: {
      title: '回信的人',
      subtitle: '卡斯托纳斯北墙下，1424 年苏伦月',
      art: 'load_5',
      text: [
        '绿潮在 1424 年就退了。苏伦月，你在卡斯托纳斯北墙下当着两军的面，照兽人自己的规矩“夺斗”，亲手赢了大酋长科尔古斯·杜坎森。氏族联盟当天散伙，泰苏伦月 2 日，最后一个战帮退进了玛瑙之门。卡斯托纳斯没有陷落，卡斯泰利尔没有亡国，后来的人从来没有听说过“沦陷的二十年”。',
        '那年秋天，玛瑙之门住回了矮人。{?flag.rw_korgus_dead:杜坎森的骨灰撒在了山门里面，萨满们说输的是他，不是杜坎。|没有氏族的科尔古斯一个人回了地底，再没有人叫他杜坎森。}兽人的联盟散回原先的两大股和十几个氏族，在山里接着互相打，没有再成军下山。{?flag.rw_slaves_freed:两千多个地精在卡斯托纳斯的下城落了户。|}',
        '1431 年，愚猎谷口的新墙完工，白墙有了第四面。东坎诺各国都在原处。蓝宝石之眼的裁决录多了一卷，里面第一次有兽人的手印。{?flag.rw_pact_stone:玛瑙之门外立着一块碑，兽人空着手下山换盐和铁锅，有争端就到碑前了结。|玛瑙之门修好以后一直关着，门楼上日夜有人，山里的鼓声传不到山外。}',
        '东墙镇没有烧，没有难民纵队往西走，1443 年的血腐阶梯上没有死过人，后世也没有冒险者时代。坎雷克林边那个红头发的小姑娘在母亲身边平平安安地长大。人们管 1424 年叫退潮之年，管你叫回信的人。山里的兽人叫你点名的。',
      ],
    },
  },

  endingScenes: {
    turnback: 'end_turnback',
    knocker: 'end_knocker',
    holdfast: 'end_holdfast',
    guide: 'end_guide',
    crest: 'gd_end',
    answer: 'rw_end',
  },

  epilogues: [
    // 原有的卡片写的都是正史的世界，一律只在没有走改写线时出现（!flag.rw_line && !flag.gd_line）。
    // 两条改写线的卡片加在最后，条件里带 flag.rw_line 或 flag.gd_line，见 docs/design/s1424/rewrite.md 2.4、3.3。
    // ---- 四条局势，各一高一低
    {
      if: '!flag.rw_line && !flag.gd_line && (world.warning >= 7)', title: '空镇',
      text: [
        '艾伦河沿岸的城镇在兽人到来之前就空了。兽人占了房子，没有抓到人。',
        { if: 'flag.beacon_lit', text: '焦塔的烽火烧了三夜。沿河的人是看着火光收拾行李的。' },
      ],
    },
    {
      if: '!flag.rw_line && !flag.gd_line && (world.warning <= 3)', title: '烟',
      text: ['很多镇子是在看见烟以后才知道的。那时候再套车，已经来不及了。'],
    },
    {
      if: '!flag.rw_line && !flag.gd_line && (world.host >= 3)', title: '白龙旗下',
      text: ['白龙旗下还剩一支成建制的队伍。{?flag.soldiers_south:他们守着旧日庇护地的城墙。|他们在边境上替阿巴兰的侯爵巡逻，等着回去的那一天。}'],
    },
    {
      if: '!flag.rw_line && !flag.gd_line && (world.host <= 1)', title: '名册',
      text: ['卡斯泰利尔的军队到 1424 年冬天只剩一本名册。名册上的人，大半留在了愚猎谷和卡斯托纳斯的街上。'],
    },
    {
      if: '!flag.rw_line && !flag.gd_line && (world.exodus >= 7)', title: '流亡者之城',
      text: ['走出来的人足够在西边建起一座城。帝国的人叫它流亡者之城。'],
    },
    {
      if: '!flag.rw_line && !flag.gd_line && (world.exodus <= 3)', title: '街名',
      text: ['走到边境的人不多。二十年后还记得卡斯托纳斯街名的人，一间屋子就坐得下。'],
    },
    {
      if: '!flag.rw_line && !flag.gd_line && (world.tide <= 5)', title: '多出来的一个冬天',
      text: [
        '那年秋天，兽人没有越过古溪。阿德尼卡多了一个冬天，用来修墙、屯粮、召集骑士。',
        { if: 'flag.duel_won && !flag.law_broken', text: '界桥上那场夺斗，兽人那边也在传。' },
      ],
    },
    {
      if: '!flag.rw_line && !flag.gd_line && (world.tide >= 9)', title: '第一场雪之前',
      text: ['绿潮在第一场雪之前就到了艾伦河中游。沿河的领主还没来得及把骑士召齐。'],
    },
    // ---- 入境条件
    {
      if: '!flag.rw_line && !flag.gd_line && (flag.terms_free && flag.arms_kept)', title: '河边的村子',
      text: ['东坎诺人在艾伦河边的荒地上有了自己的村子和民兵。侯爵的税吏每年来一次，来的时候先在村口报上姓名。'],
    },
    {
      if: '!flag.rw_line && !flag.gd_line && (flag.terms_tenants)', title: '七年',
      text: ['他们当了七年佃户。期满那年，一半的人已经不打算回去了。'],
    },
    {
      if: '!flag.rw_line && !flag.gd_line && (flag.terms_split)', title: '三个庄园',
      text: ['一家人被分到三个庄园。有些人往后再没有见过面。'],
    },
    {
      if: '!flag.rw_line && !flag.gd_line && (flag.camp_held && flag.arms_surrendered)', title: '发还的兵器',
      text: ['冬营那一夜之后，里卡德把收上去的兵器发还了一半。剩下的一半，他到第二年开春也还了。'],
    },
    // ---- 国王、王旗、世家
    {
      if: '!flag.rw_line && !flag.gd_line && (flag.king_leaves)', title: '锁起来的王冠',
      text: ['温斯坦四世 1425 年冬天死在旧日庇护地，没有给继承人加冕。伯爵们把王冠锁了起来。'],
    },
    {
      if: '!flag.rw_line && !flag.gd_line && (flag.king_body)', title: '路边的墓',
      text: ['国王葬在南下的路边，墓上没有刻字。知道地方的人不到十个。'],
    },
    {
      if: '!flag.rw_line && !flag.gd_line && (flag.king_fell_tower)', title: '焦塔',
      text: ['国王和他的亲卫守在焦塔里，门是从里面闩上的。塔里后来怎样了，逃出来的人说法不一。'],
    },
    {
      if: '!flag.rw_line && !flag.gd_line && (flag.saved_banner)', title: '白龙旗',
      text: ['白龙旗在难民营的大帐里挂了二十年。1444 年，有人带着它回了东边。'],
    },
    {
      if: '!flag.rw_line && !flag.gd_line && (flag.patrician_pact)', title: '留下的人',
      text: ['世家留在了城里。二十年后他们还在。他们是怎么熬过来的，城里的传言各不相同。'],
    },
    {
      if: '!flag.rw_line && !flag.gd_line && (flag.bridge_cut)', title: '银瀑桥',
      text: ['银瀑上的桥断得早，南城因此多走了几千人。桥北岸的人里，有一些后来也到了边境。他们记得那座桥是谁下令断的。'],
    },
    // ---- 带出来的东西
    {
      if: '!flag.rw_line && !flag.gd_line && (item.pattern_casket >= 1 || flag.patterns_copied)', title: '图样',
      text: ['龙炉毁了，图样还在。匠团在流亡中又收了徒弟。{?flag.patterns_burned:烧掉的那一半图样，老匠师们凭记忆补回了六成。|}'],
    },
    {
      if: '!flag.rw_line && !flag.gd_line && (!(item.pattern_casket >= 1 || flag.patterns_copied))', title: '龙炉',
      text: ['龙炉毁了。知道它怎么造的人，一个接一个地老了。'],
    },
    {
      if: '!flag.rw_line && !flag.gd_line && (item.ruby_key >= 1)', title: '红宝石钥匙',
      text: ['纳斯红宝石钥匙出了城。没有钥匙的军队不得进入卡斯托纳斯，这是卡斯塔诺的老规矩，现在只有带走钥匙的人还记得。'],
    },
    {
      if: '!flag.rw_line && !flag.gd_line && (item.trial_rolls >= 1)', title: '裁决录',
      text: ['四百年的裁决录保住了。后来有人拿它当地契，证明哪块地原先是谁家的。'],
    },
    {
      if: '!flag.rw_line && !flag.gd_line && (flag.last_trial_written)', title: '最后一份见证书',
      text: ['蓝宝石之眼骑士团最后一份见证书，记的是界桥上的一场夺斗。{?flag.coralinde_alive:见证长科拉琳德|执笔的人}在末尾写了一句：双方守约。'],
    },
    {
      if: '!flag.rw_line && !flag.gd_line && (flag.griffon_children)', title: '狮鹫带走的孩子',
      text: ['狮鹫带走的孩子在马尔霍德的山堡里长大。山堡的门关了二十年，他们没有再见过山外的人。'],
    },
    {
      if: '!flag.rw_line && !flag.gd_line && (flag.law_broken)', title: '耍诈的',
      text: ['兽人管坏了夺斗规矩的人叫“耍诈的”。往后二十年，没有哪个头领再应过东坎诺人的战书。'],
    },
    // ---- 同伴
    {
      if: '!flag.rw_line && !flag.gd_line', title: '爱之居所',
      text: [
        '1430 年，矮人山堡爱之居所选了一个人类当王。他断过的那条胳膊每逢下雨还疼。',
        { if: 'flag.gerin_parted_well', text: '他留给你的绳套，你一直带着。' },
      ],
    },
    {
      if: '!flag.rw_line && !flag.gd_line && (flag.caero_east)', title: '斗枪郡的纹章',
      text: ['剑之誓约的骑士在东边打了二十年。有人说在刀锋堡的城墙上见过斗枪郡的纹章，也有人说是在更东边的一处渡口。'],
    },
    {
      if: '!flag.rw_line && !flag.gd_line && (flag.caero_guard)', title: '斗枪郡的纹章',
      text: ['难民的营地有一队巡夜的人，领头的盾上画着斗枪郡的纹章。营里的孩子学骑马，是跟他学的。'],
    },
    {
      if: '!flag.rw_line && !flag.gd_line && (flag.caero_home)', title: '斗枪郡的纹章',
      text: ['阿德尼卡的骑士在塔兰顿城外列阵那天，有人在第二排见过斗枪郡的纹章。那以后的事，营地里没有人说得清。'],
    },
    {
      if: '!flag.rw_line && !flag.gd_line && (flag.caero_dead)', title: '斗枪郡的纹章',
      text: ['人们最后一次见到斗枪郡的纹章，是在{?flag.duel_champion_caero:界桥的桥面上|卡斯托纳斯的军团广场上}。他哥哥的马刺后来被人带回了阿德尼卡。'],
    },
    {
      if: '!flag.rw_line && !flag.gd_line && (flag.caero_left)', title: '斗枪郡的纹章',
      text: ['凯罗在界桥那一夜独自回了阿德尼卡。后来有人说在塔兰顿见过斗枪郡的纹章，没有人去核实。'],
    },
    {
      if: '!flag.rw_line && !flag.gd_line && (flag.bronis_camp_forge)', title: '营地里的铁砧',
      text: ['布罗妮丝在难民营里支起了铁砧，就地收徒。{?item.pattern_casket >= 1:徒弟们学的第一样东西是照着图样画水道。|没有图样，她凭记忆一条一条地讲，讲错了就重来。}'],
    },
    {
      if: '!flag.rw_line && !flag.gd_line && (flag.bronis_silverforge)', title: '银锻炉',
      text: ['布罗妮丝带着匠团去了帝国境内的矮人城银锻炉。{?item.pattern_casket >= 1:图样匣进了那里的库房，每年开一次，由她亲手清点。|银锻炉的矮人给了他们一间工棚，没有问图样的事。}'],
    },
    {
      if: '!flag.rw_line && !flag.gd_line && (flag.bronis_dead)', title: '炉底',
      text: ['布罗妮丝留在了龙炉的炉底。匠团往后每起一座新炉，第一锤都由年纪最小的学徒来落，这是她生前定的规矩。'],
    },
    {
      if: '!flag.rw_line && !flag.gd_line && (flag.bronis_left)', title: '山顶上的人',
      text: ['龙炉塌下来那天，有人看见布罗妮丝站在山顶。往后匠团里没有人再提起你。'],
    },
    {
      if: '!flag.rw_line && !flag.gd_line && (flag.uho_stays)', title: '矮人的仆役',
      text: ['乌霍留在了营地，对外说是矮人的仆役。几年以后，守夜堡的守兵已经分不清营里哪些地精是后来的。'],
    },
    {
      if: '!flag.rw_line && !flag.gd_line && (flag.uho_tunnels)', title: '断链',
      text: ['乌霍回了地道。1444 年奈拉月，卡斯托纳斯的奴隶把断掉的链子扔进了艾伦河。'],
    },
    {
      if: '!flag.rw_line && !flag.gd_line && (flag.uho_left)', title: '铁环',
      text: ['乌霍带着她的亲族往北进了山。营地外的那棵树上挂过一只铁环，是她留的记号，第二年春天不见了。'],
    },
    // ---- 出身
    {
      if: "!flag.rw_line && !flag.gd_line && (origin == 'march')", title: '灰岩哨',
      text: ['灰岩哨在那年夏天就空了。玛瑙路上再没有矮人的商队，只有一批一批下山的战帮。你是从那条路上下来的，这件事你对很多人讲过。'],
    },
    {
      if: "!flag.rw_line && !flag.gd_line && (origin == 'gate')", title: '山堡的账',
      text: ['{?flag.gate_ledger:玛瑙之门的总账带出来了。九年里山堡有多少人、谁家欠着谁家，往后都查得到。|玛瑙之门的总账烧在了账房里。山堡九年的人口和收支，往后只能靠活下来的人一点一点回忆。}'],
    },
    {
      if: "!flag.rw_line && !flag.gd_line && (origin == 'eye')", title: '蓝宝石之眼',
      text: ['再没有哪国的领主请蓝宝石之眼去见证裁决。骑士团里活下来的人改学了打仗。二十年后，从西边打回来的队伍里，有人佩着那枚蓝眼睛的徽记。'],
    },
    // ---- 阵营
    {
      if: "!flag.rw_line && !flag.gd_line && (faction == 'hold')", title: '守土',
      text: ['你说过，让出去的地再也拿不回来。{?visited.end_knocker || visited.end_guide:后来你去了西边，旧部里有人拿这句话问过你。|这句话你守到了最后。}'],
    },
    {
      if: "!flag.rw_line && !flag.gd_line && (faction == 'shelter')", title: '护民',
      text: ['你说过，地能再夺，人死不能复生。{?world.exodus >= 5:走出来的人记得这句话，也记得是谁说的。|走出来的人不多，这句话你后来很少再提。}'],
    },
    {
      if: "!flag.rw_line && !flag.gd_line && (faction == 'legacy')", title: '带出去的东西',
      text: [
        { if: 'var.legacy <= 0', text: '你想带出去的东西，到头来一样也没有带成。东坎诺往后的事，只能靠活下来的人凭记忆去讲。' },
        { if: 'var.legacy >= 1 && var.legacy <= 2', text: '你带出来的东西不多，每一样都有人抢着保管。难民营的孩子认字，用的是从那些东西上抄下来的句子。' },
        { if: 'var.legacy >= 3', text: '你带出来的东西装满了一间库房。二十年后打回去的人，知道哪块地是谁家的，哪座炉子该怎么起，哪面旗该挂在哪里。' },
        { if: 'flag.griffon_relic', text: '狮鹫带走的那一件到了马尔霍德，一直锁在山堡里。' },
      ],
    },
    // ---- 《孤堡》的三座城
    {
      if: '!flag.rw_line && !flag.gd_line && (flag.hold_blade)', title: '刀锋堡',
      text: ['刀锋边区是东坎诺最后陷落的几国之一。国王举着圣剑卡林达尔出战，剑碎在一个兽人头领的锤下。城破那天，你教出来的那一营卡斯泰利尔人护着城里的妇孺从南门突了出去，后来到了旧日庇护地。'],
    },
    {
      if: '!flag.rw_line && !flag.gd_line && (flag.hold_marrhold)', title: '马尔霍德',
      text: ['马尔霍德的山门关了二十年，兽人没有打进去。狮鹫每天在门外的天上盘旋，你是站在墙上数它们的人之一。'],
    },
    {
      if: '!flag.rw_line && !flag.gd_line && (flag.hold_oldhaven)', title: '旧日庇护地',
      text: ['旧日庇护地的伯爵们结成了联盟，首领是卡莱昂·黑塔。他们靠卡斯塔诺时代的旧城墙撑到了 1444 年。{?flag.soldiers_south:你当年分给他的兵，有一些活到了那一天。|}'],
    },
    // ---- 东墙
    {
      if: '!flag.rw_line && !flag.gd_line && (flag.saved_corina)', title: '东墙',
      text: ['你有时会想起东墙那个不说话的孩子，不知道她后来怎样了。'],
    },
    // ---- 神格线
    {
      if: '!flag.rw_line && !flag.gd_line && (is.god)', title: '石堆',
      text: ['艾伦河边的难民照常往石堆上放吃的。1445 年的泛神会议派了三位祭司来，请你自己定一个神号，他们好写进卷宗。'],
    },
    {
      if: '!flag.rw_line && !flag.gd_line && is.god && flag.god_duel', title: '两截钩锤',
      text: ['卡拉·碎蹄把那两截断掉的钩锤挂在了自己的帐子里。二十年里，她的战帮没有再往西走过一步。'],
    },
    {
      if: 'flag.tomar_alive', title: '灰岩哨的石头',
      text: ['托马尔活到了 1431 年。他到死都在对人讲那个按住他伤口的人{?flag.rw_line || flag.gd_line:。1425 年他回了灰岩哨，接着当他的哨长|，听的人后来在哨堡的废墟上立了一块石头}。'],
    },
    {
      if: '!flag.rw_line && !flag.gd_line && (is.immortal)', title: '没有变老的人',
      text: [
        '1444 年，当年被人抱着过界桥的孩子已经有了白头发。你还是 1424 年的样子。认得你的人越来越少，剩下的几个不大敢同你说话。',
        { if: '!is.god', text: '你不是神，你只是死不了。这二十年的每一天你都记得。' },
      ],
    },
    // ---- 凡人改写线（rw_line）与神的改写线（gd_line）
    {
      if: 'flag.rw_line', title: '退潮之年',
      text: [
        '后人管 1424 年叫退潮之年。“绿潮”这个词前后只用了不到四个月，后来的孩子要翻书才知道它指的是什么。',
        '1434 年的东坎诺地图同 1423 年的只差一处：愚猎谷口多了一道墙。卡斯泰利尔、阿德尼卡、刀锋边区、马尔霍德，都在原处。地图上没有兽人的国，也没有冒险团的营地。',
      ],
    },
    {
      if: 'flag.rw_line', title: '第四面墙',
      text: [
        '白墙原先三面靠山，一面空着，兽人就是从空着的那一面下来的。巴尔加匠团和玛瑙之门的矮人用七年在愚猎谷口修了一道墙，1431 年完工。门楣上只刻了年份和“北墙之约”四个字。',
        { if: 'flag.rw_title_warden', text: '第一任东境守护是你。你守了十九年，墙外没有来过一支军队。' },
      ],
    },
    {
      if: 'flag.rw_line', title: '狼门',
      text: [
        '玛瑙之门在 1424 年秋天重新住进了矮人，炉子一座一座点着了。守门的是一个断过胳膊的人类猎户，他守到 1445 年。矮人把他葬在门洞旁边，那是山堡里第一座人类的坟。',
        { if: 'flag.rw_pact_stone', text: '门外的集市每月开一次。兽人空着手下山，用皮子和矿石换盐和铁锅。五十年里集市上动过三次刀，三次都是到碑前了结的。' },
        { if: 'flag.rw_gate_shut', text: '门一直关着，门楼上日夜有人。五十年里，山里的战鼓隔几年响一阵，都是氏族之间在打，没有一次朝着山外。' },
      ],
    },
    {
      if: 'flag.rw_line', title: '没有打的仗',
      text: [
        '1443 年，帝国的紫丁香战争打完了，遣散的兵各回各家，东边没有空出来给人瓜分的土地。血腐阶梯那片烂泥地，那年夏天只淹死过两头牛。本该在那里列阵的三万人，有的在收麦，有的在娶亲。',
        '帝国东北边境的守夜堡，世子里卡德到老也没有见过一个东坎诺来的难民。后世没有“冒险者时代”这个说法，泛神会议也没有新的战神可封。',
      ],
    },
    {
      if: 'flag.rw_line && flag.king_alive', title: '温斯坦四世',
      text: [
        '他又坐了十一年王位，1435 年死在焦塔的床上。他的腿一直没有好利索，晚年每年还是让人抬着去一次北墙，在补上的那一段前面坐一个下午。',
      ],
    },
    {
      if: 'flag.rw_line && !flag.king_alive', title: '抱剑的侍童',
      text: [
        '卡莱昂·黑塔摄政八年，到头来还是卡斯泰利尔的伯爵。1432 年，当年在银龙厅抱着王剑的侍童埃莱达斯·西卢里昂加冕。加冕那天，他问的第一件事是北墙下画过圈的那块地有没有人动过。',
      ],
    },
    {
      if: 'flag.rw_line && !flag.forge_destroyed', title: '龙炉',
      text: [
        '龙炉没有毁。1425 年它出的第一炉铁，打的是谷口那道墙的门轴。匠团备下的毁炉图样一直锁在匣子里，后来没有人再打开过。',
      ],
    },
    {
      if: 'flag.rw_line && flag.forge_destroyed', title: '重起的炉',
      text: [
        '龙炉是匠团自己封的，封早了几天。他们照图样在原址重起了一座，用了九年，1433 年出了第一炉铁。布罗妮丝说，新炉的水道比旧的顺。',
      ],
    },
    {
      if: 'flag.rw_line && flag.rw_slaves_freed', title: '下城地精坊',
      text: [
        '卡斯托纳斯是东坎诺第一座给地精上户籍的城。那年砸了铁环跑过来的两千多个箭垛在下城落了户，疏水道，修船，烧炭。',
        '坊里管事的是一个脖子上有旧疤的女地精。她断案只问一句：谁给过谁吃的。',
      ],
    },
    {
      if: 'flag.rw_line && flag.rw_korgus_walks', title: '没有氏族的人',
      text: [
        '山里后来有人见过一个两只手都握不拢的兽人，独自住在一条废矿道里。有年轻的战士去找他，问他杜坎的事。他只说：先学会看自己的脚。',
      ],
    },
    {
      if: 'flag.rw_line && flag.rw_korgus_dead', title: '铁链',
      text: [
        '萨满们后来这样讲：杜坎之子被点了名，应了，输了。规矩是杜坎定的，所以输的是他，不是杜坎。从那以后，再没有人去走那七试。',
      ],
    },
    {
      if: 'flag.rw_line && flag.rw_pact_stone', title: '裁决录第四百零八年',
      text: [
        '1431 年，一个兽人头领空着手下山，在碑前向一位阿德尼卡的领主下战书，争山脚的一片牧场。蓝宝石之眼到场见证。他输了，照规矩走了，他的氏族第二年春天照常来赶集。',
      ],
    },
    {
      if: 'flag.rw_line', title: '北墙下的那一场',
      text: [
        { if: 'flag.rw_way_wall || flag.rw_maimed', text: '北墙上那个一指深的坑没有补，石匠在旁边刻了日期。外地人进城，先被领去看它，再去看神殿。' },
        { if: 'flag.rw_way_lance', text: '阿德尼卡的比武大会从那年起多了一项，奖品是一截断枪。塔兰顿人说，骑士的办法败过一次，赢回来一次。' },
        { if: 'flag.rw_way_forge', text: '裂成两半的炉钢盾挂在龙炉的炉门上。新入团的学徒要先说得出它为什么裂在正中，才许碰锤子。' },
        { if: 'flag.rw_way_line', text: '兽人的孩子学夺斗，先学的是别踩线。山里的圈从那以后画得比从前粗了一倍。' },
        { if: 'flag.rw_way_band && !flag.rw_maimed', text: '兽人说起那一天，说的是“他们”，不说“他”。杜坎之子许了几个人一起进圈，结果输了，后来的头领没有一个再这样许过。' },
        { if: 'flag.rw_way_alone && !flag.rw_maimed', text: '兽人的头领训新兵时会说，山外有个人一个人进过圈，三合以后站着的是那个人。' },
        { if: 'flag.rw_way_god', text: '萨满们讲到那一天，只说杜坎之子打了整整一个早晨。他打的是什么，他们不肯说出名字。' },
      ],
    },
    {
      if: 'flag.rw_line', title: '活下来的人',
      text: [
        '巴尔加尔的地下通道那年夏天没有用上，城里的六万人都留在了地面上。大祭司奥斯里克又主持了十九年晨祷。',
        '阿德尼卡的骑士没有一个被钩锤钩下过马。刀锋堡的国王老死在床上，圣剑卡林达尔没有碎。',
      ],
    },
    {
      if: 'flag.rw_line', title: '点名的',
      text: [
        '东坎诺人管你叫回信的人。兽人管你叫点名的。1474 年，山里的头领训新兵，第一条还是那句：到了山外，有人点你的名，先看清自己站在哪里。',
      ],
    },
    {
      if: 'flag.rw_line && flag.rw_maimed', title: '好不了的伤',
      text: [
        '你的左手从那天起握不拢。每逢下雨，肋下还疼。你没有后悔过。',
      ],
    },
    {
      if: 'is.god && flag.gd_line', title: '没有发生的二十年',
      text: [
        '1444 年的东坎诺地图上，卡斯泰利尔、阿德尼卡、刀锋边区、马尔霍德、法拉内安都在原处。没有兽人的氏族国，没有冒险团的营地。卡斯托纳斯城里的六万人，那一年{?flag.gd_late:走回了自己的街上|一个也没有下过地道}。',
        '刀锋堡的国王老死在床上，圣剑卡林达尔传给了他的孙女。阿德尼卡的骑士照常每年办比武大会，没有一个被长杆钩锤钩下过马。1443 年帝国的仗打完了，遣散的兵各回各家。血腐阶梯那一仗没有打，本该死在那里的三万人，大多活到了抱孙子的年纪。',
      ],
    },
    {
      if: 'is.god && flag.gd_pass_sealed', title: '封上的路',
      text: [
        '玛瑙之门背后那条通往地底的大道，你封上以后再没有人挖开过。1434 年，矮人在封口前立了两块碑，一块写穆尼尔九世，一块写你。',
        '1474 年，山堡里出生的第二代矮人已经当了匠师。他们带徒弟去看那面岩壁，让徒弟拿锤子找缝。五十年里没有一个徒弟找到过。',
      ],
    },
    {
      if: 'is.god && flag.gd_pact_sworn', title: '门柱上的手印',
      text: [
        '门柱上那个手印，五十年里没有哪个战帮敢带着兵器走过去。兽人下山做买卖，先把斧子挂在门里面的铁钩上。1434 年钩子不够用了，矮人又钉了三排。',
        '1474 年，山里的头领给儿子行成年礼，要带他到门前，把手放进那个手印里比一比。没有一个兽人的手填得满它。',
      ],
    },
    {
      if: 'is.god && flag.gd_host_kept', title: '你的兽人',
      text: [
        '留下来的兽人用六年修完了白墙的第四面，又修了北要塞和玛瑙路。1431 年谷口墙完工，门楣上没有刻字，监工的头领说该刻什么得由你定，你说空着。',
        '1474 年，谷口墙下有三个兽人的村子，种麦子，也养座狼。村里的孩子说两种话，两种都拿来骂人。卡斯泰利尔的税吏每年来一次，同收别的村子一样收。',
      ],
    },
    {
      if: 'is.god && flag.gd_line', title: '泛神会议',
      text: [
        '1425 年的泛神会议在卡斯托纳斯开，议的只有一件事：你排在第几位。{?!flag.gd_late || flag.osric_out:主持的是大祭司奥斯里克，他等了一辈子银龙，最后主持的是这一场|主持的是万神道上活下来的祭司里最年长的一位}。你没有到场，他们全票通过了。',
        '此后五十年，东坎诺的孩子学诸神的名字，要多背一个。别的神他们只在石像上见过，这一位他们的祖父见过本人，有的还同你说过话。',
      ],
    },
    {
      if: 'is.god && flag.gd_line', title: '接拳头的',
      text: [
        '兽人管你叫接拳头的。萨满后来这样讲：杜坎之子在山外遇到了一位神，打了他一个时辰，神没有还手，然后把他的链子解了。讲到这里，听的人都不再问诸神怕不怕。',
        '{?flag.gd_korgus_kneels:山里后来有人见过一个两只手都握不拢的兽人，独自住在一条废矿道里。年轻的战士去问他那一天的事，他只说：他让我打完了。|那两条铁链留在原地，没有一个头领敢捡。}五十年里，没有第二个兽人去走那七试。',
      ],
    },
    {
      if: 'is.god && flag.gd_line', title: '西边',
      text: [
        '紫丁香战争的两边都派了使者来，问你站哪一边。你说哪边也不站。两边都松了一口气，接着打他们的仗，只是谁也不往东边的界上放一个兵。',
        '1443 年那场仗打完，帝国的地图重画了一遍，白墙以东的那一块没有人动过笔。魔导院派来查验的法师住了三十年，报告写到第十一卷，结论还是第一卷的那一句：查验属实。',
      ],
    },
    {
      if: 'is.god && flag.gd_line', title: '山口的队',
      text: [
        '来求你办事的人一年比一年多。1434 年，卡斯泰利尔在山口派了一名书记，替来人登记，分出轻重缓急，丢羊的排在求雨的后面，打官司的排在最后。',
        '1474 年，那支队还在排。东坎诺的两个领主为一片牧场争了三代，谁也没有动过兵，因为两家都说：再争下去，就上山口去问。至今没有一家真的敢去。',
      ],
    },
    {
      if: 'is.god && flag.gd_crowned', title: '戴王冠的神',
      text: [
        '你戴着卡斯泰利尔的王冠过了五十年，没有打过一仗。{?flag.gd_folly || flag.king_alive:温斯坦四世在王座下首又坐了十一年，1435 年死在焦塔的床上，临终前说他是历代君主里唯一一个亲眼见过神王化身的。|卡莱昂·黑塔替你管了三十年军务，每年只来问你一次数目：今年该留多少兵。你每年都说照去年的减。}',
        '1474 年，卡斯托纳斯的人口到了十万。邻国的国王加冕，都要先派人来问你一声。',
      ],
    },
    {
      if: 'is.god && flag.gd_crown_returned', title: '推回去的王冠',
      text: [
        '{?flag.gd_folly || flag.king_alive:温斯坦四世又坐了十一年王位，1435 年死在焦塔的床上。|卡莱昂·黑塔摄政八年，1432 年，当年保管王冠钥匙的侍童埃莱达斯·西卢里昂加冕。}从那以后，卡斯泰利尔的每一道诏书都多一行字，写在国王的名字上面，写的是你的神号。',
        '五十年里，国王们来山口问过你十一件事。你答了的，他们照办。你说自己定的，他们回去吵了很久，最后也定了。',
      ],
    },
    {
      if: 'flag.gd_line && flag.gd_forge_relit', title: '龙炉',
      text: [
        '龙炉是你掰开的。1425 年它重新出了第一炉铁，匠团的新炉铭上，巴尔加尔的名字后面多了一个。',
        '大匠师们后来教徒弟认炉铭，第一个名字是造炉的，第二个名字是把它从石头里还回来的。',
      ],
    },
    {
      if: 'is.immortal && (flag.gd_line || flag.rw_line)', title: '没有变老的人',
      text: [
        '1474 年，东墙镇那个卖苹果的红发女人已经当了祖母。她没有打过仗，也不知道自己本该去打哪一场。你还是 1424 年夏天的样子。',
        { if: 'is.god', text: '当年跟着你的人一个一个老了。他们的孙辈来山口，带着他们托的话，你都听完了。山口排队的人换了三代，听他们说话的人没有换。' },
        { if: '!is.god', text: '你不是神，你只是死不了。北墙下的石匠换了三代，都认得你，每一代都问你同一件事：那一天到底是怎样的。' },
      ],
    },
    // ---- 最后一张，固定
    {
      if: '!flag.rw_line && !flag.gd_line', title: '二十年后', art: 'load_8',
      text: [
        '1444 年奈拉月，下卡斯托纳斯。西边来的队伍打进了城。',
        '盾墙第三排有一个红头发的扈从，没有戴头盔。',
      ],
    },
    // ---- 改写线的最后一张，固定
    {
      if: 'flag.rw_line || flag.gd_line', title: '二十年后', art: 'load_8',
      text: [
        '1444 年奈拉月 11 日，东墙镇的秋市。坎雷克林边那户人家的女儿赶着车来卖苹果。她叫科琳娜，二十四岁，红头发，没有打过仗。',
        '傍晚她赶着空车回了家。那一天什么也没有发生。',
      ],
    },
  ],
};
