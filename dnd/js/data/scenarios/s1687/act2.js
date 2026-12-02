// s1687《八席》/ act2.js：第二幕《并国》。
// 现在是骨架：每一场只有标题、去向和占位选项。写手照 BIBLE.md 第 11 节（场景表）、第 15 节（交接要点）、第 16 节（神格钩子）把正文、检定、战斗和选项写全。
// 占位选项只保证主线标记、同伴、等级和任务能走通，文字和分支都要重写。场景 id 以 plan.json 为准，一个不能少。
// 自检：node tools/check-part.mjs s1687 act2.js
export const SCENES = {
  a2_01: {
    id: 'a2_01',
    title: "春天的地图",
    chapter: "第二幕 · 并国",
    date: "1688年花始月2日",
    // 地点·日期：王宫·地图室·1688年花始月2日
    text: ['（待写）'],
    first: ["var season =3", "quest q_main stage 3"],
    choices: [
      { text: "（待写）同莉丝班说话", once: true, effects: ["flag met_lisban"] },
      { text: "（待写）听茜比拉说漏了一句", if: "origin == 'court'", tag: "廷臣", once: true, effects: ["flag heard_nudge"] },
      { text: "（待写）看完地图", goto: 'a2_02' },
    ],
  },
  a2_02: {
    id: 'a2_02',
    title: "送玛丽尔德",
    // 地点·日期：卡斯托纳斯·东门·花始月5日
    text: ['（待写）'],
    first: [{if: "!party.zathra && !flag.zathra_left", then: ["companion +zathra", "quest q_zathra start", "codex zathra"]}],
    choices: [
      { text: "（待写）觉出她说的“八个”不是指席位", effects: ["flag marilde_doubt"], goto: 'a2_03' },
      { text: "（待写）送她出城", goto: 'a2_03' },
    ],
  },
  a2_03: {
    id: 'a2_03',
    title: "劫狱的人",
    // 地点·日期：王宫·焦塔下
    // 战斗待写：tristan×1 + wyv_dragoon×2，友军 royal_fusilier×1。胜败他都被擒。
    text: ['（待写）'],
    first: ["flag jail_attempt"],
    choices: [
      { text: "（待写）关起来，战后放还", effects: ["flag loyalist_spared", "approval tryan +1"], goto: 'a2_04' },
      { text: "（待写）照劫狱的罪绞死", effects: ["flag loyalist_hanged", "rep royal +1"], goto: 'a2_04' },
    ],
  },
  a2_04: {
    id: 'a2_04',
    title: "五处使命",
    art: 'ev_anb_global_trade',
    // 地点·日期：王宫的签押房，或者王军大营·花始月至伊什达月
    // 枢纽。五处使命只去得了三处。圣经列了两家店，一个场景只能有一个 shop：这里先放随军商贩，锤之家的军械商由写手并进来或者另开小场景。
    text: ['（待写）'],
    shop: { name: "随军商贩", blurb: "（待写）", stock: ['healing_potion', 'greater_healing_potion', 'bandage', 'antidote', 'lung_draught', 'alchemist_fire', { id: 'otash_flask', if: "party.zathra" }] },
    choices: [
      { text: "（待写）使命：安卡迪亚", if: "var.season >= 1", once: true, goto: 'a2_05' },
      { text: "（待写）使命：刀锋边区", if: "var.season >= 1", once: true, goto: 'a2_07' },
      { text: "（待写）使命：林木之墙", if: "var.season >= 1", once: true, goto: 'a2_09' },
      { text: "（待写）使命：教会", if: "var.season >= 1", once: true, goto: 'a2_11' },
      { text: "（待写）使命：马尔霍德", if: "var.season >= 1", once: true, goto: 'a2_13' },
      { text: "（待写）歇一夜", once: true, effects: ["rest long"] },
      { text: "（待写）秋天了", if: "var.season <= 0", goto: 'a2_15' },
    ],
  },
  a2_05: {
    id: 'a2_05',
    title: "军官议会",
    // 地点·日期：安卡迪亚·阔野·军官议会
    // 战斗待写（议会斗殴）：thug×2 + marcher_veteran×1。
    text: ['（待写）'],
    first: ["var season -1"],
    choices: [
      { text: "（待写）在议会占了上风", effects: ["flag anc_floor_won"], goto: 'a2_06' },
      { text: "（待写）没占到上风", goto: 'a2_06' },
      { text: "（待写）当场报名入伍", if: "is.god", tag: "神", effects: ["flag god_revealed", "flag god_enlisted", "flag anc_floor_won", "rep ancardia +2", "rep royal -2", "world unity -1"], goto: 'a2_06' },
    ],
  },
  a2_06: {
    id: 'a2_06',
    title: "军校的条件",
    // 地点·日期：阔野·安卡德军校
    text: ['（待写）'],
    first: ["quest q_edith stage 3"],
    choices: [
      { text: "（待写）把“连心契不得加于安卡迪亚军人”写进约里", if: "faction == 'home'", tag: "乡土", once: true, effects: ["flag anc_no_link"] },
      { text: "（待写）结盟，安卡迪亚出兵不出地", effects: ["flag anc_ally", "flag anc_done", "world unity +1", "world consent +1", "rep ancardia +2", "rep royal -1"], goto: 'a2_04' },
      { text: "（待写）并进来，议会留着管省内的事", req: "flag.anc_floor_won", reqText: "需要先在军官议会占上风", effects: ["flag anc_parliament", "flag anc_done", "world unity +2", "rep ancardia +1"], goto: 'a2_04' },
      { text: "（待写）支持佩特兰少校夜里占住议会", if: "!flag.god_enlisted", effects: ["flag anc_forced", "flag anc_done", "world unity +2", "world ruin +1", "world consent -1", "rep ancardia -3", "rep royal +1"], goto: 'a2_04' },
    ],
  },
  a2_07: {
    id: 'a2_07',
    title: "刀锋堡",
    art: 'ev_excalibur',
    // 地点·日期：刀锋边区·刀锋堡
    // 战斗待写（守刃会的试手）：blind_master×1 + knight×1。
    text: ['（待写）'],
    first: ["var season -1", "codex blademarches", {if: "party.zathra", then: ["approval zathra +1"]}],
    choices: [
      { text: "（待写）答对了礼数", effects: ["flag blade_respect"], goto: 'a2_08' },
      { text: "（待写）没答对", goto: 'a2_08' },
    ],
  },
  a2_08: {
    id: 'a2_08',
    title: "卡林达尔",
    // 地点·日期：刀锋堡·守刃会的院子
    text: ['（待写）'],
    choices: [
      { text: "（待写）订约", effects: ["flag blade_compact", "flag blade_done", "world unity +1", "rep realms +2", {if: "flag.blade_respect", then: ["flag merit_act_copied"]}], goto: 'a2_04' },
      { text: "（待写）回报谈不拢", effects: ["flag blade_war", "flag blade_done", "world unity +2", "world ruin +2", "rep realms -2"], goto: 'a2_04' },
      { text: "（待写）同盲师做交易", effects: ["flag blade_coup", "flag blade_done", "world unity +2", "rep nobles +1", "rep realms -1", "approval zathra -1"], goto: 'a2_04' },
    ],
  },
  a2_09: {
    id: 'a2_09',
    title: "黄丘",
    art: 'ev_multi_racial_merc',
    // 地点·日期：林木之墙·黄丘
    // 战斗待写：shadowshot×2 + orc_berserker×1 + orc_shaman×1。
    text: ['（待写）'],
    first: ["var season -1", "quest q_zathra stage 2"],
    next: 'a2_10',
  },
  a2_10: {
    id: 'a2_10',
    title: "名分",
    // 地点·日期：黄丘·公爵的大厅
    text: ['（待写）'],
    choices: [
      { text: "（待写）替国王立下字据", effects: ["flag ungul_writ", "flag ungul_done", {if: "item.ungul_writ < 1", then: ["item +ungul_writ"]}, "world unity +2", "rep realms +2", "rep royal -1"], goto: 'a2_04' },
      { text: "（待写）只带回一句口头的话", effects: ["flag ungul_word", "flag ungul_done", "world unity +1"], goto: 'a2_04' },
      { text: "（待写）以属国之义强征", effects: ["flag ungul_pressed", "flag ungul_done", "world unity +1", "world ruin +1", "world consent -1", "rep realms -2", "approval zathra -2"], goto: 'a2_04' },
    ],
  },
  a2_11: {
    id: 'a2_11',
    title: "昂特拉斯",
    art: 'ev_piety',
    // 地点·日期：昂特拉斯·科琳塔尔旧殿
    // 战斗待写：witch_hunter×1 + war_priest×1 + thug×1。
    text: ['（待写）'],
    first: ["var season -1", "codex corinite", "codex ravelian"],
    next: 'a2_12',
  },
  a2_12: {
    id: 'a2_12',
    title: "盔与杖",
    // 地点·日期：昂特拉斯·会议厅
    text: ['（待写）'],
    choices: [
      { text: "（待写）国王兼任盔首", effects: ["flag church_helm_king", "flag church_done", "world unity +1", "world wand +1", "rep royal +1", "rep folk -1"], goto: 'a2_04' },
      { text: "（待写）盔环自立，各审各的", effects: ["flag church_circle", "flag church_done", "world consent +1", "rep folk +1"], goto: 'a2_04' },
      { text: "（待写）认下公断庭", effects: ["flag church_courts", "flag church_done", "world consent +2", "world wand -1", "rep wizards -1", "rep royal -1"], goto: 'a2_04' },
      { text: "（待写）教会的事教会管", if: "is.god", tag: "神", effects: ["flag god_revealed", "flag god_ruled_synod", "flag church_circle", "flag church_done", "rep folk +1", "rep royal -1", "world consent -1"], goto: 'a2_04' },
    ],
  },
  a2_13: {
    id: 'a2_13',
    title: "孤门",
    art: 'ev_wex_precipice',
    // 地点·日期：马尔霍德·马尔谷
    // 战斗待写（不出人命）：griffon_knight×1 + archer×2。
    text: ['（待写）'],
    first: ["var season -1", "codex marrhold"],
    choices: [
      { text: "（待写）赢得了马尔霍德人的敬重", effects: ["flag marr_respect"], goto: 'a2_14' },
      { text: "（待写）输了这一场", goto: 'a2_14' },
    ],
  },
  a2_14: {
    id: 'a2_14',
    title: "狮鹫不低头",
    // 地点·日期：马尔霍德·山堡大厅
    text: ['（待写）'],
    choices: [
      { text: "（待写）订互不侵犯之约", effects: ["flag marr_pact", "flag marr_done", "world unity +1", "rep realms +1", {if: "party.zathra", then: ["approval zathra -1"]}], goto: 'a2_04' },
      { text: "（待写）订约，并写明放还山里的林墙奴隶", effects: ["flag marr_pact", "flag marr_freed_orcs", "flag marr_done", "world unity +1", "rep realms +1", "approval zathra +2"], goto: 'a2_04' },
      { text: "（待写）回报“劝不动”", effects: ["flag marr_war", "flag marr_done", "world unity +2", "world ruin +2"], goto: 'a2_04' },
      { text: "（待写）扶王子逼老王退位", req: "flag.marr_respect", reqText: "需要先赢得马尔霍德人的敬重", effects: ["flag marr_coup", "flag marr_done", "world unity +2", "rep realms -1"], goto: 'a2_04' },
    ],
  },
  a2_15: {
    id: 'a2_15',
    title: "秋天的账",
    date: "1688年花终月10日",
    // 地点·日期：王宫·地图室·1688年花终月10日
    text: ['（待写）'],
    first: [{if: "!flag.anc_done", then: ["flag anc_forced", "world unity +2", "world ruin +1", "world consent -1"]}, {if: "!flag.blade_done", then: ["flag blade_war", "world unity +2", "world ruin +2", "codex blademarches"]}, {if: "!flag.ungul_done", then: ["flag ungul_word", "world unity +1"]}, {if: "!flag.church_done", then: ["flag church_helm_king", "world unity +1", "world wand +1"]}, {if: "!flag.marr_done", then: ["flag marr_war", "world unity +2", "world ruin +2", "codex marrhold"]}, {if: "flag.anc_forced && party.edith", then: [{if: "approval.edith <= 1", then: ["companion -edith", "flag edith_left", "quest q_edith fail"], else: ["approval edith -2"]}]}],
    choices: [
      { text: "（待写）在御前替这些硬办法作保", if: "faction == 'crown'", tag: "一统", effects: ["rep royal +1", "rep wizards +1"], goto: 'a2_16' },
      { text: "（待写）听完最后一份急报", goto: 'a2_16' },
    ],
  },
  a2_16: {
    id: 'a2_16',
    title: "死人修的路",
    art: 'ev_undead_army',
    date: "1688年花终月20日",
    // 地点·日期：东境·通往特敏滩的大路·花终月20日
    // 战斗待写：skeleton_legionary×3 + ghoul×1 + wight×1。神格线读 god_ruled_synod。
    text: ['（待写）'],
    first: ["codex esthil"],
    next: 'a2_17',
  },
  a2_17: {
    id: 'a2_17',
    title: "黑塔",
    art: 'load_9',
    // 地点·日期：特敏滩·黑塔
    text: ['（待写）'],
    first: ["codex marilde"],
    choices: [
      { text: "（待写）劝动她阵前先谈", effects: ["flag marilde_parley"], goto: 'a2_18' },
      { text: "（待写）她送客", goto: 'a2_18' },
      { text: "（待写）受她一跪，命她放下亡灵", if: "is.god", tag: "神", effects: ["flag god_revealed", "flag god_marilde_knelt", "flag marilde_parley", "world wand +1", "rep royal -1"], goto: 'a2_18' },
    ],
  },
  a2_18: {
    id: 'a2_18',
    title: "黑塔之野",
    art: 'ev_undead_army',
    date: "1688年泪落月8日",
    // 地点·日期：特敏滩以西·1688年泪落月8日
    // 战斗待写：necromancer×1 + wight×2 + skeleton_legionary×2，友军 royal_fusilier×2。
    text: ['（待写）'],
    first: ["world ruin +1"],
    choices: [
      { text: "（待写）叫死人躺下", if: "is.god", tag: "神", once: true, effects: ["flag god_revealed", "flag god_dead_obey", "world wand +2"] },
      { text: "（待写）接过少尉的连心", effects: ["flag link_taken", "rep wizards +1"], goto: 'a2_19' },
      { text: "（待写）下令把少尉打倒，断开连心", effects: ["flag officer_shot", "rep wizards -2", "approval edith -1"], goto: 'a2_19' },
      { text: "（待写）放这个团垮掉，用预备队补", effects: ["flag regiment_lost", "flag edith_saw_break", "world ruin +1", "world consent -1"], goto: 'a2_19' },
    ],
  },
  a2_19: {
    id: 'a2_19',
    title: "第五席",
    // 地点·日期：黑塔下的王帐，然后回卡斯托纳斯·泪落月12日至奈拉月2日
    // 三组选择各设其一。占位写法是留在本场的选项加一个要三组都选过才出现的出口，写手可以改成三个小场景。
    text: ['（待写）'],
    first: ["flag marilde_dead", "quest q_tryan stage 3"],
    choices: [
      { text: "（待写）玛丽尔德：公开审", if: "!flag.marilde_tried && !flag.marilde_quiet", once: true, effects: ["flag marilde_tried", "world wand -1", "world consent +1", "rep wizards -1"] },
      { text: "（待写）玛丽尔德：由席主们关起门来处置", if: "!flag.marilde_tried && !flag.marilde_quiet", once: true, effects: ["flag marilde_quiet", "rep wizards +1"] },
      { text: "（待写）亡灵：留着把路修完", if: "!flag.dead_roads_kept && !flag.dead_roads_burned", once: true, effects: ["flag dead_roads_kept", "world wand +1", "world consent +1", "rep folk -2"] },
      { text: "（待写）亡灵：全烧掉", if: "!flag.dead_roads_kept && !flag.dead_roads_burned", once: true, effects: ["flag dead_roads_burned", "world consent -1", "rep folk +1"] },
      { text: "（待写）第五席：劝特里安坐", if: "!flag.tryan_seated && !flag.cibilla_seated", once: true, effects: ["flag tryan_seated", "rep wizards +1", "rep nobles -1"] },
      { text: "（待写）第五席：劝特里安不坐", if: "!flag.tryan_seated && !flag.cibilla_seated", once: true, effects: ["flag cibilla_seated", "flag tryan_apprenticed", "world wand +1", "rep nobles +1", "approval tryan +1"] },
      { text: "（待写）回卡斯托纳斯", if: "(flag.marilde_tried || flag.marilde_quiet) && (flag.dead_roads_kept || flag.dead_roads_burned) && (flag.tryan_seated || flag.cibilla_seated)", goto: 'a2_20' },
    ],
  },
  a2_20: {
    id: 'a2_20',
    title: "约章的草稿",
    art: 'ev_magic_study_and_relax',
    date: "1688年奈拉月6日",
    // 地点·日期：卡斯托纳斯·维林迪尔的营房·奈拉月6日
    text: ['（待写）'],
    first: ["quest q_charter start", "codex charter"],
    choices: [
      { text: "（待写）法庭一条有人署名", once: true, effects: ["flag clause_tribunal", "var clauses +1"] },
      { text: "（待写）连心一条有人署名", once: true, effects: ["flag clause_link", "var clauses +1"] },
      { text: "（待写）席位一条有人署名", once: true, effects: ["flag clause_seat", "var clauses +1"] },
      { text: "（待写）亡灵一条有人署名", once: true, effects: ["flag clause_dead", "var clauses +1"] },
      { text: "（待写）查实婚籍那一页是谁补的", once: true, effects: ["flag register_truth", "quest q_tilda stage 2"] },
      { text: "（待写）入冬了", goto: 'a2_21' },
    ],
  },
  a2_21: {
    id: 'a2_21',
    title: "飞龙心的消息",
    // 地点·日期：王宫·地图室·奈拉月15日
    text: ['（待写）'],
    first: ["flag rione_dead"],
    choices: [
      { text: "（待写）进言：收", if: "faction == 'crown'", tag: "一统", effects: ["rep royal +1"], goto: 'a2_22' },
      { text: "（待写）进言：让他们把动手的人交出来审", if: "faction == 'law'", tag: "法度", effects: ["rep folk +1"], goto: 'a2_22' },
      { text: "（待写）进言：让飞龙心自己推一个王", if: "faction == 'home'", tag: "乡土", effects: ["rep realms +1"], goto: 'a2_22' },
      { text: "（待写）不进言", goto: 'a2_22' },
    ],
  },
  a2_22: {
    id: 'a2_22',
    title: "塔里的人",
    art: 'ev_the_covenant',
    // 地点·日期：王宫·焦塔·奈拉月20日
    text: ['（待写）'],
    first: ["level 6", "quest q_main stage 4", {if: "!flag.marilde_dead", then: ["flag marilde_dead"]}, {if: "!flag.rione_dead", then: ["flag rione_dead"]}],
    choices: [
      { text: "（待写）照实说", effects: ["flag told_regent_truth", {if: "item.throwstone < 1", then: ["item +throwstone"]}], goto: 'a3_01' },
      { text: "（待写）说国王安好，骗过了他", effects: ["flag lied_to_regent"], goto: 'a3_01' },
      { text: "（待写）说国王安好，被他看穿", effects: ["flag regent_knows"], goto: 'a3_01' },
      { text: "（待写）放下饭就走", effects: ["flag kept_silent"], goto: 'a3_01' },
    ],
  },
};
