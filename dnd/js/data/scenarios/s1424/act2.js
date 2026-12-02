// s1424《潮信》/ act2.js：第二幕《山洪》。
// 现在是骨架：每一场只有标题、去向和占位选项。写手照 BIBLE.md 第 11 节（场景表）、第 15 节（交接要点）、第 16 节（神格钩子）把正文和选项写全。
// 占位选项只保证主线标记、同伴、等级和任务能走通，文字和分支都要重写。场景 id 以 plan.json 为准，一个不能少。
// 自检：node tools/check-part.mjs s1424 act2.js
export const SCENES = {
  a2_01: {
    id: 'a2_01',
    title: "山那一侧",
    chapter: "第二幕 · 山洪",
    // 地点·日期：卡斯托纳斯·北城墙·1424年苏伦月2日
    text: ['（待写）'],
    first: ["quest q_main stage 3"],
    next: 'a2_02',
  },
  a2_02: {
    id: 'a2_02',
    title: "北墙",
    // 地点·日期：北城墙
    text: ['（待写）'],
    next: 'a2_03',
  },
  a2_03: {
    id: 'a2_03',
    title: "谈价钱",
    // 地点·日期：上城区·世家会馆
    text: ['（待写）'],
    first: [{"if": "!party.uho", "then": ["companion +uho", "quest q_uho start", "flag learned_duel_law", "flag knows_creed"]}],
    choices: [
      { text: "（待写）拦下世家的使者", effects: ["flag embassy_stopped"], goto: 'a2_04' },
      { text: "（待写）默许世家同兽人打交道", effects: ["flag patrician_pact", "world tide +1"], goto: 'a2_04' },
      { text: "（待写）当众揭穿这笔交易", effects: ["flag pact_denounced"], goto: 'a2_04' },
    ],
  },
  a2_04: {
    id: 'a2_04',
    title: "军团广场",
    // 地点·日期：南城·军团广场·卡莱昂的指挥所
    text: ['（待写）'],
    first: ["var time =4", "quest q_legacy start"],
    choices: [
      { text: "（待写）龙炉", if: "var.time >= 1", once: true, goto: 'a2_05' },
      { text: "（待写）万神道", if: "var.time >= 1", once: true, goto: 'a2_06' },
      { text: "（待写）下城水闸", if: "var.time >= 1", once: true, goto: 'a2_07' },
      { text: "（待写）档案库", if: "var.time >= 1", once: true, goto: 'a2_08' },
      { text: "（待写）焦塔", if: "var.time >= 1", once: true, goto: 'a2_09' },
      { text: "（待写）峭壁区", if: "var.time >= 1", once: true, goto: 'a2_10' },
      { text: "（待写）北城的钟响了", goto: 'a2_11' },
    ],
  },
  a2_05: {
    id: 'a2_05',
    title: "毁炉",
    art: 'ev_forge',
    // 地点·日期：南城·龙炉山
    text: ['（待写）'],
    first: ["var time -1", {"if": "!party.bronis && !flag.bronis_left", "then": ["companion +bronis", "quest q_bronis start"]}],
    choices: [
      { text: "（待写）现在就毁炉", effects: ["flag forge_scuttled_early", "flag forge_destroyed", "item +pattern_casket", "var legacy +1", {"if": "flag.forge_charges", "then": ["flag norbun_alive"]}], goto: 'a2_04' },
      { text: "（待写）再炼一天", effects: ["flag forge_last_day", "world host +1"], goto: 'a2_04' },
      { text: "（待写）先送走匠师、家眷和图样", effects: ["flag smiths_out", "item +pattern_casket", "var legacy +1", "world exodus +1"], goto: 'a2_04' },
      { text: "（待写）主张守住龙炉", effects: ["flag forge_defended", {"if": "party.bronis", "then": ["companion -bronis", "flag bronis_left", "quest q_bronis fail"]}], goto: 'a2_04' },
    ],
  },
  a2_06: {
    id: 'a2_06',
    title: "万神道",
    // 地点·日期：北城·万神道
    text: ['（待写）'],
    first: ["var time -1"],
    choices: [
      { text: "（待写）取纳斯红宝石钥匙", effects: ["item +ruby_key", "var legacy +1"], goto: 'a2_04' },
      { text: "（待写）带走孤儿和病人", effects: ["flag temple_people_saved", "world exodus +1"], goto: 'a2_04' },
    ],
  },
  a2_07: {
    id: 'a2_07',
    title: "下城的闸",
    // 地点·日期：下城·银瀑水闸
    text: ['（待写）'],
    first: ["var time -1", "flag tunnel_mapped", "flag lower_evacuated", "world exodus +2"],
    next: 'a2_04',
  },
  a2_08: {
    id: 'a2_08',
    title: "档案库",
    // 地点·日期：南城·军团广场·旧营房档案库
    text: ['（待写）'],
    first: ["var time -1"],
    choices: [
      { text: "（待写）装裁决录", effects: ["item +trial_rolls", "var legacy +1"], goto: 'a2_04' },
      { text: "（待写）装金库", effects: ["flag treasury_taken", "gold +300"], goto: 'a2_04' },
    ],
  },
  a2_09: {
    id: 'a2_09',
    title: "焦塔",
    // 地点·日期：北城·帝国区·焦塔
    text: ['（待写）'],
    first: ["var time -1"],
    choices: [
      { text: "（待写）劝国王上担架南下", if: "flag.king_alive", effects: ["flag king_leaves"], goto: 'a2_04' },
      { text: "（待写）收下国王的小印", effects: ["item +royal_seal", "flag royal_seal"], goto: 'a2_04' },
      { text: "（待写）点燃塔顶的烽火", effects: ["flag beacon_lit", "world warning +2"], goto: 'a2_04' },
    ],
  },
  a2_10: {
    id: 'a2_10',
    title: "峭壁区",
    // 地点·日期：南城·峭壁区
    text: ['（待写）'],
    first: ["var time -1"],
    next: 'a2_04',
  },
  a2_11: {
    id: 'a2_11',
    title: "城破",
    // 地点·日期：北城·银瀑桥·苏伦月12日
    text: ['（待写）'],
    first: ["level 5", {"if": "flag.king_alive && !flag.king_leaves", "then": ["unflag king_alive", "flag king_fell_tower"]}],
    choices: [
      { text: "（待写）现在就断桥", effects: ["flag bridge_cut", "world exodus +1", "world tide -1"], goto: 'a2_12' },
      { text: "（待写）守到最后一批人过完", effects: ["world host -1"], goto: 'a2_12' },
    ],
  },
  a2_12: {
    id: 'a2_12',
    title: "万神道上的拳头",
    // 地点·日期：南城·隔河望北城
    text: ['（待写）'],
    first: ["flag knows_creed"],
    next: 'a2_13',
  },
  a2_13: {
    id: 'a2_13',
    title: "龙头塌了",
    // 地点·日期：南城·龙炉山下
    text: ['（待写）'],
    first: ["flag forge_destroyed", {"if": "flag.forge_charges", "then": ["flag norbun_alive"]}, {"if": "!party.bronis && !flag.bronis_left && !flag.bronis_dead", "then": ["companion +bronis", "quest q_bronis start"]}, {"if": "party.bronis", "then": ["quest q_bronis stage 2"]}],
    choices: [
      { text: "（待写）下去的人都上来了", goto: 'a2_14' },
      { text: "（待写）布罗妮丝留在了炉底", if: "party.bronis && flag.forge_last_day && !flag.forge_charges", effects: ["flag bronis_dead", "companion -bronis", "quest q_bronis fail"], goto: 'a2_14' },
    ],
  },
  a2_14: {
    id: 'a2_14',
    title: "卡斯泰利尔宣言",
    art: 'ev_orc_with_axe',
    // 地点·日期：北城·王宫台阶（你在对岸的屋顶上）·苏伦月15日
    text: ['（待写）'],
    first: ["flag heard_address"],
    choices: [
      { text: "（待写）留在屋顶上听完", goto: 'a2_15' },
      { text: "（待写）走上台阶，对杜坎森动手", if: "is.god", tag: "神", effects: ["flag god_fought_korgus", "world exodus -1", "world tide +2"], goto: 'a2_15' },
    ],
  },
  a2_15: {
    id: 'a2_15',
    title: "军团广场断后",
    // 地点·日期：南城·军团广场
    text: ['（待写）'],
    first: [{"if": "party.caero", "then": ["quest q_caero stage 3"]}],
    choices: [
      { text: "（待写）冲锋", effects: ["flag square_charge", "world tide -1", "world host -1"], goto: 'a2_16' },
      { text: "（待写）冲锋，凯罗没有回来", if: "party.caero", effects: ["flag square_charge", "world tide -1", "world host -2", "companion -caero", "flag caero_dead", "quest q_caero fail"], goto: 'a2_16' },
      { text: "（待写）下马，守地道口", effects: ["flag square_hold", "world exodus +1", "world host -1"], goto: 'a2_16' },
    ],
  },
  a2_16: {
    id: 'a2_16',
    title: "地下通道",
    art: 'ev_dark_expedition',
    // 地点·日期：巴尔加尔的地下通道·夜
    text: ['（待写）'],
    next: 'a2_17',
  },
  a2_17: {
    id: 'a2_17',
    title: "南门外",
    // 地点·日期：白墙南门外·苏伦月16日黎明
    text: ['（待写）'],
    first: ["quest q_main stage 4"],
    next: 'a2_18',
  },
  a2_18: {
    id: 'a2_18',
    title: "东墙的火",
    // 地点·日期：东墙镇·苏伦月20日
    text: ['（待写）'],
    choices: [
      { text: "（待写）把红头发的孩子抱出地窖", effects: ["flag saved_corina"], goto: 'a2_19' },
      { text: "（待写）是弗雷德里克后来找到的她", goto: 'a2_19' },
    ],
  },
  a2_19: {
    id: 'a2_19',
    title: "阿德尼卡的骑士",
    art: 'load_5',
    // 地点·日期：东墙以西的原野·苏伦月22日
    text: ['（待写）'],
    next: 'a2_20',
  },
  a2_20: {
    id: 'a2_20',
    title: "回信",
    // 地点·日期：岔路口营地·苏伦月25日
    text: ['（待写）'],
    first: [{"if": "flag.envoy_marrhold", "then": ["flag griffon_loan"]}, {"if": "flag.envoy_blade", "then": ["flag blade_open"]}],
    choices: [
      { text: "（待写）拔营前清点回信", goto: 'a2_21' },
      { text: "（待写）请狮鹫带走孩子和重伤员", if: "flag.griffon_loan", effects: ["flag griffon_children", "world exodus +1"], goto: 'a2_21' },
      { text: "（待写）请狮鹫带走一件要紧的东西", if: "flag.griffon_loan", effects: ["flag griffon_relic"], goto: 'a2_21' },
      { text: "（待写）请狮鹫看清追兵", if: "flag.griffon_loan", effects: ["flag griffon_scout"], goto: 'a2_21' },
    ],
  },
  a2_21: {
    id: 'a2_21',
    title: "岔路",
    // 地点·日期：岔路口营地
    text: ['（待写）'],
    choices: [
      { text: "（待写）兵都给卡莱昂守城", effects: ["flag soldiers_south", "world host -2"], goto: 'a2_22' },
      { text: "（待写）兵都留下护送纵队", effects: ["flag soldiers_west"], goto: 'a2_22' },
      { text: "（待写）对半分", effects: ["flag soldiers_split", "world host -1"], goto: 'a2_22' },
    ],
  },
  a2_22: {
    id: 'a2_22',
    title: "山洪过后",
    // 地点·日期：岔路口·泰苏伦月3日
    text: ['（待写）'],
    first: ["level 6", "flag gurukk_recalled", "quest q_main stage 5"],
    next: 'a3_01',
  },
};
