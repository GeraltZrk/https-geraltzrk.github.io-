// s1687《八席》/ finale.js：终章《八席》和五个结局场。
// 现在是骨架：每一场只有标题、去向和占位选项。写手照 BIBLE.md 第 11 节（场景表）、第 15 节（交接要点）、第 16 节（神格钩子）把正文、检定、战斗和选项写全。
// 占位选项只保证主线标记、同伴、等级和任务能走通，文字和分支都要重写。场景 id 以 plan.json 为准，一个不能少。
// 自检：node tools/check-part.mjs s1687 finale.js
export const SCENES = {
  f_01: {
    id: 'f_01',
    title: "空着的椅子",
    chapter: "终章 · 八席",
    date: "1689年苏伦月10日",
    // 地点·日期：卡斯托纳斯·八席厅·1689年苏伦月10日
    text: ['（待写）'],
    first: ["quest q_main stage 7"],
    next: 'f_02',
  },
  f_02: {
    id: 'f_02',
    title: "谁来补",
    // 地点·日期：八席厅·苏伦月12日
    text: ['（待写）'],
    first: [{if: "flag.sword_passed", then: ["flag tryan_venacvord"]}, {if: "origin == 'wand' || rep.wizards >= 3", then: ["flag seat_offered"]}],
    choices: [
      { text: "（待写）师徒相承", effects: ["flag seats_by_line", "rep wizards +1"], goto: 'f_03' },
      { text: "（待写）国王点谁就是谁", effects: ["flag seats_by_king", "world wand +1", "rep royal +1"], goto: 'f_03' },
      { text: "（待写）公开考选", effects: ["flag seats_by_trial", "world consent +1", "world wand -1", "rep nobles -1"], goto: 'f_03' },
    ],
  },
  f_03: {
    id: 'f_03',
    title: "特里安",
    // 地点·日期：八席厅·第五席前
    text: ['（待写）'],
    first: [{if: "!flag.tryan_dead", then: ["quest q_tryan done"]}],
    next: 'f_04',
  },
  f_04: {
    id: 'f_04',
    title: "伊迪丝与扎斯拉",
    // 地点·日期：卡斯托纳斯·西门大道
    text: ['（待写）'],
    first: [{if: "!flag.edith_left", then: ["quest q_edith done"]}, {if: "!flag.zathra_left", then: ["quest q_zathra done"]}],
    choices: [
      { text: "（待写）伊迪丝的报告：这支军队可以学", if: "party.edith && flag.line_held && !flag.edith_saw_break && !flag.edith_report_learn && !flag.edith_report_guard && !flag.edith_report_borrowed", once: true, effects: ["flag edith_report_learn"] },
      { text: "（待写）伊迪丝的报告：要防", if: "party.edith && !flag.edith_report_learn && !flag.edith_report_guard && !flag.edith_report_borrowed", once: true, effects: ["flag edith_report_guard"] },
      { text: "（待写）伊迪丝的报告：他们的纪律是借来的", if: "party.edith && (flag.edith_saw_break || flag.officer_shot || flag.line_broke) && !flag.edith_report_learn && !flag.edith_report_guard && !flag.edith_report_borrowed", once: true, effects: ["flag edith_report_borrowed"] },
      { text: "（待写）替扎斯拉向国王讨一张许诺书", if: "party.zathra && !flag.ungul_writ", once: true, effects: ["flag ungul_writ", {if: "item.ungul_writ < 1", then: ["item +ungul_writ"]}] },
      { text: "（待写）替一处订了约的地方争下盖印的自治文书", if: "faction == 'home' && (flag.anc_ally || flag.anc_parliament || flag.blade_compact || flag.marr_pact || flag.ungul_writ)", tag: "乡土", once: true, effects: ["flag home_charter", "rep realms +1"] },
      { text: "（待写）送他们出城", if: "!party.edith || flag.edith_report_learn || flag.edith_report_guard || flag.edith_report_borrowed", goto: 'f_05' },
    ],
  },
  f_05: {
    id: 'f_05',
    title: "蒂尔达与档案",
    // 地点·日期：王宫·地窖·档案库
    // 婚籍和遗诏两组各设其一。占位写法同 a2_19。
    text: ['（待写）'],
    first: [{if: "!flag.has_will", then: ["flag will_archived"]}, {if: "party.tilda && !flag.verindir_draft", then: [{if: "item.verindir_draft < 1", then: ["item +verindir_draft"]}, "flag verindir_draft"]}],
    choices: [
      { text: "（待写）婚籍：照实入册，注明一页系后补", if: "!flag.register_noted && !flag.register_clean && !flag.register_published", once: true, effects: ["flag register_noted"] },
      { text: "（待写）婚籍：把补页当原件认证", if: "!flag.register_noted && !flag.register_clean && !flag.register_published", once: true, effects: ["flag register_clean", "rep royal +1", {if: "party.tilda && approval.tilda <= 2", then: ["companion -tilda", "flag tilda_left"]}] },
      { text: "（待写）婚籍：交给印坊", if: "!flag.register_noted && !flag.register_clean && !flag.register_published", once: true, effects: ["flag register_published", "rep royal -2", "rep folk +1"] },
      { text: "（待写）遗诏：入册封存", if: "flag.has_will && !flag.will_archived && !flag.will_returned && !flag.will_burned", tag: "廷臣", once: true, effects: ["flag will_archived"] },
      { text: "（待写）遗诏：交还国王", if: "flag.has_will && !flag.will_archived && !flag.will_returned && !flag.will_burned", tag: "廷臣", once: true, effects: ["flag will_returned", "rep royal +1"] },
      { text: "（待写）遗诏：烧掉", if: "flag.has_will && !flag.will_archived && !flag.will_returned && !flag.will_burned", tag: "廷臣", once: true, effects: ["flag will_burned"] },
      { text: "（待写）锁上档案库", if: "(flag.register_noted || flag.register_clean || flag.register_published) && (flag.will_archived || flag.will_returned || flag.will_burned)", effects: ["quest q_tilda done"], goto: 'f_06' },
    ],
  },
  f_06: {
    id: 'f_06',
    title: "约章之议",
    date: "1689年奈拉月11日",
    // 地点·日期：王宫·银龙厅·1689年奈拉月11日
    text: ['（待写）'],
    choices: [
      { text: "（待写）在约章上署名，自己也受它约束", if: "is.god", tag: "神", once: true, effects: ["flag god_revealed", "flag god_bound", "world wand -1", "world consent +1"] },
      { text: "（待写）约章通过，三条以上", if: "var.clauses >= 3", effects: ["flag charter_sealed", "world wand -2", "world consent +1", "quest q_charter done"], goto: 'f_07' },
      { text: "（待写）约章只通过了一两条", if: "var.clauses >= 1", effects: ["flag charter_thin", "world wand -1", "quest q_charter done"], goto: 'f_07' },
      { text: "（待写）约章搁置", if: "var.clauses < 1", effects: ["flag charter_shelved", "world wand +1", "quest q_charter fail"], goto: 'f_07' },
    ],
  },
  f_07: {
    id: 'f_07',
    title: "王家领地",
    date: "1689年真霜月1日",
    // 地点·日期：军团广场，然后是王宫·1689年真霜月1日至1690年卡斯坦月12日
    // 战斗待写：thal×1 + black_acolyte×2 + wight×1，友军 royal_fusilier×2。
    text: ['（待写）'],
    first: ["flag demesne_proclaimed"],
    next: 'f_08',
  },
  f_08: {
    id: 'f_08',
    title: "你的路",
    date: "1690年卡斯坦月12日",
    // 地点·日期：王宫·地图室·1690年卡斯坦月12日
    text: ['（待写）'],
    choices: [
      { text: "（待写）入席", req: "rep.wizards >= 3 || flag.camir_trust || flag.seat_offered", reqText: "需要王家巫师声望达到 3，或者得到国王的信任，或者有人请你入席", goto: 'end_seat' },
      { text: "（待写）立法", req: "flag.charter_sealed || flag.charter_thin || item.verindir_draft >= 1", reqText: "需要约章至少通过一条，或者手里有维林迪尔的草稿", goto: 'end_charter' },
      { text: "（待写）还乡：阔野", req: "flag.anc_ally || flag.anc_parliament || origin == 'musket'", reqText: "需要安卡迪亚是盟国，或者留着议会", effects: ["flag home_widor"], goto: 'end_home' },
      { text: "（待写）还乡：黄丘", req: "flag.ungul_writ", reqText: "需要国王给林木之墙立过字据", effects: ["flag home_gulenhyl"], goto: 'end_home' },
      { text: "（待写）还乡：刀锋堡", req: "flag.blade_compact", reqText: "需要同刀锋边区订过约", effects: ["flag home_blade"], goto: 'end_home' },
      { text: "（待写）还乡：马尔谷", req: "flag.marr_pact", reqText: "需要同马尔霍德订过约", effects: ["flag home_marr"], goto: 'end_home' },
      { text: "（待写）还乡：努尔塞德", req: "rep.realms >= 3 || rep.ancardia >= 3", reqText: "需要东坎诺诸邦或安卡迪亚的声望达到 3", effects: ["flag home_nurced"], goto: 'end_home' },
      { text: "（待写）出走：往西去帝国", effects: ["flag exile_west"], goto: 'end_exile' },
      { text: "（待写）出走：往北去加韦德", effects: ["flag exile_north"], goto: 'end_exile' },
      { text: "（待写）坐上去", if: "is.god", tag: "神", effects: ["flag god_sat"], goto: 'end_throne' },
      { text: "（待写）把那把椅子劈了", if: "is.god", tag: "神", effects: ["flag god_stood"], goto: 'end_throne' },
    ],
  },
  end_seat: {
    id: 'end_seat',
    title: "入席",
    // 地点·日期：卡斯托纳斯·八席厅
    text: ['（待写）'],
    first: ["quest q_main done"],
    ending: 'seat',
  },
  end_charter: {
    id: 'end_charter',
    title: "立法",
    // 地点·日期：卡斯托纳斯·下城的一间法庭
    text: ['（待写）'],
    first: ["quest q_main done"],
    ending: 'charter',
  },
  end_home: {
    id: 'end_home',
    title: "还乡",
    // 地点·日期：按去处
    text: ['（待写）'],
    first: ["quest q_main done"],
    ending: 'home',
  },
  end_exile: {
    id: 'end_exile',
    title: "出走",
    // 地点·日期：白墙西门，或者北边的山口
    text: ['（待写）'],
    first: ["quest q_main done"],
    ending: 'exile',
  },
  end_throne: {
    id: 'end_throne',
    title: "骷髅王座",
    art: 'load_9',
    // 地点·日期：卡斯托纳斯·八席厅
    text: ['（待写）'],
    first: ["quest q_main done"],
    ending: 'throne',
  },
};
