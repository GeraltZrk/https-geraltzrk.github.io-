// s1447《盟主》/ act3.js：第三幕《十年》。
// 现在是骨架：每一场只有标题、去向和占位选项。写手照 BIBLE.md 第 11 节（场景表）、第 15 节（交接要点）、第 16 节（神格钩子）把正文和选项写全。
// 占位选项只保证主线标记、同伴、等级和任务能走通，文字和分支都要重写。场景 id 以 plan.json 为准，一个不能少。
// 自检：node tools/check-part.mjs s1447 act3.js
export const SCENES = {
  a3_01: {
    id: 'a3_01',
    title: "宣告",
    chapter: "第三幕 · 十年",
    // 地点·日期：仙界南部·傲山脚下的村子·1452年7月
    text: ['（待写）'],
    first: ["world order +1","quest q_main stage 5","date 1452年7月","loc 仙界南部 · 傲山脚下"],
    next: 'a3_02',
  },
  a3_02: {
    id: 'a3_02',
    title: "木牌",
    // 地点·日期：傲山脚下·村口的告示
    text: ['（待写）'],
    first: ["quest q_home stage 2"],
    choices: [
      { text: "（待写）柴门登记", effects: ["flag gate_registered","world gates +1"], goto: 'a3_03' },
      { text: "（待写）柴门登记，多报一倍弟子", if: "faction == 'mountain'", tag: "守山", effects: ["flag gate_registered","flag roster_padded","world gates +1"], goto: 'a3_03' },
      { text: "（待写）柴门搬进后山，不登记", effects: ["flag gate_hidden","world gates +1"], goto: 'a3_03' },
      { text: "（待写）自己烧掉山门", effects: ["flag gate_burned"], goto: 'a3_03' },
      { text: "（待写）神格选项，见圣经 16.2", if: "is.god", tag: "神", effects: ["flag god_guarded_gate","flag gate_hidden","flag hidden_ok","flag god_revealed","world gates +1","world folk -1","world order +1"], goto: 'a3_03' },
    ],
  },
  a3_03: {
    id: 'a3_03',
    title: "官道",
    art: 'load_13',
    // 地点·日期：仙界北部·官道上的关卡·1452年秋
    text: ['（待写）'],
    choices: [
      { text: "（待写）继续", goto: 'a3_04' },
      { text: "（待写）在官道边拦下了血歌的鞭子", effects: ["flag flogging_stopped"], goto: 'a3_04' },
    ],
  },
  a3_04: {
    id: 'a3_04',
    title: "斧柯山",
    art: 'ev_feyforest',
    // 地点·日期：斧柯山·柴门·1452年冬
    text: ['（待写）'],
    first: ["item +axe_manual","quest q_home stage 3",{"if":"flag.gate_hidden","then":["flag hidden_ok"]}],
    choices: [
      { text: "（待写）常洛在后山又活了几年", effects: ["flag changluo_alive"], goto: 'a3_05' },
      { text: "（待写）这年冬天送走了师父", goto: 'a3_05' },
    ],
  },
  a3_05: {
    id: 'a3_05',
    title: "山里的营地",
    art: 'ev_cave',
    // 地点·日期：仙界南部·陆真的营地·1453年春
    text: ['（待写）'],
    choices: [
      { text: "（待写）继续", goto: 'a3_06' },
      { text: "（待写）同萧英谈过往烟州运人的事", effects: ["flag ferry_talked"], goto: 'a3_06' },
      { text: "（待写）收到朱掌门请你回侠岛的信", effects: ["flag zhu_letter"], goto: 'a3_06' },
      { text: "（待写）夜里挑了几个孩子教樵道", effects: ["flag night_school"], goto: 'a3_06' },
      { text: "（待写）把别派的孤儿记在了柴门名下", effects: ["flag orphans_enrolled"], goto: 'a3_06' },
    ],
  },
  a3_06: {
    id: 'a3_06',
    title: "白龙的招兵",
    // 地点·日期：陆真的营地·1453年夏
    text: ['（待写）'],
    choices: [
      { text: "（待写）看出边方不会来了", effects: ["flag knows_no_help"], goto: 'a3_07' },
      { text: "（待写）放愿意的侠客去边方当兵", effects: ["flag sent_to_bianfang","flag bianfang_passage"], goto: 'a3_07' },
      { text: "（待写）谈下边方放船过境", if: "flag.bianfang_pledge || flag.r_bianfang_token", effects: ["flag bianfang_passage","flag knows_no_help"], goto: 'a3_07' },
    ],
  },
  a3_07: {
    id: 'a3_07',
    title: "三年",
    art: 'ev_dark_forest',
    // 地点·日期：仙界南部·剑虚寺·1455年
    text: ['（待写）'],
    first: ["date 1455年","loc 仙界南部 · 剑虚寺"],
    choices: [
      { text: "（待写）继续", goto: 'a3_08' },
      { text: "（待写）抢出了剑虚寺的一匣剑谱", effects: ["flag sword_texts_saved"], goto: 'a3_08' },
      { text: "（待写）带着矿工的家眷走出了剑虚寺", effects: ["flag miners_led_out"], goto: 'a3_08' },
    ],
  },
  a3_08: {
    id: 'a3_08',
    title: "黑矿",
    // 地点·日期：剑虚寺后山·矿场·1455年冬
    text: ['（待写）'],
    first: [{"if":"party.kazu","then":["quest q_kazu stage 4"]}],
    choices: [
      { text: "（待写）继续", goto: 'a3_09' },
      { text: "（待写）劫过剑虚寺的黑矿", effects: ["flag mine_raided"], goto: 'a3_09' },
      { text: "（待写）摸清了运镣的路线", effects: ["flag chain_route_known"], goto: 'a3_09' },
    ],
  },
  a3_09: {
    id: 'a3_09',
    title: "灵泉",
    art: 'ev_oni_fortress',
    // 地点·日期：仙界西部·云雾师门的山谷·1456年
    text: ['（待写）'],
    choices: [
      { text: "（待写）继续", goto: 'a3_10' },
      { text: "（待写）守住了云雾师门的灵泉", effects: ["flag spring_saved"], goto: 'a3_10' },
    ],
  },
  a3_10: {
    id: 'a3_10',
    title: "屯垦村",
    // 地点·日期：仙界北部·新开的山谷·1457年
    text: ['（待写）'],
    choices: [
      { text: "（待写）烧了屯垦村", effects: ["flag settlers_burned","world order +1",{"if":"party.yaze","then":["flag yaze_left","companion -yaze","quest q_yaze fail"]}], goto: 'a3_11' },
      { text: "（待写）不动屯垦村", effects: ["flag settlers_spared",{"if":"party.yaze","then":["quest q_yaze stage 3"]}], goto: 'a3_11' },
      { text: "（待写）把人赶走，只烧屋和粮", effects: ["flag settlers_spared","flag settlers_driven",{"if":"party.yaze","then":["quest q_yaze stage 3"]}], goto: 'a3_11' },
    ],
  },
  a3_11: {
    id: 'a3_11',
    title: "疫",
    // 地点·日期：仙界北部·鳝鱼田旧地·1458年夏
    text: ['（待写）'],
    choices: [
      { text: "（待写）护送耆婆进疫区", effects: ["flag plague_helped","world folk +1",{"if":"party.jivaka","then":["quest q_jivaka stage 3"]}], goto: 'a3_12' },
      { text: "（待写）趁疫打下营寨", effects: ["flag plague_raid",{"if":"party.jivaka","then":["flag jivaka_left","companion -jivaka","quest q_jivaka fail"]}], goto: 'a3_12' },
      { text: "（待写）绕开疫区", goto: 'a3_12' },
      { text: "（待写）神格选项，见圣经 16.2", if: "is.god", tag: "神", effects: ["flag god_healed_plague","flag plague_helped","flag god_revealed","rep commons +2","world folk -1"], goto: 'a3_12' },
    ],
  },
  a3_12: {
    id: 'a3_12',
    title: "西边",
    art: 'ev_war_elephant',
    // 地点·日期：陆真的营地·1459年
    text: ['（待写）'],
    first: ["date 1459年",{"if":"party.raghu && approval.raghu >= 4","then":["flag raghu_stayed","quest q_raghu stage 4"],"else":["flag raghu_west",{"if":"party.raghu","then":["companion -raghu","quest q_raghu done","item +drill_manual","rep sir +1"]}]}],
    choices: [
      { text: "（待写）打侠岛的粮台", effects: ["flag op_strike"], goto: 'a3_13' },
      { text: "（待写）护送两千人东去", effects: ["flag op_convoy"], goto: 'a3_13' },
      { text: "（待写）让北边的山门夜里重新开课", effects: ["flag op_schools"], goto: 'a3_13' },
      { text: "（待写）去侠岛同巴鲁吉谈", effects: ["flag op_parley"], goto: 'a3_13' },
    ],
  },
  a3_13: {
    id: 'a3_13',
    title: "一件大事",
    art: 'ev_goblin_ambush',
    // 地点·日期：按选择而定·1459年秋
    text: ['（待写）'],
    choices: [
      { text: "（待写）烧了侠岛的粮台", if: "flag.op_strike", effects: ["flag depot_burned","world order -1"], goto: 'a3_14' },
      { text: "（待写）两千人平安到了望江渡", if: "flag.op_convoy", effects: ["flag convoy_through","world folk +1"], goto: 'a3_14' },
      { text: "（待写）北边的山门夜里开了课", if: "flag.op_schools", effects: ["flag schools_open","world league +1"], goto: 'a3_14' },
      { text: "（待写）同巴鲁吉当面谈过", if: "flag.op_parley", effects: ["flag barugi_met","rep command +1"], goto: 'a3_14' },
      { text: "（待写）事情没有办成", goto: 'a3_14' },
    ],
  },
  a3_14: {
    id: 'a3_14',
    title: "望江渡",
    art: 'ev_treasure_fleet_ship',
    // 地点·日期：游侠河下游·望江渡·1460年
    text: ['（待写）'],
    choices: [
      { text: "（待写）继续", goto: 'a3_15' },
      { text: "（待写）通往烟州的船路谈定了", effects: ["flag ferry_route"], goto: 'a3_15' },
    ],
  },
  a3_15: {
    id: 'a3_15',
    title: "协理",
    // 地点·日期：侠岛·静思堂的偏院·1460年冬
    text: ['（待写）'],
    choices: [
      { text: "（待写）继续", goto: 'a3_16' },
      { text: "（待写）巴鲁吉给了你一个位子", effects: ["flag barugi_offer"], goto: 'a3_16' },
    ],
  },
  a3_16: {
    id: 'a3_16',
    title: "收网",
    // 地点·日期：仙界南部·溶洞营地·1461年夏
    text: ['（待写）'],
    first: ["world gates -1","quest q_main stage 6","date 1461年夏"],
    next: 'a3_17',
  },
  a3_17: {
    id: 'a3_17',
    title: "断后",
    // 地点·日期：断云岭的山道·1461年9月
    text: ['（待写）'],
    choices: [
      { text: "（待写）继续", goto: 'a3_18' },
      { text: "（待写）在断云岭的山道上挡住了追兵", effects: ["flag rearguard_won"], goto: 'a3_18' },
    ],
  },
  a3_18: {
    id: 'a3_18',
    title: "断云寨",
    art: 'ev_cave',
    // 地点·日期：仙界最南端·断云岭·断云寨·1461年9月末
    text: ['（待写）'],
    first: ["level 8","date 1461年9月末","loc 断云岭 · 断云寨"],
    next: 'f_01',
  },
};
