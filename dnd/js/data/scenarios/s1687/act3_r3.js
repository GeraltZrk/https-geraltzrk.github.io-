// s1687《八席》/ act3_r3.js：骨架。每一场照 SCENES_3.md 的同名条目写满正文，去向和标记照这里。
export const SCENES = {

a3h_01: {
  id: 'a3h_01',
  title: '鱼桶',
  chapter: '乡土 · 鱼桶进城',
  text: ['（待写）'],
  first: [
    {
      if: 'flag.crossed',
      then: ['flag marilde_dead', 'flag mother_taken', 'flag village_gone', 'flag voice_ferry', 'var voices +1', 'flag regent_jailed'],
    },
    'flag voice_town',
    'var voices +1',
    'quest q_main stage 3',
  ],
  choices: [
    {
      text: '茜比拉坐在你的桶上，把脚缩回去',
      if: '!flag.a3h_01_s2 && (flag.cib_saved || flag.doors_cib)',
      once: true,
      effects: ['flag a3h_01_s2'],
      result: ['（待写）'],
    },
    { text: '从桶缝里塞出一枚金冠', if: '!flag.a3h_01_s2', once: true, effects: ['gold -2', 'flag a3h_01_s2'], result: ['（待写）'] },
    {
      text: '学一条快死的鱼扑腾',
      if: '!flag.a3h_01_s2',
      once: true,
      check: { skill: 'performance', dc: 12 },
      ok: { text: '（待写）', effects: ['flag a3h_01_s2'] },
      fail: { text: '（待写）', effects: ['hp -3', 'flag a3h_01_s2'] },
    },
    { text: '问守门的丹：哪天我敲你的门，你开不开？', if: 'flag.a3h_01_s2', goto: 'a3h_02', effects: ['flag gate_friend'] },
    { text: '问厨子女儿菲：王宫厨房缺人，你敢不敢去？', if: 'flag.a3h_01_s2', goto: 'a3h_02', effects: ['flag gate_friend'] },
  ],
},

a3h_02: {
  id: 'a3h_02',
  title: '真心投降',
  art: 'ev_mages_estate_mad',
  text: ['（待写）'],
  first: ['flag camir_fooled', 'flag line_lie'],
  choices: [
    {
      text: '抓起那张放人的手令就跑',
      check: { skill: 'sleight', dc: 14 },
      ok: { text: '（待写）', effects: ['flag h_pass'], goto: 'a3h_03' },
      fail: { text: '（待写）', effects: ['hp -5', 'flag h_pass'], goto: 'a3h_03' },
    },
    {
      text: '抢国王的马冲出火光',
      check: { skill: 'animal', dc: 14 },
      ok: { text: '（待写）', goto: 'a3h_03' },
      fail: { text: '（待写）', effects: ['hp -8'], goto: 'a3h_03' },
    },
    { text: '站着不跑，告诉他：我真的不知道', goto: 'a3h_03' },
    { text: '告诉他：你那杯酒，我喝完了', if: 'flag.camir_poison', goto: 'a3h_03' },
  ],
},

// 待写战斗：link_officer×1，royal_fusilier×3
a3h_03: {
  id: 'a3h_03',
  title: '蒙着眼上车',
  art: 'ev_female_spy',
  text: ['（待写）'],
  first: ['codex charred_tower'],
  choices: [
    { text: '说实话：里奥内死了，卡拉斯伯爵害的', goto: 'a3h_04', effects: ['flag told_truth', 'flag regent_free'] },
    { text: '撒谎：他说下次一定赢你', goto: 'a3h_04', effects: ['flag told_lie', 'flag regent_free'] },
    { text: '把里奥内那枚王递给他，什么都不说', if: 'flag.lionel_friend', goto: 'a3h_04', effects: ['flag regent_free'] },
    { text: '把链子一节一节捏开', tag: '神', if: 'is.god', goto: 'a3h_04', effects: ['flag regent_free'] },
  ],
},

// 待写战斗：erelorna×1
a3h_04: {
  id: 'a3h_04',
  title: '你一憋气，先死的是她',
  text: ['（待写）'],
  choices: [
    { text: '割断水线：这口水归我', goto: 'a3h_05', effects: ['hp -10', 'flag h_mother'] },
    { text: '抓住母亲的手往外冲', goto: 'a3h_05', effects: ['hp -8', 'flag two_hands_1', 'flag h_mother'] },
    { text: '接住里卡德从通风口递来的刀', if: 'flag.ricard_mine', goto: 'a3h_05', effects: ['flag h_mother'] },
    { text: '走仆役的楼梯绕到背后，先吹灭她的灯', tag: '廷臣', if: 'origin == \'court\'', goto: 'a3h_05', effects: ['flag h_mother'] },
    { text: '摸到师父留在墙上的划痕，推开松动的石头', tag: '候补', if: 'origin == \'wand\'', goto: 'a3h_05', effects: ['flag h_mother'] },
    { text: '把水线团一团，放进埃蕾洛娜的小茶杯里', tag: '神', if: 'is.god', goto: 'a3h_05', effects: ['flag h_mother'] },
  ],
},

a3h_05: {
  id: 'a3h_05',
  title: '牵手夜',
  text: ['（待写）'],
  first: ['flag hand_night_2', 'flag truth_1615', 'flag rule_three', 'codex year_1615'],
  choices: [
    { text: '问母亲：你后悔吗', goto: 'a3h_06' },
    { text: '把爹和姐姐妮芙的名字刻在自家烟囱上', goto: 'a3h_06', effects: ['flag nine_names'] },
    { text: '冲她喊：你早说，那五十一个人都能活！', goto: 'a3h_06', effects: ['hp -5'] },
    { text: '告诉她：下一次，谁都不许松手', goto: 'a3h_06', effects: ['flag h_vow'] },
  ],
},

a3h_06: {
  id: 'a3h_06',
  title: '一船人',
  text: ['（待写）'],
  first: ['world waterline =7', 'learn line_share', 'flag truth_shared', 'codex share', 'codex hand_night_full'],
  choices: [
    {
      text: '朝特里安伸手：这次别抽回去',
      if: '!flag.a3h_06_s2 && !flag.tryan_dead',
      once: true,
      effects: ['flag tryan_hand', 'approval tryan +3', 'flag a3h_06_s2'],
      result: ['（待写）'],
    },
    { text: '朝最怕你的铁匠吼：你孩子的命也在这只手上！', if: '!flag.a3h_06_s2', once: true, effects: ['flag a3h_06_s2'], result: ['（待写）'] },
    { text: '松开母亲的手，自己喝，不连累他们', if: '!flag.a3h_06_s2', once: true, effects: ['hp -6', 'flag a3h_06_s2'], result: ['（待写）'] },
    { text: '对追兵喊：拉住旁边的人！', if: 'flag.a3h_06_s2', goto: 'a3h_07', effects: ['flag h_three'] },
    {
      text: '叫划桨的林墙兵撞过去',
      if: 'flag.a3h_06_s2',
      check: { skill: 'athletics', dc: 14 },
      ok: { text: '（待写）', goto: 'a3h_07' },
      fail: { text: '（待写）', effects: ['hp -4'], goto: 'a3h_07' },
    },
    { text: '把铁匠的黑手递给茜比拉', if: 'flag.a3h_06_s2 && (flag.cib_saved || flag.doors_cib)', goto: 'a3h_07', effects: ['flag cib_hand'] },
  ],
},

a3h_07: {
  id: 'a3h_07',
  title: '各家的账',
  art: 'ev_excalibur',
  text: ['（待写）'],
  choices: [
    { text: '挡到扎斯拉前面：要砍先砍我', if: '!flag.a3h_07_s2', once: true, effects: ['flag zath_back', 'companion +zathra', 'flag a3h_07_s2'], result: ['（待写）'] },
    {
      text: '指着蕾茵：你卖过几个人？自己说',
      if: '!flag.a3h_07_s2',
      once: true,
      effects: ['flag rayne_back', 'flag zath_back', 'companion +zathra', 'flag a3h_07_s2'],
      result: ['（待写）'],
    },
    { text: '让扎斯拉自己说', if: '!flag.a3h_07_s2', once: true, effects: ['flag zath_back', 'companion +zathra', 'flag a3h_07_s2'], result: ['（待写）'] },
    { text: '不认他：火药的事没完，你走', if: '!flag.a3h_07_s2 && flag.zath_betrayed', once: true, effects: ['flag a3h_07_s2'], result: ['（待写）'] },
    { text: '留下来，挨家收口信', if: 'flag.a3h_07_s2', goto: 'a3h_08', effects: ['var voices +2', 'flag voice_blade', 'flag voice_ungul', 'flag h_late'] },
    { text: '马上走，带多少人算多少人', if: 'flag.a3h_07_s2', goto: 'a3h_08' },
  ],
},

// 待写战斗：linked_grenadier×2，link_officer×1
a3h_08: {
  id: 'a3h_08',
  title: '数到十',
  text: ['（待写）'],
  first: [{ if: 'flag.edith_left', then: ['unflag edith_left', 'companion +edith'] }],
  choices: [
    { text: '替他喊：十！往号响得最多的那面冲', goto: 'a3h_09', effects: ['flag h_horns'] },
    { text: '替他喊：十！往没有号的那面硬闯', goto: 'a3h_09', effects: ['flag h_horns'] },
    { text: '走到军官刀下，再喊那个“十”', goto: 'a3h_09', effects: ['hp -8', 'flag h_horns'] },
    { text: '抢过一支军号，吹安卡迪亚的归队号', tag: '联络官', if: 'origin == \'musket\'', goto: 'a3h_09', effects: ['flag h_horns'] },
    {
      text: '替静着的那面山也吹一声',
      tag: '神',
      if: 'is.god',
      goto: 'gd_h_01',
      effects: [
        'unflag gd_from_a1',
        'unflag gd_from_a2',
        'unflag gd_from_n',
        'unflag gd_from_a3',
        'unflag gd_from_f',
        'flag gd_from_a3',
        'flag rt_h',
        'flag h_horns',
      ],
    },
  ],
},

// 待写战斗：seat_wizard×2
a3h_09: {
  id: 'a3h_09',
  title: '科尔万',
  art: 'ev_mages_estate_mad',
  text: ['（待写）'],
  first: ['codex corvan'],
  choices: [
    { text: '马上点着引线', if: '!flag.a3h_09_s2', once: true, effects: ['flag a3h_09_s2'], result: ['（待写）'] },
    {
      text: '点着引线，冲下去拖他',
      if: '!flag.a3h_09_s2',
      once: true,
      check: { skill: 'athletics', dc: 15 },
      ok: { text: '（待写）', effects: ['flag a3h_09_s2'] },
      fail: { text: '（待写）', effects: ['hp -10', 'flag a3h_09_s2'] },
    },
    { text: '跳下去跟摄政背靠背，把八席再引深一点', if: '!flag.a3h_09_s2', once: true, effects: ['flag a3h_09_s2'], result: ['（待写）'] },
    {
      text: '不点，照他说的带人走',
      if: '!flag.a3h_09_s2',
      goto: 'f_h_01',
      effects: ['flag h_crossed', 'flag regent_dead', 'flag five_dead', 'flag cib_dead', 'level 8', 'rest long'],
    },
    {
      text: '告诉他真话：拉住你弟弟的手，两个人都能活',
      if: 'flag.a3h_09_s2',
      goto: 'f_h_01',
      effects: ['flag regent_dead', 'flag five_dead', 'flag cib_dead', 'level 8', 'rest long'],
    },
    {
      text: '瞒住他，陪他喝最后一口',
      if: 'flag.a3h_09_s2',
      goto: 'f_h_01',
      effects: ['flag regent_dead', 'flag five_dead', 'flag cib_dead', 'level 8', 'rest long'],
    },
    {
      text: '认了：你外甥那句话是我编的',
      if: 'flag.a3h_09_s2 && flag.told_lie',
      goto: 'f_h_01',
      effects: ['flag regent_dead', 'flag five_dead', 'flag cib_dead', 'level 8', 'rest long'],
    },
  ],
},

f_h_01: {
  id: 'f_h_01',
  title: '牵手',
  chapter: '乡土 · 第八场',
  text: ['（待写）'],
  first: [
    'world waterline =8',
    'level 10',
    'flag truth_shared',
    'learn line_share',
    'quest q_home stage 3',
    { if: '!flag.aleck_convicted', then: ['flag aleck_dead'] },
  ],
  choices: [
    { text: '把手伸给对岸第一个兵', goto: 'f_h_02' },
    { text: '推扎斯拉一把：去拉你儿子！', goto: 'f_h_02' },
    { text: '把卡米尔从泥里拽起来，塞进队伍', goto: 'f_h_02', effects: ['flag h_stood'] },
    { text: '站上桥栏，对军官喊：拿枪还是牵手，自己选！', goto: 'f_h_02' },
    {
      text: '叫艾伦河自己挪个地方',
      tag: '神',
      if: 'is.god',
      goto: 'gd_h_01',
      effects: ['unflag gd_from_a1', 'unflag gd_from_a2', 'unflag gd_from_n', 'unflag gd_from_a3', 'unflag gd_from_f', 'flag gd_from_f', 'flag rt_h'],
    },
  ],
},

// 待写战斗：ludan×1，linked_grenadier×2
f_h_02: {
  id: 'f_h_02',
  title: '念信',
  text: ['（待写）'],
  choices: [
    { text: '掏出那沓口信，大声念', if: '!flag.f_h_02_s2', once: true, effects: ['flag f_h_02_s2'], result: ['（待写）'] },
    { text: '用刚归了你的本事下令：把枪放下', if: '!flag.f_h_02_s2', once: true, effects: ['flag f_h_02_s2'], result: ['（待写）'] },
    { text: '捡起第一支枪，扔进河里', if: '!flag.f_h_02_s2', once: true, effects: ['flag f_h_02_s2'], result: ['（待写）'] },
    { text: '对两岸说：都回家吧', if: 'flag.f_h_02_s2', goto: 'f_h_03', effects: ['flag h_home'] },
    {
      text: '先别回家，跟我去一趟王都',
      if: 'flag.f_h_02_s2',
      req: 'is.god || (var.voices >= 3 && flag.h_mother && flag.gate_friend)',
      reqText: '需要：带着三个以上乡的口信。母亲救出来了。王都有人肯替你开门。',
      goto: 'rw_h_01',
    },
    {
      text: '让河替他们挡住后面的国王',
      tag: '神',
      if: 'flag.f_h_02_s2 && is.god',
      goto: 'gd_h_01',
      effects: ['unflag gd_from_a1', 'unflag gd_from_a2', 'unflag gd_from_n', 'unflag gd_from_a3', 'unflag gd_from_f', 'flag gd_from_f', 'flag rt_h'],
    },
    { text: '一个人先走，谁都没告诉', if: 'flag.f_h_02_s2', goto: 'end_away', effects: ['flag walked_away', 'flag left_late'] },
  ],
},

f_h_03: {
  id: 'f_h_03',
  title: '能不能拉我一把',
  text: ['（待写）'],
  first: ['flag five_names', 'flag altan_cleared', 'quest q_debt done'],
  choices: [
    { text: '拉住国王的手，一人一半', goto: 'end_h', effects: ['flag camir_hand', 'item -camir_cape'] },
    { text: '念那十一个孩子的名字，叫他自己喝完', if: 'flag.names11', goto: 'end_h', effects: ['flag camir_heard11', 'item -camir_cape'] },
    { text: '朝帐篷檐下喊：埃蕾洛娜，你来拉！', goto: 'end_h', effects: ['flag ere_hand', 'item -camir_cape'] },
    { text: '转身就走', goto: 'end_h', effects: ['flag camir_left', 'item -camir_cape'] },
  ],
},

end_h: {
  id: 'end_h',
  title: '名字还在',
  chapter: '尾声 · 名字还在',
  art: 'load_21',
  enter: [
    'flag fin_h',
    'quest q_home done',
    'quest q_main done',
    { if: 'quest.q_tryan', then: [{ if: 'flag.tryan_dead', then: ['quest q_tryan fail'], else: ['quest q_tryan done'] }] },
    { if: 'quest.q_edith', then: ['quest q_edith done'] },
    { if: 'quest.q_tilda', then: ['quest q_tilda done'] },
    { if: 'quest.q_zathra', then: [{ if: 'flag.mog_dead', then: ['quest q_zathra fail'], else: ['quest q_zathra done'] }] },
  ],
  text: ['（待写）'],
  ending: 'end_h',
},

};
