// s1687《八席》/ prologues_b.js：骨架。每一场照 SCENES_0.md 的同名条目写满正文，去向和标记照这里。
export const SCENES = {

p_musket_04: {
  id: 'p_musket_04',
  title: '你投的那一票',
  text: ['（待写）'],
  first: ['flag knows_altan', 'flag met_ere'],
  choices: [
    { text: '一枪打穿阿尔坦的腿', goto: 'p_musket_05', effects: ['flag altan_leg', 'flag sold_by_henrik'] },
    { text: '把枪放在桌上：我跟你们走，楼下的人今晚就放回去', goto: 'p_musket_05', effects: ['flag m_freed_team', 'flag sold_by_henrik'] },
    { text: '把手伸进炉子，抓出烧红的钥匙开门', goto: 'p_musket_05', effects: ['hp -4', 'flag sold_by_henrik'] },
    {
      text: '撞破窗户跳下去',
      check: { skill: 'acrobatics', dc: 13 },
      ok: { text: '（待写）', effects: ['flag sold_by_henrik'], goto: 'p_musket_05' },
      fail: { text: '（待写）', effects: ['hp -4', 'flag sold_by_henrik'], goto: 'p_musket_05' },
    },
  ],
},

p_musket_05: {
  id: 'p_musket_05',
  title: '靴底',
  art: 'ev_looming_death',
  text: ['（待写）'],
  first: ['flag met_ere', 'codex floodborn', 'codex erelorna'],
  choices: [
    { text: '把手指伸出格栅，揪住他的靴跟', goto: 'p_musket_06', effects: ['hp -2'] },
    {
      text: '等鼓点的空当，拼命喊一声：救人！',
      check: { skill: 'performance', dc: 13 },
      ok: { text: '（待写）', goto: 'p_musket_06' },
      fail: { text: '（待写）', effects: ['hp -2'], goto: 'p_musket_06' },
    },
    { text: '埃蕾洛娜拽你脚腕的时候，拿头撞她的脸', goto: 'p_musket_06', effects: ['hp -2'] },
    {
      text: '不喊了，用牙咬断另一根皮带',
      check: { abil: 'str', dc: 13 },
      ok: { text: '（待写）', effects: ['flag p_musket_hand'], goto: 'p_musket_06' },
      fail: { text: '（待写）', effects: ['hp -2'], goto: 'p_musket_06' },
    },
  ],
},

p_musket_06: {
  id: 'p_musket_06',
  title: '第一场',
  text: ['（待写）'],
  first: ['world waterline =1'],
  choices: [
    {
      text: '从头再数，一步都不许跳',
      check: { abil: 'con', save: true, dc: 12 },
      ok: { text: '（待写）', effects: ['flag cook_dead'], goto: 'p_musket_07' },
      fail: { text: '（待写）', effects: ['hp -4', 'flag cook_dead'], goto: 'p_musket_07' },
    },
    {
      text: '抓住胸口那道水线，像拔河一样往下拽',
      check: { abil: 'str', dc: 12, adv: 'flag.p_musket_hand' },
      ok: { text: '（待写）', effects: ['flag cook_dead'], goto: 'p_musket_07' },
      fail: { text: '（待写）', effects: ['hp -3', 'flag cook_dead'], goto: 'p_musket_07' },
    },
    { text: '不数了，骂亨里克，骂一个字吐一口水', goto: 'p_musket_07', effects: ['hp -2', 'rep ancardia -1', 'flag cook_dead'] },
    { text: '让水立正', tag: '神', if: 'is.god', goto: 'p_musket_07', effects: ['flag god_cook'] },
  ],
},

p_musket_07: {
  id: 'p_musket_07',
  title: '掀开石板',
  text: ['（待写）'],
  first: ['codex camir', 'item +camir_cape', 'item +camir_dagger', 'level 2', 'rest long', 'quest q_debt start', 'companion +edith'],
  choices: [
    { text: '只报军衔和编号', goto: 'a1_01', effects: ['rep ancardia +1'] },
    { text: '告诉他：我值十二枚金冠，跟我死掉的下士一个价', goto: 'a1_01', effects: ['rep royal +1'] },
    { text: '对伊迪丝说：开枪', goto: 'a1_01', effects: ['rep royal -1'] },
    { text: '夺过他的刀，在他手心划一道：这一刀是托曼的', goto: 'a1_01' },
  ],
},

p_court_01: {
  id: 'p_court_01',
  title: '第三十二个',
  chapter: '序章 · 第三十二个',
  art: 'ev_diverse_court',
  text: ['（待写）'],
  first: ['codex splendid_court', 'codex floodborn', 'flag met_ere', 'flag finger_broken'],
  choices: [
    {
      text: '闭着眼装死',
      check: { skill: 'deception', dc: 12 },
      ok: { text: '（待写）', goto: 'p_court_02' },
      fail: { text: '（待写）', effects: ['hp -2'], goto: 'p_court_02' },
    },
    {
      text: '咬住她的脚踝',
      check: { skill: 'athletics', dc: 12 },
      ok: { text: '（待写）', effects: ['flag c_bit'], goto: 'p_court_02' },
      fail: { text: '（待写）', effects: ['flag c_bit', 'hp -3'], goto: 'p_court_02' },
    },
    { text: '睁开眼，把她的脸看清楚', goto: 'p_court_02', effects: ['flag c_saw'] },
    { text: '喊一声：这里还有活的！', goto: 'p_court_02', effects: ['hp -4'] },
  ],
},

p_court_02: {
  id: 'p_court_02',
  title: '立里卡德承嗣',
  text: ['（待写）'],
  first: ['codex ricain', 'item +sealed_will', 'flag met_steward'],
  choices: [
    {
      text: '把孩子从总管手里抢过来，抱着就跑',
      check: { skill: 'athletics', dc: 12 },
      ok: { text: '（待写）', effects: ['flag ricard_mine'], goto: 'p_court_03' },
      fail: { text: '（待写）', effects: ['hp -3', 'flag ricard_mine'], goto: 'p_court_03' },
    },
    {
      text: '大声说：我念错了，第二行写的是，命阿德马尔陪朕过夜',
      check: { skill: 'performance', dc: 13 },
      ok: { text: '（待写）', effects: ['flag p_court_uncle', 'flag ricard_mine'], goto: 'p_court_03' },
      fail: { text: '（待写）', effects: ['rep royal -1', 'flag ricard_mine'], goto: 'p_court_03' },
    },
    { text: '把孩子塞进戏服箱，自己坐在箱子上：没看见', goto: 'p_court_03', effects: ['flag ricard_mine'] },
    { text: '要求照规矩重念：先请三位伯爵验过印再说', tag: '贵族', if: 'is.noble', goto: 'p_court_03', effects: ['flag ricard_mine'] },
  ],
},

p_court_03: {
  id: 'p_court_03',
  title: '三十一顶帽子',
  text: ['（待写）'],
  first: ['codex chamberlain'],
  choices: [
    {
      text: '一顶一顶举起来，喊出戴它的人叫什么',
      check: { skill: 'performance', dc: 13 },
      ok: { text: '（待写）', effects: ['flag c_shouted', 'rep nobles -2'], goto: 'p_court_04' },
      fail: { text: '（待写）', effects: ['hp -2', 'flag c_shouted', 'rep nobles -2'], goto: 'p_court_04' },
    },
    { text: '举起断掉的手指：这是谁踩断的，你们去看看她的靴子！', goto: 'p_court_04', effects: ['flag c_shouted', 'rep nobles -2'] },
    {
      text: '抢过总管的铃铛，使劲摇',
      check: { skill: 'sleight', dc: 13 },
      ok: { text: '（待写）', effects: ['flag c_shouted', 'rep nobles -2'], goto: 'p_court_04' },
      fail: { text: '（待写）', effects: ['hp -3', 'flag c_shouted', 'rep nobles -2'], goto: 'p_court_04' },
    },
    { text: '指着舅舅：那天夜里让你进寝殿，你腿软什么？', if: 'flag.p_court_uncle', goto: 'p_court_04', effects: ['flag c_shouted', 'rep nobles -2'] },
  ],
},

// 待写战斗：noble_retainer×2，写 hpMult: 0.5。主角 1 级，没有帮手
p_court_04: {
  id: 'p_court_04',
  title: '你自己走进去的',
  text: ['（待写）'],
  first: ['flag knows_tilda', 'flag cook_kind'],
  choices: [
    { text: '把里卡德从门缝推出去，自己回身挡住家丁', goto: 'p_court_05', effects: ['flag sold_by_uncle', 'flag ricard_mine'] },
    {
      text: '从门缝里揪住舅舅的领子',
      check: { skill: 'athletics', dc: 13 },
      ok: { text: '（待写）', effects: ['flag sold_by_uncle', 'flag ricard_mine'], goto: 'p_court_05' },
      fail: { text: '（待写）', effects: ['hp -2', 'flag sold_by_uncle', 'flag ricard_mine'], goto: 'p_court_05' },
    },
    { text: '问舅舅：卖了多少？', goto: 'p_court_05', effects: ['damage 1d6', 'flag sold_by_uncle', 'flag ricard_mine'] },
    {
      text: '自己先往门缝里钻',
      tag: '钻得过去',
      if: 'is.gnome || is.halfling || class == \'rogue\'',
      goto: 'p_court_05',
      effects: ['hp -3', 'flag sold_by_uncle', 'flag ricard_mine'],
    },
  ],
},

p_court_05: {
  id: 'p_court_05',
  title: '舅舅扣的皮带',
  art: 'ev_looming_death',
  text: ['（待写）'],
  first: ['flag met_ere', 'codex erelorna'],
  choices: [
    {
      text: '小声求舅舅：最后一根，留一个眼',
      check: { skill: 'performance', dc: 12 },
      ok: { text: '（待写）', effects: ['flag p_court_hand'], goto: 'p_court_06' },
      fail: { text: '（待写）', goto: 'p_court_06' },
    },
    {
      text: '一把扯住那条项链：舅舅，踩断我手指的就是她！',
      check: { skill: 'sleight', dc: 12 },
      ok: { text: '（待写）', goto: 'p_court_06' },
      fail: { text: '（待写）', effects: ['hp -3'], goto: 'p_court_06' },
    },
    { text: '问她：墙上十一道线是谁？', goto: 'p_court_06' },
    { text: '趁她低头，咬住她的耳朵', goto: 'p_court_06', effects: ['hp -2', 'flag ere_ear'] },
  ],
},

p_court_06: {
  id: 'p_court_06',
  title: '第一场',
  text: ['（待写）'],
  first: ['world waterline =1'],
  choices: [
    {
      text: '跟着总管一个一个念，念给自己听',
      check: { abil: 'con', save: true, dc: 12 },
      ok: { text: '（待写）', effects: ['flag cook_dead'], goto: 'p_court_07' },
      fail: { text: '（待写）', effects: ['hp -4', 'flag cook_dead'], goto: 'p_court_07' },
    },
    {
      text: '抓住胸口那道水线，狠狠往下拽',
      check: { abil: 'str', dc: 12, adv: 'flag.p_court_hand' },
      ok: { text: '（待写）', effects: ['flag cook_dead'], goto: 'p_court_07' },
      fail: { text: '（待写）', effects: ['hp -3', 'flag cook_dead'], goto: 'p_court_07' },
    },
    { text: '喊舅舅', goto: 'p_court_07', effects: ['hp -2', 'flag cook_dead'] },
    { text: '替总管接着往下唱', tag: '神', if: 'is.god', goto: 'p_court_07', effects: ['flag god_cook'] },
  ],
},

p_court_07: {
  id: 'p_court_07',
  title: '掀开石板',
  text: ['（待写）'],
  first: ['codex camir', 'item +camir_cape', 'item +camir_dagger', 'level 2', 'rest long', 'quest q_debt start', 'companion +tilda'],
  choices: [
    { text: '告诉他：舞厅里死了三十一个人，不是我疯了', goto: 'a1_01', effects: ['rep royal +1'] },
    { text: '用断指抹他一脸血：先告诉我项链是谁的', goto: 'a1_01' },
    {
      text: '骗他下来扶你，自己爬上去，把石板推回去盖住',
      check: { skill: 'deception', dc: 12 },
      ok: { text: '（待写）', effects: ['flag camir_lid'], goto: 'a1_01' },
      fail: { text: '（待写）', effects: ['flag camir_lid'], goto: 'a1_01' },
    },
    { text: '提醒他：去年冬天，你跟我跳过一支舞', goto: 'a1_01' },
  ],
},

};
