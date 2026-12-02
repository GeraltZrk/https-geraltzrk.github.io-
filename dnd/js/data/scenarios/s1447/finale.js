// s1447《盟主》/ finale.js：终章《盟主》与五个结局场。
// 现在是骨架：每一场只有标题、去向和占位选项。写手照 BIBLE.md 第 11 节（场景表）、第 15 节（交接要点）、第 16 节（神格钩子）把正文和选项写全。
// 占位选项只保证主线标记、同伴、等级和任务能走通，文字和分支都要重写。场景 id 以 plan.json 为准，一个不能少。
// 自检：node tools/check-part.mjs s1447 finale.js
export const SCENES = {
  f_01: {
    id: 'f_01',
    title: "三天",
    chapter: "终章 · 盟主",
    // 地点·日期：断云寨·寨墙·1461年10月
    text: ['（待写）'],
    first: ["world order +1",{"if":"world.order < 6","then":["world order +1"]},{"if":"world.order < 6","then":["world order +1"]},{"if":"world.order < 6","then":["world order +1"]},{"if":"world.order < 6","then":["world order +1"]},{"if":"world.order < 6","then":["world order +1"]},{"if":"world.gates > 5","then":["world gates -1"]},{"if":"world.gates > 5","then":["world gates -1"]},{"if":"world.gates > 5","then":["world gates -1"]},"date 1461年10月","quest q_main stage 7"],
    next: 'f_02',
  },
  f_02: {
    id: 'f_02',
    title: "最后一次正道大会",
    art: 'ev_multi_racial_merc',
    // 地点·日期：断云寨·晒谷场
    text: ['（待写）'],
    choices: [
      { text: "（待写）接下盟主", if: "world.league >= 6 || rep.sects >= 4", effects: ["flag pc_leader","world league +1"], goto: 'f_03' },
      { text: "（待写）不接，推陆真", effects: ["flag leader_declined","flag luzhen_leader"], goto: 'f_03' },
      { text: "（待写）不必有盟主，各人选各人的路", effects: ["flag leader_declined"], goto: 'f_03' },
      { text: "（待写）神格选项，见圣经 16.2", if: "is.god", tag: "神", effects: ["flag pc_leader","flag god_leader"], goto: 'f_03' },
    ],
  },
  f_03: {
    id: 'f_03',
    title: "名册、操典、斧谱",
    // 地点·日期：断云寨·西寨墙
    text: ['（待写）'],
    first: [{"if":"party.raghu && flag.raghu_stayed","then":[{"if":"item.drill_manual < 1","then":["item +drill_manual"]},"quest q_raghu done"]},"quest q_home done"],
    choices: [
      { text: "（待写）名册刻在断云岭的石壁上", if: "party.liuheng", effects: ["flag roster_stone","quest q_liuheng done"], goto: 'f_04' },
      { text: "（待写）名册带去烟州", if: "party.liuheng && (flag.ferry_route || flag.bianfang_passage)", effects: ["flag roster_east","quest q_liuheng done"], goto: 'f_04' },
      { text: "（待写）名册交去登记", if: "party.liuheng", effects: ["flag roster_registered","quest q_liuheng done"], goto: 'f_04' },
      { text: "（待写）听人带来柳蘅的消息", if: "!party.liuheng", goto: 'f_04' },
    ],
  },
  f_04: {
    id: 'f_04',
    title: "药箱与镣",
    // 地点·日期：断云寨·伤棚
    text: ['（待写）'],
    first: [{"if":"party.jivaka","then":["flag jivaka_hills","item +healers_satchel","quest q_jivaka done"]},{"if":"party.yaze","then":["flag yaze_hills","quest q_yaze done"]},{"if":"party.kazu","then":["flag kazu_hills","quest q_kazu done"]}],
    choices: [
      { text: "（待写）各人的去向定了", goto: 'f_05' },
      { text: "（待写）耆婆跟船去烟州", if: "party.jivaka && flag.ferry_route", effects: ["unflag jivaka_hills","flag jivaka_east"], goto: 'f_05' },
      { text: "（待写）雅泽下山自首", if: "party.yaze", effects: ["unflag yaze_hills","flag yaze_surrendered"], goto: 'f_05' },
      { text: "（待写）卡祖去烟州", if: "party.kazu && flag.ferry_route", effects: ["unflag kazu_hills","flag kazu_east"], goto: 'f_05' },
    ],
  },
  f_05: {
    id: 'f_05',
    title: "劝降",
    // 地点·日期：断云寨·寨门外
    text: ['（待写）'],
    first: ["level 9"],
    choices: [
      { text: "（待写）木牌上一个字不改", goto: 'f_06' },
      { text: "（待写）谈下登记的山门可以公开教拳脚", effects: ["flag terms_school","world gates +1"], goto: 'f_06' },
      { text: "（待写）谈下下山的人不追究旧事", effects: ["flag terms_amnesty","world folk +1"], goto: 'f_06' },
      { text: "（待写）神格选项，见圣经 16.2", if: "is.god", tag: "神", effects: ["flag god_wore_chain","flag terms_school","flag terms_amnesty","world gates +1","world folk +1","rep command +2","rep sects -2"], goto: 'f_06' },
    ],
  },
  f_06: {
    id: 'f_06',
    title: "寨破",
    art: 'ev_fireball',
    // 地点·日期：断云寨·寨墙·1461年11月
    text: ['（待写）'],
    first: ["date 1461年11月"],
    choices: [
      { text: "（待写）寨子守到了老弱走完", effects: ["flag stockade_held","world folk +1"], goto: 'f_07' },
      { text: "（待写）墙丢得早", effects: ["world folk -1"], goto: 'f_07' },
    ],
  },
  f_07: {
    id: 'f_07',
    title: "山后的岔路",
    // 地点·日期：断云岭南坡·岔路口
    text: ['（待写）'],
    first: ["quest q_main done"],
    next: 'f_08',
  },
  f_08: {
    id: 'f_08',
    title: "你的路",
    // 地点·日期：断云岭南坡·岔路口
    text: ['（待写）'],
    choices: [
      { text: "（待写）进山", goto: 'end_blade' },
      { text: "（待写）回山门", req: "flag.gate_registered || flag.gate_hidden || flag.terms_school || world.gates >= 3", reqText: "需要一座还开着的山门", goto: 'end_ember' },
      { text: "（待写）上船", req: "flag.ferry_route || flag.bianfang_passage || world.folk >= 5", reqText: "需要一条通往烟州的路", goto: 'end_ferry' },
      { text: "（待写）下山", req: "flag.barugi_offer || flag.pc_knelt || rep.command >= 3", reqText: "需要命令秩序肯同你谈", goto: 'end_reform' },
      { text: "（待写）回斧柯山，站在那里", if: "is.god", tag: "神", goto: 'end_immortal' },
    ],
  },
  end_blade: {
    id: 'end_blade',
    title: "不降",
    art: 'ev_excalibur',
    // 地点·日期：仙界南部的深山·1462年以后
    text: ['（待写）'],
    ending: 'blade',
  },
  end_ember: {
    id: 'end_ember',
    title: "留种",
    art: 'ev_feyforest',
    // 地点·日期：斧柯山，或一座登了记的山门·1462年以后
    text: ['（待写）'],
    ending: 'ember',
  },
  end_ferry: {
    id: 'end_ferry',
    title: "东渡",
    art: 'load_12',
    // 地点·日期：烟州·北渡港·1462年以后
    text: ['（待写）'],
    ending: 'ferry',
  },
  end_reform: {
    id: 'end_reform',
    title: "入令",
    art: 'ev_oni_think_hobgoblin',
    // 地点·日期：侠岛·1462年以后
    text: ['（待写）'],
    ending: 'reform',
  },
  end_immortal: {
    id: 'end_immortal',
    title: "仙",
    art: 'load_10',
    // 地点·日期：斧柯山·1462年至1518年
    text: ['（待写）'],
    ending: 'immortal',
  },
};
