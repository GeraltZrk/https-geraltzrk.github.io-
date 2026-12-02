// s1424《潮信》/ act1.js：第一幕《白墙》。
// 现在是骨架：每一场只有标题、去向和占位选项。写手照 BIBLE.md 第 11 节（场景表）、第 15 节（交接要点）、第 16 节（神格钩子）把正文和选项写全。
// 占位选项只保证主线标记、同伴、等级和任务能走通，文字和分支都要重写。场景 id 以 plan.json 为准，一个不能少。
// 自检：node tools/check-part.mjs s1424 act1.js
export const SCENES = {
  a1_01: {
    id: 'a1_01',
    title: "白墙以内",
    chapter: "第一幕 · 白墙",
    // 地点·日期：卡斯托纳斯城·西门大道到南城门·1424年银现月19日
    text: ['（待写）'],
    next: 'a1_02',
  },
  a1_02: {
    id: 'a1_02',
    title: "三座城",
    // 地点·日期：卡斯托纳斯·银瀑上的桥
    text: ['（待写）'],
    first: [{"if": "origin == 'gate'", "then": ["companion +bronis", "quest q_bronis start"]}],
    next: 'a1_03',
  },
  a1_03: {
    id: 'a1_03',
    title: "求见",
    art: 'ev_piety',
    // 地点·日期：帝国区·王宫前厅·银现月20日
    text: ['（待写）'],
    next: 'a1_04',
  },
  a1_04: {
    id: 'a1_04',
    title: "御前会议",
    art: 'ev_adventurers_estate',
    // 地点·日期：王宫·银龙厅
    text: ['（待写）'],
    first: ["var time =5", "item +royal_warrant"],
    next: 'a1_05',
  },
  a1_05: {
    id: 'a1_05',
    title: "牢里的猎户",
    // 地点·日期：南城·军团广场·城卫所
    text: ['（待写）'],
    first: [{"if": "!party.gerin", "then": ["companion +gerin", "quest q_gerin start"]}],
    next: 'a1_06',
  },
  a1_06: {
    id: 'a1_06',
    title: "守灵的骑士",
    // 地点·日期：北城·万神道·阿德安神殿
    text: ['（待写）'],
    first: [{"if": "!party.caero", "then": ["companion +caero", "quest q_caero start"]}],
    choices: [
      { text: "（待写）说他哥哥做了蠢事", effects: ["flag caero_told_fool"], goto: 'a1_07' },
      { text: "（待写）说规矩没有错", effects: ["flag caero_told_right"], goto: 'a1_07' },
      { text: "（待写）说规矩没错，只是对面不认", effects: ["flag caero_told_truth"], goto: 'a1_07' },
    ],
  },
  a1_07: {
    id: 'a1_07',
    title: "四个星期",
    // 地点·日期：上城区·借给你的差事房
    text: ['（待写）'],
    choices: [
      { text: "（待写）龙炉", if: "var.time >= 1", once: true, goto: 'a1_08' },
      { text: "（待写）粮仓与下城", if: "var.time >= 1", once: true, goto: 'a1_09' },
      { text: "（待写）四封信", if: "var.time >= 1", once: true, goto: 'a1_10' },
      { text: "（待写）俘虏", if: "var.time >= 1", once: true, goto: 'a1_11' },
      { text: "（待写）万神道", if: "var.time >= 1", once: true, goto: 'a1_12' },
      { text: "（待写）北要塞", if: "var.time >= 1", once: true, goto: 'a1_13' },
      { text: "（待写）世家的账", if: "var.time >= 1", once: true, goto: 'a1_14' },
      { text: "（待写）地下通道", if: "var.time >= 1", once: true, goto: 'a1_15' },
      { text: "（待写）号角响了，去军团广场", goto: 'a1_16' },
    ],
  },
  a1_08: {
    id: 'a1_08',
    title: "龙炉",
    art: 'ev_forge',
    // 地点·日期：南城·龙炉山
    text: ['（待写）'],
    first: ["var time -1", {"if": "!party.bronis", "then": ["companion +bronis", "quest q_bronis start"]}],
    choices: [
      { text: "（待写）全力赶造兵器", effects: ["flag forge_arms", "world host +1"], goto: 'a1_07' },
      { text: "（待写）先备好毁炉的料", effects: ["flag forge_charges"], goto: 'a1_07' },
      { text: "（待写）备料，再请匠团抄一份图样", effects: ["flag forge_charges", "flag patterns_copied", "var legacy +1"], goto: 'a1_07' },
    ],
  },
  a1_09: {
    id: 'a1_09',
    title: "粮仓与下城",
    // 地点·日期：下城·旧集市
    text: ['（待写）'],
    first: ["var time -1"],
    next: 'a1_07',
  },
  a1_10: {
    id: 'a1_10',
    title: "四封信",
    // 地点·日期：王宫·信使房
    text: ['（待写）'],
    first: ["var time -1"],
    choices: [
      { text: "（待写）送信给阿德尼卡和刀锋边区", effects: ["flag envoy_adenica", "flag envoy_blade"], goto: 'a1_07' },
      { text: "（待写）送信给马尔霍德和帝国", effects: ["flag envoy_marrhold", "flag envoy_empire"], goto: 'a1_07' },
    ],
  },
  a1_11: {
    id: 'a1_11',
    title: "俘虏",
    // 地点·日期：北要塞·地牢
    text: ['（待写）'],
    first: ["var time -1", "flag knows_creed", "flag learned_duel_law"],
    choices: [
      { text: "（待写）带乌霍出地牢", effects: ["flag uho_freed", "companion +uho", "quest q_uho start"], goto: 'a1_07' },
      { text: "（待写）把她留在牢里", goto: 'a1_07' },
    ],
  },
  a1_12: {
    id: 'a1_12',
    title: "万神道",
    art: 'load_17',
    // 地点·日期：北城·万神道·神王大殿
    text: ['（待写）'],
    first: ["var time -1"],
    choices: [
      { text: "（待写）劝大祭司备好圣物", goto: 'a1_07' },
      { text: "（待写）接受“归来的神王化身”的宣告", if: "is.god", tag: "神", effects: ["flag god_proclaimed", "flag god_revealed", "world warning -2"], goto: 'a1_07' },
    ],
  },
  a1_13: {
    id: 'a1_13',
    title: "墙朝着哪边",
    // 地点·日期：北要塞与试炼山麓
    text: ['（待写）'],
    first: ["var time -1", "flag knows_wall_gap", "quest q_gerin stage 2"],
    next: 'a1_07',
  },
  a1_14: {
    id: 'a1_14',
    title: "世家的账",
    // 地点·日期：上城区·马斯卡比尔宅
    text: ['（待写）'],
    first: ["var time -1"],
    next: 'a1_07',
  },
  a1_15: {
    id: 'a1_15',
    title: "地下通道",
    art: 'ev_cave',
    // 地点·日期：下城·银瀑水闸下面
    text: ['（待写）'],
    first: ["var time -1"],
    next: 'a1_07',
  },
  a1_16: {
    id: 'a1_16',
    title: "出征",
    // 地点·日期：南城·军团广场·哈兰娜月18日
    text: ['（待写）'],
    first: ["level 3"],
    choices: [
      { text: "（待写）跟国王的亲卫", effects: ["flag with_king"], goto: 'a1_17' },
      { text: "（待写）跟征召的步兵", effects: ["flag with_levy"], goto: 'a1_17' },
      { text: "（待写）跟辎重和医官的车", effects: ["flag with_wagons"], goto: 'a1_17' },
    ],
  },
  a1_17: {
    id: 'a1_17',
    title: "夜袭",
    // 地点·日期：玛瑙路·行军第三夜·哈兰娜月21日
    text: ['（待写）'],
    next: 'a1_18',
  },
  a1_18: {
    id: 'a1_18',
    title: "战书",
    art: 'load_5',
    // 地点·日期：愚猎谷·哈兰娜月22日晨
    text: ['（待写）'],
    first: ["quest q_caero stage 2"],
    choices: [
      { text: "（待写）把科拉琳德拉回本阵", effects: ["flag coralinde_alive"], goto: 'a1_19' },
      { text: "（待写）没能拉回她", goto: 'a1_19' },
      { text: "（待写）走到两军中间，替王国应战", if: "is.god", tag: "神", effects: ["flag god_answered", "flag god_revealed", "flag coralinde_alive", "world tide +1"], goto: 'a1_19' },
    ],
  },
  a1_19: {
    id: 'a1_19',
    title: "一触即溃",
    // 地点·日期：愚猎谷
    text: ['（待写）'],
    first: ["world host -4", "world tide +2"],
    next: 'a1_20',
  },
  a1_20: {
    id: 'a1_20',
    title: "抢出什么",
    // 地点·日期：愚猎谷口·溃军之中
    text: ['（待写）'],
    choices: [
      { text: "（待写）救国王，他还活着", effects: ["flag king_alive"], goto: 'a1_21' },
      { text: "（待写）救国王，带回的是遗体", effects: ["flag king_body"], goto: 'a1_21' },
      { text: "（待写）抢回白龙旗", effects: ["flag saved_banner", "item +white_dragon_banner", "var legacy +1"], goto: 'a1_21' },
      { text: "（待写）带住断后的步兵", effects: ["flag rearguard_led", "world host +2"], goto: 'a1_21' },
      { text: "（待写）救出伤员", effects: ["flag wounded_saved", "world exodus +1"], goto: 'a1_21' },
    ],
  },
  a1_21: {
    id: 'a1_21',
    title: "吊桥",
    // 地点·日期：北要塞·吊桥
    text: ['（待写）'],
    next: 'a1_22',
  },
  a1_22: {
    id: 'a1_22',
    title: "城门关上",
    // 地点·日期：卡斯托纳斯·北门·哈兰娜月24日夜
    text: ['（待写）'],
    first: ["level 4", "world warning +3", "rest long", "quest q_main stage 2"],
    next: 'a2_01',
  },
};
