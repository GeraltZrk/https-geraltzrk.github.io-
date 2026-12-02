// s1687《八席》/ act1.js：第一幕《加冕》。
// 现在是骨架：每一场只有标题、去向和占位选项。写手照 BIBLE.md 第 11 节（场景表）、第 15 节（交接要点）、第 16 节（神格钩子）把正文、检定、战斗和选项写全。
// 占位选项只保证主线标记、同伴、等级和任务能走通，文字和分支都要重写。场景 id 以 plan.json 为准，一个不能少。
// 自检：node tools/check-part.mjs s1687 act1.js
export const SCENES = {
  a1_01: {
    id: 'a1_01',
    title: "加冕",
    chapter: "第一幕 · 加冕",
    art: 'ev_mages_estate',
    date: "1687年花终月1日",
    // 地点·日期：王宫·银龙厅·1687年花终月1日
    text: ['（待写）'],
    first: ["codex camir", "codex corinite", "codex castonath"],
    choices: [
      { text: "（待写）接过王冠，亲手给他戴上", if: "is.god", tag: "神", once: true, effects: ["flag god_revealed", "flag god_crowned", "world unity +1", "world consent +1", "world wand +2", "rep folk -2"] },
      { text: "（待写）回国王一句：先有一个国", if: "faction == 'crown'", tag: "一统", effects: ["rep royal +1"], goto: 'a1_02' },
      { text: "（待写）回国王一句：规矩要落在纸上", if: "faction == 'law'", tag: "法度", effects: ["rep folk +1"], goto: 'a1_02' },
      { text: "（待写）回国王一句：各处有各处的过法", if: "faction == 'home'", tag: "乡土", effects: ["rep realms +1"], goto: 'a1_02' },
      { text: "（待写）行礼，不多说", goto: 'a1_02' },
    ],
  },
  a1_02: {
    id: 'a1_02',
    title: "第八席",
    // 地点·日期：王宫·八席厅·同日午后
    text: ['（待写）'],
    first: [{if: "!party.tryan", then: ["companion +tryan", "quest q_tryan start", "codex tryan"]}, "codex eight_seats", "codex verindir", "codex royal_wizards", "codex floodborn"],
    next: 'a1_03',
  },
  a1_03: {
    id: 'a1_03',
    title: "御前第一议",
    // 地点·日期：王宫·地图室·花终月3日
    text: ['（待写）'],
    first: ["codex erelorna", {if: "item.royal_commission < 1", then: ["item +royal_commission"]}],
    choices: [
      { text: "（待写）主张先打飞龙心", if: "faction == 'crown'", tag: "一统", effects: ["flag adv_strike", "rep wizards +1"], goto: 'a1_04' },
      { text: "（待写）主张先把归附的条件写下来", if: "faction == 'law'", tag: "法度", effects: ["flag adv_terms", "rep folk +1"], goto: 'a1_04' },
      { text: "（待写）主张把各邦的人请进朝廷", if: "faction == 'home'", tag: "乡土", effects: ["flag adv_court", "rep realms +1"], goto: 'a1_04' },
      { text: "（待写）你刚到，想先看一看", goto: 'a1_04' },
    ],
  },
  a1_04: {
    id: 'a1_04',
    title: "华庭的规矩",
    art: 'ev_diverse_court',
    // 地点·日期：王宫·蓝厅·花终月5日夜
    text: ['（待写）'],
    first: [{if: "!party.edith", then: ["companion +edith", "quest q_edith start", "codex edith"]}, "codex chamberlain", "codex splendid_court", "codex ancardia"],
    choices: [
      { text: "（待写）替上尉解了围，卖安卡迪亚一个人情", effects: ["flag court_grace", "rep ancardia +1"], goto: 'a1_05' },
      { text: "（待写）替上尉解了围，卖贵族一个人情", effects: ["flag court_grace", "rep nobles +1"], goto: 'a1_05' },
      { text: "（待写）没能解围", goto: 'a1_05' },
    ],
  },
  a1_05: {
    id: 'a1_05',
    title: "地窖里的旧约",
    // 地点·日期：王宫·地窖·旧议会档案库·花终月8日
    text: ['（待写）'],
    first: [{if: "!party.tilda", then: ["companion +tilda", "quest q_tilda start", "codex tilda"]}, "codex silmuna", "codex old_republic"],
    choices: [
      { text: "（待写）把旧约抄一份带走", once: true, effects: ["flag old_treaties"] },
      { text: "（待写）看出那一页的墨是新的", effects: ["flag register_oddity"], goto: 'a1_06' },
      { text: "（待写）没看出什么", goto: 'a1_06' },
    ],
  },
  a1_06: {
    id: 'a1_06',
    title: "一个秋天",
    // 地点·日期：王宫·借给你的签押房·花终月至奈拉月
    // 枢纽。六件差事只做得完四件。圣经列了两家店，一个场景只能有一个 shop：这里先放宫务司库房，军械所由写手并进来或者另开小场景（见圣经第 18 节）。
    text: ['（待写）'],
    first: ["var time =4"],
    shop: { name: "宫务司库房", blurb: "（待写）", stock: ['healing_potion', 'bandage', 'antidote', 'lung_draught', 'holy_water'] },
    choices: [
      { text: "（待写）差事：焦塔", if: "var.time >= 1", once: true, goto: 'a1_07' },
      { text: "（待写）差事：西门的操演", if: "var.time >= 1", once: true, goto: 'a1_08' },
      { text: "（待写）差事：小册子", if: "var.time >= 1", once: true, goto: 'a1_09' },
      { text: "（待写）差事：公爵的条件", if: "var.time >= 1", once: true, goto: 'a1_10' },
      { text: "（待写）差事：安卡迪亚使馆", if: "var.time >= 1", once: true, goto: 'a1_11' },
      { text: "（待写）差事：飞龙心的客人", if: "var.time >= 1", once: true, goto: 'a1_12' },
      { text: "（待写）歇一夜", once: true, effects: ["rest long"] },
      { text: "（待写）入冬了", if: "var.time <= 1", goto: 'a1_13' },
    ],
  },
  a1_07: {
    id: 'a1_07',
    title: "焦塔",
    // 地点·日期：王宫·焦塔
    text: ['（待写）'],
    first: ["var time -1", "codex charred_tower"],
    choices: [
      { text: "（待写）帮阿莉亚量塔", once: true, effects: ["flag prison_surveyed", "rep wizards +1"] },
      { text: "（待写）赞成滴水", effects: ["flag cell_cistern", "approval tryan -1"], goto: 'a1_06' },
      { text: "（待写）反对，改成干牢加双岗", effects: ["flag cell_dry", "approval tryan +1", {if: "origin != 'wand'", then: ["rep wizards -1"]}], goto: 'a1_06' },
      { text: "（待写）不表态", goto: 'a1_06' },
    ],
  },
  a1_08: {
    id: 'a1_08',
    title: "西门的操演",
    // 地点·日期：白墙·西门
    // 战斗待写：wyv_patrolman×2 + hedge_wand×1 + wyv_dragoon×1，友军 royal_fusilier×2。
    text: ['（待写）'],
    first: ["var time -1", "quest q_edith stage 2", "codex camiran_doctrine", "codex covenant", "codex white_walls", "flag drill_done"],
    choices: [
      { text: "（待写）连一次心", effects: ["flag linked_once", "rep wizards +1"], goto: 'a1_06' },
      { text: "（待写）站在伊迪丝旁边看", effects: ["approval edith +1"], goto: 'a1_06' },
    ],
  },
  a1_09: {
    id: 'a1_09',
    title: "小册子",
    art: 'ev_castellos_is_dead',
    // 地点·日期：军团广场的营房，然后是旧集市的印坊
    text: ['（待写）'],
    first: ["var time -1", "codex black_doctrine", {if: "item.black_pamphlet < 1", then: ["item +black_pamphlet"]}],
    choices: [
      { text: "（待写）查出第三种印本的字模出自东边", once: true, effects: ["flag type_matched"] },
      { text: "（待写）封了印坊", effects: ["flag press_seized", "world wand +1", "rep folk -1", "approval tilda -2"], goto: 'a1_06' },
      { text: "（待写）自己掏钱买下存货", cost: { gold: 40 }, effects: ["flag press_bought"], goto: 'a1_06' },
      { text: "（待写）印一份驳它的册子，摆在一起卖", effects: ["flag press_answered", "world consent +1"], goto: 'a1_06' },
    ],
  },
  a1_10: {
    id: 'a1_10',
    title: "公爵的条件",
    art: 'ev_orc_with_axe',
    // 地点·日期：上城区·林木之墙公爵的行馆
    text: ['（待写）'],
    first: ["var time -1", "codex unguldavor", "flag met_zathra"],
    choices: [
      { text: "（待写）应下名册和抚恤，写成文书", effects: ["flag ungul_levy_fair", "rep realms +1", "rep royal -1"], goto: 'a1_06' },
      { text: "（待写）只应名册", effects: ["flag ungul_levy_thin"], goto: 'a1_06' },
      { text: "（待写）拿属国的本分压他", effects: ["flag ungul_levy_hard", "rep royal +1", "rep realms -1"], goto: 'a1_06' },
    ],
  },
  a1_11: {
    id: 'a1_11',
    title: "三个问题",
    // 地点·日期：帝国区·安卡迪亚使馆
    text: ['（待写）'],
    first: ["var time -1", {if: "origin != 'musket'", then: ["flag m_report_fair"]}],
    choices: [
      { text: "（待写）报告照实写军法的厉害", if: "origin == 'musket' && !flag.m_report_fair && !flag.m_report_alarm", tag: "联络官", once: true, effects: ["flag m_report_fair"] },
      { text: "（待写）报告主张早做防备", if: "origin == 'musket' && !flag.m_report_fair && !flag.m_report_alarm", tag: "联络官", once: true, effects: ["flag m_report_alarm"] },
      { text: "（待写）安卡迪亚答应封住渡口", effects: ["flag anc_crossing_closed", "rep ancardia +1"], goto: 'a1_06' },
      { text: "（待写）他们只肯严查", goto: 'a1_06' },
    ],
  },
  a1_12: {
    id: 'a1_12',
    title: "飞龙心的客人",
    art: 'ev_female_spy',
    // 地点·日期：上城区·一座世家的宅子
    text: ['（待写）'],
    first: ["var time -1", "codex wyvernheart"],
    choices: [
      { text: "（待写）听出他提到少年国王时的口气", once: true, effects: ["flag calas_read"] },
      { text: "（待写）应下，写成文书，双方画押", effects: ["flag wyv_pact_written", "rep nobles +1"], goto: 'a1_06' },
      { text: "（待写）只给一句口头的话", effects: ["flag wyv_pact_word"], goto: 'a1_06' },
      { text: "（待写）回绝，报给维林迪尔", effects: ["flag wyv_pact_refused", "rep wizards +1"], goto: 'a1_06' },
    ],
  },
  a1_13: {
    id: 'a1_13',
    title: "白墙破了",
    date: "1687年真霜月4日",
    // 地点·日期：王宫·地图室·1687年真霜月4日
    text: ['（待写）'],
    first: ["world ruin +1", "flag regent_marching", {if: "!flag.wyv_pact_written && !flag.wyv_pact_refused", then: ["flag wyv_pact_word"]}, {if: "!flag.cell_dry", then: ["flag cell_cistern"]}, {if: "!party.zathra", then: ["companion +zathra", "quest q_zathra start", "codex zathra"]}, "codex white_walls", "codex unguldavor"],
    next: 'a1_14',
  },
  a1_14: {
    id: 'a1_14',
    title: "艾伦渡",
    // 地点·日期：白墙以内·艾伦渡镇·真霜月9日
    text: ['（待写）'],
    choices: [
      { text: "（待写）烧掉粮仓，炸掉桥", effects: ["flag granary_burned", "world consent -1", "world ruin +1"], goto: 'a1_15' },
      { text: "（待写）先撤人，粮留下", effects: ["flag town_evacuated", "world consent +1"], goto: 'a1_15' },
      { text: "（待写）留一个连守桥", effects: ["flag town_held", "approval edith -1"], goto: 'a1_15' },
    ],
  },
  a1_15: {
    id: 'a1_15',
    title: "烧血人",
    art: 'ev_dark_forest',
    // 地点·日期：艾伦渡以东的林子·真霜月10日夜
    // 战斗待写：burnblood×2（读 town_evacuated 则 ×3），友军 ungulan_aux×1、royal_fusilier×1。
    text: ['（待写）'],
    first: ["codex burnblood"],
    next: 'a1_16',
  },
  a1_16: {
    id: 'a1_16',
    title: "逃兵",
    // 地点·日期：王军前营·真霜月14日
    text: ['（待写）'],
    choices: [
      { text: "（待写）看出摄政会为了兵停手", once: true, effects: ["flag regent_weakness"] },
      { text: "（待写）收下逃兵，给饭", effects: ["flag deserters_fed", "world consent +1", "approval edith +1"], goto: 'a1_17' },
      { text: "（待写）当奸细赶回去", effects: ["flag deserters_refused", "approval tryan -1"], goto: 'a1_17' },
    ],
  },
  a1_17: {
    id: 'a1_17',
    title: "雪地上的军法",
    art: 'ev_corinite_war',
    // 地点·日期：卡斯托纳斯以西·北要塞下的大路·真霜月19日
    text: ['（待写）'],
    first: ["codex regent", "codex witch_kings"],
    choices: [
      { text: "（待写）守住了阵线", effects: ["flag line_held", "rep wizards +1", "rep royal +1"], goto: 'a1_18' },
      { text: "（待写）第七团垮了", effects: ["flag line_broke", "world ruin +1"], goto: 'a1_18' },
      { text: "（待写）一个人走到阵前", if: "is.god", tag: "神", effects: ["flag god_revealed", "flag god_at_line", "flag line_held", "world ruin +1", "rep wizards -1"], goto: 'a1_18' },
    ],
  },
  a1_18: {
    id: 'a1_18',
    title: "三个人的计划",
    // 地点·日期：王帐·真霜月27日
    text: ['（待写）'],
    choices: [
      { text: "（待写）进瞬盾的接力", if: "is.caster", tag: "施法者", effects: ["flag role_relay"], goto: 'a1_19' },
      { text: "（待写）带队去截粮车", if: "!is.caster", tag: "武人", effects: ["flag role_wagons"], goto: 'a1_19' },
      { text: "（待写）摸进他的营地传话", effects: ["flag role_whisper"], goto: 'a1_19' },
    ],
  },
  a1_19: {
    id: 'a1_19',
    title: "最后一批粮车",
    art: 'ev_dragon_fly',
    date: "1688年卡斯坦月6日",
    // 地点·日期：艾伦河东岸的谷地·1688年卡斯坦月6日
    // 战斗待写：按 role_wagons / role_relay / role_whisper 分三种。
    text: ['（待写）'],
    choices: [
      { text: "（待写）办成了", effects: [{if: "flag.role_wagons", then: ["flag wagons_taken"]}, {if: "flag.role_whisper", then: ["flag whisper_done"]}], goto: 'a1_20' },
      { text: "（待写）没办成", goto: 'a1_20' },
    ],
  },
  a1_20: {
    id: 'a1_20',
    title: "雨夹雪",
    // 地点·日期：艾伦河东岸·卡斯坦月9日
    // 战斗待写：regent_spent×1，noAwe，fleeable:false，靠特殊动作 end:'win'。胜负都往下走。
    text: ['（待写）'],
    first: ["flag promise_nephew", "quest q_tryan stage 2"],
    choices: [
      { text: "（待写）把他引进了阵心", effects: ["flag capture_clean"], goto: 'a1_21' },
      { text: "（待写）你倒下了", effects: ["flag capture_costly", "world ruin +1"], goto: 'a1_21' },
    ],
  },
  a1_21: {
    id: 'a1_21',
    title: "囚车",
    // 地点·日期：回卡斯托纳斯的路上·卡斯坦月12日
    text: ['（待写）'],
    choices: [
      { text: "（待写）给他一条干毯子，把皮囊挪开一夜", effects: ["flag regent_kindness", "approval tryan +1", "rep wizards -1"], goto: 'a1_22' },
      { text: "（待写）放下饭就走", goto: 'a1_22' },
    ],
  },
  a1_22: {
    id: 'a1_22',
    title: "焦塔关门",
    date: "1688年卡斯坦月16日",
    // 地点·日期：王宫·焦塔·1688年卡斯坦月16日
    text: ['（待写）'],
    first: ["level 4", "world unity +1", "flag regent_caged", {if: "!flag.promise_nephew", then: ["flag promise_nephew"]}, "gold +150", "rest long", "quest q_main stage 2", "codex charred_tower"],
    next: 'a2_01',
  },
};
