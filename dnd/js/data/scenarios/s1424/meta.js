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
      doneText: '你把信送到了。信上写的事还是发生了。',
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
      doneText: '战书送到了。应战的人不是他哥哥当初要找的那一个。',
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
    tomar_alive: "神救活了哨长托马尔",
    god_held_stair: "神一个人守住了大梯",
    god_ruled_trial: "神以自己的名义裁决了界桥之争",
    god_proclaimed: "接受大祭司的宣告，被称作神王的化身",
    god_answered: "神在愚猎谷替王国应战",
    god_held_wall: "神一个人守住了北墙的一段",
    god_fought_korgus: "神在宣言那天对杜坎森动了手",
    god_tithe: "神现身讨粮，村民倾仓相送",
    god_duel: "神亲自上桥夺斗",
    god_gate_opened: "神命令守夜堡开门",
  },

  endings: {
    turnback: {
      title: '回头的人',
      subtitle: '东坎诺，1425 年以后',
      art: 'ev_excalibur',
      text: [
        '你回到了东边。卡斯泰利尔王国没有因此复活，兽人占住的土地也没有少一寸。',
        '往后二十年，从西边摸回来的人越来越多：找亲人的，送信的，替流亡的领主探路的。他们都听说过，过了古溪以后，有一个认路的人可以找。',
      ],
    },
    knocker: {
      title: '敲门的人',
      subtitle: '安本纳尔帝国，1425 年以后',
      art: 'ev_hre',
      text: [
        '你去了西边，在帝国的宫廷、议会和神殿里讲东坎诺的事，一处一处地讲。听的人都很客气，没有人出兵。',
        '帝国自己的仗一直打到 1443 年。那一年终于有人带兵东去，出发的时候，他们已经知道该往哪里走，要打的是谁。',
      ],
    },
    holdfast: {
      title: '孤堡',
      subtitle: '一座还守得住的城，1425 年以后',
      text: [
        '你进了一座还没有陷落的城，把剩下的力气都用在它的城墙上。',
        '东坎诺的王国一个接一个地倒下去。还立着的城越来越少，每一座都在等西边的消息。',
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
    crest: {
      title: '潮头',
      subtitle: '旧日庇护地的城门前，1425 年至 1444 年',
      art: 'load_10',
      divine: true,
      text: [
        '你回到东边，站在旧日庇护地的城门前，一站就是二十年。那座城没有陷落。',
        '别的城都照原样陷落了。你一次只能在一个地方。',
      ],
    },
  },

  endingScenes: {
    turnback: 'end_turnback',
    knocker: 'end_knocker',
    holdfast: 'end_holdfast',
    guide: 'end_guide',
    crest: 'end_crest',
  },

  epilogues: [
    // ---- 四条局势，各一高一低
    {
      if: 'world.warning >= 7', title: '空镇',
      text: [
        '艾伦河沿岸的城镇在兽人到来之前就空了。兽人占了房子，没有抓到人。',
        { if: 'flag.beacon_lit', text: '焦塔的烽火烧了三夜。沿河的人是看着火光收拾行李的。' },
      ],
    },
    {
      if: 'world.warning <= 3', title: '烟',
      text: ['很多镇子是在看见烟以后才知道的。那时候再套车，已经来不及了。'],
    },
    {
      if: 'world.host >= 3', title: '白龙旗下',
      text: ['白龙旗下还剩一支成建制的队伍。{?flag.soldiers_south:他们守着旧日庇护地的城墙。|他们在边境上替阿巴兰的侯爵巡逻，等着回去的那一天。}'],
    },
    {
      if: 'world.host <= 1', title: '名册',
      text: ['卡斯泰利尔的军队到 1424 年冬天只剩一本名册。名册上的人，大半留在了愚猎谷和卡斯托纳斯的街上。'],
    },
    {
      if: 'world.exodus >= 7', title: '流亡者之城',
      text: ['走出来的人足够在西边建起一座城。帝国的人叫它流亡者之城。'],
    },
    {
      if: 'world.exodus <= 3', title: '街名',
      text: ['走到边境的人不多。二十年后还记得卡斯托纳斯街名的人，一间屋子就坐得下。'],
    },
    {
      if: 'world.tide <= 5', title: '多出来的一个冬天',
      text: [
        '那年秋天，兽人没有越过古溪。阿德尼卡多了一个冬天，用来修墙、屯粮、召集骑士。',
        { if: 'flag.duel_won && !flag.law_broken', text: '界桥上那场夺斗，兽人那边也在传。' },
      ],
    },
    {
      if: 'world.tide >= 9', title: '第一场雪之前',
      text: ['绿潮在第一场雪之前就到了艾伦河中游。沿河的领主还没来得及把骑士召齐。'],
    },
    // ---- 入境条件
    {
      if: 'flag.terms_free && flag.arms_kept', title: '河边的村子',
      text: ['东坎诺人在艾伦河边的荒地上有了自己的村子和民兵。侯爵的税吏每年来一次，来的时候先在村口报上姓名。'],
    },
    {
      if: 'flag.terms_tenants', title: '七年',
      text: ['他们当了七年佃户。期满那年，一半的人已经不打算回去了。'],
    },
    {
      if: 'flag.terms_split', title: '三个庄园',
      text: ['一家人被分到三个庄园。有些人往后再没有见过面。'],
    },
    {
      if: 'flag.camp_held && flag.arms_surrendered', title: '发还的兵器',
      text: ['冬营那一夜之后，里卡德把收上去的兵器发还了一半。剩下的一半，他到第二年开春也还了。'],
    },
    // ---- 国王、王旗、世家
    {
      if: 'flag.king_leaves', title: '锁起来的王冠',
      text: ['温斯坦四世 1425 年冬天死在旧日庇护地，没有给继承人加冕。伯爵们把王冠锁了起来。'],
    },
    {
      if: 'flag.king_body', title: '路边的墓',
      text: ['国王葬在南下的路边，墓上没有刻字。知道地方的人不到十个。'],
    },
    {
      if: 'flag.king_fell_tower', title: '焦塔',
      text: ['国王和他的亲卫守在焦塔里，门是从里面闩上的。塔里后来怎样了，逃出来的人说法不一。'],
    },
    {
      if: 'flag.saved_banner', title: '白龙旗',
      text: ['白龙旗在难民营的大帐里挂了二十年。1444 年，有人带着它回了东边。'],
    },
    {
      if: 'flag.patrician_pact', title: '留下的人',
      text: ['世家留在了城里。二十年后他们还在。他们是怎么熬过来的，城里的传言各不相同。'],
    },
    {
      if: 'flag.bridge_cut', title: '银瀑桥',
      text: ['银瀑上的桥断得早，南城因此多走了几千人。桥北岸的人里，有一些后来也到了边境。他们记得那座桥是谁下令断的。'],
    },
    // ---- 带出来的东西
    {
      if: 'item.pattern_casket >= 1 || flag.patterns_copied', title: '图样',
      text: ['龙炉毁了，图样还在。匠团在流亡中又收了徒弟。{?flag.patterns_burned:烧掉的那一半图样，老匠师们凭记忆补回了六成。|}'],
    },
    {
      if: '!(item.pattern_casket >= 1 || flag.patterns_copied)', title: '龙炉',
      text: ['龙炉毁了。知道它怎么造的人，一个接一个地老了。'],
    },
    {
      if: 'item.ruby_key >= 1', title: '红宝石钥匙',
      text: ['纳斯红宝石钥匙出了城。没有钥匙的军队不得进入卡斯托纳斯，这是卡斯塔诺的老规矩，现在只有带走钥匙的人还记得。'],
    },
    {
      if: 'item.trial_rolls >= 1', title: '裁决录',
      text: ['四百年的裁决录保住了。后来有人拿它当地契，证明哪块地原先是谁家的。'],
    },
    {
      if: 'flag.last_trial_written', title: '最后一份见证书',
      text: ['蓝宝石之眼骑士团最后一份见证书，记的是界桥上的一场夺斗。{?flag.coralinde_alive:见证长科拉琳德|执笔的人}在末尾写了一句：双方守约。'],
    },
    {
      if: 'flag.griffon_children', title: '狮鹫带走的孩子',
      text: ['狮鹫带走的孩子在马尔霍德的山堡里长大。山堡的门关了二十年，他们没有再见过山外的人。'],
    },
    {
      if: 'flag.law_broken', title: '耍诈的',
      text: ['兽人管坏了夺斗规矩的人叫“耍诈的”。往后二十年，没有哪个头领再应过东坎诺人的战书。'],
    },
    // ---- 同伴
    {
      title: '爱之居所',
      text: [
        '1430 年，矮人山堡爱之居所选了一个人类当王。他断过的那条胳膊每逢下雨还疼。',
        { if: 'flag.gerin_parted_well', text: '他留给你的绳套，你一直带着。' },
      ],
    },
    {
      if: 'flag.caero_east', title: '斗枪郡的纹章',
      text: ['剑之誓约的骑士在东边打了二十年。有人说在刀锋堡的城墙上见过斗枪郡的纹章，也有人说是在更东边的一处渡口。'],
    },
    {
      if: 'flag.caero_guard', title: '斗枪郡的纹章',
      text: ['难民的营地有一队巡夜的人，领头的盾上画着斗枪郡的纹章。营里的孩子学骑马，是跟他学的。'],
    },
    {
      if: 'flag.caero_home', title: '斗枪郡的纹章',
      text: ['阿德尼卡的骑士在塔兰顿城外列阵那天，有人在第二排见过斗枪郡的纹章。那以后的事，营地里没有人说得清。'],
    },
    {
      if: 'flag.caero_dead', title: '斗枪郡的纹章',
      text: ['人们最后一次见到斗枪郡的纹章，是在{?flag.duel_champion_caero:界桥的桥面上|卡斯托纳斯的军团广场上}。他哥哥的马刺后来被人带回了阿德尼卡。'],
    },
    {
      if: 'flag.caero_left', title: '斗枪郡的纹章',
      text: ['凯罗在界桥那一夜独自回了阿德尼卡。后来有人说在塔兰顿见过斗枪郡的纹章，没有人去核实。'],
    },
    {
      if: 'flag.bronis_camp_forge', title: '营地里的铁砧',
      text: ['布罗妮丝在难民营里支起了铁砧，就地收徒。{?item.pattern_casket >= 1:徒弟们学的第一样东西是照着图样画水道。|没有图样，她凭记忆一条一条地讲，讲错了就重来。}'],
    },
    {
      if: 'flag.bronis_silverforge', title: '银锻炉',
      text: ['布罗妮丝带着匠团去了帝国境内的矮人城银锻炉。{?item.pattern_casket >= 1:图样匣进了那里的库房，每年开一次，由她亲手清点。|银锻炉的矮人给了他们一间工棚，没有问图样的事。}'],
    },
    {
      if: 'flag.bronis_dead', title: '炉底',
      text: ['布罗妮丝留在了龙炉的炉底。匠团往后每起一座新炉，第一锤都由年纪最小的学徒来落，这是她生前定的规矩。'],
    },
    {
      if: 'flag.bronis_left', title: '山顶上的人',
      text: ['龙炉塌下来那天，有人看见布罗妮丝站在山顶。往后匠团里没有人再提起你。'],
    },
    {
      if: 'flag.uho_stays', title: '矮人的仆役',
      text: ['乌霍留在了营地，对外说是矮人的仆役。几年以后，守夜堡的守兵已经分不清营里哪些地精是后来的。'],
    },
    {
      if: 'flag.uho_tunnels', title: '断链',
      text: ['乌霍回了地道。1444 年奈拉月，卡斯托纳斯的奴隶把断掉的链子扔进了艾伦河。'],
    },
    {
      if: 'flag.uho_left', title: '铁环',
      text: ['乌霍带着她的亲族往北进了山。营地外的那棵树上挂过一只铁环，是她留的记号，第二年春天不见了。'],
    },
    // ---- 出身
    {
      if: "origin == 'march'", title: '灰岩哨',
      text: ['灰岩哨在那年夏天就空了。玛瑙路上再没有矮人的商队，只有一批一批下山的战帮。你是从那条路上下来的，这件事你对很多人讲过。'],
    },
    {
      if: "origin == 'gate'", title: '山堡的账',
      text: ['{?flag.gate_ledger:玛瑙之门的总账带出来了。九年里山堡有多少人、谁家欠着谁家，往后都查得到。|玛瑙之门的总账烧在了账房里。山堡九年的人口和收支，往后只能靠活下来的人一点一点回忆。}'],
    },
    {
      if: "origin == 'eye'", title: '蓝宝石之眼',
      text: ['再没有哪国的领主请蓝宝石之眼去见证裁决。骑士团里活下来的人改学了打仗。二十年后，从西边打回来的队伍里，有人佩着那枚蓝眼睛的徽记。'],
    },
    // ---- 阵营
    {
      if: "faction == 'hold'", title: '守土',
      text: ['你说过，让出去的地再也拿不回来。{?visited.end_knocker || visited.end_guide:后来你去了西边，旧部里有人拿这句话问过你。|这句话你守到了最后。}'],
    },
    {
      if: "faction == 'shelter'", title: '护民',
      text: ['你说过，地能再夺，人死不能复生。{?world.exodus >= 5:走出来的人记得这句话，也记得是谁说的。|走出来的人不多，这句话你后来很少再提。}'],
    },
    {
      if: "faction == 'legacy'", title: '带出去的东西',
      text: [
        { if: 'var.legacy <= 0', text: '你想带出去的东西，到头来一样也没有带成。东坎诺往后的事，只能靠活下来的人凭记忆去讲。' },
        { if: 'var.legacy >= 1 && var.legacy <= 2', text: '你带出来的东西不多，每一样都有人抢着保管。难民营的孩子认字，用的是从那些东西上抄下来的句子。' },
        { if: 'var.legacy >= 3', text: '你带出来的东西装满了一间库房。二十年后打回去的人，知道哪块地是谁家的，哪座炉子该怎么起，哪面旗该挂在哪里。' },
        { if: 'flag.griffon_relic', text: '狮鹫带走的那一件到了马尔霍德，一直锁在山堡里。' },
      ],
    },
    // ---- 《孤堡》的三座城
    {
      if: 'flag.hold_blade', title: '刀锋堡',
      text: ['刀锋边区是东坎诺最后陷落的几国之一。国王举着圣剑卡林达尔出战，剑碎在一个兽人头领的锤下。你是守到最后的人之一。'],
    },
    {
      if: 'flag.hold_marrhold', title: '马尔霍德',
      text: ['马尔霍德的山门关了二十年，兽人没有打进去。狮鹫每天在门外的天上盘旋，你是站在墙上数它们的人之一。'],
    },
    {
      if: 'flag.hold_oldhaven', title: '旧日庇护地',
      text: ['旧日庇护地的伯爵们结成了联盟，首领是卡莱昂·黑塔。他们靠卡斯塔诺时代的旧城墙撑到了 1444 年。{?flag.soldiers_south:你当年分给他的兵，有一些活到了那一天。|}'],
    },
    // ---- 东墙
    {
      if: 'flag.saved_corina', title: '东墙',
      text: ['你有时会想起东墙那个不说话的孩子，不知道她后来怎样了。'],
    },
    // ---- 神格线
    {
      if: 'is.god', title: '化身未明',
      text: ['1445 年的泛神会议封了一位新的战神，名单上没有你。祭司们为你吵了三天，最后在卷宗里记了四个字：化身未明。艾伦河边的难民不管这些，照常往石堆上放吃的。'],
    },
    {
      if: 'is.god && (flag.god_answered || flag.god_fought_korgus || flag.god_duel)', title: '萨满的说法',
      text: ['兽人的萨满把你编进了教义：囚禁杜坎的诸神终于派了一个下来，可见他们怕了。这段话在氏族之间传了二十年，杜坎森死后还有人讲。'],
    },
    {
      if: 'is.god', title: '西边的理由',
      text: [
        '帝国的议会里，每次有人提出兵，总有人起来说东边有神守着。这句话被引用了十九年。',
        { if: 'flag.god_gate_opened', text: '守夜堡外面那道墙，是你命令开门的第二天开始修的，一直没有拆。' },
      ],
    },
    {
      if: 'is.god && flag.god_proclaimed', title: '没有回来的银龙',
      text: ['卡斯托纳斯陷落以后，从城里逃出来的人问的第一句话是：神王的化身当时在哪里。大祭司奥斯里克是怎么回答的，没有记录留下来。'],
    },
    {
      if: 'is.god && flag.tomar_alive', title: '灰岩哨的石头',
      text: ['托马尔活到了 1431 年。他到死都在对人讲那个按住他伤口的人，听的人后来在哨堡的废墟上立了一块石头。'],
    },
    {
      if: 'is.immortal', title: '没有变老的人',
      text: [
        '1444 年，当年被人抱着过界桥的孩子已经有了白头发。你还是 1424 年的样子。认得你的人越来越少，剩下的几个不大敢同你说话。',
        { if: '!is.god', text: '你不是神，你只是死不了。这二十年的每一天你都记得。' },
      ],
    },
    // ---- 最后一张，固定
    {
      title: '二十年后', art: 'load_8',
      text: [
        '1444 年奈拉月，下卡斯托纳斯。西边来的队伍打进了城。',
        '盾墙第三排有一个红头发的扈从，没有戴头盔。',
      ],
    },
  ],
};
