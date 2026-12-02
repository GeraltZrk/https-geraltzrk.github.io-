// s1424《潮信》/ finale.js：终章《潮信》与五个结局场。
// 现在是骨架：每一场只有标题、去向和占位选项。写手照 BIBLE.md 第 11 节（场景表）、第 15 节（交接要点）、第 16 节（神格钩子）把正文和选项写全。
// 占位选项只保证主线标记、同伴、等级和任务能走通，文字和分支都要重写。场景 id 以 plan.json 为准，一个不能少。
// 自检：node tools/check-part.mjs s1424 finale.js
export const SCENES = {
  f_01: {
    id: 'f_01',
    title: "冬营",
    chapter: "终章 · 潮信",
    // 地点·日期：阿巴兰·守夜堡外的难民营·1424年奈拉月4日
    text: ['（待写）'],
    first: ["quest q_main stage 8"],
    next: 'f_02',
  },
  f_02: {
    id: 'f_02',
    title: "东边来的消息",
    art: 'ev_lilac_wars',
    // 地点·日期：营地·大帐
    text: ['（待写）'],
    next: 'f_03',
  },
  f_03: {
    id: 'f_03',
    title: "盖林回山",
    // 地点·日期：营地边的山路口
    text: ['（待写）'],
    first: [{"if": "party.gerin", "then": ["companion -gerin"]}, "quest q_gerin done"],
    choices: [
      { text: "（待写）送盖林上路", goto: 'f_04' },
      { text: "（待写）他把绳套留给了你", if: "!flag.gerin_left", effects: ["item +orcrend_snare", "flag gerin_parted_well"], goto: 'f_04' },
    ],
  },
  f_04: {
    id: 'f_04',
    title: "往东去的骑士",
    // 地点·日期：边境大道
    text: ['（待写）'],
    choices: [
      { text: "（待写）凯罗跟剑之誓约东去", if: "party.caero", effects: ["flag caero_east", "companion -caero", "quest q_caero done"], goto: 'f_05' },
      { text: "（待写）凯罗留下护着难民", if: "party.caero", effects: ["flag caero_guard", "companion -caero", "quest q_caero done"], goto: 'f_05' },
      { text: "（待写）凯罗回阿德尼卡", if: "party.caero", effects: ["flag caero_home", "companion -caero", "quest q_caero done"], goto: 'f_05' },
      { text: "（待写）目送骑士们东去", if: "!party.caero", goto: 'f_05' },
    ],
  },
  f_05: {
    id: 'f_05',
    title: "铁砧与铁环",
    // 地点·日期：营地·工棚
    text: ['（待写）'],
    choices: [
      { text: "（待写）匠团在营地支起铁砧", effects: [{"if": "party.bronis", "then": ["flag bronis_camp_forge", "companion -bronis", "quest q_bronis done"]}, {"if": "party.uho", "then": [{"if": "flag.goblins_in", "then": ["flag uho_stays"], "else": ["flag uho_tunnels"]}, "companion -uho", "quest q_uho done"]}], goto: 'f_06' },
      { text: "（待写）匠团去银锻炉投奔同族", effects: [{"if": "party.bronis", "then": ["flag bronis_silverforge", "companion -bronis", "quest q_bronis done"]}, {"if": "party.uho", "then": ["flag uho_tunnels", "companion -uho", "quest q_uho done"]}], goto: 'f_06' },
    ],
  },
  f_06: {
    id: 'f_06',
    title: "营里的一夜",
    // 地点·日期：难民营·夜
    text: ['（待写）'],
    choices: [
      { text: "（待写）营地守住了", effects: ["flag camp_held"], goto: 'f_07' },
      { text: "（待写）营地烧了一角", effects: ["world exodus -1"], goto: 'f_07' },
    ],
  },
  f_07: {
    id: 'f_07',
    title: "最后一次议事",
    // 地点·日期：营地·大帐·真霜月1日
    text: ['（待写）'],
    first: ["quest q_legacy done"],
    next: 'f_08',
  },
  f_08: {
    id: 'f_08',
    title: "你的路",
    // 地点·日期：营地外的十字路口
    text: ['（待写）'],
    choices: [
      { text: '（待写）回东边去', goto: 'end_turnback' },
      { text: '（待写）往西，去帝国的宫廷', req: "world.warning >= 6 || flag.imperial_writ || rep.neighbors >= 3", reqText: '需要足够多的人信你（警讯达到 6 或邻国诸王声望达到 3），或者一张路引', goto: 'end_knocker' },
      { text: '（待写）进刀锋堡', req: "flag.blade_open", reqText: '需要刀锋边区愿意收留卡斯泰利尔人', effects: ['flag hold_blade'], goto: 'end_holdfast' },
      { text: '（待写）进马尔霍德', req: "flag.griffon_loan", reqText: '需要马尔霍德的狮鹫骑士替你办过事', effects: ['flag hold_marrhold'], goto: 'end_holdfast' },
      { text: '（待写）进旧日庇护地', req: "flag.soldiers_south || flag.royal_seal || rep.crown >= 3", reqText: '需要把兵给过卡莱昂、持有国王的小印，或者王廷声望达到 3', effects: ['flag hold_oldhaven'], goto: 'end_holdfast' },
      { text: '（待写）留下，安顿难民', req: "world.exodus >= 4", reqText: '走出来的人太少，撑不起一个营地（撤离需要达到 4）', goto: 'end_guide' },
      { text: '（待写）回去，站在潮头', if: "is.god", tag: '神', goto: 'end_crest' },
    ],
  },
  end_turnback: {
    id: 'end_turnback',
    title: "回头的人",
    art: 'ev_excalibur',
    // 地点·日期：东坎诺·1425年以后
    text: ['（待写）'],
    first: ["quest q_main done"],
    ending: 'turnback',
  },
  end_knocker: {
    id: 'end_knocker',
    title: "敲门的人",
    art: 'ev_hre',
    // 地点·日期：帝国·1425年以后
    text: ['（待写）'],
    first: ["quest q_main done"],
    ending: 'knocker',
  },
  end_holdfast: {
    id: 'end_holdfast',
    title: "孤堡",
    // 地点·日期：刀锋堡／马尔霍德／旧日庇护地·1425年以后
    text: ['（待写）'],
    first: ["quest q_main done"],
    ending: 'holdfast',
  },
  end_guide: {
    id: 'end_guide',
    title: "带路的人",
    // 地点·日期：阿巴兰·1425年以后
    text: ['（待写）'],
    first: ["quest q_main done"],
    ending: 'guide',
  },
  end_crest: {
    id: 'end_crest',
    title: "潮头",
    art: 'load_10',
    // 地点·日期：旧日庇护地·1425年至1444年
    text: ['（待写）'],
    first: ["quest q_main done"],
    ending: 'crest',
  },
};
