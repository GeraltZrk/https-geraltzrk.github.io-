export const SCENES = {

rw_b_01: {
  id: 'rw_b_01',
  title: '钟不能停',
  chapter: '凡人改写 · 自己来按',
  text: ['（待写）'],
  first: ['level 10', 'rest long', 'quest q_main_b stage 4'],
  choices: [
    {
      text: '抱住钟锤，拿自己的肩膀去撞',
      check: { abil: 'con', dc: 15, save: true },
      ok: { text: '（待写）', goto: 'rw_b_02' },
      fail: { text: '（待写）', effects: ['damage 2d6'], goto: 'rw_b_02' },
    },
    { text: '没有钟就用嗓子，把话全喊出来', effects: ['world trust +1'], goto: 'rw_b_02' },
    { text: '只喊一半：占地的来按手印，按完我烧名册', effects: ['world trust -1'], goto: 'rw_b_02' },
  ],
},

rw_b_02: {
  id: 'rw_b_02',
  title: '一夜之间全成了地主',
  text: ['（待写）'],
  choices: [
    { text: '陪莎妮亚去她的酒庄，把旧主人连人带床抬到街上', goto: 'rw_b_03' },
    { text: '告诉他们：把地还给奎内赫人，手上不留印子', goto: 'rw_b_03' },
    {
      text: '冲对面塔上喊：这一百八十二张，昨天是谁的？',
      check: { skill: 'persuasion', dc: 15 },
      ok: { text: '（待写）', goto: 'rw_b_03' },
      fail: { text: '（待写）', goto: 'rw_b_03' },
    },
  ],
},

rw_b_03: {
  id: 'rw_b_03',
  title: '大人物排队',
  text: ['（待写）'],
  choices: [
    {
      text: '念西克雷奥的原话：我的矛不指向塞拉人',
      if: '!flag.called_sic',
      effects: ['flag called_sic'],
      combat: {
        title: '排队的广场',
        intro: '（待写）',
        enemies: [{ id: 's1563_sicrheior' }, { id: 's1563_gate_guard', n: 2 }],
        specials: [
          {
            id: 'sp1',
            name: '叫排队的人把桌子竖起来当盾',
            desc: '满广场都是长桌。',
            check: { skill: 'persuasion', dc: 14 },
            success: { text: '（待写）', applyAll: { cond: 'slowed', turns: 2 } },
            fail: { text: '（待写）' },
          },
        ],
        fleeable: false,
        beats: [{ when: 'round 2', text: ['（待写）'] }, { when: 'foe 50%', end: 'win', text: ['（待写）'] }],
        win: { goto: 'rw_b_04', text: '（待写）' },
        lose: { effects: ['damage 2d6'], goto: 'rw_b_04', text: '（待写）' },
      },
    },
    {
      text: '对西克雷奥说：你那句誓还在嘴里呢，下令啊',
      if: 'flag.called_sic',
      combat: {
        title: '排队的广场',
        intro: '（待写）',
        enemies: [{ id: 's1563_sicrheior' }, { id: 's1563_gate_guard', n: 3 }],
        specials: [
          {
            id: 'sp1',
            name: '叫排队的人把桌子竖起来当盾',
            desc: '满广场都是长桌。',
            check: { skill: 'persuasion', dc: 14 },
            success: { text: '（待写）', applyAll: { cond: 'slowed', turns: 2 } },
            fail: { text: '（待写）' },
          },
        ],
        fleeable: false,
        beats: [{ when: 'round 2', text: ['（待写）'] }, { when: 'foe 50%', end: 'win', text: ['（待写）'] }],
        win: { goto: 'rw_b_04', text: '（待写）' },
        lose: { effects: ['damage 2d6'], goto: 'rw_b_04', text: '（待写）' },
      },
    },
    {
      text: '拍他的马屁：将军，这种事该您带头',
      check: { skill: 'deception', dc: 15 },
      ok: {
        text: '（待写）',
        combat: {
          title: '排队的广场',
          intro: '（待写）',
          enemies: [{ id: 's1563_gate_guard', n: 3 }],
          allies: [{ id: 's1563_sicrheior' }],
          fleeable: false,
          win: { goto: 'rw_b_04', text: '（待写）' },
          lose: { effects: ['damage 2d6'], goto: 'rw_b_04', text: '（待写）' },
        },
      },
      fail: {
        text: '（待写）',
        combat: {
          title: '排队的广场',
          intro: '（待写）',
          enemies: [{ id: 's1563_sicrheior' }, { id: 's1563_gate_guard', n: 3 }],
          specials: [
            {
              id: 'sp1',
              name: '叫排队的人把桌子竖起来当盾',
              desc: '满广场都是长桌。',
              check: { skill: 'persuasion', dc: 14 },
              success: { text: '（待写）', applyAll: { cond: 'slowed', turns: 2 } },
              fail: { text: '（待写）' },
            },
          ],
          fleeable: false,
          beats: [{ when: 'round 2', text: ['（待写）'] }, { when: 'foe 50%', end: 'win', text: ['（待写）'] }],
          win: { goto: 'rw_b_04', text: '（待写）' },
          lose: { effects: ['damage 2d6'], goto: 'rw_b_04', text: '（待写）' },
        },
      },
    },
    {
      text: '先叫先知达瓦尔来按',
      effects: ['flag called_dah'],
      combat: {
        title: '排队的广场',
        intro: '（待写）',
        enemies: [{ id: 's1563_sicrheior' }, { id: 's1563_gate_guard', n: 3 }],
        specials: [
          {
            id: 'sp1',
            name: '叫排队的人把桌子竖起来当盾',
            desc: '满广场都是长桌。',
            check: { skill: 'persuasion', dc: 14 },
            success: { text: '（待写）', applyAll: { cond: 'slowed', turns: 2 } },
            fail: { text: '（待写）' },
          },
        ],
        fleeable: false,
        beats: [{ when: 'round 2', text: ['（待写）'] }, { when: 'foe 50%', end: 'win', text: ['（待写）'] }],
        win: { goto: 'rw_b_04', text: '（待写）' },
        lose: { effects: ['damage 2d6'], goto: 'rw_b_04', text: '（待写）' },
      },
    },
  ],
},

rw_b_04: {
  id: 'rw_b_04',
  title: '坐',
  text: ['（待写）'],
  first: ['item +s1563_register', { if: 'item.s1563_note < 1', then: ['item +s1563_note'] }],
  choices: [
    { text: '把半顶王冠朝他扔过去：接着', if: '!flag.t_rw_b_04_2 && flag.b_kept_crown', effects: ['flag t_rw_b_04_2'], once: true, result: ['（待写）'] },
    { text: '问他：你抹掉的那个名字，你还记得吗？', if: '!flag.t_rw_b_04_2', effects: ['flag t_rw_b_04_2'], once: true, result: ['（待写）'] },
    {
      text: '直接扑上去抢绳子',
      if: '!flag.t_rw_b_04_2',
      check: { skill: 'athletics', dc: 17 },
      ok: { text: '（待写）', effects: ['flag t_rw_b_04_2'] },
      fail: { text: '（待写）', effects: ['damage 3d6', 'flag t_rw_b_04_2'] },
      once: true,
    },
    {
      text: '一脚把椅子踢到他膝弯后面：坐',
      if: 'flag.t_rw_b_04_2 && !flag.t_rw_b_04_3',
      effects: [{ if: '!flag.called_cala', then: ['flag called_cala'] }],
      combat: {
        title: '塔顶',
        intro: '（待写）',
        enemies: [{ id: 's1563_cala' }, { id: 's1563_gate_guard' }],
        fleeable: false,
        beats: [
          { when: 'round 3', dmgFoes: '2d6', dmgParty: '1d6', text: ['（待写）'] },
          { when: 'foe 60%', applyParty: { cond: 'frightened', turns: 1 }, text: ['（待写）'] },
          { when: 'foe 30%', applyFoes: { cond: 'slowed', turns: 2 }, text: ['（待写）'] },
        ],
        win: { effects: ['flag t_rw_b_04_3'], goto: 'rw_b_04', text: '（待写）' },
        lose: { effects: ['damage 3d6', 'flag t_rw_b_04_3'], goto: 'rw_b_04', text: '（待写）' },
      },
    },
    { text: '叫醒他，让他自己按，按完接着记名字', if: 'flag.t_rw_b_04_3', effects: ['flag cala_spared'], goto: 'rw_b_05' },
    { text: '握着他的手按完，让他睡在里面变下去', if: 'flag.t_rw_b_04_3', effects: ['flag cala_turned'], goto: 'rw_b_05' },
    { text: '叫醒他按完手印，再给他一刀', if: 'flag.t_rw_b_04_3', effects: ['flag cala_dead'], goto: 'rw_b_05' },
  ],
},

rw_b_05: {
  id: 'rw_b_05',
  title: '只差一户',
  text: ['（待写）'],
  choices: [
    { text: '铺开借据：把手放上去，再比一次', if: '!flag.t_rw_b_05_2', effects: ['flag t_rw_b_05_2'], once: true, result: ['（待写）'] },
    { text: '问她：你答应的那个春天，是哪一年的春天？', if: '!flag.t_rw_b_05_2', effects: ['flag t_rw_b_05_2'], once: true, result: ['（待写）'] },
    { text: '什么也不说，把她的右手攥住', if: '!flag.t_rw_b_05_2 && flag.ring_warmed', effects: ['flag t_rw_b_05_2'], once: true, result: ['（待写）'] },
    {
      text: '掀开地板，对下面喊：艾莉莎，你自己说！',
      if: 'flag.t_rw_b_05_2 && !flag.t_rw_b_05_3',
      effects: [{ if: '!flag.called_lith', then: ['flag called_lith'] }, 'flag t_rw_b_05_3'],
      once: true,
      result: ['（待写）'],
    },
    { text: '把手伸进地缝：手给我', if: 'flag.t_rw_b_05_3', effects: ['flag rw_won', 'flag rw_b_won'], goto: 'rw_b_06' },
    { text: '对莉希尔说：你去接，你答应过的', if: 'flag.t_rw_b_05_3', effects: ['flag rw_won', 'flag rw_b_won'], goto: 'rw_b_06' },
  ],
},

rw_b_06: {
  id: 'rw_b_06',
  title: '雪落了',
  text: ['（待写）'],
  choices: [
    { text: '站到城门口，先喊自己的亲人', if: '!flag.t_rw_b_06_2', effects: ['flag first_call_pv', 'flag t_rw_b_06_2'], once: true, result: ['（待写）'] },
    { text: '先喊莎妮亚', if: '!flag.t_rw_b_06_2', effects: ['flag first_call_shaniya', 'flag t_rw_b_06_2'], once: true, result: ['（待写）'] },
    { text: '先替最前面那个孩子喊他妈妈', if: '!flag.t_rw_b_06_2', effects: ['flag first_call_kid', 'flag t_rw_b_06_2'], once: true, result: ['（待写）'] },
    {
      text: '喊最后剩下的那一个：阿尔达里安',
      if: 'flag.t_rw_b_06_2 && !flag.t_rw_b_06_3',
      effects: ['flag kayd_forgiven', 'flag t_rw_b_06_3'],
      once: true,
      result: ['（待写）'],
    },
    {
      text: '工坊的旧账：当众砸了刻着自己符纹的母模',
      if: "flag.t_rw_b_06_3 && origin == 'craft'",
      tag: '工坊',
      effects: ['flag pv_done', 'flag ise_back'],
      goto: 'rw_b_end',
    },
    {
      text: '锁链的旧账：当众喊出自己的真名，把歌唱完',
      if: "flag.t_rw_b_06_3 && origin == 'chain'",
      tag: '锁链',
      effects: ['flag pv_done', 'flag sawen_back'],
      goto: 'rw_b_end',
    },
    {
      text: '血林的旧账：把手掌伸给瑟那，让她喝那一口',
      if: "flag.t_rw_b_06_3 && origin == 'coast'",
      tag: '血林',
      effects: ['flag pv_done', 'flag sena_paid'],
      goto: 'rw_b_end',
    },
  ],
},

rw_b_end: {
  id: 'rw_b_end',
  title: '自己来按',
  text: ['（待写）'],
  first: [
    'codex new_world',
    'codex coalition',
    'quest q_main_b done',
    {
      if: 'flag.pv_done',
      then: [
        { if: "origin == 'craft'", then: ['quest q_craft done'] },
        { if: "origin == 'chain'", then: ['quest q_chain done'] },
        { if: "origin == 'coast'", then: ['quest q_coast done'] },
      ],
    },
  ],
  enter: ['flag fin_own_hand'],
  ending: 'own_hand',
},

gd_b_01: {
  id: 'gd_b_01',
  title: '谁喊的放箭',
  chapter: '神的改写 · 谁说的谁担',
  text: ['（待写）'],
  choices: [
    { text: '走慢一点，让每个人都把自己的上司喊清楚', if: 'is.god', goto: 'gd_b_02' },
    { text: '问凯德：命令你也听见了，你怎么没射', if: 'is.god', goto: 'gd_b_02' },
    { text: '径直走到卡拉桑杜尔面前，问他：名册呢', if: 'is.god', goto: 'gd_b_02' },
    {
      text: '回去，照原来的路走',
      if: '!is.god && flag.gd_from_a1',
      goto: 'a1_12',
      effects: ['unflag rt_b', 'unflag rt_c', 'unflag rt_g', 'unflag gd_from_a1'],
    },
    { text: '回去接着办没办完的事', if: '!is.god && flag.gd_from_a2', goto: 'a2b_07', effects: ['unflag gd_from_a2'] },
    { text: '回到宫顶的火那里去', if: '!is.god && flag.gd_from_f', goto: 'f_b_02', effects: ['unflag gd_from_f'] },
    { text: '退回大殿，从长计议', if: '!is.god && !flag.gd_from_a1 && !flag.gd_from_a2 && !flag.gd_from_f', goto: 'a3b_09', effects: ['unflag gd_from_a3'] },
  ],
},

gd_b_02: {
  id: 'gd_b_02',
  title: '名册',
  text: ['（待写）'],
  first: ['quest q_main_b stage 4'],
  choices: [
    { text: '对手印说：谁说的，回谁身上去', effects: ['flag gd_won', 'flag gd_b_won', 'flag cala_spared'], goto: 'gd_b_03' },
    { text: '先叫卡拉桑杜尔一个一个念，念到谁，谁的手就白', effects: ['flag gd_won', 'flag gd_b_won', 'flag cala_spared'], goto: 'gd_b_03' },
    { text: '把椅子推到他后面：坐', effects: ['flag gd_won', 'flag gd_b_won', 'flag cala_turned'], goto: 'gd_b_03' },
  ],
},

gd_b_03: {
  id: 'gd_b_03',
  title: '国王修桥',
  text: ['（待写）'],
  choices: [
    { text: '定规矩：谁答应的谁动手，不许找人代', goto: 'gd_b_04' },
    { text: '欠了谁的，就由谁来验收', goto: 'gd_b_04' },
    { text: '让欠得最久的那个先来讨', goto: 'gd_b_04' },
  ],
},

gd_b_04: {
  id: 'gd_b_04',
  title: '揭皮',
  text: ['（待写）'],
  choices: [
    { text: '先揭老柯尔那张', if: '!flag.t_gd_b_04_2', effects: ['flag t_gd_b_04_2'], once: true, result: ['（待写）'] },
    { text: '先揭最高处朝着林子的那张', if: '!flag.t_gd_b_04_2', effects: ['flag t_gd_b_04_2'], once: true, result: ['（待写）'] },
    { text: '对凯德说：她在墙后面，你喊', if: 'flag.t_gd_b_04_2', effects: ['unflag gurzan_dead', 'unflag gurzan_left'], goto: 'gd_b_05' },
    { text: '对墙后面说：蕾雅，出来骂他', if: 'flag.t_gd_b_04_2', effects: ['unflag gurzan_dead', 'unflag gurzan_left'], goto: 'gd_b_05' },
  ],
},

gd_b_05: {
  id: 'gd_b_05',
  title: '雪停了',
  text: ['（待写）'],
  choices: [
    { text: '告诉她：雪停了', if: '!flag.t_gd_b_05_2', effects: ['flag t_gd_b_05_2'], once: true, result: ['（待写）'] },
    { text: '告诉她：还在下，出来看', if: '!flag.t_gd_b_05_2', effects: ['flag t_gd_b_05_2'], once: true, result: ['（待写）'] },
    {
      text: '让莉希尔守河口，谁来借地都由她把话说清楚',
      if: 'flag.t_gd_b_05_2 && !flag.t_gd_b_05_3',
      effects: ['flag lith_general', 'flag t_gd_b_05_3'],
      once: true,
      result: ['（待写）'],
    },
    {
      text: '让莉希尔替艾莉莎洗七十年的衣裳',
      if: 'flag.t_gd_b_05_2 && !flag.t_gd_b_05_3',
      effects: ['flag lith_captive', 'flag t_gd_b_05_3'],
      once: true,
      result: ['（待写）'],
    },
    { text: '问艾莉莎：你说怎么办？', if: 'flag.t_gd_b_05_2 && !flag.t_gd_b_05_3', effects: ['flag lie_kept', 'flag t_gd_b_05_3'], once: true, result: ['（待写）'] },
    {
      text: '工坊的旧账：当众砸了刻着自己符纹的母模',
      if: "flag.t_gd_b_05_3 && origin == 'craft'",
      tag: '工坊',
      effects: ['unflag shaniya_dead', 'flag pv_done', 'flag ise_back'],
      goto: 'gd_b_end',
    },
    {
      text: '锁链的旧账：当众喊出自己的真名，把歌唱完',
      if: "flag.t_gd_b_05_3 && origin == 'chain'",
      tag: '锁链',
      effects: ['unflag shaniya_dead', 'flag pv_done', 'flag sawen_back'],
      goto: 'gd_b_end',
    },
    {
      text: '血林的旧账：把手掌伸给瑟那，让她喝那一口',
      if: "flag.t_gd_b_05_3 && origin == 'coast'",
      tag: '血林',
      effects: ['unflag shaniya_dead', 'flag pv_done', 'flag sena_paid'],
      goto: 'gd_b_end',
    },
  ],
},

gd_b_end: {
  id: 'gd_b_end',
  title: '谁说的谁担',
  text: ['（待写）'],
  first: [
    'codex new_world',
    'codex coalition',
    'quest q_main_b done',
    {
      if: 'flag.pv_done',
      then: [
        { if: "origin == 'craft'", then: ['quest q_craft done'] },
        { if: "origin == 'chain'", then: ['quest q_chain done'] },
        { if: "origin == 'coast'", then: ['quest q_coast done'] },
      ],
    },
  ],
  enter: ['flag fin_who_spoke'],
  ending: 'who_spoke',
},

};
