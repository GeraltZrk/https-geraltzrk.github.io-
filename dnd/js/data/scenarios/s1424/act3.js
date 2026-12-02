// s1424《潮信》/ act3.js：第三幕《西行》。
// 现在是骨架：每一场只有标题、去向和占位选项。写手照 BIBLE.md 第 11 节（场景表）、第 15 节（交接要点）、第 16 节（神格钩子）把正文和选项写全。
// 占位选项只保证主线标记、同伴、等级和任务能走通，文字和分支都要重写。场景 id 以 plan.json 为准，一个不能少。
// 自检：node tools/check-part.mjs s1424 act3.js
export const SCENES = {
  a3_01: {
    id: 'a3_01',
    title: "纵队",
    chapter: "第三幕 · 西行",
    // 地点·日期：刀锋边区北缘的大道·1424年泰苏伦月4日
    text: ['（待写）'],
    first: ["var food =3", "quest q_main stage 6"],
    choices: [
      { text: "（待写）车给伤员", effects: ["flag carts_wounded"], goto: 'a3_02' },
      { text: "（待写）车装粮", effects: ["flag carts_grain", "var food +1"], goto: 'a3_02' },
      { text: "（待写）车装带出来的东西", effects: ["flag carts_goods"], goto: 'a3_02' },
    ],
  },
  a3_02: {
    id: 'a3_02',
    title: "粮",
    // 地点·日期：罗希本附近的村庄
    text: ['（待写）'],
    choices: [
      { text: "（待写）强征村民的粮", effects: ["flag village_robbed", "var food +2"], goto: 'a3_03' },
      { text: "（待写）劝村民一起走", effects: ["flag village_joined", "world exodus +1", "world warning +1", "var food -1"], goto: 'a3_03' },
    ],
  },
  a3_03: {
    id: 'a3_03',
    title: "伤员",
    // 地点·日期：路边的磨坊
    text: ['（待写）'],
    choices: [
      { text: "（待写）把垂死的人留在磨坊", effects: ["flag left_dying"], goto: 'a3_04' },
      { text: "（待写）全都带上，走慢一点", effects: ["flag slow_column"], goto: 'a3_04' },
    ],
  },
  a3_04: {
    id: 'a3_04',
    title: "座狼",
    // 地点·日期：疾驰道的草地·夜
    text: ['（待写）'],
    next: 'a3_05',
  },
  a3_05: {
    id: 'a3_05',
    title: "逃来的地精",
    // 地点·日期：河滩
    text: ['（待写）'],
    first: [{"if": "party.uho", "then": ["quest q_uho stage 2"]}],
    choices: [
      { text: "（待写）收下逃来的地精", effects: ["flag goblins_taken", "var food -1"], goto: 'a3_06' },
      { text: "（待写）给一袋粮，让他们进山", effects: ["flag goblins_fed", "var food -1"], goto: 'a3_06' },
      { text: "（待写）赶走他们", effects: [{"if": "party.uho", "then": ["companion -uho", "flag uho_left", "quest q_uho fail"]}], goto: 'a3_06' },
    ],
  },
  a3_06: {
    id: 'a3_06',
    title: "塔兰顿的城门",
    // 地点·日期：阿德尼卡·塔兰顿城外
    text: ['（待写）'],
    next: 'a3_07',
  },
  a3_07: {
    id: 'a3_07',
    title: "古溪东岸",
    // 地点·日期：古溪东岸的营地
    text: ['（待写）'],
    first: ["level 7", "flag learned_duel_law"],
    next: 'a3_08',
  },
  a3_08: {
    id: 'a3_08',
    title: "谁在后面",
    // 地点·日期：古溪东岸·夜
    text: ['（待写）'],
    next: 'a3_09',
  },
  a3_09: {
    id: 'a3_09',
    title: "界桥",
    // 地点·日期：古溪·界桥
    text: ['（待写）'],
    choices: [
      { text: "（待写）让孩子和老人先过桥", effects: ["flag crossing_children_first"], goto: 'a3_10' },
      { text: "（待写）让车先过桥", effects: ["flag crossing_carts_first"], goto: 'a3_10' },
    ],
  },
  a3_10: {
    id: 'a3_10',
    title: "战书，这一次",
    // 地点·日期：界桥东岸
    text: ['（待写）'],
    first: [{"if": "party.caero", "then": ["quest q_caero stage 4"]}],
    choices: [
      { text: "（待写）你自己上场", effects: ["flag duel_champion_pc", "flag stake_life"], goto: 'a3_11' },
      { text: "（待写）让凯罗上场", if: "party.caero", effects: ["flag duel_champion_caero", "flag stake_life"], goto: 'a3_11' },
    ],
  },
  a3_11: {
    id: 'a3_11',
    title: "夺斗",
    // 地点·日期：界桥桥面
    text: ['（待写）'],
    choices: [
      { text: "（待写）赢了，放卡拉走", effects: ["flag duel_won", "world tide -1", "world exodus +1", "flag khaara_spared"], goto: 'a3_12' },
      { text: "（待写）赢了，杀了卡拉", effects: ["flag duel_won", "world tide -1", "world exodus +1", "flag khaara_dead"], goto: 'a3_12' },
      { text: "（待写）赢了，这一场记成骑士团的裁决", effects: ["flag duel_won", "world tide -1", "world exodus +1", "flag khaara_spared", "flag last_trial_written", "flag duel_terms_good", "world exodus +1"], goto: 'a3_12' },
      { text: "（待写）输了", effects: ["flag duel_lost"], goto: 'a3_12' },
      { text: "（待写）输了，凯罗战死", if: "party.caero && flag.duel_champion_caero", effects: ["flag duel_lost", "companion -caero", "flag caero_dead", "quest q_caero fail"], goto: 'a3_12' },
      { text: "（待写）亲自上桥", if: "is.god", tag: "神", effects: ["flag god_duel", "flag duel_won", "flag khaara_dead", "world exodus +2", "world tide +1"], goto: 'a3_12' },
    ],
  },
  a3_12: {
    id: 'a3_12',
    title: "盖林要设伏",
    // 地点·日期：界桥西岸·黄昏
    text: ['（待写）'],
    first: ["quest q_gerin stage 3"],
    choices: [
      { text: "（待写）准盖林设伏", effects: ["flag ambush_done", "flag law_broken", "world tide -1"], goto: 'a3_13' },
      { text: "（待写）准盖林设伏，凯罗离队", if: "party.caero", effects: ["flag ambush_done", "flag law_broken", "world tide -1", "companion -caero", "flag caero_left", "quest q_caero fail"], goto: 'a3_13' },
      { text: "（待写）不准", effects: ["flag ambush_forbidden"], goto: 'a3_13' },
      { text: "（待写）不准，盖林当夜回山", if: "party.gerin", effects: ["flag ambush_forbidden", "companion -gerin", "flag gerin_left"], goto: 'a3_13' },
    ],
  },
  a3_13: {
    id: 'a3_13',
    title: "过河之后",
    // 地点·日期：艾伦边疆的荒道·花终月
    text: ['（待写）'],
    first: [{"if": "party.bronis", "then": ["quest q_bronis stage 3"]}, "quest q_legacy stage 2", {"if": "var.food <= 0", "then": ["world exodus -1"]}],
    choices: [
      { text: "（待写）过河", goto: 'a3_14' },
      { text: "（待写）烧掉一半图样减重", if: "item.pattern_casket >= 1 && !flag.carts_goods", effects: ["flag patterns_burned"], goto: 'a3_14' },
    ],
  },
  a3_14: {
    id: 'a3_14',
    title: "最后一段",
    // 地点·日期：守夜堡前的荒原
    text: ['（待写）'],
    choices: [
      { text: "（待写）队尾保住了", goto: 'a3_15' },
      { text: "（待写）丢了队尾", effects: ["flag rear_lost", "world exodus -1"], goto: 'a3_15' },
    ],
  },
  a3_15: {
    id: 'a3_15',
    title: "边境",
    art: 'load_21',
    // 地点·日期：阿巴兰·守夜堡下
    text: ['（待写）'],
    next: 'a3_16',
  },
  a3_16: {
    id: 'a3_16',
    title: "条件",
    art: 'ev_hre',
    // 地点·日期：守夜堡·税务厅
    text: ['（待写）'],
    choices: [
      { text: "（待写）自由垦户，保留兵器，落脚河边荒地", effects: ["flag terms_free", "flag arms_kept", "flag settle_marsh", "world exodus +1"], goto: 'a3_17' },
      { text: "（待写）自由垦户，藏起兵器，拿到路引", effects: ["flag terms_free", "flag arms_hidden", "flag settle_camp", "flag imperial_writ", "world exodus +1"], goto: 'a3_17' },
      { text: "（待写）七年佃户，保留兵器", effects: ["flag terms_tenants", "flag arms_kept", "flag settle_marsh"], goto: 'a3_17' },
      { text: "（待写）七年佃户，上交兵器", effects: ["flag terms_tenants", "flag arms_surrendered", "flag settle_camp"], goto: 'a3_17' },
      { text: "（待写）谈崩了，按人头分给各庄园", effects: ["flag terms_split", "flag arms_surrendered", "flag settle_dispersed", "world exodus -1"], goto: 'a3_17' },
      { text: "（待写）命令守夜堡开门", if: "is.god", tag: "神", effects: ["flag god_gate_opened", "flag terms_free", "flag arms_kept", "flag settle_marsh"], goto: 'a3_17' },
    ],
  },
  a3_17: {
    id: 'a3_17',
    title: "进门",
    // 地点·日期：守夜堡的门洞
    text: ['（待写）'],
    first: [{"if": "party.uho", "then": ["quest q_uho stage 3"]}],
    choices: [
      { text: "（待写）进门", if: "!flag.goblins_taken", goto: 'a3_18' },
      { text: "（待写）替地精说话，他们进了门", if: "flag.goblins_taken", effects: ["flag goblins_in"], goto: 'a3_18' },
      { text: "（待写）不替地精说话，他们往北进山", if: "flag.goblins_taken", effects: [{"if": "party.uho", "then": ["companion -uho", "flag uho_left", "quest q_uho fail"]}], goto: 'a3_18' },
    ],
  },
  a3_18: {
    id: 'a3_18',
    title: "西岸",
    // 地点·日期：守夜堡以西的营地·泪落月12日
    text: ['（待写）'],
    first: ["level 8", "rest long", "quest q_main stage 7"],
    next: 'f_01',
  },
};
