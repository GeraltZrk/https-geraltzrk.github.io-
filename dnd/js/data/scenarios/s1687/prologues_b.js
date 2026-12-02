// s1687《八席》/ prologues_b.js：廷臣序章《华庭》。
// 现在是骨架：每一场只有标题、去向和占位选项。写手照 BIBLE.md 第 11 节（场景表）、第 15 节（交接要点）、第 16 节（神格钩子）把正文、检定、战斗和选项写全。
// 占位选项只保证主线标记、同伴、等级和任务能走通，文字和分支都要重写。场景 id 以 plan.json 为准，一个不能少。
// 自检：node tools/check-part.mjs s1687 prologues_b.js
export const SCENES = {
  p_court_01: {
    id: 'p_court_01',
    title: "客厅游戏",
    chapter: "序章 · 华庭",
    art: 'ev_diverse_court',
    date: "1687年泰苏伦月17日",
    // 地点·日期：卡斯托纳斯·王宫·蓝厅·1687年泰苏伦月17日夜
    text: ['（待写）'],
    first: ["codex crimson_deluge", "codex splendid_court", "quest q_main start"],
    choices: [
      { text: "（待写）追国王的病", effects: ["flag c_lead_king"], goto: 'p_court_02' },
      { text: "（待写）追那个不报家名的弗恩人", effects: ["flag c_lead_west"], goto: 'p_court_02' },
      { text: "（待写）追谁会继位", effects: ["flag c_lead_heir"], goto: 'p_court_02' },
    ],
  },
  p_court_02: {
    id: 'p_court_02',
    title: "国王的咳嗽",
    art: 'ev_female_spy',
    // 地点·日期：王宫·通往寝殿的后楼梯·同夜
    text: ['（待写）'],
    first: ["codex floodborn"],
    choices: [
      { text: "（待写）打听到了遗诏的内容", effects: ["flag c_knows_will"], goto: 'p_court_03' },
      { text: "（待写）只听到一半", effects: ["rep royal -1"], goto: 'p_court_03' },
    ],
  },
  p_court_03: {
    id: 'p_court_03',
    title: "雨夜",
    // 地点·日期：王宫·寝殿对面的画廊·泰苏伦月18日夜
    text: ['（待写）'],
    first: ["flag rain_night", "codex ricain"],
    choices: [
      { text: "（待写）留下来看到最后", effects: ["flag c_saw_order"], goto: 'p_court_04' },
      { text: "（待写）去叫醒老伯爵", effects: ["flag c_woke_count", "rep nobles +1"], goto: 'p_court_04' },
      { text: "（待写）去找总管", effects: ["flag c_went_chamberlain", "rep royal +1"], goto: 'p_court_04' },
    ],
  },
  p_court_04: {
    id: 'p_court_04',
    title: "遗诏和先例",
    // 地点·日期：王宫·地窖·旧议会档案库·泰苏伦月20日
    text: ['（待写）'],
    first: ["codex old_republic"],
    choices: [
      { text: "（待写）看懂了依次唱名的旧例", effects: ["flag c_precedent"], goto: 'p_court_05' },
      { text: "（待写）没看懂", goto: 'p_court_05' },
    ],
  },
  p_court_05: {
    id: 'p_court_05',
    title: "座次",
    // 地点·日期：王宫·银龙厅·泰苏伦月25日
    text: ['（待写）'],
    choices: [
      { text: "（待写）让老伯爵第一个开口", effects: ["flag c_order_fear", "rep royal +1"], goto: 'p_court_06' },
      { text: "（待写）让军功贵族先说", effects: ["flag c_order_merit", "rep wizards +1", "rep nobles -1"], goto: 'p_court_06' },
      { text: "（待写）提议照共和国的老办法投珠", effects: ["flag c_order_ballot", "world consent +1", "rep nobles +1", "rep royal -1"], goto: 'p_court_06' },
    ],
  },
  p_court_06: {
    id: 'p_court_06',
    title: "档案库里的刀",
    // 地点·日期：王宫·地窖·泰苏伦月26日夜
    // 战斗待写：thug×2 + noble_retainer×1，友军 royal_fusilier×1。奥威克必须死在这一场。
    text: ['（待写）'],
    first: ["flag c_archive_fight"],
    next: 'p_court_07',
  },
  p_court_07: {
    id: 'p_court_07',
    title: "推举",
    art: 'ev_mages_estate',
    // 地点·日期：王宫·银龙厅·泰苏伦月27日
    text: ['（待写）'],
    first: [{if: "item.sealed_will < 1", then: ["item +sealed_will"]}, "flag has_will"],
    choices: [
      { text: "（待写）看见了老伯爵身后的人", effects: ["flag c_saw_nudge"], goto: 'p_court_08' },
      { text: "（待写）只觉得他答得太快", goto: 'p_court_08' },
      { text: "（待写）站到老伯爵身边", if: "is.god", tag: "神", effects: ["flag god_revealed", "flag god_clean_vote", "flag c_saw_nudge", "world unity -1", "world consent +1", "rep royal -2", "rep nobles +1"], goto: 'p_court_08' },
    ],
  },
  p_court_08: {
    id: 'p_court_08',
    title: "加冕前夜",
    date: "1687年伊什达月30日",
    // 地点·日期：王宫·廷臣寓所·1687年伊什达月30日
    text: ['（待写）'],
    first: ["level 2", "companion +tilda", "quest q_tilda start", "codex tilda"],
    choices: [
      { text: "（待写）给蒂尔达看封蜡", effects: ["approval tilda +1"], goto: 'a1_01' },
      { text: "（待写）说遗诏不在你手里", goto: 'a1_01' },
    ],
  },
};
