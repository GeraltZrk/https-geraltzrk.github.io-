// s1687《八席》/ act3_r2.js：骨架。每一场照 SCENES_2.md 的同名条目写满正文，去向和标记照这里。
export const SCENES = {

a3l_01: {
  id: 'a3l_01',
  title: '正门',
  chapter: '法度 · 从正门走出去',
  text: ['（待写）'],
  first: [
    'world waterline =7',
    {
      if: 'flag.crossed',
      then: [
        'flag marilde_dead',
        'flag l_condemned',
        'flag ochi_dead',
        'flag verindir_hurt',
        'flag steward_named',
        'flag tryan_signed',
        'flag regent_jailed',
      ],
    },
    { if: 'flag.from_h', then: ['flag h_mother'] },
    { if: 'flag.from_h && flag.tryan_dead', then: ['unflag tryan_dead', 'flag tryan_saved'] },
    'flag line_hold',
    'companion -tryan',
    'companion -tilda',
    'quest q_main stage 3',
  ],
  choices: [
    { text: '不咽，盯着她腰上的钥匙', if: '!flag.a3l_01_s2', once: true, effects: ['flag a3l_01_s2'], result: ['（待写）'] },
    { text: '不咽，叫她先说：奥琪嬷嬷是谁淹死的', if: '!flag.a3l_01_s2', once: true, effects: ['hp -8', 'flag a3l_01_said', 'flag a3l_01_s2'], result: ['（待写）'] },
    {
      text: '趁她慌，夺下她的刀，押着她走',
      if: '!flag.a3l_01_s2',
      once: true,
      check: { skill: 'sleight', dc: 15 },
      ok: { text: '（待写）', effects: ['flag a3l_01_s2'] },
      fail: { text: '（待写）', effects: ['hp -5', 'flag a3l_01_s2'] },
    },
    { text: '走到塔门口，回头叫雨别下在这座塔上', tag: '神', if: '!flag.a3l_01_s2 && is.god', once: true, effects: ['flag a3l_01_s2'], result: ['（待写）'] },
    { text: '把钥匙放在摄政够得着的地方', if: 'flag.a3l_01_s2', goto: 'a3l_02', effects: ['flag regent_key'] },
    { text: '把倒地的狱卒一个个翻成侧躺，免得呛死', if: 'flag.a3l_01_s2', goto: 'a3l_02', effects: ['flag guards_turned'] },
  ],
},

a3l_02: {
  id: 'a3l_02',
  title: '八颗子弹',
  art: 'ev_corinite_war',
  text: ['（待写）'],
  first: ['flag retrial', 'companion +tilda', { if: 'flag.edith_left', then: ['unflag edith_left', 'companion +edith'] }, { if: 'flag.from_h && flag.zath_betrayed', then: ['flag zath_back', 'companion +zathra'] }],
  choices: [
    { text: '替埃米尔喊口令：举枪，瞄准，放！', if: '!flag.a3l_02_s2', once: true, effects: ['rep folk +2', 'flag a3l_02_s2'], result: ['（待写）'] },
    { text: '冲阳台喊：卡米尔，字是你签的，你下来开枪', if: '!flag.a3l_02_s2', once: true, effects: ['rep royal +1', 'flag a3l_02_s2'], result: ['（待写）'] },
    {
      text: '转身抱住蒂尔达，拿后背对着枪口',
      if: '!flag.a3l_02_s2',
      once: true,
      effects: [{ if: 'met.tilda', then: ['approval tilda +2'] }, 'flag a3l_02_s2'],
      result: ['（待写）'],
    },
    { text: '把子弹还给行刑队，一人一颗', if: 'flag.a3l_02_s2', goto: 'a3l_03', effects: ['flag a3l_02_eight'] },
    { text: '捡一颗塞进埃米尔手心：开庭带来，这是证物', if: 'flag.a3l_02_s2', goto: 'a3l_03' },
    { text: '对全城喊：三天后公审厅，每家来一个人', if: 'flag.a3l_02_s2', goto: 'a3l_03', effects: ['world consent +1'] },
  ],
},

a3l_03: {
  id: 'a3l_03',
  title: '四十一下',
  text: ['（待写）'],
  first: ['flag truth_1615', 'flag l_book', 'codex year_1615'],
  choices: [
    { text: '朝埃米尔伸出手：拉住我，一起等下一场雨', goto: 'a3l_04', effects: ['flag two_hands_3', 'rep folk +2'] },
    { text: '传三个狱卒上堂', if: 'flag.a3l_01_said', goto: 'a3l_04', effects: ['rep wizards -1'] },
    { text: '替蒂尔达求情：那年有人拿刀逼着她', goto: 'a3l_04', effects: [{ if: 'met.tilda', then: ['approval tilda -1'] }] },
    { text: '不求情，请蒂尔达把名册第一页念完', goto: 'a3l_04', effects: ['flag tilda_told', { if: 'met.tilda', then: ['approval tilda +2'] }, 'quest q_tilda done'] },
  ],
},

// 待写战斗：steward_guard×3
a3l_04: {
  id: 'a3l_04',
  title: '我只告诉他们该站在哪里',
  text: ['（待写）'],
  choices: [
    { text: '照总管说的往左半步，攥住他的手腕', goto: 'a3l_05', effects: ['hp -8', 'flag l_steward', 'flag ricard_safe'] },
    { text: '把传票贴在总管额头上：明天你坐被告席', goto: 'a3l_05', effects: ['flag l_steward', 'flag ricard_safe'] },
    { text: '喊里卡德：别管他，往我这里跳', goto: 'a3l_05', effects: ['flag l_steward', 'flag ricard_safe'] },
    {
      text: '跟总管换：放了孩子，我不追你',
      check: { skill: 'deception', dc: 15 },
      ok: { text: '（待写）', effects: ['flag l_steward', 'flag ricard_safe'], goto: 'a3l_05' },
      fail: { text: '（待写）', effects: ['hp -4', 'flag l_steward', 'flag ricard_safe'], goto: 'a3l_05' },
    },
  ],
},

a3l_05: {
  id: 'a3l_05',
  title: '被告不能死',
  text: ['（待写）'],
  choices: [
    {
      text: '跟摄政比憋气',
      check: { abil: 'con', save: true, dc: 16 },
      ok: { text: '（待写）', effects: ['flag court_saved'], goto: 'a3l_06' },
      fail: { text: '（待写）', effects: ['hp -8', 'flag court_saved'], goto: 'a3l_06' },
    },
    { text: '告诉他：里奥内是卡拉斯伯爵害死的', goto: 'a3l_06', effects: ['flag regent_told2', 'world ruin +1', 'flag court_saved'] },
    {
      text: '回头冲车里喊：两个两个铐上！一起咳！',
      check: { skill: 'intimidation', dc: 14 },
      ok: { text: '（待写）', effects: ['flag hands_ring', 'flag court_saved'], goto: 'a3l_06' },
      fail: { text: '（待写）', effects: ['flag hands_ring', 'flag court_saved'], goto: 'a3l_06' },
    },
    {
      text: '叫桥下的河立起来，在他面前排成一堵墙',
      tag: '神',
      if: 'is.god',
      goto: 'gd_l_01',
      effects: [
        'unflag gd_from_a1',
        'unflag gd_from_a2',
        'unflag gd_from_n',
        'unflag gd_from_a3',
        'unflag gd_from_f',
        'flag gd_from_a3',
        'flag rt_l',
        'flag court_saved',
      ],
    },
  ],
},

a3l_06: {
  id: 'a3l_06',
  title: '八张床',
  text: ['（待写）'],
  choices: [
    { text: '先把七个人的皮带全割开', goto: 'a3l_07', effects: ['flag l_seven'] },
    {
      text: '叫伊迪丝打她的手',
      if: 'party.edith',
      check: { skill: 'perception', dc: 16, party: true },
      ok: { text: '（待写）', effects: ['flag a3l_06_dark'], goto: 'a3l_07' },
      fail: { text: '（待写）', effects: [{ if: 'met.tryan', then: ['approval tryan -1'] }], goto: 'a3l_07' },
    },
    { text: '空着手坐到埃蕾洛娜对面：你躺的是哪一张', goto: 'a3l_07', effects: ['flag a3l_06_sat'] },
    { text: '撕下维林迪尔床头的名牌：他也得收传票', goto: 'a3l_07', effects: ['flag a3l_06_verbed', { if: 'party.edith', then: ['approval edith +2'] }, 'rep folk +1'] },
  ],
},

a3l_07: {
  id: 'a3l_07',
  title: '别救我',
  text: ['（待写）'],
  choices: [
    {
      text: '躺到特里安旁边，攥住他的手不放',
      goto: 'a3l_08',
      effects: ['flag l_two', 'flag tryan_safe', 'companion +tryan', 'flag truth_shared', 'learn line_share', 'codex share'],
    },
    {
      text: '硬把他拖下床',
      check: { skill: 'athletics', dc: 15 },
      ok: { text: '（待写）', effects: ['flag a3l_07_lost', 'flag tryan_safe', 'companion +tryan'], goto: 'a3l_08' },
      fail: { text: '（待写）', effects: ['hp -8', 'flag a3l_07_lost', 'flag tryan_safe', 'companion +tryan'], goto: 'a3l_08' },
    },
    {
      text: '冲过去夺埃蕾洛娜手里的水线',
      check: { skill: 'sleight', dc: 17, adv: 'flag.a3l_06_dark || flag.a3l_06_sat' },
      ok: { text: '（待写）', effects: ['rep wizards -2', 'flag tryan_safe', 'companion +tryan'], goto: 'a3l_08' },
      fail: {
        text: '（待写）',
        effects: ['hp -6', 'flag l_two', 'flag tryan_safe', 'companion +tryan', 'flag truth_shared', 'learn line_share', 'codex share'],
        goto: 'a3l_08',
      },
    },
    { text: '听他的，转身走', goto: 'a3l_08', effects: ['flag tryan_dead', { if: 'party.edith', then: ['approval edith -2'] }] },
    {
      text: '躺下去，叫两个人的床浮在水面上',
      tag: '神',
      if: 'is.god',
      goto: 'a3l_08',
      effects: ['flag l_two', 'flag tryan_safe', 'companion +tryan', 'flag truth_shared', 'learn line_share', 'codex share'],
    },
  ],
},

// 待写战斗：erelorna×1
a3l_08: {
  id: 'a3l_08',
  title: '那一行本来是我',
  art: 'ev_mage_moon_alter',
  text: ['（待写）'],
  first: ['flag ere_beaten'],
  choices: [
    { text: '告诉埃蕾洛娜：换了我，我也会划', once: true, effects: ['flag ere_forgiven'], result: ['（待写）'] },
    { text: '她问那个狱卒说的是不是真的，你说真的', if: 'flag.l_like_ere', once: true, result: ['（待写）'] },
    { text: '给她铐上，送上庭', goto: 'a3l_09', effects: ['rep folk +2'] },
    { text: '倒一杯水，看着她喝完，放她走', goto: 'a3l_09', effects: ['flag ere_gone', 'rep folk -2'] },
    { text: '叫她上庭，说出绑过的每一个人', goto: 'a3l_09', effects: ['flag ere_witness', 'rep wizards -2'] },
  ],
},

// 待写战斗：regent×1，seat_wizard×1
a3l_09: {
  id: 'a3l_09',
  title: '被告请坐',
  art: 'ev_mages_estate_mad',
  text: ['（待写）'],
  first: ['item +verindir_draft'],
  choices: [
    {
      text: '抱住维林迪尔，把约章第一条念给他听',
      goto: 'f_l_01',
      effects: [
        { if: 'party.tryan', then: ['approval tryan +1'] },
        { if: 'party.edith', then: ['approval edith +1'] },
        'flag regent_dead',
        'flag five_dead',
        'flag cib_dead',
        'level 8',
        'rest long',
      ],
    },
    { text: '把供词推到摄政面前，叫他签名', goto: 'f_l_01', effects: ['flag regent_dead', 'flag five_dead', 'flag cib_dead', 'level 8', 'rest long'] },
    {
      text: '替茜比拉撑伞',
      if: 'flag.cib_saved || flag.doors_cib',
      goto: 'f_l_01',
      effects: ['item +parasol', 'flag regent_dead', 'flag five_dead', 'flag cib_dead', 'level 8', 'rest long'],
    },
    {
      text: '敲下槌子，把七个人的罪名一条条念完',
      goto: 'f_l_01',
      effects: ['rep folk +2', 'world consent +1', 'flag regent_dead', 'flag five_dead', 'flag cib_dead', 'level 8', 'rest long'],
    },
    {
      text: '把他淹死的弟弟里奥领进大厅',
      tag: '神',
      if: 'is.god',
      goto: 'f_l_01',
      effects: ['flag god_corvan', 'flag regent_dead', 'flag five_dead', 'flag cib_dead', 'level 8', 'rest long'],
    },
  ],
},

f_l_01: {
  id: 'f_l_01',
  title: '关门的人',
  chapter: '法度 · 第八场',
  art: 'load_8',
  text: ['（待写）'],
  first: ['level 10', 'quest q_law stage 3'],
  choices: [
    { text: '把笔蘸好墨递给他：我淹。你先签', if: '!flag.f_l_01_s2', once: true, effects: ['flag f_l_01_yes', 'rep royal +1', 'flag f_l_01_s2'], result: ['（待写）'] },
    { text: '把约章推回去：不换。你自己淹一次', if: '!flag.f_l_01_s2', once: true, effects: ['flag f_l_01_s2'], result: ['（待写）'] },
    { text: '戳穿他：第八场一过，你的本事全归我', if: '!flag.f_l_01_s2 && flag.rule_three', once: true, effects: ['rep royal -1', 'flag f_l_01_s2'], result: ['（待写）'] },
    {
      text: '拉起身边人的手，当着国王接第一口雨',
      if: 'flag.f_l_01_s2 && !flag.l_two',
      goto: 'f_l_02',
      effects: ['flag l_two', 'flag truth_shared', 'learn line_share'],
    },
    { text: '把手伸给国王：你也来试', if: 'flag.f_l_01_s2 && flag.l_two', goto: 'f_l_02', effects: ['rep royal +1'] },
    { text: '把名册翻到他那一页，按在他手上', if: 'flag.f_l_01_s2', goto: 'f_l_02', effects: ['rep royal +1', 'world consent +1'] },
    { text: '念出十一个孩子的名字，从帕佩念到莱拉', if: 'flag.f_l_01_s2 && flag.names11', goto: 'f_l_02', effects: ['flag camir_heard11'] },
    {
      text: '告诉他：别怕，这场雨归我管',
      tag: '神',
      if: 'flag.f_l_01_s2 && is.god',
      goto: 'gd_l_01',
      effects: ['unflag gd_from_a1', 'unflag gd_from_a2', 'unflag gd_from_n', 'unflag gd_from_a3', 'unflag gd_from_f', 'flag gd_from_f', 'flag rt_l'],
    },
  ],
},

f_l_02: {
  id: 'f_l_02',
  title: '屏住一口气',
  text: ['（待写）'],
  first: ['world waterline =8', 'flag truth_shared', 'learn line_share', 'codex share', 'codex hand_night_full', 'codex charter'],
  choices: [
    { text: '朝国王伸手：下来，站到人堆里来', goto: 'f_l_03', effects: ['flag charter_signed', 'rep royal +2'] },
    { text: '叫他先签，第一行写上十一个孩子的名字', goto: 'f_l_03', effects: ['flag charter_signed', 'flag camir_heard11', 'rep folk +2'] },
    {
      text: '折断那支笔：我要你上被告席',
      req: 'is.god || (flag.l_book && flag.l_steward && flag.l_two)',
      reqText: '需要：名册在你手里。总管活着被你押上庭。你当众试过，拉着手谁都不死。',
      goto: 'rw_l_01',
    },
    { text: '把披风扔回给他，放下笔，走', goto: 'end_away', effects: ['flag walked_away', 'flag left_late'] },
    {
      text: '站起来，对天上说：下',
      tag: '神',
      if: 'is.god',
      goto: 'gd_l_01',
      effects: ['unflag gd_from_a1', 'unflag gd_from_a2', 'unflag gd_from_n', 'unflag gd_from_a3', 'unflag gd_from_f', 'flag gd_from_f', 'flag rt_l'],
    },
  ],
},

f_l_03: {
  id: 'f_l_03',
  title: '没人敢坐',
  art: 'ev_mages_estate',
  text: ['（待写）'],
  choices: [
    { text: '拉着小姑娘走进院子：想坐的，出来伸手', if: '!flag.f_l_03_s2', once: true, effects: ['rep folk +1', 'flag f_l_03_s2'], result: ['（待写）'] },
    {
      text: '把金冠全堆在第一把椅子上，都送济院',
      if: '!flag.f_l_03_s2',
      once: true,
      effects: ['rep wizards -2', 'world consent +1', 'flag f_l_03_s2'],
      result: ['（待写）'],
    },
    {
      text: '把小姑娘抱上第一把椅子：你说，怎么罚他？',
      if: '!flag.f_l_03_s2',
      once: true,
      effects: ['rep nobles +1', 'world consent +1', 'flag f_l_03_s2'],
      result: ['（待写）'],
    },
    {
      text: '把师父的戒指放在第一把椅子上',
      if: 'flag.f_l_03_s2 && !flag.f_l_03_s3 && origin == \'wand\'',
      once: true,
      effects: ['quest q_debt done', 'flag f_l_03_s3'],
      result: ['（待写）'],
    },
    {
      text: '把师父的戒指戴回自己手上',
      if: 'flag.f_l_03_s2 && !flag.f_l_03_s3 && origin == \'wand\'',
      once: true,
      effects: ['quest q_debt done', 'flag f_l_03_s3'],
      result: ['（待写）'],
    },
    {
      text: '把托曼的十二枚金冠寄给他娘',
      if: 'flag.f_l_03_s2 && !flag.f_l_03_s3 && origin == \'musket\'',
      once: true,
      effects: ['quest q_debt done', 'flag f_l_03_s3'],
      result: ['（待写）'],
    },
    {
      text: '把十二枚金冠嵌进被告席的木头里',
      if: 'flag.f_l_03_s2 && !flag.f_l_03_s3 && origin == \'musket\'',
      once: true,
      effects: ['quest q_debt done', 'flag f_l_03_s3'],
      result: ['（待写）'],
    },
    {
      text: '舅舅站起来认了，你认他',
      if: 'flag.f_l_03_s2 && !flag.f_l_03_s3 && origin == \'court\'',
      once: true,
      effects: ['quest q_debt done', 'flag f_l_03_s3'],
      result: ['（待写）'],
    },
    {
      text: '叫舅舅从此站着听完每一场庭审',
      if: 'flag.f_l_03_s2 && !flag.f_l_03_s3 && origin == \'court\'',
      once: true,
      effects: ['quest q_debt done', 'flag f_l_03_s3'],
      result: ['（待写）'],
    },
    { text: '自己坐上第一把椅子：下雨天我带头咳', if: 'flag.f_l_03_s3', goto: 'end_l', effects: ['flag l_chair_self'] },
    { text: '椅子空着，椅背上刻梅塔的名字', if: 'flag.f_l_03_s3', goto: 'end_l', effects: ['flag l_chair_meta'] },
    {
      text: '把那颗子弹嵌进椅背：谁再叫人替他淹，归他',
      if: 'flag.f_l_03_s3',
      goto: 'end_l',
      effects: ['flag l_chair_bullet', { if: 'party.edith', then: ['approval edith +3'] }],
    },
  ],
},

end_l: {
  id: 'end_l',
  title: '没人敢坐',
  chapter: '尾声 · 没人敢坐',
  art: 'ev_mages_estate',
  enter: [
    'flag fin_l',
    'quest q_law done',
    'quest q_main done',
    { if: 'quest.q_tryan', then: [{ if: 'flag.tryan_dead', then: ['quest q_tryan fail'], else: ['quest q_tryan done'] }] },
    { if: 'quest.q_edith', then: ['quest q_edith done'] },
    { if: 'quest.q_tilda', then: ['quest q_tilda done'] },
    { if: 'quest.q_zathra', then: [{ if: 'flag.mog_dead', then: ['quest q_zathra fail'], else: ['quest q_zathra done'] }] },
  ],
  text: ['（待写）'],
  ending: 'end_l',
},

};
