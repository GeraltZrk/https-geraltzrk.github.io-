// s1687《八席》/ act1_a.js：骨架。每一场照 SCENES_0.md 的同名条目写满正文，去向和标记照这里。
export const SCENES = {

a1_01: {
  id: 'a1_01',
  title: '坐过来',
  chapter: '第一幕 · 坐过来',
  art: 'ev_diverse_court',
  text: ['（待写）'],
  first: [
    'quest q_main start',
    'flag line_known',
    'flag met_steward',
    'flag met_cibilla',
    'learn line_choke',
    'codex castonath',
    'codex eight_seats',
    'codex chamberlain',
    'codex crimson_deluge',
  ],
  choices: [
    { text: '椅子没了？那就坐王座', goto: 'a1_02', effects: ['flag a1_sat', 'rep nobles -2'] },
    { text: '站着问满殿：昨天咳嗽的四十个卫兵，今天来了几个？', goto: 'a1_02', effects: ['flag a1_asked', 'world consent +1', 'rep royal -1'] },
    { text: '解下披风扔在地上，转身往大门走', goto: 'a1_02', effects: ['flag a1_walked', 'rep folk +1'] },
    { text: '不憋气，让他的心停一下，再还给他', tag: '神', if: 'is.god', goto: 'a1_02', effects: ['flag god_heart'] },
  ],
},

// 待写战斗：noble_retainer×2，wyv_patrolman×2
a1_02: {
  id: 'a1_02',
  title: '三拨人',
  text: ['（待写）'],
  first: ['codex edith', { if: 'origin != \'musket\'', then: ['companion +edith'] }, 'quest q_edith start'],
  choices: [
    { text: '踩住罗克的枪：跟我干，双份饷', if: '!flag.a1_02_s2', once: true, effects: ['gold -10', 'flag rok_spared', 'flag a1_02_s2'], result: ['（待写）'] },
    { text: '捆起罗克，天亮开审，谁派来的写清楚', if: '!flag.a1_02_s2', once: true, effects: ['flag rok_jailed', 'flag a1_02_s2'], result: ['（待写）'] },
    { text: '告诉罗克后门在哪里：回家去', if: '!flag.a1_02_s2', once: true, effects: ['flag rok_spared', 'rep realms +1', 'flag a1_02_s2'], result: ['（待写）'] },
    { text: '趁罗克还没装完子弹，一刀', if: '!flag.a1_02_s2', once: true, effects: ['flag rok_dead', 'world consent -1', 'flag a1_02_s2'], result: ['（待写）'] },
    { text: '把刀柄递还给菲：留下，哪天我真该死，你再扎', if: 'flag.a1_02_s2', goto: 'a1_03', effects: ['flag fay_kept'] },
    {
      text: '说实话：我在下面吸了一口气，你爹是替我死的',
      if: 'flag.a1_02_s2',
      goto: 'a1_03',
      effects: ['flag fay_kept', { if: 'party.edith', then: ['approval edith +1'] }],
    },
    { text: '给菲二十枚金冠，让她去鱼市找活路', if: 'flag.a1_02_s2 && !flag.god_cook', goto: 'a1_03', effects: ['gold -20', 'flag fay_sent'] },
    { text: '喊人，把菲交给总管', if: 'flag.a1_02_s2 && !flag.god_cook', goto: 'a1_03', effects: ['rep royal +1', 'rep folk -1', 'flag fay_jailed'] },
  ],
},

a1_03: {
  id: 'a1_03',
  title: '下雨天你得躺回去',
  art: 'ev_looming_death',
  text: ['（待写）'],
  first: ['world waterline =2', 'flag rule_two', 'codex water_line'],
  choices: [
    { text: '接着憋，憋到她跪下为止', goto: 'a1_04', effects: ['flag ere_knelt'] },
    { text: '松口气，让她带路：我下去看一眼，看完就上来', goto: 'a1_04', effects: ['flag bed_seen'] },
    { text: '马上喘气，去救那个卫兵', goto: 'a1_04', effects: ['flag guard_saved', 'rep folk +1'] },
    {
      text: '憋着气冲上楼，当面憋给国王看',
      check: { abil: 'con', dc: 12 },
      ok: { text: '（待写）', effects: ['flag ere_knelt'], goto: 'a1_04' },
      fail: { text: '（待写）', effects: ['hp -3', 'flag ere_knelt'], goto: 'a1_04' },
    },
  ],
},

a1_04: {
  id: 'a1_04',
  title: '飞龙心来的小使者',
  art: 'ev_mage_moon_alter',
  text: ['（待写）'],
  first: ['flag met_regent', 'world ruin +1', 'codex throwstone_game', 'codex regent', 'codex wyvernheart'],
  choices: [
    {
      text: '抓起餐刀朝他后背扔过去：接着！',
      check: { abil: 'dex', dc: 14 },
      ok: { text: '（待写）', effects: ['hp -4'], goto: 'a1_05' },
      fail: { text: '（待写）', effects: ['hp -4'], goto: 'a1_05' },
    },
    { text: '冲国王喊：他冒充使节，照使节法扣人！', goto: 'a1_05', effects: ['hp -4', 'flag named_regent', 'world wand -1'] },
    { text: '追到门口：艾伦河边的苇渡，你打不打？', goto: 'a1_05', effects: ['hp -4', 'flag asked_ferry'] },
    { text: '把银杯接住，捏扁，放回他碟子里', tag: '神', if: 'is.god', goto: 'a1_05', effects: ['flag god_cup'] },
  ],
},

a1_05: {
  id: 'a1_05',
  title: '他挑中了你母亲',
  text: ['（待写）'],
  first: [
    'rest short',
    'codex tilda',
    'codex old_republic',
    { if: 'origin != \'court\'', then: ['companion +tilda'] },
    { if: 'origin != \'wand\'', then: ['item +preceptor_ring'] },
    'quest q_tilda start',
  ],
  choices: [
    {
      text: '从背后掐住阿莱克的脖子',
      if: '!flag.a1_05_s2',
      once: true,
      check: { skill: 'athletics', dc: 12 },
      ok: { text: '（待写）', effects: ['flag a1_05_s2'] },
      fail: { text: '（待写）', effects: ['hp -2', 'flag a1_05_s2'] },
    },
    { text: '走到灯下面：她是我娘。你敢再念一遍她的名字？', if: '!flag.a1_05_s2', once: true, effects: ['flag aleck_said', 'flag a1_05_s2'], result: ['（待写）'] },
    { text: '抱走将军们的三大本底细', if: 'flag.a1_05_s2', goto: 'a1_06', effects: ['hp -2', 'flag book_generals'] },
    { text: '抢下划掉名字的那一页', if: 'flag.a1_05_s2', goto: 'a1_06', effects: ['hp -3', 'flag book_page'] },
    { text: '撕下苇渡村那一页，塞进靴子里', if: 'flag.a1_05_s2', goto: 'a1_06', effects: ['hp -2', 'flag book_home'] },
    { text: '纸都不要了，扛起蒂尔达就跑', if: 'flag.a1_05_s2', goto: 'a1_06', effects: [{ if: 'met.tilda', then: ['approval tilda +2'] }] },
  ],
},

a1_06: {
  id: 'a1_06',
  title: '自己的葬礼',
  text: ['（待写）'],
  first: ['flag knows_margo', 'flag coffin_guard', 'codex corinite', 'codex ravelian'],
  choices: [
    { text: '钻进棺材躺着，等总管念悼词，坐起来', goto: 'a1_07', effects: ['flag funeral_scare', 'rep nobles -1'] },
    { text: '一把掀开棺盖，念出衣领里缝的名字：科里', goto: 'a1_07', effects: ['flag funeral_name', 'rep folk +1', 'rep wizards -1'] },
    { text: '跟玛歌一起扛起棺材，送他回鱼市', goto: 'a1_07', effects: ['flag margo_debt', 'rep folk +2'] },
    {
      text: '上台替自己致悼词',
      tag: '会说话的',
      if: 'origin == \'court\' || class == \'bard\'',
      check: { skill: 'performance', dc: 13 },
      ok: { text: '（待写）', effects: ['flag funeral_scare'], goto: 'a1_07' },
      fail: { text: '（待写）', effects: ['flag funeral_scare'], goto: 'a1_07' },
    },
  ],
},

a1_07: {
  id: 'a1_07',
  title: '第九团',
  text: ['（待写）'],
  first: ['codex zathra', 'codex covenant', 'codex the_ninth', 'codex unguldavor', 'companion +zathra', 'flag met_toby', 'quest q_zathra start'],
  choices: [
    { text: '自己第一个躺下：跟着我来！', goto: 'a1_08', effects: ['flag k_led_oath', 'rep royal +1'] },
    { text: '站上弹药箱：不愿意的站出来，谁也不许碰他们！', goto: 'a1_08', effects: ['flag l_volunteers', 'rep wizards -1', 'world wand -1'] },
    {
      text: '对扎斯拉说：拖到天黑，我带他们翻墙回家',
      check: { skill: 'stealth', dc: 12 },
      ok: { text: '（待写）', effects: ['flag h_thirty', 'rep royal -1'], goto: 'a1_08' },
      fail: { text: '（待写）', effects: ['hp -3', 'flag h_thirty', 'rep royal -1'], goto: 'a1_08' },
    },
    { text: '解开衣服趴下去：那三十鞭，我替莫格挨', goto: 'a1_08', effects: ['hp -6', 'approval zathra +2', 'rep realms +1'] },
  ],
},

// 待写战斗：burnblood×1，noble_retainer×1
a1_08: {
  id: 'a1_08',
  title: '打伞',
  text: ['（待写）'],
  first: ['codex burnblood'],
  choices: [
    { text: '站着不动：打伞的该不该救你？求我', goto: 'a1_09', effects: ['flag cib_saved', 'flag cib_begged'] },
    { text: '先把阿莱克塞进空笼子锁上，再去救人', goto: 'a1_09', effects: ['flag aleck_caged', 'flag cib_saved'] },
    { text: '先把吓瘫的仆人一个个推上马车，再回头', goto: 'a1_09', effects: ['flag cib_left', 'rep folk +2', 'rep nobles -1'] },
    { text: '什么都不说，直接扑上去', goto: 'a1_09', effects: ['hp -3', 'flag cib_saved'] },
  ],
},

a1_09: {
  id: 'a1_09',
  title: '济院的雨',
  art: 'ev_looming_death',
  text: ['（待写）'],
  first: [
    'world waterline =3',
    'flag names11',
    'learn line_shield',
    'codex tryan',
    'codex eleven_names',
    { if: 'origin != \'wand\'', then: ['companion +tryan'] },
    'quest q_tryan start',
  ],
  choices: [
    { text: '攥住水线冲着王宫猛拽：叫你的卫兵替他们咳！', goto: 'a1_10', effects: ['flag k_pulled', 'rep folk +1'] },
    { text: '撞开包厢的门', goto: 'a1_10', effects: ['flag l_seen_child', 'rep wizards -2'] },
    { text: '卸下济院大门，冲下城喊：进来，一人抱一个！', goto: 'a1_10', effects: ['flag hands_seen', 'rep folk +2'] },
    { text: '让九十个肺里的水变成雾，从窗户飘出去', tag: '神', if: 'is.god', goto: 'a1_10', effects: ['flag god_ward'] },
  ],
},

a1_10: {
  id: 'a1_10',
  title: '卖你的人',
  text: ['（待写）'],
  first: ['quest q_debt stage 2', 'codex twelve_crowns'],
  choices: [
    { text: '把卖你的人塞进袋子，扎紧口：抬走', goto: 'a1_11', effects: ['gold +12', 'flag seller_spared'] },
    {
      text: '叫他当面写下来：谁买的，几个，多少钱',
      check: { skill: 'intimidation', dc: 12, adv: 'flag.ochi_soup || flag.altan_leg' },
      ok: { text: '（待写）', effects: ['flag seller_signed'], goto: 'a1_11' },
      fail: { text: '（待写）', effects: ['flag seller_signed'], goto: 'a1_11' },
    },
    { text: '拽他上大街：当着所有人说，袋子里装了谁', goto: 'a1_11', effects: ['flag seller_shamed', 'rep folk +1'] },
    { text: '拔刀，抵住他的脸', goto: 'a1_11', effects: ['flag seller_cut'] },
  ],
},

a1_11: {
  id: 'a1_11',
  title: '走回来的三百人',
  art: 'ev_undead_army',
  text: ['（待写）'],
  first: ['codex witch_kings', 'level 3', 'rest short', 'world ruin +1'],
  choices: [
    { text: '给我一支兵，我去把摄政抓回来', goto: 'a1_12', effects: ['flag ask_army', 'rep royal +1'] },
    { text: '抓住国王手腕：打完仗开公审，现在就签', goto: 'a1_12', effects: ['flag ask_trial', 'rep wizards -1'] },
    { text: '各乡征来的兵归我带，打完我送他们回家', goto: 'a1_12', effects: ['flag ask_levies', 'rep realms +1'] },
    { text: '我什么都不要，缺一个牵马的，就要阿莱克', goto: 'a1_12', effects: ['flag ask_aleck', 'rep nobles -2', 'rep folk +1'] },
  ],
},

};
