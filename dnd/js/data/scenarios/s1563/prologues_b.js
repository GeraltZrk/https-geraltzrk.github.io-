export const SCENES = {

p_chain_05: {
  id: 'p_chain_05',
  title: '跳板',
  text: ['（待写）'],
  choices: [
    {
      text: '冲下跳板接人',
      if: '!flag.chain_irons',
      combat: {
        title: '跳板',
        intro: '（待写）',
        enemies: [{ id: 's1563_yard_guard', n: 2 }],
        allies: [{ id: 'orc', name: '哈兹格' }],
        specials: [
          {
            id: 'sp1',
            name: '掀翻跳板',
            desc: '跳板只有两尺宽，看守全挤在上面。',
            check: { skill: 'athletics', dc: 12 },
            success: { text: '（待写）', dmgAll: '2d6' },
            fail: { text: '（待写）' },
          },
        ],
        fleeable: false,
        beats: [{ when: 'round 2', dmgFoes: '1d6', text: ['（待写）'] }],
        win: { goto: 'p_chain_06', text: '（待写）' },
        lose: { goto: 'p_chain_06', text: '（待写）' },
      },
    },
    {
      text: '冲下跳板接人，看守多来了一个',
      if: 'flag.chain_irons',
      combat: {
        title: '跳板',
        intro: '（待写）',
        enemies: [{ id: 's1563_yard_guard', n: 3 }],
        allies: [{ id: 'orc', name: '哈兹格' }],
        specials: [
          {
            id: 'sp1',
            name: '掀翻跳板',
            desc: '跳板只有两尺宽，看守全挤在上面。',
            check: { skill: 'athletics', dc: 12 },
            success: { text: '（待写）', dmgAll: '2d6' },
            fail: { text: '（待写）' },
          },
        ],
        fleeable: false,
        beats: [{ when: 'round 2', dmgFoes: '1d6', text: ['（待写）'] }],
        win: { goto: 'p_chain_06', text: '（待写）' },
        lose: { goto: 'p_chain_06', text: '（待写）' },
      },
    },
    { text: '一斧砍断缆绳：会游的跳！', effects: ['world trust -1'], goto: 'p_chain_06' },
    {
      text: '把莫雷尔拖上船当人质',
      check: { skill: 'athletics', dc: 13 },
      ok: { text: '（待写）', effects: ['flag t_hostage'], goto: 'p_chain_06' },
      fail: { text: '（待写）', effects: ['damage 1d6'], goto: 'p_chain_06' },
    },
    { text: '一脚踹在他脸上，趁看守去捞他，把人接上来', effects: ['damage 1d8', 'rep commons +1'], goto: 'p_chain_06' },
  ],
},

p_chain_06: {
  id: 'p_chain_06',
  title: '塞拉外港',
  text: ['（待写）'],
  choices: [
    { text: '把老太太的手按进海水桶里搓：你看，是颜料，红手只有我一个', goto: 'p_chain_07' },
    { text: '走到凯德耳边，把真名告诉他：人是我带出来的，抓我一个就够了', effects: ['flag chain_named'], goto: 'p_chain_07' },
    {
      text: '让哈兹格趁他数手的时候闯过去',
      check: { skill: 'athletics', dc: 14, adv: 'true' },
      ok: { text: '（待写）', goto: 'p_chain_07' },
      fail: { text: '（待写）', effects: ['damage 1d4'], goto: 'p_chain_07' },
    },
    { text: '拿莫雷尔换', if: 'flag.t_hostage', goto: 'p_chain_07' },
    { text: '看一眼港口', if: 'is.god', tag: '神', effects: ['flag t_port_free'], goto: 'p_chain_07' },
  ],
},

p_chain_07: {
  id: 'p_chain_07',
  title: '客气的人',
  text: ['（待写）'],
  first: ['level 2', 'item +s1563_tag'],
  choices: [
    {
      text: '说床下没有人',
      check: { skill: 'deception', dc: 12 },
      ok: { text: '（待写）', effects: ['rep commons +1'], goto: 'a1_01' },
      fail: { text: '（待写）', effects: ['rep commons +1'], goto: 'a1_01' },
    },
    { text: '拿真名换他：你别抓他，我告诉你我是谁', effects: ['flag chain_named'], goto: 'a1_01' },
    { text: '把热水泼到他脸上，喊泰兰快跑', effects: ['damage 1d4'], goto: 'a1_01' },
    { text: '指一指床下', effects: ['rep crown +1'], goto: 'a1_01' },
  ],
},

p_coast_01: {
  id: 'p_coast_01',
  title: '走在最前面的人',
  chapter: '序章 · 带路的人',
  text: ['（待写）'],
  first: ['codex red_cup', 'codex kwineh', 'quest q_coast start'],
  choices: [
    {
      text: '抢他的号角，吹收兵',
      check: { skill: 'sleight', dc: 12 },
      ok: { text: '（待写）', goto: 'p_coast_02' },
      fail: { text: '（待写）', effects: ['damage 1d4'], goto: 'p_coast_02' },
    },
    {
      text: '拔刀拦在村口的独木桥上',
      combat: {
        title: '独木桥',
        intro: '（待写）',
        enemies: [{ id: 's1563_hired_thug', n: 2, name: '清林队斧手' }],
        fleeable: false,
        beats: [{ when: 'round 2', end: 'lose', text: ['（待写）'] }],
        win: { effects: ['rep kwineh +1'], goto: 'p_coast_02', text: '（待写）' },
        lose: { goto: 'p_coast_02', text: '（待写）' },
      },
    },
    { text: '掉头往火里跑：趁他们还没进祠屋', effects: ['damage 1d4', 'flag t_ahead'], goto: 'p_coast_02' },
    { text: '朝天射一支响箭，喊苇湾话：往水里跑！', effects: ['rep kwineh +1', 'rep blade -1'], goto: 'p_coast_02' },
  ],
},

p_coast_02: {
  id: 'p_coast_02',
  title: '三长一短',
  text: ['（待写）'],
  first: ['item +s1563_whistle'],
  choices: [
    { text: '冲进熏鱼棚，背出玛伊珂', effects: ['flag coast_mayike'], goto: 'p_coast_03' },
    { text: '撞开祠屋的门，把里面的人拖出来', effects: ['flag coast_hall'], goto: 'p_coast_03' },
    {
      text: '吹响门上那支骨哨，三长一短，叫祠屋的人跟着声音爬，自己去背玛伊珂',
      check: { skill: 'performance', dc: 14, adv: 'flag.t_ahead' },
      ok: { text: '（待写）', effects: ['flag coast_mayike'], goto: 'p_coast_03' },
      fail: { text: '（待写）', effects: ['flag coast_mayike'], goto: 'p_coast_03' },
    },
    { text: '对着火说：灭', if: 'is.god', tag: '神', effects: ['flag coast_mayike', 'rep kwineh +2', 'world groves +2'], goto: 'p_coast_03' },
  ],
},

p_coast_03: {
  id: 'p_coast_03',
  title: '老搭档',
  text: ['（待写）'],
  first: ['codex feeder'],
  choices: [
    { text: '摸一块石头，上面锉一下，你敲一下', if: '!flag.t_kol_done', effects: ['flag kol_teeth', 'flag t_kol_done'], once: true, result: ['（待写）'] },
    { text: '把自己的胳膊塞进他嘴里，替他堵住声音', if: '!flag.t_kol_done', effects: ['damage 1d6', 'flag t_kol_done'], once: true, result: ['（待写）'] },
    {
      text: '从背后勒住他，按进泥里',
      if: '!flag.t_kol_done',
      combat: {
        title: '老柯尔',
        intro: '（待写）',
        enemies: [{ id: 's1563_kol' }],
        fleeable: false,
        beats: [{ when: 'foe 50%', end: 'win', text: ['（待写）'] }],
        win: { effects: ['flag t_kol_done'], goto: 'p_coast_03', text: '（待写）' },
        lose: { effects: ['flag t_kol_done'], goto: 'p_coast_03', text: '（待写）' },
      },
    },
    { text: '他指指外面，又指指你：放我出去，我把凯德引开。你松开手', if: '!flag.t_kol_done', effects: ['flag t_kol_done'], once: true, result: ['（待写）'] },
    { text: '“停了，出来吧。”', if: 'flag.t_kol_done', effects: ['flag snow_true'], goto: 'p_coast_04' },
    { text: '“还在下，我陪你等。”', if: 'flag.t_kol_done', effects: ['flag snow_wait'], goto: 'p_coast_04' },
  ],
},

p_coast_04: {
  id: 'p_coast_04',
  title: '灰堆上的誓',
  text: ['（待写）'],
  choices: [
    { text: '承认：路是我带的', effects: ['flag coast_confessed', 'rep kwineh +1'], goto: 'p_coast_05' },
    { text: '撒谎：烟太大，没看见', effects: ['flag coast_lied'], goto: 'p_coast_05' },
    {
      text: '指着一具烧焦的清林队尸首：就是他',
      check: { skill: 'deception', dc: 13 },
      ok: { text: '（待写）', effects: ['flag coast_lied'], goto: 'p_coast_05' },
      fail: { text: '（待写）', effects: ['flag coast_lied'], goto: 'p_coast_05' },
    },
    { text: '不答话，拿起铲子去挖坑', effects: ['flag coast_lied', 'rep kwineh +1'], goto: 'p_coast_05' },
  ],
},

p_coast_05: {
  id: 'p_coast_05',
  title: '锁在树上的人',
  text: ['（待写）'],
  choices: [
    { text: '拿冒着烟的右手按住他的嘴，跟他说话，说到天亮', effects: ['flag coast_sat', 'rep kwineh +1'], goto: 'p_coast_06' },
    { text: '把钥匙踢给他：去咬他们，他们要砍我的手', effects: ['damage 1d8'], goto: 'p_coast_06' },
    {
      text: '垂下头装死，等赏金客过来割手',
      check: { skill: 'deception', dc: 12 },
      ok: { text: '（待写）', effects: ['flag t_early'], goto: 'p_coast_06' },
      fail: { text: '（待写）', effects: ['damage 1d6'], goto: 'p_coast_06' },
    },
    { text: '用嘴叼起胸口的骨哨，吹三长一短', goto: 'p_coast_06' },
  ],
},

p_coast_06: {
  id: 'p_coast_06',
  title: '十步',
  text: ['（待写）'],
  choices: [
    {
      text: '硬扛，一步一拳',
      if: '!flag.t_steps',
      check: { abil: 'con', dc: 12 },
      ok: { text: '（待写）', effects: ['flag t_steps'] },
      fail: { text: '（待写）', effects: ['damage 1d8', 'flag t_steps'] },
      once: true,
    },
    {
      text: '闪开，绕着他走',
      if: '!flag.t_steps',
      check: { skill: 'acrobatics', dc: 13 },
      ok: { text: '（待写）', effects: ['flag t_steps'] },
      fail: { text: '（待写）', effects: ['damage 1d6', 'flag t_steps'] },
      once: true,
    },
    {
      text: '一边走一边问他：苇湾烧死了几个，你数过没有？',
      if: '!flag.t_steps',
      check: { skill: 'insight', dc: 13, adv: 'flag.t_early' },
      ok: { text: '（待写）', effects: ['flag t_steps'] },
      fail: { text: '（待写）', effects: ['damage 2d4', 'flag t_steps'] },
      once: true,
    },
    { text: '扑上去抱住他的腰，拖着他一起往前倒', if: 'flag.t_steps', goto: 'p_coast_07' },
    { text: '趴下，用手爬', if: 'flag.t_steps', goto: 'p_coast_07' },
    { text: '站直了走，一个一个喊笼子里那三十个人的名字', if: 'flag.t_steps', effects: ['rep kwineh +2'], goto: 'p_coast_07' },
  ],
},

p_coast_07: {
  id: 'p_coast_07',
  title: '城门上的手',
  text: ['（待写）'],
  first: ['level 2'],
  choices: [
    { text: '用苇湾话大喊：三十个都放了，在北边等你！', effects: ['rep kwineh +2'], goto: 'a1_01' },
    { text: '一声不响，往旁边让半步，把凯德的后背露给她', effects: ['rep kwineh +1', 'rep blade -2'], goto: 'a1_01' },
    { text: '扑到凯德背上，替他挡这一箭', effects: ['damage 1d8', 'rep blade +2'], goto: 'a1_01' },
    {
      text: '拽紧链子往城门上撞，把凯德一起拖倒',
      check: { skill: 'athletics', dc: 13 },
      ok: { text: '（待写）', goto: 'a1_01' },
      fail: { text: '（待写）', effects: ['damage 1d6'], goto: 'a1_01' },
    },
  ],
},

};
