// s1687《八席》/ act3.js：第三幕《华庭之夜》。
// 现在是骨架：每一场只有标题、去向和占位选项。写手照 BIBLE.md 第 11 节（场景表）、第 15 节（交接要点）、第 16 节（神格钩子）把正文、检定、战斗和选项写全。
// 占位选项只保证主线标记、同伴、等级和任务能走通，文字和分支都要重写。场景 id 以 plan.json 为准，一个不能少。
// 自检：node tools/check-part.mjs s1687 act3.js
export const SCENES = {
  a3_01: {
    id: 'a3_01',
    title: "一年",
    chapter: "第三幕 · 华庭之夜",
    date: "1689年埃斯玛月9日",
    // 地点·日期：卡斯托纳斯·王宫·1689年埃斯玛月9日
    text: ['（待写）'],
    first: ["quest q_main stage 5"],
    choices: [
      { text: "（待写）去焦塔看一眼岗，听出滴水声不对", effects: ["flag tower_warned"], goto: 'a3_02' },
      { text: "（待写）去换衣服", goto: 'a3_02' },
    ],
  },
  a3_02: {
    id: 'a3_02',
    title: "舞会",
    art: 'ev_diverse_court',
    // 地点·日期：华庭·银龙厅与长廊·同日夜
    text: ['（待写）'],
    choices: [
      { text: "（待写）认一遍仆役走的窄楼梯", if: "origin == 'court'", tag: "廷臣", once: true, effects: ["flag servant_stairs"] },
      { text: "（待写）去御苑透气", goto: 'a3_03' },
    ],
  },
  a3_03: {
    id: 'a3_03',
    title: "塔空了",
    // 地点·日期：华庭·御苑·夜
    text: ['（待写）'],
    first: ["flag regent_free"],
    next: 'a3_04',
  },
  a3_04: {
    id: 'a3_04',
    title: "三扇门",
    // 地点·日期：华庭·长廊口
    text: ['（待写）'],
    choices: [
      { text: "（待写）去长廊", goto: 'a3_05' },
      { text: "（待写）去长廊，派一个同伴去候补房", if: "partysize >= 2", effects: ["flag half_candidates"], goto: 'a3_05' },
      { text: "（待写）去西翼", goto: 'a3_06' },
      { text: "（待写）去候补房", goto: 'a3_07' },
      { text: "（待写）去候补房，派一个同伴去长廊", if: "partysize >= 2", effects: ["flag half_gallery"], goto: 'a3_07' },
    ],
  },
  a3_05: {
    id: 'a3_05',
    title: "长廊",
    // 地点·日期：华庭·长廊
    // 战斗待写：panicked_guard×3。
    text: ['（待写）'],
    choices: [
      { text: "（待写）救出了长廊里的人", effects: ["flag saved_gallery", "world consent +1", "rep folk +2"], goto: 'a3_08' },
      { text: "（待写）再赶去候补房", if: "is.god && !flag.god_two_doors", tag: "神", effects: ["flag saved_gallery", "world consent +1", "rep folk +2", "flag god_two_doors", "flag saved_candidates", "rep wizards +2"], goto: 'a3_08' },
    ],
  },
  a3_06: {
    id: 'a3_06',
    title: "西翼",
    // 地点·日期：华庭·廷臣寓所二楼
    // 战斗待写：wyv_dragoon×2 + noble_duellist×1。
    text: ['（待写）'],
    choices: [
      { text: "（待写）把使者藏进了地窖", effects: ["flag saved_envoys", "rep royal +1"], goto: 'a3_08' },
      { text: "（待写）只带出了两个书记", effects: ["flag envoys_lost"], goto: 'a3_08' },
      { text: "（待写）再赶去长廊", if: "is.god && !flag.god_two_doors", tag: "神", effects: ["flag saved_envoys", "rep royal +1", "flag god_two_doors", "flag saved_gallery", "world consent +1", "rep folk +2"], goto: 'a3_08' },
    ],
  },
  a3_07: {
    id: 'a3_07',
    title: "候补房",
    // 地点·日期：华庭·东翼
    // 战斗待写：burnblood×1 + panicked_guard×1。
    text: ['（待写）'],
    choices: [
      { text: "（待写）救出了候补房里的孩子", effects: ["flag saved_candidates", "rep wizards +2"], goto: 'a3_08' },
      { text: "（待写）再赶去长廊", if: "is.god && !flag.god_two_doors", tag: "神", effects: ["flag saved_candidates", "rep wizards +2", "flag god_two_doors", "flag saved_gallery", "world consent +1", "rep folk +2"], goto: 'a3_08' },
    ],
  },
  a3_08: {
    id: 'a3_08',
    title: "他找到了卡米尔",
    art: 'ev_mages_estate_mad',
    // 地点·日期：华庭·银龙厅
    // 神格线的动手一场用 regent（noAwe）。国王必须收下摄政。
    text: ['（待写）'],
    choices: [
      { text: "（待写）拦住他，当场动手", if: "is.god", tag: "神", once: true, effects: ["flag god_revealed", "flag god_fought_regent", "world consent -1", "approval tryan -1"] },
      { text: "（待写）进言收下", if: "faction == 'crown'", tag: "一统", effects: ["flag advised_accept", "rep royal +1", "approval tryan -2", "approval edith -1"], goto: 'a3_09' },
      { text: "（待写）进言依法处置", if: "faction == 'law'", tag: "法度", effects: ["flag advised_refuse", "rep royal -1", "approval tryan +1", "approval edith +1"], goto: 'a3_09' },
      { text: "（待写）进言收下，可是要立约束", effects: ["flag advised_terms", "rep royal +1", "rep folk +1"], goto: 'a3_09' },
      { text: "（待写）你答不出来", effects: ["flag advised_silent"], goto: 'a3_09' },
    ],
  },
  a3_09: {
    id: 'a3_09',
    title: "天亮以后",
    date: "1689年埃斯玛月10日",
    // 地点·日期：华庭·1689年埃斯玛月10日
    // 枢纽。圣经列了两家店，一个场景只能有一个 shop：这里先放博里安院长的药房，王宫军械库由写手并进来或者另开小场景。
    text: ['（待写）'],
    first: ["world ruin +1", "rest long", {if: "flag.half_gallery", then: ["world consent +1"]}, {if: "flag.half_candidates", then: ["rep wizards +1"]}],
    shop: { name: "博里安院长的药房", blurb: "（待写）", stock: ['healing_potion', 'greater_healing_potion', 'superior_healing_potion', 'antidote', 'lung_draught'] },
    choices: [
      { text: "（待写）同国王说话", req: "rep.royal >= 3", reqText: "需要王家朝廷声望达到 3", once: true, effects: ["flag camir_spoke"] },
      { text: "（待写）王军西进", goto: 'a3_10' },
    ],
  },
  a3_10: {
    id: 'a3_10',
    title: "放出去的人",
    date: "1689年花始月3日",
    // 地点·日期：白墙西门，然后是飞龙心境内·花始月3日
    text: ['（待写）'],
    next: 'a3_11',
  },
  a3_11: {
    id: 'a3_11',
    title: "带纹章的孩子",
    // 地点·日期：飞龙心·一座烧过的庄园·花始月9日
    text: ['（待写）'],
    choices: [
      { text: "（待写）换掉他的衣服，交给厨娘带走", effects: ["flag hid_heir"], goto: 'a3_12' },
      { text: "（待写）照令造册", effects: ["flag heir_listed", "rep royal +1"], goto: 'a3_12' },
      { text: "（待写）送他过河去安卡迪亚", req: "flag.anc_ally || flag.anc_parliament", reqText: "需要安卡迪亚是盟国，或者留着议会", effects: ["flag hid_heir", "rep ancardia +1"], goto: 'a3_12' },
    ],
  },
  a3_12: {
    id: 'a3_12',
    title: "跟在后面的人",
    // 地点·日期：飞龙心·艾伦河畔的营地·花始月20日
    // 战斗待写：wyvern_rider×1 + wyv_dragoon×2，友军 ungulan_aux×2。
    text: ['（待写）'],
    first: ["quest q_zathra stage 3", {if: "!party.zathra", then: ["world consent -1"]}],
    choices: [
      { text: "（待写）准他抗命，把队伍带去守渡口", if: "party.zathra", effects: ["flag aux_refused", "approval zathra +2", {if: "race != 'orc' && race != 'half_orc'", then: ["rep royal -2"]}], goto: 'a3_13' },
      { text: "（待写）命他照办", if: "party.zathra", effects: ["flag aux_obeyed", "world consent -1", {if: "approval.zathra <= 1 || flag.ungul_pressed", then: ["companion -zathra", "flag zathra_left", "quest q_zathra fail"], else: ["approval zathra -2"]}], goto: 'a3_13' },
      { text: "（待写）命令照样下了", if: "!party.zathra", goto: 'a3_13' },
    ],
  },
  a3_13: {
    id: 'a3_13',
    title: "枢木林",
    art: 'ev_artifice_gear',
    // 地点·日期：飞龙心·枢木林·银现月2日
    // 战斗待写：按 burnblood_culled / artificers_spared 分两种。
    text: ['（待写）'],
    first: ["codex artificery"],
    choices: [
      { text: "（待写）剿", effects: ["flag burnblood_culled"], goto: 'a3_14' },
      { text: "（待写）收下他们，烧血人关栏", effects: ["flag artificers_spared", "rep wizards -1", "approval tilda +1"], goto: 'a3_14' },
    ],
  },
  a3_14: {
    id: 'a3_14',
    title: "最后一场胜仗",
    art: 'ev_fireball',
    date: "1689年银现月29日",
    // 地点·日期：飞龙心·炽心堡外·银现月29日
    text: ['（待写）'],
    first: ["world ruin +2", "world unity +1", "flag wyvernheart_fallen"],
    next: 'a3_15',
  },
  a3_15: {
    id: 'a3_15',
    title: "八个人",
    // 地点·日期：王军大营·同夜
    text: ['（待写）'],
    first: [{if: "var.clauses >= 1 || faction == 'law' || rep.wizards >= 2 || flag.w_told_verindir", then: [{if: "item.verindir_draft < 1", then: ["item +verindir_draft"]}, "flag verindir_draft"]}, {if: "flag.tryan_apprenticed", then: ["flag sword_passed"]}, {if: "flag.tryan_seated && party.tryan", then: ["companion -tryan"]}],
    choices: [
      { text: "（待写）跟进去助战", req: "origin == 'wand' || rep.wizards >= 3 || flag.camir_spoke", reqText: "需要候补的徽记、王家巫师声望达到 3，或者国王同你交过底", effects: ["flag joined_eight"], goto: 'a3_16' },
      { text: "（待写）守在圈外", effects: ["flag held_perimeter"], goto: 'a3_16' },
    ],
  },
  a3_16: {
    id: 'a3_16',
    title: "围杀",
    // 地点·日期：炽心堡下的河滩·夜
    // 战斗待写（读 joined_eight）：regent×1，友军 seat_wizard×2，noAwe，fleeable:false。守在圈外的改成三次检定。
    text: ['（待写）'],
    choices: [
      { text: "（待写）走进圈子", if: "is.god", tag: "神", once: true, effects: ["flag god_revealed", "flag god_at_killing", "flag joined_eight", "rep wizards -1"] },
      { text: "（待写）听到了维林迪尔最后的话", effects: ["flag words_verindir"], goto: 'a3_17' },
      { text: "（待写）听到了弗雷德里克最后的话", effects: ["flag words_frederic"], goto: 'a3_17' },
      { text: "（待写）听到了克雷戈尔最后的话", effects: ["flag words_cregor"], goto: 'a3_17' },
      { text: "（待写）听到了埃米尔最后的话", effects: ["flag words_emil"], goto: 'a3_17' },
      { text: "（待写）你醒来时已经结束了", goto: 'a3_17' },
    ],
  },
  a3_17: {
    id: 'a3_17',
    title: "五个",
    date: "1689年银现月30日",
    // 地点·日期：河滩·1689年银现月30日黎明
    text: ['（待写）'],
    first: ["flag regent_dead", "flag five_dead", {if: "flag.tryan_seated", then: ["flag tryan_dead", "quest q_tryan fail"], else: ["quest q_tryan done"]}, {if: "rep.royal >= 4 || flag.joined_eight", then: ["flag camir_trust"]}],
    next: 'a3_18',
  },
  a3_18: {
    id: 'a3_18',
    title: "回程",
    // 地点·日期：飞龙心到卡斯托纳斯的路上·哈兰娜月
    text: ['（待写）'],
    first: ["level 8", "quest q_main stage 6"],
    next: 'f_01',
  },
};
