export const SCENES = {

rw_c_01: {
  id: 'rw_c_01',
  title: '牙先长出来了',
  chapter: '凡人改写 · 一人替两万',
  text: ['（待写）'],
  first: ['level 10', 'rest long', 'quest q_main_c stage 4'],
  choices: [
    { text: '把两半王冠扣在艾莉莎头上：押在你这里，我回来取', effects: ['flag c_pawned', 'rep blade -1'], goto: 'rw_c_02' },
    { text: '留下小号手，隔着冰陪艾莉莎说话', effects: ['flag c_horn'], goto: 'rw_c_02' },
    {
      text: '一剑砍过去，抢下洞口',
      check: { skill: 'athletics', dc: 17 },
      ok: { text: '（待写）', effects: ['rep blade +1'], goto: 'rw_c_02' },
      fail: { text: '（待写）', effects: ['damage 2d8'], goto: 'rw_c_02' },
    },
    { text: '告诉莉希尔：你怕的那一步，我刚才走了', if: 'flag.love_lithiel', goto: 'rw_c_02' },
  ],
},

rw_c_02: {
  id: 'rw_c_02',
  title: '夜夺旗舰',
  text: ['（待写）'],
  choices: [
    {
      text: '掀了桌子',
      combat: {
        title: '上将的餐桌',
        intro: '（待写）',
        enemies: [{ id: 's1563_admiral' }, { id: 's1563_marine', n: 3 }],
        specials: [
          {
            id: 'sp1',
            name: '掀翻长桌',
            desc: '十二道菜全摆在桌上，还有滚烫的汤。',
            check: { skill: 'athletics', dc: 15 },
            success: { text: '（待写）', dmgAll: '3d6', type: 'fire' },
            fail: { text: '（待写）' },
          },
        ],
        fleeable: false,
        beats: [
          { when: 'round 3', dmgFoes: '2d6', applyFoes: { cond: 'prone', turns: 1 }, text: ['（待写）'] },
          { when: 'foe 50%', applyParty: { cond: 'blinded', turns: 1 }, text: ['（待写）'] },
          { when: 'foe 20%', end: 'win', text: ['（待写）'] },
        ],
        win: { goto: 'rw_c_03', text: '（待写）' },
        lose: { effects: ['damage 3d6'], goto: 'rw_c_03', text: '（待写）' },
      },
    },
    {
      text: '坐下来陪他吃，把话头拖长',
      check: { skill: 'deception', alt: ['performance'], dc: 16 },
      ok: {
        text: '（待写）',
        combat: {
          title: '上将的餐桌',
          intro: '（待写）',
          enemies: [{ id: 's1563_admiral' }, { id: 's1563_marine' }],
          specials: [
            {
              id: 'sp1',
              name: '掀翻长桌',
              desc: '十二道菜全摆在桌上，还有滚烫的汤。',
              check: { skill: 'athletics', dc: 15 },
              success: { text: '（待写）', dmgAll: '3d6', type: 'fire' },
              fail: { text: '（待写）' },
            },
          ],
          fleeable: false,
          beats: [
            { when: 'round 3', dmgFoes: '2d6', applyFoes: { cond: 'prone', turns: 1 }, text: ['（待写）'] },
            { when: 'foe 50%', applyParty: { cond: 'blinded', turns: 1 }, text: ['（待写）'] },
            { when: 'foe 20%', end: 'win', text: ['（待写）'] },
          ],
          win: { goto: 'rw_c_03', text: '（待写）' },
          lose: { effects: ['damage 3d6'], goto: 'rw_c_03', text: '（待写）' },
        },
      },
      fail: {
        text: '（待写）',
        effects: ['world war +1'],
        combat: {
          title: '上将的餐桌',
          intro: '（待写）',
          enemies: [{ id: 's1563_admiral' }, { id: 's1563_marine', n: 3 }],
          specials: [
            {
              id: 'sp1',
              name: '掀翻长桌',
              desc: '十二道菜全摆在桌上，还有滚烫的汤。',
              check: { skill: 'athletics', dc: 15 },
              success: { text: '（待写）', dmgAll: '3d6', type: 'fire' },
              fail: { text: '（待写）' },
            },
          ],
          fleeable: false,
          beats: [
            { when: 'round 3', dmgFoes: '2d6', applyFoes: { cond: 'prone', turns: 1 }, text: ['（待写）'] },
            { when: 'foe 50%', applyParty: { cond: 'blinded', turns: 1 }, text: ['（待写）'] },
            { when: 'foe 20%', end: 'win', text: ['（待写）'] },
          ],
          win: { goto: 'rw_c_03', text: '（待写）' },
          lose: { effects: ['damage 3d6'], goto: 'rw_c_03', text: '（待写）' },
        },
      },
    },
    {
      text: '朝海上晃三下灯，叫上校撞过来',
      if: 'flag.c_colonel',
      combat: {
        title: '上将的餐桌',
        intro: '（待写）',
        enemies: [{ id: 's1563_admiral' }, { id: 's1563_marine', n: 3 }],
        specials: [
          {
            id: 'sp1',
            name: '掀翻长桌',
            desc: '十二道菜全摆在桌上，还有滚烫的汤。',
            check: { skill: 'athletics', dc: 15 },
            success: { text: '（待写）', dmgAll: '3d6', type: 'fire' },
            fail: { text: '（待写）' },
          },
        ],
        fleeable: false,
        beats: [
          { when: 'round 1', applyFoes: { cond: 'prone', turns: 1 }, text: ['（待写）'] },
          { when: 'round 3', dmgFoes: '2d6', applyFoes: { cond: 'prone', turns: 1 }, text: ['（待写）'] },
          { when: 'foe 50%', applyParty: { cond: 'blinded', turns: 1 }, text: ['（待写）'] },
          { when: 'foe 20%', end: 'win', text: ['（待写）'] },
        ],
        win: { goto: 'rw_c_03', text: '（待写）' },
        lose: { effects: ['damage 3d6'], goto: 'rw_c_03', text: '（待写）' },
      },
    },
    {
      text: '举着火把跳进火药舱口：第十二道我来上',
      check: { skill: 'intimidation', dc: 17 },
      ok: {
        text: '（待写）',
        combat: {
          title: '上将的餐桌',
          intro: '（待写）',
          enemies: [{ id: 's1563_admiral' }, { id: 's1563_marine' }],
          specials: [
            {
              id: 'sp1',
              name: '掀翻长桌',
              desc: '十二道菜全摆在桌上，还有滚烫的汤。',
              check: { skill: 'athletics', dc: 15 },
              success: { text: '（待写）', dmgAll: '3d6', type: 'fire' },
              fail: { text: '（待写）' },
            },
          ],
          fleeable: false,
          beats: [
            { when: 'round 3', dmgFoes: '2d6', applyFoes: { cond: 'prone', turns: 1 }, text: ['（待写）'] },
            { when: 'foe 50%', applyParty: { cond: 'blinded', turns: 1 }, text: ['（待写）'] },
            { when: 'foe 20%', end: 'win', text: ['（待写）'] },
          ],
          win: { goto: 'rw_c_03', text: '（待写）' },
          lose: { effects: ['damage 3d6'], goto: 'rw_c_03', text: '（待写）' },
        },
      },
      fail: {
        text: '（待写）',
        effects: ['damage 3d6'],
        combat: {
          title: '上将的餐桌',
          intro: '（待写）',
          enemies: [{ id: 's1563_admiral' }, { id: 's1563_marine', n: 3 }],
          specials: [
            {
              id: 'sp1',
              name: '掀翻长桌',
              desc: '十二道菜全摆在桌上，还有滚烫的汤。',
              check: { skill: 'athletics', dc: 15 },
              success: { text: '（待写）', dmgAll: '3d6', type: 'fire' },
              fail: { text: '（待写）' },
            },
          ],
          fleeable: false,
          beats: [
            { when: 'round 3', dmgFoes: '2d6', applyFoes: { cond: 'prone', turns: 1 }, text: ['（待写）'] },
            { when: 'foe 50%', applyParty: { cond: 'blinded', turns: 1 }, text: ['（待写）'] },
            { when: 'foe 20%', end: 'win', text: ['（待写）'] },
          ],
          win: { goto: 'rw_c_03', text: '（待写）' },
          lose: { effects: ['damage 3d6'], goto: 'rw_c_03', text: '（待写）' },
        },
      },
    },
  ],
},

rw_c_03: {
  id: 'rw_c_03',
  title: '拖着战舰回家',
  text: ['（待写）'],
  choices: [
    { text: '一步一个脚印走到她面前', goto: 'rw_c_04' },
    { text: '先叫旗舰一百二十门炮一起开', effects: ['flag t_guns', 'world war +1', 'rep blade -1'], goto: 'rw_c_04' },
    { text: '把剑扔在船上，空着手走过去', effects: ['rep hero +2'], goto: 'rw_c_04' },
    { text: '先把凯德背回船上，再走第二趟', effects: ['flag t_right', 'damage 1d8'], goto: 'rw_c_04' },
  ],
},

rw_c_04: {
  id: 'rw_c_04',
  title: '决斗',
  text: ['（待写）'],
  choices: [
    {
      text: '照她教的，一招一招跟她拆',
      if: '!flag.t_duel_done',
      combat: {
        title: '冰上',
        intro: '（待写）',
        enemies: [{ id: 's1563_lithiel' }],
        specials: [
          {
            id: 'sp1',
            name: '朝她右边砍，凯德说她右边慢',
            desc: '她换手的时候，右边会空出来。',
            check: { skill: 'athletics', dc: 16 },
            success: { text: '（待写）', dmgAll: '3d8' },
            fail: { text: '（待写）' },
          },
        ],
        fleeable: false,
        beats: [
          { when: 'round 1', applyFoes: { cond: 'slowed', turns: 1 }, text: ['（待写）'] },
          { when: 'foe 60%', applyParty: { cond: 'restrained', turns: 1 }, text: ['（待写）'] },
          { when: 'foe 30%', applyFoes: { cond: 'reckless', turns: 3 }, text: ['（待写）'] },
          { when: 'hero 40%', applyParty: { cond: 'focused', turns: 3 }, text: ['（待写）'] },
        ],
        win: { effects: ['flag t_duel_done'], goto: 'rw_c_04', text: '（待写）' },
        lose: { effects: ['damage 3d6', 'flag t_duel_done'], goto: 'rw_c_04', text: '（待写）' },
      },
    },
    {
      text: '把左肩送上去，先让她刺中',
      if: '!flag.t_duel_done',
      check: { abil: 'con', dc: 17, save: true },
      ok: {
        text: '（待写）',
        effects: ['damage 2d6'],
        combat: {
          title: '冰上',
          intro: '（待写）',
          enemies: [{ id: 's1563_lithiel' }],
          specials: [
            {
              id: 'sp1',
              name: '朝她右边砍，凯德说她右边慢',
              desc: '她换手的时候，右边会空出来。',
              check: { skill: 'athletics', dc: 16 },
              success: { text: '（待写）', dmgAll: '3d8' },
              fail: { text: '（待写）' },
            },
          ],
          fleeable: false,
          beats: [
            { when: 'round 1', applyFoes: { cond: 'slowed', turns: 1 }, text: ['（待写）'] },
            { when: 'round 1', dmgFoes: '12d8', text: ['（待写）'] },
            { when: 'foe 60%', applyParty: { cond: 'restrained', turns: 1 }, text: ['（待写）'] },
            { when: 'foe 30%', applyFoes: { cond: 'reckless', turns: 3 }, text: ['（待写）'] },
            { when: 'hero 40%', applyParty: { cond: 'focused', turns: 3 }, text: ['（待写）'] },
          ],
          win: { effects: ['flag t_duel_done'], goto: 'rw_c_04', text: '（待写）' },
          lose: { effects: ['damage 3d6', 'flag t_duel_done'], goto: 'rw_c_04', text: '（待写）' },
        },
      },
      fail: {
        text: '（待写）',
        effects: ['damage 3d8'],
        combat: {
          title: '冰上',
          intro: '（待写）',
          enemies: [{ id: 's1563_lithiel' }],
          specials: [
            {
              id: 'sp1',
              name: '朝她右边砍，凯德说她右边慢',
              desc: '她换手的时候，右边会空出来。',
              check: { skill: 'athletics', dc: 16 },
              success: { text: '（待写）', dmgAll: '3d8' },
              fail: { text: '（待写）' },
            },
          ],
          fleeable: false,
          beats: [
            { when: 'round 1', applyFoes: { cond: 'slowed', turns: 1 }, text: ['（待写）'] },
            { when: 'foe 60%', applyParty: { cond: 'restrained', turns: 1 }, text: ['（待写）'] },
            { when: 'foe 30%', applyFoes: { cond: 'reckless', turns: 3 }, text: ['（待写）'] },
            { when: 'hero 40%', applyParty: { cond: 'focused', turns: 3 }, text: ['（待写）'] },
          ],
          win: { effects: ['flag t_duel_done'], goto: 'rw_c_04', text: '（待写）' },
          lose: { effects: ['damage 3d6', 'flag t_duel_done'], goto: 'rw_c_04', text: '（待写）' },
        },
      },
      once: true,
    },
    {
      text: '当着两万人喊：按手印的是艾莉莎，还关在宝座下！',
      if: '!flag.t_duel_done',
      combat: {
        title: '冰上',
        intro: '（待写）',
        enemies: [{ id: 's1563_lithiel' }],
        specials: [
          {
            id: 'sp1',
            name: '朝她右边砍，凯德说她右边慢',
            desc: '她换手的时候，右边会空出来。',
            check: { skill: 'athletics', dc: 16 },
            success: { text: '（待写）', dmgAll: '3d8' },
            fail: { text: '（待写）' },
          },
        ],
        fleeable: false,
        beats: [
          { when: 'round 1', applyFoes: { cond: 'slowed', turns: 1 }, text: ['（待写）'] },
          { when: 'round 1', applyFoes: { cond: 'reckless', turns: 5 }, text: ['（待写）'] },
          { when: 'foe 60%', applyParty: { cond: 'restrained', turns: 1 }, text: ['（待写）'] },
          { when: 'foe 30%', applyFoes: { cond: 'reckless', turns: 3 }, text: ['（待写）'] },
          { when: 'hero 40%', applyParty: { cond: 'focused', turns: 3 }, text: ['（待写）'] },
        ],
        win: { effects: ['flag t_duel_done'], goto: 'rw_c_04', text: '（待写）' },
        lose: { effects: ['damage 3d6', 'flag t_duel_done'], goto: 'rw_c_04', text: '（待写）' },
      },
    },
    { text: '押她去见艾莉莎：你自己跟她说', if: 'flag.t_duel_done', effects: ['flag lith_captive'], goto: 'rw_c_05' },
    { text: '把断剑递还给她：接着守，听我的', if: 'flag.t_duel_done', effects: ['flag lith_general'], goto: 'rw_c_05' },
    { text: '把手伸给她：打完了，跟我回家', if: 'flag.t_duel_done && flag.love_lithiel', effects: ['flag lith_wed'], goto: 'rw_c_05' },
    { text: '一剑刺下去：替那十一个人', if: 'flag.t_duel_done', effects: ['flag lith_dead'], goto: 'rw_c_05' },
  ],
},

rw_c_05: {
  id: 'rw_c_05',
  title: '坐进树里',
  text: ['（待写）'],
  first: [{ if: 'item.s1563_crown < 1', then: ['item +s1563_crown'] }],
  choices: [
    { text: '把那个孩子抱起来还给他娘，自己跳进树根里', if: '!flag.t_rw_c_05_2', effects: ['flag t_rw_c_05_2'], once: true, result: ['（待写）'] },
    { text: '对莉希尔说：你来拉她，你欠她这一下', if: '!flag.t_rw_c_05_2 && !flag.lith_dead', effects: ['flag t_rw_c_05_2'], once: true, result: ['（待写）'] },
    { text: '当着所有人认账：我说过带三千人回家，没做到', if: 'flag.t_rw_c_05_2', effects: ['flag rw_won', 'flag rw_c_won'], goto: 'rw_c_06' },
    { text: '念出前面十一个人的名字，最后念艾莉莎', if: 'flag.t_rw_c_05_2 && flag.c_eleven', effects: ['flag rw_won', 'flag rw_c_won'], goto: 'rw_c_06' },
    { text: '接过凯德递来的锉刀：长就长，每天早上锉', if: 'flag.t_rw_c_05_2', effects: ['flag rw_won', 'flag rw_c_won'], goto: 'rw_c_06' },
  ],
},

rw_c_06: {
  id: 'rw_c_06',
  title: '第一次上朝',
  text: ['（待写）'],
  choices: [
    { text: '自己先按：今天说的话没做到，我第一个长牙', if: '!flag.t_rw_c_06_2', effects: ['flag t_rw_c_06_2'], once: true, result: ['（待写）'] },
    { text: '把殿门关上：想走可以，先把昨天的话再说一遍', if: '!flag.t_rw_c_06_2', effects: ['flag t_rw_c_06_2'], once: true, result: ['（待写）'] },
    { text: '叫刽子手哈根扛着斧子站到红盏旁边', if: '!flag.t_rw_c_06_2', effects: ['flag t_rw_c_06_2'], once: true, result: ['（待写）'] },
    {
      text: '先喊自己的亲人',
      if: 'flag.t_rw_c_06_2 && !flag.t_rw_c_06_3',
      effects: ['flag first_call_pv', 'flag t_rw_c_06_3'],
      once: true,
      result: ['（待写）'],
    },
    {
      text: '先喊莎妮亚',
      if: 'flag.t_rw_c_06_2 && !flag.t_rw_c_06_3',
      effects: ['flag first_call_shaniya', 'flag t_rw_c_06_3'],
      once: true,
      result: ['（待写）'],
    },
    {
      text: '先替那个九岁的孩子喊他妈妈',
      if: 'flag.t_rw_c_06_2 && !flag.t_rw_c_06_3',
      effects: ['flag first_call_kid', 'flag t_rw_c_06_3'],
      once: true,
      result: ['（待写）'],
    },
    {
      text: '工坊的旧账：当众砸了刻着自己符纹的母模',
      if: "flag.t_rw_c_06_3 && origin == 'craft'",
      tag: '工坊',
      effects: ['flag pv_done', 'flag ise_back'],
      goto: 'rw_c_end',
    },
    {
      text: '锁链的旧账：当众喊出自己的真名，把歌唱完',
      if: "flag.t_rw_c_06_3 && origin == 'chain'",
      tag: '锁链',
      effects: ['flag pv_done', 'flag sawen_back'],
      goto: 'rw_c_end',
    },
    {
      text: '血林的旧账：把手掌伸给瑟那，让她喝那一口',
      if: "flag.t_rw_c_06_3 && origin == 'coast'",
      tag: '血林',
      effects: ['flag pv_done', 'flag sena_paid'],
      goto: 'rw_c_end',
    },
  ],
},

rw_c_end: {
  id: 'rw_c_end',
  title: '一人替两万',
  text: ['（待写）'],
  first: [
    'codex new_world',
    'codex coalition',
    'quest q_main_c done',
    {
      if: 'flag.pv_done',
      then: [
        { if: "origin == 'craft'", then: ['quest q_craft done'] },
        { if: "origin == 'chain'", then: ['quest q_chain done'] },
        { if: "origin == 'coast'", then: ['quest q_coast done'] },
      ],
    },
  ],
  enter: ['flag fin_one_for_all'],
  ending: 'one_for_all',
},

gd_c_01: {
  id: 'gd_c_01',
  title: '坐',
  chapter: '神的改写 · 还进港吗',
  text: ['（待写）'],
  choices: [
    { text: '坐稳了，问他们：还有谁要说话？', if: 'is.god', goto: 'gd_c_02' },
    { text: '叫满殿的人都坐下', if: 'is.god', goto: 'gd_c_02' },
    { text: '把椅子让给卡拉桑杜尔：你累了，你先坐', if: 'is.god && (flag.gd_from_a1 || flag.gd_from_a2)', goto: 'gd_c_02' },
    {
      text: '回去，照原来的路走',
      if: '!is.god && flag.gd_from_a1',
      goto: 'a1_12',
      effects: ['unflag rt_b', 'unflag rt_c', 'unflag rt_g', 'unflag gd_from_a1'],
    },
    { text: '回去接着办没办完的事', if: '!is.god && flag.gd_from_a2', goto: 'a2c_07', effects: ['unflag gd_from_a2'] },
    { text: '回到大殿的水里去', if: '!is.god && flag.gd_from_f', goto: 'f_c_02', effects: ['unflag gd_from_f'] },
    { text: '退回洞口，从长计议', if: '!is.god && !flag.gd_from_a1 && !flag.gd_from_a2 && !flag.gd_from_f', goto: 'a3c_09', effects: ['unflag gd_from_a3'] },
  ],
},

gd_c_02: {
  id: 'gd_c_02',
  title: '这条命是我的',
  text: ['（待写）'],
  first: ['quest q_main_c stage 4'],
  choices: [
    { text: '把断掉的那截递还给她：接着守城', effects: ['flag lith_general'], goto: 'gd_c_03' },
    { text: '把她拎起来：你领路，自己去跟艾莉莎说', effects: ['flag lith_captive'], goto: 'gd_c_03' },
    { text: '摘了她的手套，把那只手焐热', if: 'flag.love_lithiel', effects: ['flag lith_wed'], goto: 'gd_c_03' },
    { text: '把她身上的冰收走，她会死', effects: ['flag lith_dead'], goto: 'gd_c_03' },
  ],
},

gd_c_03: {
  id: 'gd_c_03',
  title: '连城一起拿走',
  text: ['（待写）'],
  choices: [
    { text: '弯下腰，把塞拉连树带城拿起来', effects: ['flag gd_won', 'flag gd_c_won', 'unflag gurzan_dead', 'unflag gurzan_left'], goto: 'gd_c_04' },
    { text: '拉着艾莉莎的手，城跟着人一起往上走', effects: ['flag gd_won', 'flag gd_c_won', 'unflag gurzan_dead', 'unflag gurzan_left'], goto: 'gd_c_04' },
    { text: '叫瑟那站到城墙上来，一起升上去看看', effects: ['flag gd_won', 'flag gd_c_won', 'unflag gurzan_dead', 'unflag gurzan_left'], goto: 'gd_c_04' },
  ],
},

gd_c_04: {
  id: 'gd_c_04',
  title: '还进港吗',
  text: ['（待写）'],
  choices: [
    { text: '低头问他：还进港吗？', goto: 'gd_c_05' },
    { text: '让他打完这一轮', goto: 'gd_c_05' },
    { text: '把他的旗舰从水里拎起来，放到塞拉的广场上', goto: 'gd_c_05' },
    { text: '叫他把艾利安德岛原样还回去，一只鸡也不许少', if: 'flag.gd_from_a3 || flag.gd_from_f', goto: 'gd_c_05' },
  ],
},

gd_c_05: {
  id: 'gd_c_05',
  title: '三十五万金冠',
  text: ['（待写）'],
  choices: [
    { text: '告诉他：岛，我们买回来了', if: '!flag.t_gd_c_05_2', effects: ['flag t_gd_c_05_2'], once: true, result: ['（待写）'] },
    { text: '叫公爵把手按上去说一遍：这座岛归维奈尔人', if: '!flag.t_gd_c_05_2', effects: ['flag t_gd_c_05_2'], once: true, result: ['（待写）'] },
    { text: '问跪在海边的老人：想家了没有？', if: '!flag.t_gd_c_05_2', effects: ['flag t_gd_c_05_2'], once: true, result: ['（待写）'] },
    {
      text: '工坊的旧账：当众砸了刻着自己符纹的母模',
      if: "flag.t_gd_c_05_2 && origin == 'craft'",
      tag: '工坊',
      effects: ['unflag shaniya_dead', 'flag pv_done', 'flag ise_back'],
      goto: 'gd_c_end',
    },
    {
      text: '锁链的旧账：当众喊出自己的真名，把歌唱完',
      if: "flag.t_gd_c_05_2 && origin == 'chain'",
      tag: '锁链',
      effects: ['unflag shaniya_dead', 'flag pv_done', 'flag sawen_back'],
      goto: 'gd_c_end',
    },
    {
      text: '血林的旧账：把手掌伸给瑟那，让她喝那一口',
      if: "flag.t_gd_c_05_2 && origin == 'coast'",
      tag: '血林',
      effects: ['unflag shaniya_dead', 'flag pv_done', 'flag sena_paid'],
      goto: 'gd_c_end',
    },
  ],
},

gd_c_end: {
  id: 'gd_c_end',
  title: '还进港吗',
  text: ['（待写）'],
  first: [
    'codex new_world',
    'codex coalition',
    'quest q_main_c done',
    {
      if: 'flag.pv_done',
      then: [
        { if: "origin == 'craft'", then: ['quest q_craft done'] },
        { if: "origin == 'chain'", then: ['quest q_chain done'] },
        { if: "origin == 'coast'", then: ['quest q_coast done'] },
      ],
    },
  ],
  enter: ['flag fin_still_enter'],
  ending: 'still_enter',
},

};
