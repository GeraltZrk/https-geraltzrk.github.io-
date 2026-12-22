// s1687《八席》/ act1_b.js：骨架。每一场照 SCENES_0.md 的同名条目写满正文，去向和标记照这里。
export const SCENES = {

// 待写战斗：wyvern_outrider×1，wyv_patrolman×2，village_militia×1
a1_12: {
  id: 'a1_12',
  title: '渡口的船娘',
  chapter: '第一幕 · 上白墙',
  text: ['（待写）'],
  first: ['codex reed_ferry', 'codex hand_night', 'flag met_mother', 'flag hand_night_1'],
  choices: [
    { text: '全渡口的船，替王军把人都运过去', goto: 'a1_13', effects: ['flag ferry_royal', 'rep royal +1'] },
    { text: '攥住她的手不放：你怎么知道要数场？', goto: 'a1_13', effects: ['flag hand_night_ask'] },
    { text: '今晚就带全村进芦苇荡，一个都别留', goto: 'a1_13', effects: ['flag village_warned', 'rep folk +1'] },
    {
      text: '把名册那一页拍在船板上：娘，你也在上面',
      if: 'flag.book_home',
      goto: 'a1_13',
      effects: ['flag village_warned', { if: 'met.zathra', then: ['approval zathra +1'] }],
    },
  ],
},

a1_13: {
  id: 'a1_13',
  title: '葡萄',
  text: ['（待写）'],
  first: ['flag line_volley', 'codex camiran_doctrine'],
  choices: [
    { text: '叫他吃下葡萄，摘了帽子，滚出军官名单', goto: 'a1_14', effects: ['flag aleck_shamed', 'rep nobles -1'] },
    { text: '捆上，锁进囚车，打完仗开庭', goto: 'a1_14', effects: ['flag aleck_chained', 'world consent +1'] },
    { text: '问大车上的人：你们说怎么办？', goto: 'a1_14', effects: ['flag aleck_barefoot', 'rep folk +2'] },
    { text: '不喊，让他们打', tag: '神', if: 'is.god', goto: 'a1_14', effects: ['flag god_grape'] },
  ],
},

a1_14: {
  id: 'a1_14',
  title: '敌营里的棋',
  text: ['（待写）'],
  first: ['flag met_lionel', 'codex rione'],
  choices: [
    { text: '刀架在男孩脖子上，倒着走出去', goto: 'a1_15', effects: ['flag lionel_hostage', 'world ruin +1'] },
    { text: '收了刀，告诉他：你们的粮被卡拉斯伯爵换成了沙子', goto: 'a1_15', effects: ['flag lionel_warned'] },
    {
      text: '把棋下完',
      check: { skill: 'history', alt: ['insight'], dc: 12 },
      ok: { text: '（待写）', effects: ['flag lionel_friend'], goto: 'a1_15' },
      fail: { text: '（待写）', effects: ['flag lionel_friend'], goto: 'a1_15' },
    },
    {
      text: '吹灭蜡烛，从帐篷后面割个口子跑',
      check: { skill: 'stealth', dc: 13 },
      ok: { text: '（待写）', effects: ['flag lionel_friend'], goto: 'a1_15' },
      fail: { text: '（待写）', effects: ['hp -3', 'flag lionel_friend'], goto: 'a1_15' },
    },
  ],
},

a1_15: {
  id: 'a1_15',
  title: '卡拉斯伯爵的信',
  text: ['（待写）'],
  choices: [
    { text: '签。先打赢明天再说', goto: 'a1_16', effects: ['flag calas_signed'] },
    {
      text: '抢过信，把他推下水轮',
      check: { skill: 'athletics', dc: 13 },
      ok: { text: '（待写）', effects: ['flag calas_letter'], goto: 'a1_16' },
      fail: { text: '（待写）', effects: ['hp -5', 'flag calas_letter'], goto: 'a1_16' },
    },
    { text: '扯下那件外套，连信一起送进摄政大营', goto: 'a1_16', effects: ['flag regent_told'] },
    {
      text: '提笔就签，签的是阿莱克的名字',
      check: { skill: 'sleight', dc: 14 },
      ok: { text: '（待写）', effects: ['flag calas_letter'], goto: 'a1_16' },
      fail: { text: '（待写）', effects: ['hp -3', 'flag calas_letter'], goto: 'a1_16' },
    },
  ],
},

a1_16: {
  id: 'a1_16',
  title: '天亮前，只来得及两件事',
  text: ['（待写）'],
  first: ['rest long', 'var night =2'],
  choices: [
    { text: '去伊迪丝背包里拿绷带', if: 'var.night > 0', once: true, effects: ['var night -1', 'flag bullet_seen'], result: ['（待写）'] },
    {
      text: '替扎斯拉把儿子莫格从连心卫里弄出来',
      if: 'var.night > 0',
      once: true,
      check: { skill: 'deception', dc: 13 },
      ok: { text: '（待写）', effects: ['var night -1', 'flag mog_out'] },
      fail: { text: '（待写）', effects: ['var night -1'] },
    },
    { text: '听特里安把门关上说一件事', if: 'var.night > 0', once: true, effects: ['var night -1', 'flag tryan_told', 'approval tryan +1'], result: ['（待写）'] },
    { text: '给来借火的埃蕾洛娜倒一杯茶', if: 'var.night > 0', once: true, effects: ['var night -1', 'flag ere_tea'], result: ['（待写）'] },
    { text: '跟巡完墙的国王玩掷石', if: 'var.night > 0', once: true, effects: ['var night -1', 'flag camir_game', 'rep royal +1'], result: ['（待写）'] },
    { text: '摇醒睡在门口的鼓手托比', if: 'var.night > 0', once: true, effects: ['var night -1', 'flag toby_smoke'], result: ['（待写）'] },
    { text: '都往后放，睡', if: 'var.night > 0', goto: 'a1_17', effects: ['heal 1d8'] },
    { text: '天亮了，上墙', if: 'var.night <= 0', goto: 'a1_17' },
  ],
},

// 待写战斗：tristan×1，wyv_dragoon×2
a1_17: {
  id: 'a1_17',
  title: '白墙',
  art: 'ev_dragon_fly',
  text: ['（待写）'],
  first: ['codex white_walls', 'codex verindir'],
  choices: [
    { text: '张开披风，站着不动：来！', goto: 'a1_18', effects: ['hp -2', 'flag wall_gate'] },
    { text: '往空地跑，别让飞龙砸在伤兵棚上', goto: 'a1_18', effects: ['flag wall_wounded'] },
    { text: '跑到扎斯拉那边，把披风挂到大车上', goto: 'a1_18', effects: ['flag wall_ungul'] },
  ],
},

a1_18: {
  id: 'a1_18',
  title: '十二磅的石子',
  art: 'ev_mage_moon_alter',
  text: ['（待写）'],
  choices: [
    { text: '挡左边', if: '!flag.a1_18_s2', once: true, effects: ['hp -8', 'flag a1_18_s2'], result: ['（待写）'] },
    { text: '挡右边', if: '!flag.a1_18_s2', once: true, effects: ['hp -6', 'flag ball_back', 'flag a1_18_s2'], result: ['（待写）'] },
    {
      text: '等他抬手再动',
      if: '!flag.a1_18_s2',
      once: true,
      check: { skill: 'acrobatics', dc: 14 },
      ok: { text: '（待写）', effects: ['hp -6', 'flag a1_18_s2'] },
      fail: { text: '（待写）', effects: ['hp -8', 'flag a1_18_s2'] },
    },
    { text: '伸手接住，掂一掂，放回他手里', tag: '神', if: '!flag.a1_18_s2 && is.god', once: true, effects: ['flag god_ball', 'flag a1_18_s2'], result: ['（待写）'] },
    { text: '抱住他的脚，死也不松', if: 'flag.a1_18_s2', goto: 'a1_19', effects: ['rep royal +1'] },
    { text: '冲他喊：仗自己打！别拿兵垫背！', if: 'flag.a1_18_s2', goto: 'a1_19', effects: ['world consent +1'] },
    { text: '冲各乡的兵喊：让开！别替国王挡！', if: 'flag.a1_18_s2', goto: 'a1_19', effects: ['rep realms +1', { if: 'met.zathra', then: ['approval zathra +1'] }] },
  ],
},

// 待写战斗：panicked_guard×2，wyv_dragoon×1
a1_19: {
  id: 'a1_19',
  title: '国王当着全军淹了',
  art: 'ev_corinite_war',
  text: ['（待写）'],
  choices: [
    { text: '把鼓手托比从人堆里拽出来', goto: 'a1_20', effects: ['flag toby_pulled'] },
    { text: '把席主维林迪尔从马肚子下面拽出来', goto: 'a1_20', effects: ['flag verindir_pulled'] },
    { text: '踹断木桩，把那船难民推下河', goto: 'a1_20', effects: ['flag refugees_pushed'] },
  ],
},

a1_20: {
  id: 'a1_20',
  title: '只够喊一个名字',
  text: ['（待写）'],
  choices: [
    { text: '喊：卡米尔！', goto: 'a1_21', effects: ['flag heard_camir', 'heal 1d8'] },
    { text: '喊：维林迪尔！', goto: 'a1_21', effects: ['flag heard_verindir', 'world consent +1'] },
    { text: '喊：扎斯拉！', goto: 'a1_21', effects: ['flag heard_zathra', { if: 'met.zathra', then: ['approval zathra +1'] }] },
  ],
},

a1_21: {
  id: 'a1_21',
  title: '刀架在脖子上',
  text: ['（待写）'],
  first: ['world waterline =4'],
  choices: [
    {
      text: '喝下去，喊：跟我来！',
      if: 'faction == \'crown\' || faction == \'\'',
      goto: 'a2k_01',
      effects: ['level 4', 'flag rt_k', 'learn line_call', 'quest q_main stage 2', 'quest q_crown start'],
    },
    {
      text: '喝下去，喊：跟我来！（扎斯拉会记恨你）',
      if: 'faction != \'crown\' && faction != \'\'',
      goto: 'a2k_01',
      effects: [
        'level 4',
        'flag rt_k',
        'learn line_call',
        'quest q_main stage 2',
        'flag rt_paid',
        'approval zathra -2',
        'rep realms -2',
        'quest q_crown start',
      ],
    },
    {
      text: '扯开领子，喊：低头看！',
      if: 'faction == \'law\'',
      goto: 'a2l_01',
      effects: ['level 4', 'flag rt_l', 'learn line_call', 'quest q_main stage 2', 'quest q_law start'],
    },
    {
      text: '扯开领子，喊：低头看！（脖子先挨一刀）',
      if: 'faction != \'law\'',
      goto: 'a2l_01',
      effects: ['level 4', 'flag rt_l', 'learn line_call', 'quest q_main stage 2', 'flag rt_paid', 'hp -6', 'rep royal -2', 'quest q_law start'],
    },
    {
      text: '一刀割断水线，喊：牵手，跟我下山！',
      if: 'faction == \'home\'',
      goto: 'a2h_01',
      effects: ['level 4', 'flag rt_h', 'learn line_call', 'quest q_main stage 2', 'quest q_home start'],
    },
    {
      text: '一刀割断水线，喊：牵手，跟我下山！（特里安会恨你丢下他）',
      if: 'faction != \'home\'',
      goto: 'a2h_01',
      effects: ['level 4', 'flag rt_h', 'learn line_call', 'quest q_main stage 2', 'flag rt_paid', 'approval tryan -2', 'rep royal -2', 'quest q_home start'],
    },
    { text: '推开她，跑', goto: 'end_away', effects: ['level 4', 'flag walked_away'] },
    {
      text: '把国王喉咙里的水和天上的雨一起叫停',
      tag: '神',
      if: 'is.god',
      goto: 'gd_k_01',
      effects: [
        'unflag gd_from_a1',
        'unflag gd_from_a2',
        'unflag gd_from_n',
        'unflag gd_from_a3',
        'unflag gd_from_f',
        'flag gd_from_a1',
        'level 4',
        'flag rt_k',
        'learn line_call',
        'quest q_main stage 2',
        'quest q_crown start',
      ],
    },
    {
      text: '叫雨只淋欠了命的人',
      tag: '神',
      if: 'is.god',
      goto: 'gd_l_01',
      effects: [
        'unflag gd_from_a1',
        'unflag gd_from_a2',
        'unflag gd_from_n',
        'unflag gd_from_a3',
        'unflag gd_from_f',
        'flag gd_from_a1',
        'level 4',
        'flag rt_l',
        'learn line_call',
        'quest q_main stage 2',
        'quest q_law start',
      ],
    },
    {
      text: '走到艾伦河边，把整条河提起来',
      tag: '神',
      if: 'is.god',
      goto: 'gd_h_01',
      effects: [
        'unflag gd_from_a1',
        'unflag gd_from_a2',
        'unflag gd_from_n',
        'unflag gd_from_a3',
        'unflag gd_from_f',
        'flag gd_from_a1',
        'level 4',
        'flag rt_h',
        'learn line_call',
        'quest q_main stage 2',
        'quest q_home start',
      ],
    },
  ],
},

end_away: {
  id: 'end_away',
  title: '出走',
  chapter: '尾声 · 出走',
  art: 'load_9',
  enter: ['flag fin_away'],
  text: ['（待写）'],
  ending: 'end_away',
},

};
