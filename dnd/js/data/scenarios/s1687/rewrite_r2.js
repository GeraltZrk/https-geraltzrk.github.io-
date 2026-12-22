// s1687《八席》/ rewrite_r2.js：骨架。每一场照 SCENES_2.md 的同名条目写满正文，去向和标记照这里。
export const SCENES = {

rw_l_01: {
  id: 'rw_l_01',
  title: '不要你签字',
  chapter: '改写 · 不要你签字',
  text: ['（待写）'],
  first: ['flag rw_l'],
  choices: [
    { text: '站上台阶念罪名：明天正午开庭，被告自己来', goto: 'rw_l_02', effects: ['rep royal +1'] },
    { text: '带人去敲满城的门，今晚守法庭要人', goto: 'rw_l_02', effects: ['flag rw_l_01_doors', 'world consent +1'] },
    { text: '把传票按在卫队长鲁丹胸口：你是证人', goto: 'rw_l_02', effects: ['flag rw_l_01_ludan'] },
  ],
},

// 待写战斗：ludan×1，linked_grenadier×2
rw_l_02: {
  id: 'rw_l_02',
  title: '门上的名字',
  text: ['（待写）'],
  choices: [
    { text: '开半扇门，来认名字的放下枪就能进', goto: 'rw_l_03', effects: ['flag rw_l_02_open'] },
    { text: '门堵死，谁也不放', goto: 'rw_l_03' },
    {
      text: '叫扎斯拉隔着门报名字',
      if: '!flag.l_zath_used && (party.zathra || flag.mog_out)',
      goto: 'rw_l_03',
      effects: [{ if: 'met.zathra', then: ['approval zathra +2'] }],
    },
    { text: '把卷宗第一页从门缝塞给鲁丹：有几个是你埋的？', goto: 'rw_l_03' },
  ],
},

rw_l_03: {
  id: 'rw_l_03',
  title: '八个孩子的手',
  text: ['（待写）'],
  first: ['flag rw_hands'],
  choices: [
    { text: '大声替抱着孩子跑的男爵数：一，二，三', if: '!flag.rw_l_03_s2', once: true, effects: ['rep nobles +1', 'flag rw_l_03_s2'], result: ['（待写）'] },
    {
      text: '站到蒂尔达身后，撑住她的背',
      if: '!flag.rw_l_03_s2',
      once: true,
      effects: [{ if: 'met.tilda', then: ['approval tilda +3'] }, 'flag rw_l_03_s2'],
      result: ['（待写）'],
    },
    { text: '冲过去抓住父子两个人的手，连成一串', if: '!flag.rw_l_03_s2', once: true, effects: ['hp -5', 'rep folk +1', 'flag rw_l_03_s2'], result: ['（待写）'] },
    { text: '走到国王的卫兵前面，把手伸给第一个人', if: 'flag.rw_l_03_s2', goto: 'rw_l_04', effects: ['rep royal +2'] },
    { text: '去砸席主们的门', if: 'flag.rw_l_03_s2', goto: 'rw_l_04', effects: ['rep wizards +2'] },
    { text: '去牢门口，把手伸给阿莱克', if: 'flag.rw_l_03_s2 && !flag.aleck_fish', goto: 'rw_l_04', effects: ['rep nobles +2', 'rep folk -1'] },
  ],
},

// 待写战斗：camir×1
rw_l_04: {
  id: 'rw_l_04',
  title: '谁先松手',
  text: ['（待写）'],
  choices: [
    { text: '拿铐子把他和你自己扣在一起，走着去法庭', goto: 'rw_l_05', effects: ['flag rw_l_04_cuff', 'rep royal +2', 'flag camir_tried'] },
    { text: '叫玛歌的儿子丹来铐', goto: 'rw_l_05', effects: ['rep folk +1', 'flag camir_tried'] },
    { text: '松开手，让他自己走去法庭', goto: 'rw_l_05', effects: ['flag rw_l_04_walk', 'rep folk +2', 'flag camir_tried'] },
  ],
},

rw_l_05: {
  id: 'rw_l_05',
  title: '被告，姓名',
  text: ['（待写）'],
  first: ['quest q_debt done'],
  choices: [
    { text: '划掉卷宗上的“弑君者”，改成“证人”', if: '!flag.rw_l_05_s2 && origin == \'wand\'', once: true, effects: ['flag rw_l_05_s2'], result: ['（待写）'] },
    { text: '叫总管把师父那天的话当庭说一遍', if: '!flag.rw_l_05_s2 && origin == \'wand\'', once: true, effects: ['flag rw_l_05_s2'], result: ['（待写）'] },
    { text: '叫亨里克趴下捡起十二枚金冠，送去托曼家', if: '!flag.rw_l_05_s2 && origin == \'musket\'', once: true, effects: ['flag rw_l_05_s2'], result: ['（待写）'] },
    { text: '叫亨里克念一遍自己写的收据', if: '!flag.rw_l_05_s2 && origin == \'musket\'', once: true, effects: ['flag rw_l_05_s2'], result: ['（待写）'] },
    { text: '问全场那晚谁听见了，叫他们坐下', if: '!flag.rw_l_05_s2 && origin == \'court\'', once: true, effects: ['flag rw_l_05_s2'], result: ['（待写）'] },
    { text: '问全场那晚谁听见了，叫他们站到散庭', if: '!flag.rw_l_05_s2 && origin == \'court\'', once: true, effects: ['flag rw_l_05_s2'], result: ['（待写）'] },
    { text: '判他去苇渡撑一辈子船，要活命自己开口求', if: 'flag.rw_l_05_s2', goto: 'rw_l_06', effects: ['flag camir_ferry', 'rep folk +1'] },
    { text: '判他死刑', if: 'flag.rw_l_05_s2', goto: 'rw_l_06', effects: ['flag camir_dead', 'rep folk +2', 'rep royal -4'] },
    { text: '判他每场雨先喝第一口，念一个名字', if: 'flag.rw_l_05_s2', goto: 'rw_l_06', effects: ['flag camir_drinks', 'rep folk +2', 'rep royal +1'] },
  ],
},

rw_l_06: {
  id: 'rw_l_06',
  title: '那扇门',
  text: ['（待写）'],
  first: ['flag rw_republic'],
  choices: [
    { text: '问跪着的人：你们谁肯替我淹？举手', if: '!flag.rw_l_06_s2', once: true, effects: ['rep folk +2', 'flag rw_l_06_s2'], result: ['（待写）'] },
    {
      text: '叫玛歌往王冠里盛满鱼汤，端给领头的',
      if: '!flag.rw_l_06_s2',
      once: true,
      effects: ['rep royal +1', 'world consent +1', 'flag rw_l_06_s2'],
      result: ['（待写）'],
    },
    { text: '把王冠递给卡米尔，让他来答', if: '!flag.rw_l_06_s2 && !flag.camir_dead', once: true, effects: ['rep royal +2', 'flag rw_l_06_s2'], result: ['（待写）'] },
    { text: '议长你来坐', if: 'flag.rw_l_06_s2', goto: 'rw_l_end', effects: ['flag rw_l_06_me'] },
    { text: '议长叫菲来坐', if: 'flag.rw_l_06_s2', goto: 'rw_l_end', effects: ['flag rw_l_06_fei'] },
    { text: '议长的椅子空着，放上维林迪尔的草稿', if: 'flag.rw_l_06_s2', goto: 'rw_l_end', effects: ['flag rw_l_06_draft'] },
  ],
},

rw_l_end: {
  id: 'rw_l_end',
  title: '共担',
  chapter: '尾声 · 共担',
  art: 'ev_diverse_court',
  enter: [
    'flag fin_rwl',
    'flag rw_won',
    'flag rw_l_won',
    'quest q_law done',
    'quest q_main done',
    { if: 'quest.q_tryan', then: [{ if: 'flag.tryan_dead', then: ['quest q_tryan fail'], else: ['quest q_tryan done'] }] },
    { if: 'quest.q_edith', then: ['quest q_edith done'] },
    { if: 'quest.q_tilda', then: ['quest q_tilda done'] },
    { if: 'quest.q_zathra', then: [{ if: 'flag.mog_dead', then: ['quest q_zathra fail'], else: ['quest q_zathra done'] }] },
  ],
  text: ['（待写）'],
  ending: 'rw_l',
},

gd_l_01: {
  id: 'gd_l_01',
  title: '只淋欠命的人',
  chapter: '神线 · 只淋欠命的人',
  text: ['（待写）'],
  first: ['flag gd_l'],
  choices: [
    { text: '举起湿袖子：我欠两条命，我站在这里等着算', tag: '神', if: 'is.god', goto: 'gd_l_02', effects: ['flag gd_l_01_self', 'rep folk +3'] },
    { text: '叫雨慢慢落，让大家看清楚谁湿谁干', tag: '神', if: 'is.god', goto: 'gd_l_02', effects: ['flag gd_l_01_slow', 'rep nobles -2'] },
    { text: '叫雨先绕开小孩', tag: '神', if: 'is.god', goto: 'gd_l_02', effects: ['flag gd_l_01_boy'] },
    { text: '把手放下来', if: 'flag.gd_from_a1', goto: 'a2l_01' },
    { text: '把手放下来', if: 'flag.gd_from_a2', goto: 'a2l_10' },
    { text: '把手放下来', if: 'flag.gd_from_n', goto: 'a2l_13' },
    { text: '把手放下来', if: 'flag.gd_from_a3', goto: 'a3l_06' },
    { text: '把手放下来', if: '!flag.gd_from_a1 && !flag.gd_from_a2 && !flag.gd_from_n && !flag.gd_from_a3', goto: 'f_l_02' },
  ],
},

gd_l_02: {
  id: 'gd_l_02',
  title: '躲到哪里湿到哪里',
  text: ['（待写）'],
  first: ['level 10', 'rest long'],
  choices: [
    { text: '点名，叫到谁，谁的脚就自己往法庭走', goto: 'gd_l_03', effects: ['flag gd_l_02_call', 'rep nobles -1'] },
    { text: '敞开法庭的门，坐在里面等', goto: 'gd_l_03', effects: ['flag gd_l_02_wait', 'world consent +1'] },
    { text: '把躲的地方写在墙上，叫全城的小孩去找', goto: 'gd_l_03', effects: ['flag gd_l_02_kids', 'rep folk +2'] },
  ],
},

gd_l_03: {
  id: 'gd_l_03',
  title: '传证人',
  text: ['（待写）'],
  choices: [
    { text: '让死去的人一个一个说：叫什么，几岁', goto: 'gd_l_04', effects: ['flag gd_l_03_names', 'rep folk +2'] },
    { text: '叫死去的人问被告，一人问一句', goto: 'gd_l_04', effects: ['flag gd_l_03_ask', 'rep wizards -3'] },
    { text: '叫被告一个个坐到自己的证人对面', goto: 'gd_l_04', effects: ['flag gd_l_03_face', 'rep wizards +1'] },
  ],
},

gd_l_04: {
  id: 'gd_l_04',
  title: '两份状子',
  text: ['（待写）'],
  choices: [
    { text: '知道的偿命，不知道的不偿', goto: 'gd_l_05', effects: ['flag gd_law_death', 'rep folk +2', 'rep royal -4'] },
    { text: '都不死，每个人把欠的那场雨喝回来', goto: 'gd_l_05', effects: ['flag gd_law_drink', 'rep folk +3'] },
    { text: '叫两个母亲关起门来商量，商量出什么照办', goto: 'gd_l_05', effects: ['flag gd_law_mothers', 'world consent +2'] },
  ],
},

gd_l_05: {
  id: 'gd_l_05',
  title: '国王认罪',
  text: ['（待写）'],
  first: ['quest q_debt done'],
  choices: [
    { text: '师父站在门口问你疼不疼，你说疼', if: '!flag.gd_l_05_s2 && origin == \'wand\'', once: true, effects: ['flag gd_l_05_s2'], result: ['（待写）'] },
    { text: '师父站在门口问你疼不疼，你把戒指还给他', if: '!flag.gd_l_05_s2 && origin == \'wand\'', once: true, effects: ['flag gd_l_05_s2'], result: ['（待写）'] },
    { text: '托曼来了，托他带句话给他娘', if: '!flag.gd_l_05_s2 && origin == \'musket\'', once: true, effects: ['flag gd_l_05_s2'], result: ['（待写）'] },
    { text: '托曼来了，请他吃一串甜葡萄', if: '!flag.gd_l_05_s2 && origin == \'musket\'', once: true, effects: ['flag gd_l_05_s2'], result: ['（待写）'] },
    { text: '三十一个人请你把舞跳完，你跳', if: '!flag.gd_l_05_s2 && origin == \'court\'', once: true, effects: ['flag gd_l_05_s2'], result: ['（待写）'] },
    { text: '三十一个人请你把舞跳完，叫舅舅来跳', if: '!flag.gd_l_05_s2 && origin == \'court\'', once: true, effects: ['flag gd_l_05_s2'], result: ['（待写）'] },
    {
      text: '把王冠熔了打成一口钟，开庭就敲',
      if: 'flag.gd_l_05_s2 && !flag.gd_l_05_s3',
      once: true,
      effects: ['flag gd_l_05_bell', 'flag gd_l_05_s3'],
      result: ['（待写）'],
    },
    {
      text: '把王冠给菲，她先伸手试雨，手是干的',
      if: 'flag.gd_l_05_s2 && !flag.gd_l_05_s3',
      once: true,
      effects: ['flag gd_l_05_fei', 'flag gd_l_05_s3'],
      result: ['（待写）'],
    },
    {
      text: '把王冠还给卡米尔：每年今天淋一次',
      if: 'flag.gd_l_05_s2 && !flag.gd_l_05_s3 && !flag.gd_law_death',
      once: true,
      effects: ['flag gd_l_05_camir', 'rep royal +4', 'flag gd_l_05_s3'],
      result: ['（待写）'],
    },
    { text: '把手心最后那一滴喝下去', if: 'flag.gd_l_05_s3', goto: 'gd_l_end' },
    { text: '把最后那一滴放进母亲手里', if: 'flag.gd_l_05_s3', goto: 'gd_l_end' },
    { text: '攥着那一滴，留到下一次开庭', if: 'flag.gd_l_05_s3', goto: 'gd_l_end', effects: ['flag gd_l_05_keep'] },
  ],
},

gd_l_end: {
  id: 'gd_l_end',
  title: '雨证',
  chapter: '尾声 · 雨证',
  art: 'ev_mage_moon',
  enter: [
    'flag fin_gdl',
    'flag gd_won',
    'flag gd_l_won',
    'quest q_law done',
    'quest q_main done',
    { if: 'quest.q_tryan', then: [{ if: 'flag.tryan_dead', then: ['quest q_tryan fail'], else: ['quest q_tryan done'] }] },
    { if: 'quest.q_edith', then: ['quest q_edith done'] },
    { if: 'quest.q_tilda', then: ['quest q_tilda done'] },
    { if: 'quest.q_zathra', then: [{ if: 'flag.mog_dead', then: ['quest q_zathra fail'], else: ['quest q_zathra done'] }] },
  ],
  text: ['（待写）'],
  ending: 'gd_l',
},

};
