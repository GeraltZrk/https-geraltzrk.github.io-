// s1687《八席》/ prologues_a.js：候补序章《溺亡之后》和联络官序章《联络官》。
// 现在是骨架：每一场只有标题、去向和占位选项。写手照 BIBLE.md 第 11 节（场景表）、第 15 节（交接要点）、第 16 节（神格钩子）把正文、检定、战斗和选项写全。
// 占位选项只保证主线标记、同伴、等级和任务能走通，文字和分支都要重写。场景 id 以 plan.json 为准，一个不能少。
// 自检：node tools/check-part.mjs s1687 prologues_a.js
export const SCENES = {
  p_wand_01: {
    id: 'p_wand_01',
    title: "入列之前",
    chapter: "序章 · 溺亡之后",
    art: 'ev_magic_study_and_relax',
    date: "1687年泰苏伦月12日",
    // 地点·日期：卡斯托纳斯·王宫·八席厅旁的候补房·1687年泰苏伦月12日
    text: ['（待写）'],
    first: ["codex crimson_deluge", "codex floodborn", "codex royal_wizards", "quest q_main start"],
    choices: [
      { text: "（待写）问特里安怕不怕", once: true, effects: ["flag w_heard_tryan"] },
      { text: "（待写）去引雨池", goto: 'p_wand_02' },
    ],
  },
  p_wand_02: {
    id: 'p_wand_02',
    title: "入列礼",
    art: 'ev_mage_moon',
    // 地点·日期：王宫·御苑北角的引雨池·泰苏伦月14日夜
    text: ['（待写）'],
    choices: [
      { text: "（待写）自己熬了过来，照实告诉玛丽尔德你在水下看见了什么", effects: ["flag w_rite_clean", "rep wizards +1", "flag w_marilde_noted"], goto: 'p_wand_03' },
      { text: "（待写）自己熬了过来，说什么也没看见", effects: ["flag w_rite_clean", "rep wizards +1"], goto: 'p_wand_03' },
      { text: "（待写）被人捞了上来", effects: ["hp -4"], goto: 'p_wand_03' },
    ],
  },
  p_wand_03: {
    id: 'p_wand_03',
    title: "连心",
    // 地点·日期：南城·军团广场·王军第三团营房·泰苏伦月16日夜
    text: ['（待写）'],
    first: ["codex camiran_doctrine", "codex covenant"],
    choices: [
      { text: "（待写）西线旧事：替一个连挡了一整天", effects: ["flag w_war_shield", "flag w_link_steady"], goto: 'p_wand_04' },
      { text: "（待写）西线旧事：接过了军官的连心", effects: ["flag w_war_link", "flag w_link_steady"], goto: 'p_wand_04' },
      { text: "（待写）西线旧事：离开阵位去烧了对面的炮", effects: ["flag w_war_fire"], goto: 'p_wand_04' },
    ],
  },
  p_wand_04: {
    id: 'p_wand_04',
    title: "雨夜",
    // 地点·日期：王宫·国王寝殿的外间·泰苏伦月18日夜
    text: ['（待写）'],
    first: ["flag rain_night", "codex ricain"],
    choices: [
      { text: "（待写）照命令守门", effects: ["flag w_held_door", "rep royal +1"], goto: 'p_wand_05' },
      { text: "（待写）进去看", effects: ["flag w_entered", "flag saw_rain_night"], goto: 'p_wand_05' },
      { text: "（待写）进去，伸手", if: "is.god", tag: "神", effects: ["flag god_revealed", "flag alvarion_alive", "flag w_entered", "flag saw_rain_night", "rep royal -2", "rep wizards +1"], goto: 'p_wand_05' },
    ],
  },
  p_wand_05: {
    id: 'p_wand_05',
    title: "没有老师的候补",
    // 地点·日期：王宫·八席厅·泰苏伦月19日
    text: ['（待写）'],
    choices: [
      { text: "（待写）告诉玛丽尔德", effects: ["flag w_told_marilde", "item +lung_draught"], goto: 'p_wand_06' },
      { text: "（待写）告诉维林迪尔", effects: ["flag w_told_verindir"], goto: 'p_wand_06' },
      { text: "（待写）谁也不说", effects: ["flag w_silent", "rep royal +1"], goto: 'p_wand_06' },
    ],
  },
  p_wand_06: {
    id: 'p_wand_06',
    title: "推举那天的岗",
    // 地点·日期：王宫·银龙厅外的台阶·泰苏伦月27日
    // 战斗待写：thug×2 + noble_retainer×1，友军 royal_fusilier×2。胜败都去 p_wand_07。
    text: ['（待写）'],
    next: 'p_wand_07',
  },
  p_wand_07: {
    id: 'p_wand_07',
    title: "空出来的那一席",
    // 地点·日期：八席厅，然后是下城·洪裔济院·泰苏伦月28日
    text: ['（待写）'],
    choices: [
      { text: "（待写）把你的定肺剂给她", req: "item.lung_draught >= 1", reqText: "需要一瓶定肺剂", effects: ["item -lung_draught", "flag w_saved_child", "rep folk +1"], goto: 'p_wand_08' },
      { text: "（待写）陪她守一夜，她熬了过来", effects: ["flag w_saved_child"], goto: 'p_wand_08' },
      { text: "（待写）陪她守一夜，她天亮前死了", effects: ["flag w_child_died"], goto: 'p_wand_08' },
      { text: "（待写）取了名册就走", goto: 'p_wand_08' },
    ],
  },
  p_wand_08: {
    id: 'p_wand_08',
    title: "加冕前夜",
    date: "1687年伊什达月30日",
    // 地点·日期：王宫·候补房·1687年伊什达月30日
    text: ['（待写）'],
    first: ["level 2", "companion +tryan", "quest q_tryan start", "codex tryan"],
    choices: [
      { text: "（待写）告诉特里安那一夜的事", effects: ["approval tryan +1"], goto: 'a1_01' },
      { text: "（待写）不告诉他", goto: 'a1_01' },
    ],
  },
  p_musket_01: {
    id: 'p_musket_01',
    title: "动了拳头的议会",
    chapter: "序章 · 联络官",
    date: "1687年泰苏伦月21日",
    // 地点·日期：安卡迪亚·阔野·军官议会·1687年泰苏伦月21日
    text: ['（待写）'],
    first: ["flag rain_night", "codex crimson_deluge", "codex ancardia", "quest q_main start"],
    choices: [
      { text: "（待写）在议会的斗殴里立住了脚", effects: ["flag m_floor_respect", "rep ancardia +1"], goto: 'p_musket_02' },
      { text: "（待写）挨了一拳", effects: ["hp -2"], goto: 'p_musket_02' },
    ],
  },
  p_musket_02: {
    id: 'p_musket_02',
    title: "三个问题",
    // 地点·日期：阔野·总队长的营房·泰苏伦月22日
    text: ['（待写）'],
    next: 'p_musket_03',
  },
  p_musket_03: {
    id: 'p_musket_03',
    title: "艾伦河渡口",
    // 地点·日期：飞龙心边境·艾伦河渡口·泰苏伦月29日
    // 战斗待写：wyv_patrolman×2 + hedge_wand×1，友军 ancardian_rifle×2。
    text: ['（待写）'],
    first: ["codex wyvernheart"],
    choices: [
      { text: "（待写）交钱过河", cost: { gold: 15 }, goto: 'p_musket_04' },
      { text: "（待写）亮出委任状", goto: 'p_musket_04' },
      { text: "（待写）替难民出头", effects: ["flag m_helped_refugees", "rep folk +1"], goto: 'p_musket_04' },
    ],
  },
  p_musket_04: {
    id: 'p_musket_04',
    title: "烧化的城堡",
    art: 'ev_fireball',
    // 地点·日期：努尔塞斯提尔西境·伊什达月6日
    text: ['（待写）'],
    first: ["codex splendid_court", "codex ravelian"],
    choices: [
      { text: "（待写）看出火只烧了城堡", effects: ["flag m_saw_glass"], goto: 'p_musket_05' },
      { text: "（待写）没看出什么", goto: 'p_musket_05' },
    ],
  },
  p_musket_05: {
    id: 'p_musket_05',
    title: "西门的操演",
    // 地点·日期：白墙·西门·伊什达月12日
    text: ['（待写）'],
    first: ["codex camiran_doctrine", "codex white_walls"],
    choices: [
      { text: "（待写）同扎斯拉说几句话", once: true, effects: ["flag met_zathra"] },
      { text: "（待写）看懂了军法的门道", effects: ["flag m_doctrine_notes"], goto: 'p_musket_06' },
      { text: "（待写）没看懂", goto: 'p_musket_06' },
    ],
  },
  p_musket_06: {
    id: 'p_musket_06',
    title: "一个兵的死",
    // 地点·日期：卡斯托纳斯·军团广场的酒馆·伊什达月20日夜
    text: ['（待写）'],
    choices: [
      { text: "（待写）要求八席开庭", effects: ["flag m_demanded_tribunal", "flag m_toman_words"], goto: 'p_musket_07' },
      { text: "（待写）收下乌安塞德家的钱", effects: ["flag m_took_weregild", "gold +80"], goto: 'p_musket_07' },
      { text: "（待写）接住那一下", if: "is.god", tag: "神", effects: ["flag god_revealed", "flag toman_alive", "flag m_no_justice", "rep nobles -1"], goto: 'p_musket_07' },
    ],
  },
  p_musket_07: {
    id: 'p_musket_07',
    title: "八席的裁断",
    // 地点·日期：王宫·八席厅·伊什达月24日
    text: ['（待写）'],
    first: ["codex eight_seats"],
    choices: [
      { text: "（待写）裁断：阿莱克收杖发往军前", if: "flag.m_demanded_tribunal", effects: ["flag m_justice", "rep ancardia +1", "rep nobles -1", "item +tribunal_record"], goto: 'p_musket_08' },
      { text: "（待写）裁断：罚金加禁足，或者没有开庭", effects: ["flag m_no_justice", {if: "flag.m_demanded_tribunal", then: ["item +tribunal_record"]}], goto: 'p_musket_08' },
    ],
  },
  p_musket_08: {
    id: 'p_musket_08',
    title: "递委任状",
    // 地点·日期：王宫·长者郡总管的签押房·伊什达月28日
    text: ['（待写）'],
    first: ["level 2", "companion +edith", "quest q_edith start", "codex edith", {if: "flag.m_took_weregild", then: ["approval edith -1"]}],
    choices: [
      { text: "（待写）托曼的枪带回去交给他家里", goto: 'a1_01' },
      { text: "（待写）你自己用这支枪", effects: ["item +musket"], goto: 'a1_01' },
    ],
  },
};
