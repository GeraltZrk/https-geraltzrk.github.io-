export const SCENES = {

p_craft_01: {
  id: 'p_craft_01',
  title: '窑口的姐姐',
  chapter: '序章 · 窑口的姐姐',
  text: ['（待写）'],
  first: ['codex feeder', 'quest q_craft start'],
  choices: [
    { text: '把她推进刚熄火的窑里，关上窑门', goto: 'p_craft_02' },
    {
      text: '拎着烧红的吹管去开门，堵在门口',
      check: { skill: 'intimidation', dc: 12 },
      ok: { text: '（待写）', goto: 'p_craft_02' },
      fail: { text: '（待写）', effects: ['damage 1d4'], goto: 'p_craft_02' },
    },
    {
      text: '推料车顶死大门，拖着她往后窗跑',
      check: { skill: 'athletics', dc: 12 },
      ok: { text: '（待写）', goto: 'p_craft_02' },
      fail: { text: '（待写）', effects: ['damage 1d4'], goto: 'p_craft_02' },
    },
    { text: '把门打开，站在门中间：要进来，从我身上踩过去', effects: ['rep blade +1'], goto: 'p_craft_02' },
  ],
},

p_craft_02: {
  id: 'p_craft_02',
  title: '凯德摸了摸窑门',
  text: ['（待写）'],
  choices: [
    {
      text: '收下钱，答应天亮给他一窑灰',
      check: { skill: 'deception', dc: 11 },
      ok: { text: '（待写）', effects: ['gold +10'], goto: 'p_craft_03' },
      fail: { text: '（待写）', effects: ['gold +10'], goto: 'p_craft_03' },
    },
    { text: '把钱砸回他脸上：你们说过她能活', effects: ['rep blade -1'], goto: 'p_craft_03' },
    { text: '伸手去拉窑门：再关下去她就闷死了', effects: ['rep blade +1', 'damage 1d4'], goto: 'p_craft_03' },
    {
      text: '抡起吹管捅他的胸口',
      check: { skill: 'athletics', dc: 13 },
      ok: { text: '（待写）', goto: 'p_craft_03' },
      fail: { text: '（待写）', effects: ['damage 1d6'], goto: 'p_craft_03' },
    },
  ],
},

p_craft_03: {
  id: 'p_craft_03',
  title: '试盏',
  text: ['（待写）'],
  first: ['codex red_cup'],
  choices: [
    {
      text: '一拳捅穿墙板，揪住莫雷尔的领子',
      check: { skill: 'athletics', dc: 12 },
      ok: { text: '（待写）', effects: ['gold +15'], goto: 'p_craft_04' },
      fail: { text: '（待写）', effects: ['damage 1d4'], goto: 'p_craft_04' },
    },
    { text: '抄起红盏砸在地上', effects: ['rep crown -1'], goto: 'p_craft_04' },
    {
      text: '装作什么都没听见，叫老柯尔把手收回来',
      check: { skill: 'sleight', dc: 12 },
      ok: { text: '（待写）', goto: 'p_craft_04' },
      fail: { text: '（待写）', goto: 'p_craft_04' },
    },
    { text: '走进去，伸手要工钱：三十七次，一次一金冠', effects: ['gold +37'], goto: 'p_craft_04' },
  ],
},

p_craft_04: {
  id: 'p_craft_04',
  title: '师父算的账',
  text: ['（待写）'],
  first: ['codex aelthanas'],
  choices: [
    { text: '写老柯尔', effects: ['world trust -1'], goto: 'p_craft_05' },
    { text: '写自己的名字，条件是放我姐姐出城', effects: ['flag t_extra'], goto: 'p_craft_05' },
    {
      text: '写上“埃尔萨纳斯”，抓住他的手往红汁里按：这次你自己去',
      check: { skill: 'intimidation', dc: 12 },
      ok: { text: '（待写）', goto: 'p_craft_05' },
      fail: { text: '（待写）', effects: ['damage 1d4'], goto: 'p_craft_05' },
    },
    { text: '一个都不写，夺过试盏簿塞进怀里', effects: ['flag craft_ledger'], goto: 'p_craft_05' },
  ],
},

p_craft_05: {
  id: 'p_craft_05',
  title: '玻璃屋顶',
  text: ['（待写）'],
  choices: [
    {
      text: '拆下一根铁窗框，跟他们打',
      if: '!flag.t_extra',
      combat: {
        title: '玻璃屋顶',
        intro: '（待写）',
        enemies: [{ id: 's1563_bounty', n: 2 }],
        allies: [{ id: 's1563_feeder', name: '伊瑟' }],
        specials: [
          {
            id: 'sp1',
            name: '跺碎他脚下的玻璃',
            desc: '半亩玻璃已经裂了，再加一脚。',
            check: { skill: 'athletics', dc: 11 },
            success: { text: '（待写）', dmgAll: '1d6' },
            fail: { text: '（待写）' },
          },
        ],
        fleeable: false,
        beats: [{ when: 'round 2', dmgFoes: '1d6', text: ['（待写）'] }],
        win: { goto: 'p_craft_06', text: '（待写）' },
        lose: { goto: 'p_craft_06', text: '（待写）' },
      },
    },
    {
      text: '拆下一根铁窗框，跟他们三个打',
      if: 'flag.t_extra',
      combat: {
        title: '玻璃屋顶',
        intro: '（待写）',
        enemies: [{ id: 's1563_bounty', n: 3 }],
        allies: [{ id: 's1563_feeder', name: '伊瑟' }],
        specials: [
          {
            id: 'sp1',
            name: '跺碎他脚下的玻璃',
            desc: '半亩玻璃已经裂了，再加一脚。',
            check: { skill: 'athletics', dc: 11 },
            success: { text: '（待写）', dmgAll: '1d6' },
            fail: { text: '（待写）' },
          },
        ],
        fleeable: false,
        beats: [{ when: 'round 2', dmgFoes: '1d6', text: ['（待写）'] }],
        win: { goto: 'p_craft_06', text: '（待写）' },
        lose: { goto: 'p_craft_06', text: '（待写）' },
      },
    },
    { text: '伸出右手引他们走到玻璃中间：想要就来拿', effects: ['damage 1d6'], goto: 'p_craft_06' },
    {
      text: '拉着伊瑟从烟囱后面滑下去',
      check: { skill: 'acrobatics', dc: 12 },
      ok: { text: '（待写）', goto: 'p_craft_06' },
      fail: { text: '（待写）', effects: ['damage 1d6'], goto: 'p_craft_06' },
    },
    { text: '屋顶塌下来，抬手托住', if: 'is.god', tag: '神', goto: 'p_craft_06' },
  ],
},

p_craft_06: {
  id: 'p_craft_06',
  title: '粮仓着火',
  text: ['（待写）'],
  first: ['item +s1563_bead'],
  choices: [
    { text: '拿起铁锤，敲掉他那口好牙', if: '!flag.t_kol_done', effects: ['flag kol_teeth', 'flag t_kol_done'], once: true, result: ['（待写）'] },
    {
      text: '下不了手，抱住他不放',
      if: '!flag.t_kol_done',
      combat: {
        title: '老柯尔',
        intro: '（待写）',
        enemies: [{ id: 's1563_kol' }],
        fleeable: false,
        beats: [{ when: 'foe 50%', end: 'win', text: ['（待写）'] }],
        win: { effects: ['flag t_kol_done'], goto: 'p_craft_06', text: '（待写）' },
        lose: { effects: ['flag t_kol_done'], goto: 'p_craft_06', text: '（待写）' },
      },
    },
    { text: '叫伊瑟按住他', if: '!flag.t_kol_done', effects: ['flag t_kol_done'], once: true, result: ['（待写）'] },
    { text: '“停了，出来吧。”', if: 'flag.t_kol_done', effects: ['flag snow_true'], goto: 'p_craft_07' },
    { text: '“还在下，我陪你等。”', if: 'flag.t_kol_done', effects: ['flag snow_wait'], goto: 'p_craft_07' },
  ],
},

p_craft_07: {
  id: 'p_craft_07',
  title: '师父的外套',
  text: ['（待写）'],
  first: ['level 2'],
  choices: [
    { text: '推开师父，对凯德说：是我放的，抵我', effects: ['rep blade +1'], goto: 'a1_01' },
    { text: '跟师父谈：她活，再加三百金冠的一半，我就去按', effects: ['gold +30'], goto: 'a1_01' },
    {
      text: '把右手伸到剪玻璃的大剪子下面：先放人，不然谁也别想用这只手',
      check: { skill: 'intimidation', dc: 12 },
      ok: { text: '（待写）', goto: 'a1_01' },
      fail: { text: '（待写）', effects: ['damage 1d4'], goto: 'a1_01' },
    },
    { text: '把那十金冠拍回凯德手里：你说家里人有一夜，天亮的钟还没敲完', effects: ['gold -10', 'rep blade +1'], goto: 'a1_01' },
  ],
},

p_chain_01: {
  id: 'p_chain_01',
  title: '笼子中间那盘生肉',
  chapter: '序章 · 四十一号',
  text: ['（待写）'],
  first: ['codex green_trade', 'codex red_hand', 'codex feeder', 'quest q_chain start'],
  choices: [
    { text: '从栏杆缝里伸手过去，用囚牌砸掉他的牙', if: '!flag.t_kol_done', effects: ['flag kol_teeth', 'flag t_kol_done'], once: true, result: ['（待写）'] },
    { text: '抓住他的手不放，陪他说话说到最后', if: '!flag.t_kol_done', effects: ['damage 1d4', 'flag t_kol_done'], once: true, result: ['（待写）'] },
    { text: '把那盘生肉推到他那边：吃这个，别看弩', if: '!flag.t_kol_done', effects: ['flag t_kol_done'], once: true, result: ['（待写）'] },
    { text: '“停了，出来吧。”', if: 'flag.t_kol_done', effects: ['flag snow_true'], goto: 'p_chain_02' },
    { text: '“还在下，我陪你等。”', if: 'flag.t_kol_done', effects: ['flag snow_wait'], goto: 'p_chain_02' },
  ],
},

p_chain_02: {
  id: 'p_chain_02',
  title: '四十一号',
  text: ['（待写）'],
  choices: [
    { text: '说出真名，换他说实话', effects: ['flag chain_named'], goto: 'p_chain_03' },
    { text: '一个字不说，伸手进火盆把头巾抢出来', effects: ['damage 1d4', 'flag t_scarf'], goto: 'p_chain_03' },
    {
      text: '编一个假名字',
      check: { skill: 'deception', dc: 13 },
      ok: { text: '（待写）', goto: 'p_chain_03' },
      fail: { text: '（待写）', effects: ['damage 1d4'], goto: 'p_chain_03' },
    },
    {
      text: '隔着栏杆揪住他的耳朵，把他的脸按到那盘生肉里',
      check: { skill: 'athletics', dc: 12 },
      ok: { text: '（待写）', effects: ['rep commons +1'], goto: 'p_chain_03' },
      fail: { text: '（待写）', effects: ['damage 1d6'], goto: 'p_chain_03' },
    },
  ],
},

p_chain_03: {
  id: 'p_chain_03',
  title: '唱错的那个音',
  text: ['（待写）'],
  choices: [
    { text: '扑到弩前面，拿身子挡住', effects: ['damage 1d8'], goto: 'p_chain_04' },
    {
      text: '把火把打进灰堆里',
      check: { skill: 'sleight', dc: 12 },
      ok: { text: '（待写）', goto: 'p_chain_04' },
      fail: { text: '（待写）', effects: ['damage 1d4'], goto: 'p_chain_04' },
    },
    {
      text: '接着她的歌往下唱，把第七个音唱对',
      if: "class != 'bard'",
      check: { skill: 'performance', dc: 12, adv: 'flag.t_scarf' },
      ok: { text: '（待写）', goto: 'p_chain_04' },
      fail: { text: '（待写）', effects: ['damage 1d4'], goto: 'p_chain_04' },
    },
    { text: '接着她的歌往下唱，把第七个音唱对', if: "class == 'bard'", tag: '吟游诗人', goto: 'p_chain_04' },
    { text: '喊她：妈，走！', effects: ['rep commons +1'], goto: 'p_chain_04' },
  ],
},

p_chain_04: {
  id: 'p_chain_04',
  title: '往左一点',
  text: ['（待写）'],
  choices: [
    { text: '把刀往左挪一点：开船', goto: 'p_chain_05' },
    { text: '收起刀，把舱里那四十副镣铐全踢进海里', effects: ['flag chain_irons'], goto: 'p_chain_05' },
    {
      text: '把他绑在舵轮上，叫自己人掌舵',
      check: { skill: 'insight', dc: 12 },
      ok: { text: '（待写）', goto: 'p_chain_05' },
      fail: { text: '（待写）', effects: ['damage 1d4'], goto: 'p_chain_05' },
    },
    {
      text: '叫四十个人先上，自己留在码头对付那几条狗',
      check: { skill: 'animal', dc: 12 },
      ok: { text: '（待写）', goto: 'p_chain_05' },
      fail: { text: '（待写）', effects: ['damage 1d6'], goto: 'p_chain_05' },
    },
  ],
},

};
