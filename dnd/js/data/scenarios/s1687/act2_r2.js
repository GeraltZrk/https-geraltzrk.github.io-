// s1687《八席》/ act2_r2.js：骨架。每一场照 SCENES_2.md 的同名条目写满正文，去向和标记照这里。
export const SCENES = {

a2l_01: {
  id: 'a2l_01',
  title: '妖术',
  chapter: '法度 · 低头看',
  art: 'ev_corinite_war',
  text: ['（待写）'],
  first: ['flag l_seen', 'flag regent_jailed'],
  choices: [
    { text: '念出水牢里淹死的十一个孩子的名字', if: 'flag.names11', goto: 'a2l_02', effects: ['flag l_read11', 'rep royal -2'] },
    {
      text: '一把扯开埃蕾洛娜的领子',
      check: { skill: 'athletics', dc: 14 },
      ok: { text: '（待写）', effects: ['hp -4', 'flag saw_ere_mark'], goto: 'a2l_02' },
      fail: { text: '（待写）', effects: ['hp -6'], goto: 'a2l_02' },
    },
    { text: '冲没捡枪的人喊：回家去，把看见的说出去', goto: 'a2l_02', effects: ['flag l_1500', 'world consent +1', 'rep royal -2'] },
    { text: '憋住气，当着全军掐国王', goto: 'a2l_02', effects: ['flag l_held_alone', 'world consent -1'] },
  ],
},

// 待写战斗：link_officer×1，man_at_arms×2
a2l_02: {
  id: 'a2l_02',
  title: '一个笼子两个人',
  text: ['（待写）'],
  first: ['flag trial_set'],
  choices: [
    {
      text: '假装答应埃蕾洛娜，到了广场再翻脸',
      check: { skill: 'deception', dc: 14 },
      ok: { text: '（待写）', effects: ['flag a2l_02_fooled', 'rep folk +2'], goto: 'a2l_03' },
      fail: { text: '（待写）', effects: ['hp -4'], goto: 'a2l_03' },
    },
    { text: '告诉她：我要公审，连你一起告', goto: 'a2l_03', effects: ['flag verindir_judge', 'rep wizards -1'] },
    { text: '捧一把雪水凑到她脸上：你先喝一口，我就说', goto: 'a2l_03', effects: ['flag l_ere_water', 'hp -4'] },
    { text: '掏出国王签过字的那张纸：你师父亲笔签的', if: 'flag.ask_trial', goto: 'a2l_03', effects: ['rep royal +1', 'flag a2l_02_paper'] },
  ],
},

a2l_03: {
  id: 'a2l_03',
  title: '石灰池',
  text: ['（待写）'],
  first: ['companion +tilda', 'codex tilda'],
  choices: [
    { text: '把胳膊伸进石灰水里去捞名册', goto: 'a2l_04', effects: ['flag hand_burned', 'hp -8', 'flag l_book'] },
    {
      text: '抢过长钩，把蒂尔达从池边推开',
      check: { skill: 'sleight', dc: 14 },
      ok: { text: '（待写）', effects: ['flag l_book'], goto: 'a2l_04' },
      fail: { text: '（待写）', effects: ['flag hand_burned', 'hp -8', 'flag a2l_03_lost', 'flag l_book'], goto: 'a2l_04' },
    },
    { text: '挡在那堆纸前面：要踢，先踢我', goto: 'a2l_04', effects: ['flag tilda_moved', 'flag l_book'] },
    { text: '捡起一页，念出跟你有关的那一行', goto: 'a2l_04', effects: ['flag tilda_moved', 'approval tilda +2', 'flag l_book'] },
  ],
},

a2l_04: {
  id: 'a2l_04',
  title: '第一次公审',
  art: 'ev_diverse_court',
  text: ['（待写）'],
  first: ['world wand -1'],
  choices: [
    { text: '叫押你进来的卫兵念名册那一页', if: '!flag.a2l_04_s2', once: true, effects: ['flag a2l_04_s2'], result: ['（待写）'] },
    {
      text: '推给阿莱克一盘葡萄：照那天的样子，再弹一颗',
      if: '!flag.a2l_04_s2',
      once: true,
      check: { skill: 'deception', dc: 14 },
      ok: { text: '（待写）', effects: ['flag a2l_04_s2'] },
      fail: { text: '（待写）', effects: ['hp -6', 'flag a2l_04_s2'] },
    },
    {
      text: '把托曼那十二枚金冠倒在他面前：钱退你，人还我',
      tag: '联络官',
      if: '!flag.a2l_04_s2 && origin == \'musket\'',
      once: true,
      effects: ['rep ancardia +2', 'flag a2l_04_s2'],
      result: ['（待写）'],
    },
    { text: '十二枚金冠塞进他嘴里，含着听完判决，下牢', if: 'flag.a2l_04_s2', goto: 'a2l_05', effects: ['rep folk +2', 'rep nobles -2', 'flag aleck_convicted'] },
    { text: '折断他的魔杖，罚他去鱼市扛十二年鱼', if: 'flag.a2l_04_s2', goto: 'a2l_05', effects: ['flag aleck_fish', 'flag aleck_convicted'] },
    { text: '叫那九家死者的家里人来定', if: 'flag.a2l_04_s2', goto: 'a2l_05', effects: ['world consent +1', 'flag aleck_convicted'] },
  ],
},

a2l_05: {
  id: 'a2l_05',
  title: '水槽',
  text: ['（待写）'],
  first: ['world waterline =5', 'flag line_red', { if: '!is.god', then: ['world consent -2'] }],
  choices: [
    { text: '用后背挡住水槽，护住法师家的孩子', goto: 'a2l_06', effects: ['hp -8', 'rep wizards +1'] },
    {
      text: '放倒领头的装订匠，再把他扶起来',
      check: { skill: 'athletics', dc: 14 },
      ok: { text: '（待写）', effects: ['flag binder_saved'], goto: 'a2l_06' },
      fail: { text: '（待写）', effects: ['hp -6', 'flag binder_saved'], goto: 'a2l_06' },
    },
    { text: '自己把头扎进水槽，喊：先淹我！', goto: 'a2l_06', effects: ['hp -5', 'world consent +1'] },
    { text: '撕开一个兵的衣服，把红水线亮给大家看', goto: 'a2l_06', effects: ['flag a2l_05_shown'] },
    { text: '叫雨停在屋檐那么高的地方', tag: '神', if: 'is.god', goto: 'a2l_06', effects: ['flag god_street', 'world consent +3'] },
  ],
},

a2l_06: {
  id: 'a2l_06',
  title: '隔墙憋气',
  text: ['（待写）'],
  first: ['flag tower_stones', 'flag regent_brother', 'flag rule_three', 'codex corvan', 'codex charred_tower'],
  choices: [
    { text: '输一局，说真话：我怕死，夜里不敢合眼', goto: 'a2l_07', effects: ['rest short'] },
    { text: '说真话：我偷偷喜欢过绑我的人', goto: 'a2l_07', effects: ['flag l_like_ere'] },
    { text: '说真话：我恨过救我的人', goto: 'a2l_07', effects: ['rep royal -1'] },
    {
      text: '拿麦秆偷偷换气',
      check: { skill: 'sleight', dc: 14 },
      ok: { text: '（待写）', goto: 'a2l_07' },
      fail: { text: '（待写）', effects: ['flag l_owe_regent'], goto: 'a2l_07' },
    },
  ],
},

a2l_07: {
  id: 'a2l_07',
  title: '一千张纸',
  text: ['（待写）'],
  first: ['item +thousand_names', 'var doors =0', { if: '!is.god', then: ['world consent +3'] }],
  choices: [
    { text: '去鱼市，找卖鱼的玛歌', if: 'var.doors < 3', once: true, effects: ['var doors +1', 'flag doors_fish'], result: ['（待写）'] },
    {
      text: '去连心卫营房，把名字压在枕头下面',
      if: 'var.doors < 3',
      once: true,
      check: { skill: 'stealth', dc: 14 },
      ok: { text: '（待写）', effects: ['var doors +1', 'flag doors_guard'] },
      fail: { text: '（待写）', effects: ['var doors +1', 'flag doors_guard', 'hp -3'] },
    },
    { text: '去瞎眼的老织工家', if: 'var.doors < 3', once: true, effects: ['var doors +1', 'flag doors_blind'], result: ['（待写）'] },
    {
      text: '去女伯爵茜比拉的宅子',
      if: 'var.doors < 3',
      once: true,
      effects: ['var doors +1', 'flag doors_cib', { if: 'flag.cib_left', then: ['hp -5'] }],
      result: ['（待写）'],
    },
    { text: '去洪裔济院，送六十三张', if: 'var.doors < 3', once: true, effects: ['var doors +1', 'flag doors_ward'], result: ['（待写）'] },
    { text: '天亮了，往王宫走', if: 'var.doors >= 3', goto: 'a2l_08' },
  ],
},

// 待写战斗：link_officer×1，royal_fusilier×2
a2l_08: {
  id: 'a2l_08',
  title: '换到他身上了',
  text: ['（待写）'],
  first: ['world waterline =6', 'flag ricard_mine', 'flag steward_did'],
  choices: [
    { text: '抓住里卡德胸口那道水线，把水抢回来咽', goto: 'a2l_09', effects: ['hp -10', 'flag line_take'] },
    { text: '叫里卡德攥紧你的手，两个人一起咳', goto: 'a2l_09', effects: ['hp -6', 'flag two_hands_1', 'flag line_take'] },
    {
      text: '抱着里卡德从宫墙上跳进护城河',
      check: { skill: 'athletics', dc: 15 },
      ok: { text: '（待写）', effects: ['flag line_take'], goto: 'a2l_09' },
      fail: { text: '（待写）', effects: ['hp -8', 'flag line_take'], goto: 'a2l_09' },
    },
    { text: '把水从他肺里拎出来，挂在宫墙上冻成冰', tag: '神', if: 'is.god', goto: 'a2l_09', effects: ['flag god_ice', 'flag line_take'] },
  ],
},

a2l_09: {
  id: 'a2l_09',
  title: '她心里的话',
  text: ['（待写）'],
  first: ['codex linked_army'],
  choices: [
    {
      text: '等扎斯拉自己站起来',
      if: '!flag.a2l_09_s2',
      once: true,
      effects: [{ if: 'met.zathra', then: ['approval zathra +2'] }, 'flag a2l_09_s2'],
      result: ['（待写）'],
    },
    {
      text: '当众喊：莫格站在那里，你不念，我替你念',
      if: '!flag.a2l_09_s2 && !flag.mog_out',
      once: true,
      effects: ['flag mog_out', 'flag l_zath_used', 'companion -zathra', 'flag a2l_09_s2'],
      result: ['（待写）'],
    },
    { text: '自己念舞厅里那三十一个人', tag: '廷臣', if: '!flag.a2l_09_s2 && origin == \'court\'', once: true, effects: ['flag a2l_09_s2'], result: ['（待写）'] },
    { text: '递给埃蕾洛娜一杯水：说了这么多，润润嗓子', if: 'flag.a2l_09_s2', goto: 'a2l_10', effects: ['flag l_cup', 'flag ere_heard', 'flag line_army'] },
    { text: '转身指着第一排：总管，你也上来', if: 'flag.a2l_09_s2', goto: 'a2l_10', effects: ['flag steward_named', 'flag ere_heard', 'flag line_army'] },
    { text: '把五十一个兵的名单塞进国王手里', if: 'flag.a2l_09_s2', goto: 'a2l_10', effects: ['flag camir_told', 'flag ere_heard', 'flag line_army'] },
    {
      text: '对着大门说：请死的人自己进来作证',
      tag: '神',
      if: 'flag.a2l_09_s2 && is.god',
      goto: 'gd_l_01',
      effects: [
        'unflag gd_from_a1',
        'unflag gd_from_a2',
        'unflag gd_from_n',
        'unflag gd_from_a3',
        'unflag gd_from_f',
        'flag gd_from_a2',
        'flag rt_l',
        'flag ere_heard',
        'flag line_army',
      ],
    },
  ],
},

a2l_10: {
  id: 'a2l_10',
  title: '第八把椅子',
  art: 'ev_mages_estate',
  text: ['（待写）'],
  first: ['flag truth_1615', 'flag marilde_dead', 'codex year_1615'],
  choices: [
    {
      text: '坐上第八把椅子，两只手放上扶手',
      if: '!flag.a2l_10_s2',
      once: true,
      effects: [{ if: 'party.edith', then: ['approval edith -1'] }, 'flag a2l_10_s2'],
      result: ['（待写）'],
    },
    { text: '撑着扶手问埃米尔：替我淹的人，你们挑了谁', if: '!flag.a2l_10_s2', once: true, effects: ['flag tryan_told', 'flag a2l_10_s2'], result: ['（待写）'] },
    { text: '把传票拍在扶手上：不坐，开庭见', if: '!flag.a2l_10_s2', once: true, effects: ['rep wizards -2', 'rep folk +1', 'flag a2l_10_s2'], result: ['（待写）'] },
    { text: '压住扶手不松，看他们咳', if: 'flag.a2l_10_s2', goto: 'a2l_11', effects: ['flag l_sat8'] },
    { text: '拉住第四席弗雷德里克的手', if: 'flag.a2l_10_s2', goto: 'a2l_11', effects: ['flag two_hands_2'] },
    { text: '挡在蒂尔达前面，叫她把八家的姓念完', if: 'flag.a2l_10_s2', goto: 'a2l_11', effects: ['hp -5', 'approval tilda +2'] },
  ],
},

// 待写战斗：seat_wizard×1，royal_fusilier×1
a2l_11: {
  id: 'a2l_11',
  title: '门是我按住的',
  text: ['（待写）'],
  first: ['quest q_tilda stage 2'],
  choices: [
    {
      text: '你来关门，用肩膀顶住',
      if: '!flag.a2l_11_s2',
      once: true,
      check: { skill: 'athletics', dc: 14 },
      ok: { text: '（待写）', effects: ['flag a2l_11_s2'] },
      fail: { text: '（待写）', effects: ['hp -6', 'flag a2l_11_s2'] },
    },
    { text: '不关了，拉开门，跟蒂尔达一起冲出去', if: '!flag.a2l_11_s2', once: true, effects: ['approval tilda +1', 'flag a2l_11_s2'], result: ['（待写）'] },
    { text: '劝她上庭，把按门的事当着全城说一遍', if: 'flag.a2l_11_s2', goto: 'a2l_12', effects: ['flag tilda_witness'] },
    { text: '叫她去鱼市躲着，话由你替她说', if: 'flag.a2l_11_s2', goto: 'a2l_12', effects: ['flag tilda_hidden'] },
    { text: '告诉她：你欠的是梅塔，去不去你自己定', if: 'flag.a2l_11_s2', goto: 'a2l_12', effects: ['approval tilda +2'] },
  ],
},

a2l_12: {
  id: 'a2l_12',
  title: '证人席',
  text: ['（待写）'],
  choices: [
    { text: '扑上去拉住奥琪嬷嬷的手，把水分过来一起咳', if: '!flag.a2l_12_s2', once: true, effects: ['hp -6', 'flag a2l_12_s2'], result: ['（待写）'] },
    {
      text: '翻过栏杆，去掰埃蕾洛娜的手指',
      if: '!flag.a2l_12_s2',
      once: true,
      check: { skill: 'athletics', dc: 16 },
      ok: { text: '（待写）', effects: ['flag l_red_seen', 'flag a2l_12_s2'] },
      fail: { text: '（待写）', effects: ['hp -8', 'flag a2l_12_s2'] },
    },
    {
      text: '憋住气，逼国王停笔',
      if: 'flag.a2l_12_s2',
      goto: 'a2l_13',
      effects: ['flag choked_camir', 'flag ochi_dead', 'flag verindir_hurt', 'flag camir_cloak', 'flag l_condemned'],
    },
    {
      text: '对全厅喊：抬头看看，天上有一滴雨吗！',
      if: 'flag.a2l_12_s2',
      goto: 'a2l_13',
      effects: ['flag l_nosky', 'flag ochi_dead', 'flag verindir_hurt', 'flag camir_cloak', 'flag l_condemned'],
    },
    {
      text: '问他：五十一个名字，你念完了吗',
      if: 'flag.a2l_12_s2 && flag.camir_told',
      goto: 'a2l_13',
      effects: ['flag ochi_dead', 'flag verindir_hurt', 'flag camir_cloak', 'flag l_condemned'],
    },
    {
      text: '叫判决书上的字自己爬走',
      tag: '神',
      if: 'flag.a2l_12_s2 && is.god',
      goto: 'gd_l_01',
      effects: [
        'unflag gd_from_a1',
        'unflag gd_from_a2',
        'unflag gd_from_n',
        'unflag gd_from_a3',
        'unflag gd_from_f',
        'flag gd_from_n',
        'flag rt_l',
        'flag ochi_dead',
        'flag verindir_hurt',
        'flag camir_cloak',
        'flag l_condemned',
      ],
    },
  ],
},

a2l_13: {
  id: 'a2l_13',
  title: '死牢',
  text: ['（待写）'],
  first: ['level 6', 'rest long', 'flag tryan_signed', 'flag lionel_dead', 'quest q_tryan stage 2'],
  choices: [
    { text: '抓住特里安的手：要跑一起跑', once: true, effects: ['flag tryan_told', 'approval tryan +2'], result: ['（待写）'] },
    { text: '把左脚那只也扣死，坐下来等埃蕾洛娜', goto: 'a3l_01', effects: ['quest q_law stage 2'] },
    {
      text: '自己回井里，换维林迪尔和蒂尔达不死',
      goto: 'a3k_01',
      effects: ['flag crossed', 'flag from_l', 'unflag rt_l', 'flag rt_k', 'rep folk -2', 'quest q_crown start'],
    },
    {
      text: '钻进鱼桶出城，名册留给菲',
      goto: 'a3h_01',
      effects: ['flag crossed', 'flag from_l', 'unflag rt_l', 'flag rt_h', 'rep folk -2', 'quest q_home start'],
    },
    { text: '拿上特赦令，离开这个国家', goto: 'end_away', effects: ['flag walked_away'] },
  ],
},

};
