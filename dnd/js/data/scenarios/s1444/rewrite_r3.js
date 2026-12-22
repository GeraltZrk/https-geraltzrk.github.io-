// s1444《送神》无冕的凡人改写《空椅》和神的改写《送神》。
// 骨架：正文都是“（待写）”，写手只改文字。选项、旗标、出口按 ROUTES.md 和 SCENES_*.md，改动见 ROUTES.md 末尾的“骨架说明”。
export const SCENES = {
  rw_c_01: {
    id: 'rw_c_01', title: '只有犯人进得去', chapter: '改写 · 无冕', art: 'ev_high_temple_city', loc: '卡斯托纳斯 · 大会门口', date: '1445年卡斯坦月1日',
    first: ['level 9', 'rest long', 'world days =0'],
    text: ['（待写）'],
    choices: [
      { text: '一条比一条喊得响：认！', effects: ['world word +1'], result: ['（待写）'], goto: 'rw_c_02' },
      { text: '你漏了一条：大酋长是我杀的，物证我带来了', effects: ['rep temples -1', 'world word +1'], result: ['（待写）'], goto: 'rw_c_02' },
      { text: '把铁链扯断', tag: '左手', effects: [{ if: '!is.god', then: ['world white +1'] }], result: ['（待写）'], goto: 'rw_c_02' },
      { text: '我是犯人，也是祭司，这里有我一票', tag: '牧师、圣武士', if: "class in ['cleric','paladin']", result: ['（待写）'], goto: 'rw_c_02' },
      { text: '认一条，冲门外敲三下链子', if: 'flag.c_company', result: ['（待写）'], goto: 'rw_c_02' },
    ],
  },
  rw_c_02: {
    id: 'rw_c_02', title: '神殿骑士的枪林', art: 'ev_corinite_war', loc: '卡斯托纳斯 · 大会门厅', date: '1445年卡斯坦月1日',
    text: ['（待写）'],
    choices: [
      {
        text: '扛起按满手印的门板当盾，推着往前顶', if: 'flag.c_pact2', result: ['（待写）'],
        combat: {
          title: '神殿骑士的枪林', intro: '（待写）', enemies: [{ id: 'oswin' }, { id: 'temple_knight', n: 3 }], allies: [{ id: 'gurzan' }],
          beats: [
            { when: 'round 1', applyParty: { cond: 'shielded', turns: 2 }, text: ['（待写）'] },
            { when: 'round 2', text: ['（待写）'] },
            { when: 'round 3', end: 'win', text: ['（待写）'] },
          ],
          fleeable: false, win: { text: ['（待写）'], goto: 'rw_c_03' }, lose: { effects: ['damage 2d6'], text: ['（待写）'], goto: 'rw_c_03' },
        },
      },
      {
        text: '扔了兵器，拿胸口顶着枪尖往前走', effects: ['damage 2d8'], result: ['（待写）'],
        combat: {
          title: '神殿骑士的枪林', intro: '（待写）', enemies: [{ id: 'oswin' }, { id: 'temple_knight', n: 2 }], allies: [{ id: 'gurzan' }],
          beats: [{ when: 'round 2', text: ['（待写）'] }, { when: 'round 3', end: 'win', text: ['（待写）'] }], fleeable: false,
          win: { text: ['（待写）'], goto: 'rw_c_03' }, lose: { effects: ['damage 2d6'], text: ['（待写）'], goto: 'rw_c_03' },
        },
      },
      {
        text: '一把攥住十几支枪尖，往地上一按', tag: '左手', effects: [{ if: '!is.god', then: ['world white +1'] }], result: ['（待写）'],
        combat: {
          title: '神殿骑士的枪林', intro: '（待写）', enemies: [{ id: 'oswin' }, { id: 'temple_knight', n: 3 }], allies: [{ id: 'gurzan' }],
          beats: [
            { when: 'round 1', applyFoes: { cond: 'prone', turns: 1 }, text: ['（待写）'] },
            { when: 'round 2', text: ['（待写）'] },
            { when: 'round 3', end: 'win', text: ['（待写）'] },
          ],
          fleeable: false, win: { text: ['（待写）'], goto: 'rw_c_03' }, lose: { effects: ['damage 2d6'], text: ['（待写）'], goto: 'rw_c_03' },
        },
      },
      {
        text: '让戴孝的人先走：看他们扎不扎', check: { skill: 'persuasion', dc: 15 },
        ok: {
          text: ['（待写）'],
          combat: {
            title: '神殿骑士的枪林', intro: '（待写）', enemies: [{ id: 'oswin' }, { id: 'temple_knight', n: 3 }], allies: [{ id: 'gurzan' }],
            beats: [
              { when: 'round 1', applyFoes: { cond: 'dazed', turns: 1 }, text: ['（待写）'] },
              { when: 'round 2', text: ['（待写）'] },
              { when: 'round 3', end: 'win', text: ['（待写）'] },
            ],
            fleeable: false, win: { text: ['（待写）'], goto: 'rw_c_03' }, lose: { effects: ['damage 2d6'], text: ['（待写）'], goto: 'rw_c_03' },
          },
        },
        fail: {
          text: ['（待写）'], effects: ['rep temples -2'],
          combat: {
            title: '神殿骑士的枪林', intro: '（待写）', enemies: [{ id: 'oswin' }, { id: 'temple_knight', n: 3 }], allies: [{ id: 'gurzan' }],
            beats: [{ when: 'round 2', text: ['（待写）'] }, { when: 'round 3', end: 'win', text: ['（待写）'] }], fleeable: false,
            win: { text: ['（待写）'], goto: 'rw_c_03' }, lose: { effects: ['damage 2d6'], text: ['（待写）'], goto: 'rw_c_03' },
          },
        },
      },
    ],
  },
  rw_c_03: {
    id: 'rw_c_03', title: '摄政，是替谁管着', art: 'ev_castellos_is_dead', loc: '卡斯托纳斯 · 大会厅', date: '1445年卡斯坦月1日',
    text: ['（待写）'],
    choices: [
      {
        text: '把壁画的拓片铺在地上，让他们自己走过来看', if: 'flag.c_rubbing', effects: ['flag rw_won', 'flag rw_c_won', 'world word =10'], result: ['（待写）'],
        goto: 'rw_c_04',
      },
      { text: '把奥斯温的手按在神王像断掉的肩膀上：你说，他活着', effects: ['flag rw_won', 'flag rw_c_won', 'world word =10'], result: ['（待写）'], goto: 'rw_c_04' },
      { text: '问奥斯温：您祷告四十年，他回过您吗？', effects: ['flag rw_won', 'flag rw_c_won', 'world word =10'], result: ['（待写）'], goto: 'rw_c_04' },
      {
        text: '自己先把手举起来：我也是祭司。我这里也没有', tag: '牧师、圣武士', if: "class in ['cleric','paladin']",
        effects: ['flag rw_won', 'flag rw_c_won', 'world word =10'], result: ['（待写）'], goto: 'rw_c_04',
      },
    ],
  },
  rw_c_04: {
    id: 'rw_c_04', title: '给神王办丧事', art: 'ev_god_fragment', loc: '卡斯托纳斯 · 大会厅，神王像前', date: '1445年卡斯坦月1日',
    text: ['（待写）'],
    choices: [
      // 第一步
      {
        text: '兽人的归尘礼：磨骨头，念名字', if: '!flag.rc04_b && !flag.rc04_lost', result: ['（待写）'],
        combat: {
          title: '给神王办丧事', intro: '（待写）', enemies: [{ id: 'crow_king_shadow' }],
          beats: [
            { when: 'round 1', applyFoes: { cond: 'blurred', turns: 1 }, text: ['（待写）'] },
            { when: 'round 2', dmgFoes: '3d8 radiant', applyFoes: { cond: 'sundered', turns: 3 }, text: ['（待写）'] },
            { when: 'round 3', dmgFoes: '3d8 radiant', text: ['（待写）'] },
            { when: 'round 4', dmgFoes: '3d8 radiant', text: ['（待写）'] },
          ],
          fleeable: false, noAwe: true, win: { effects: ['flag rc04_b'], text: ['（待写）'], goto: 'rw_c_04' },
          lose: { effects: ['flag rc04_lost'], text: ['（待写）'], goto: 'rw_c_04' },
        },
      },
      {
        text: '人类的安魂词，三百个祭司一起念', if: '!flag.rc04_b && !flag.rc04_lost', result: ['（待写）'],
        combat: {
          title: '给神王办丧事', intro: '（待写）', enemies: [{ id: 'crow_king_shadow' }],
          beats: [
            { when: 'round 1', applyFoes: { cond: 'blurred', turns: 1 }, text: ['（待写）'] },
            { when: 'round 2', dmgFoes: '3d8 radiant', applyFoes: { cond: 'sundered', turns: 3 }, text: ['（待写）'] },
            { when: 'round 3', dmgFoes: '3d8 radiant', text: ['（待写）'] },
            { when: 'round 4', dmgFoes: '3d8 radiant', text: ['（待写）'] },
          ],
          fleeable: false, noAwe: true, win: { effects: ['flag rc04_b'], text: ['（待写）'], goto: 'rw_c_04' },
          lose: { effects: ['flag rc04_lost'], text: ['（待写）'], goto: 'rw_c_04' },
        },
      },
      {
        text: '地精的规矩：算清他欠谁的', if: '!flag.rc04_b && !flag.rc04_lost', result: ['（待写）'],
        combat: {
          title: '给神王办丧事', intro: '（待写）', enemies: [{ id: 'crow_king_shadow' }],
          beats: [
            { when: 'round 1', applyFoes: { cond: 'blurred', turns: 1 }, text: ['（待写）'] },
            { when: 'round 2', dmgFoes: '3d8 radiant', applyFoes: { cond: 'sundered', turns: 3 }, text: ['（待写）'] },
            { when: 'round 3', dmgFoes: '3d8 radiant', text: ['（待写）'] },
            { when: 'round 4', dmgFoes: '3d8 radiant', text: ['（待写）'] },
          ],
          fleeable: false, noAwe: true, win: { effects: ['flag rc04_b'], text: ['（待写）'], goto: 'rw_c_04' },
          lose: { effects: ['flag rc04_lost'], text: ['（待写）'], goto: 'rw_c_04' },
        },
      },
      {
        text: '会哪一样念哪一样', if: '!flag.rc04_b && !flag.rc04_lost', result: ['（待写）'],
        combat: {
          title: '给神王办丧事', intro: '（待写）', enemies: [{ id: 'crow_king_shadow' }],
          beats: [
            { when: 'round 1', applyFoes: { cond: 'blurred', turns: 1 }, text: ['（待写）'] },
            { when: 'round 2', dmgFoes: '3d8 radiant', applyFoes: { cond: 'sundered', turns: 3 }, text: ['（待写）'] },
            { when: 'round 3', dmgFoes: '3d8 radiant', text: ['（待写）'] },
            { when: 'round 4', dmgFoes: '3d8 radiant', text: ['（待写）'] },
          ],
          fleeable: false, noAwe: true, win: { effects: ['flag rc04_b'], text: ['（待写）'], goto: 'rw_c_04' },
          lose: { effects: ['flag rc04_lost'], text: ['（待写）'], goto: 'rw_c_04' },
        },
      },
      { text: '爬起来，接着念', if: '!flag.rc04_b && flag.rc04_lost', effects: ['heal 20', 'flag rc04_b'], result: ['（待写）'], goto: 'rw_c_04' },
      { text: '松手（故事到此结束）', if: '!flag.rc04_b && flag.rc04_lost', effects: ['flag walked_away'], result: ['（待写）'], goto: 'end_cart' },
      // 第二步
      { text: '对他说：你站起来走两步', if: 'flag.rc04_b', effects: ['world white =0', 'companion +tan'], result: ['（待写）'], goto: 'rw_c_05' },
      { text: '叫玛莎婆婆：您来扫', if: 'flag.rc04_b', effects: ['world white =0', 'companion +tan'], result: ['（待写）'], goto: 'rw_c_05' },
    ],
  },
  rw_c_05: {
    id: 'rw_c_05', title: '谁也不许跪', art: 'ev_the_covenant', loc: '卡斯托纳斯 · 大会厅', date: '1445年卡斯坦月1日',
    first: ['level 10'],
    text: ['（待写）'],
    choices: [
      // 第一步
      {
        text: '扛起椅子，放到大门口：谁走累了谁坐', if: '!flag.rc05_b && !flag.rc05_c && !flag.rc05_d', effects: ['flag c_chair_door', 'flag rc05_b'],
        result: ['（待写）'], goto: 'rw_c_05',
      },
      {
        text: '把玛莎婆婆扶起来，按在椅子上：您扫了三十年地，没坐过', if: '!flag.rc05_b && !flag.rc05_c && !flag.rc05_d',
        effects: ['flag c_chair_door', 'flag rc05_b'], result: ['（待写）'], goto: 'rw_c_05',
      },
      {
        text: '把抢扶手的两个人拎开，椅子就放在这里，空着，谁也不许坐', if: '!flag.rc05_b && !flag.rc05_c && !flag.rc05_d',
        effects: ['flag c_chair_kept', 'flag rc05_b'], result: ['（待写）'], goto: 'rw_c_05',
      },
      // 第二步
      {
        text: '喊：谁家的神都行，不许替别人的神说话，也不许替我说！起来！', if: 'flag.rc05_b && !flag.rc05_c && !flag.rc05_d', effects: ['flag c_law_god', 'flag rc05_c'],
        result: ['（待写）'], goto: 'rw_c_05',
      },
      {
        text: '喊：谁种的地归谁！跪着怎么种？', if: 'flag.rc05_b && !flag.rc05_c && !flag.rc05_d', effects: ['flag c_law_land', 'flag rc05_c'],
        result: ['（待写）'], goto: 'rw_c_05',
      },
      {
        text: '喊：死人都埋了，你们跪给谁看？往后吵架可以，别叫死人来吵！', if: 'flag.rc05_b && !flag.rc05_c && !flag.rc05_d',
        effects: ['flag c_law_dead', 'flag rc05_c'], result: ['（待写）'], goto: 'rw_c_05',
      },
      // 第三步
      {
        text: '让多米尼克接着挂那块“冒功”木牌', if: 'flag.rc05_c && !flag.rc05_d', effects: ['flag dominic_placard', 'flag rc05_d'], result: ['（待写）'],
        goto: 'rw_c_05',
      },
      {
        text: '替多米尼克摘了木牌，叫他去瘟疫营端盆', if: 'flag.rc05_c && !flag.rc05_d', effects: ['flag dominic_spared', 'flag rc05_d'], result: ['（待写）'],
        goto: 'rw_c_05',
      },
      // 第四步
      {
        text: '把奥特拉克交给他送出去又活着回来的那几个人', if: 'flag.rc05_d',
        effects: [
          'flag ottrac_dead',
          'flag korgus_gone',
          'unflag korgus_here',
          'item +corin_sword',
          'quest q_korgus done',
          { if: "origin == 'corintar' && !flag.own_done", then: ['flag own_done', 'quest q_o_corintar stage 3', 'quest q_o_corintar done'] },
          { if: "origin == 'sons' && !flag.own_done", then: ['flag own_done', 'quest q_o_sons stage 3', 'quest q_o_sons done'] },
          { if: "origin == 'wex' && !flag.own_done", then: ['flag own_done', 'quest q_o_wex stage 3', 'quest q_o_wex done'] },
          { if: "origin == 'grudge' && !flag.own_done", then: ['flag own_done', 'quest q_o_grudge stage 3', 'quest q_o_grudge done'] },
          { if: "origin == 'tide' && !flag.own_done", then: ['flag own_done', 'quest q_o_tide stage 3', 'quest q_o_tide done'] },
        ],
        result: ['（待写）'], goto: 'rw_c_end',
      },
      {
        text: '给奥特拉克一支笔，关进隔壁，写他二十年送出去的人', if: 'flag.rc05_d',
        effects: [
          'flag ottrac_jailed',
          'flag korgus_gone',
          'unflag korgus_here',
          'item +corin_sword',
          'quest q_korgus done',
          { if: "origin == 'corintar' && !flag.own_done", then: ['flag own_done', 'quest q_o_corintar stage 3', 'quest q_o_corintar done'] },
          { if: "origin == 'sons' && !flag.own_done", then: ['flag own_done', 'quest q_o_sons stage 3', 'quest q_o_sons done'] },
          { if: "origin == 'wex' && !flag.own_done", then: ['flag own_done', 'quest q_o_wex stage 3', 'quest q_o_wex done'] },
          { if: "origin == 'grudge' && !flag.own_done", then: ['flag own_done', 'quest q_o_grudge stage 3', 'quest q_o_grudge done'] },
          { if: "origin == 'tide' && !flag.own_done", then: ['flag own_done', 'quest q_o_tide stage 3', 'quest q_o_tide done'] },
        ],
        result: ['（待写）'], goto: 'rw_c_end',
      },
    ],
  },
  rw_c_end: {
    id: 'rw_c_end', title: '空椅', chapter: '结局', art: 'ev_far_and_wide', loc: '卡斯托纳斯', date: '1445年卡斯坦月',
    enter: ['flag fin_rw_c', 'quest q_c done'],
    ending: 'empty_chair',
    text: ['（待写）'],
  },
  gd_c_01: {
    id: 'gd_c_01', title: '上去敲门', chapter: '神的改写 · 无冕', art: 'ev_big_star_in_sky', loc: '天上，神王的门口',
    first: ['companion +tan', 'companion +ushka'],
    text: ['（待写）'],
    choices: [
      { text: '敲门', if: 'is.god', result: ['（待写）'], goto: 'gd_c_02' },
      { text: '一脚踢开', if: 'is.god', result: ['（待写）'], goto: 'gd_c_02' },
      { text: '先对下面喊：我上去问问他在不在，马上回来！谁有话要我带？', if: 'is.god', effects: ['rep temples +2'], result: ['（待写）'], goto: 'gd_c_02' },
      { text: '把多米尼克也拽上来：你称了一年死人，今天称个大的', if: 'is.god', result: ['（待写）'], goto: 'gd_c_02' },
      {
        text: '回到一万人中间', if: '!is.god && flag.gd_from_a1', effects: ['unflag rt_h', 'unflag rt_t', 'unflag rt_c', 'unflag gd_from_a1'],
        goto: 'a1_18',
      },
      { text: '接着走原来的路', if: '!is.god && flag.gd_from_a2', goto: 'a2c_09' },
      { text: '回去打你的仗', if: '!is.god && flag.gd_from_f', goto: 'f_c_02' },
      { text: '回到决战前夜', if: '!is.god', goto: 'a3c_09' },
    ],
  },
  gd_c_02: {
    id: 'gd_c_02', title: '一把椅子一具骨头', art: 'ev_castellos_is_dead', loc: '天上，神王的屋子',
    first: ['quest q_proof done', 'quest q_corin done'],
    text: ['（待写）'],
    choices: [
      { text: '把枪拨开，掀开斗篷', result: ['（待写）'], goto: 'gd_c_03' },
      { text: '问他们：你们怕什么？怕下面的人不拜你们了？', result: ['（待写）'], goto: 'gd_c_03' },
      { text: '让乌什卡过来认骨头', effects: ['approval ushka +2'], result: ['（待写）'], goto: 'gd_c_03' },
      { text: '把自己的左手贴到他断掉的肩膀上比一比', result: ['（待写）'], goto: 'gd_c_03' },
    ],
  },
  gd_c_03: {
    id: 'gd_c_03', title: '劈了当柴烧', art: 'ev_god_fragment', loc: '天上，神王的屋子',
    text: ['（待写）'],
    choices: [
      { text: '自己变成光，每间屋子都去', effects: ['flag gd_won', 'flag gd_c_won', 'world word =10', 'rep temples +3'], result: ['（待写）'], goto: 'gd_c_04' },
      {
        text: '对满屋的神说：都下去，挨家挨户治，治不完别回来', effects: ['flag gd_won', 'flag gd_c_won', 'world word =10', 'rep temples +3'], result: ['（待写）'],
        goto: 'gd_c_04',
      },
      { text: '一个一个来，从托比他娘怀里开始', effects: ['flag gd_won', 'flag gd_c_won', 'world word =10', 'rep temples +3'], result: ['（待写）'], goto: 'gd_c_04' },
      {
        text: '告诉每个会缝针会熬汤的人：看看你自己的手', effects: ['flag gd_won', 'flag gd_c_won', 'world word =10', 'rep temples +3'], result: ['（待写）'],
        goto: 'gd_c_04',
      },
    ],
  },
  gd_c_04: {
    id: 'gd_c_04', title: '掐灭', art: 'ev_dragon_fly', loc: '天上，神王的屋子',
    text: ['（待写）'],
    choices: [
      // 第一步
      {
        text: '左手捏住他的喉咙：这只手是你爹的，他有话要跟你说', if: '!flag.gc04_b', effects: ['flag gc04_b'], result: ['（待写）'],
        combat: {
          title: '掐灭', intro: '（待写）', enemies: [{ id: 'crow_king' }],
          specials: [{ id: 'chair', name: '扔一块椅子进火', success: { text: '（待写）', dmgAll: '4d8', type: 'fire' } }],
          beats: [{ when: 'foe 50%', text: ['（待写）'] }], fleeable: false, noAwe: true, win: { text: ['（待写）'], goto: 'gd_c_04' },
          lose: { text: ['（待写）'], goto: 'gd_c_04' },
        },
      },
      {
        text: '让大酋长来：你管他叫了二十年孩子，今天轮到他管你叫孩子', if: '!flag.gc04_b', effects: ['flag gc04_b'], result: ['（待写）'],
        combat: {
          title: '掐灭', intro: '（待写）', enemies: [{ id: 'crow_king' }],
          specials: [{ id: 'chair', name: '扔一块椅子进火', success: { text: '（待写）', dmgAll: '4d8', type: 'fire' } }],
          beats: [{ when: 'foe 50%', text: ['（待写）'] }], fleeable: false, noAwe: true, win: { text: ['（待写）'], goto: 'gd_c_04' },
          lose: { text: ['（待写）'], goto: 'gd_c_04' },
        },
      },
      {
        text: '把椅子一块一块扔进火里，每扔一块说一件他干的事', if: '!flag.gc04_b', effects: ['flag gc04_b'], result: ['（待写）'],
        combat: {
          title: '掐灭', intro: '（待写）', enemies: [{ id: 'crow_king' }],
          specials: [{ id: 'chair', name: '扔一块椅子进火', success: { text: '（待写）', dmgAll: '4d8', type: 'fire' } }],
          beats: [{ when: 'foe 50%', text: ['（待写）'] }], fleeable: false, noAwe: true, win: { text: ['（待写）'], goto: 'gd_c_04' },
          lose: { text: ['（待写）'], goto: 'gd_c_04' },
        },
      },
      {
        text: '放他把话说完，全天下都听着', if: '!flag.gc04_b', effects: ['flag gc04_b'], result: ['（待写）'],
        combat: {
          title: '掐灭', intro: '（待写）', enemies: [{ id: 'crow_king' }],
          specials: [{ id: 'chair', name: '扔一块椅子进火', success: { text: '（待写）', dmgAll: '4d8', type: 'fire' } }],
          beats: [{ when: 'foe 50%', text: ['（待写）'] }], fleeable: false, noAwe: true, win: { text: ['（待写）'], goto: 'gd_c_04' },
          lose: { text: ['（待写）'], goto: 'gd_c_04' },
        },
      },
      // 第二步
      { text: '说实话：他喊的是你。你没有来', if: 'flag.gc04_b', effects: ['flag c_crow_truth'], result: ['（待写）'], goto: 'gd_c_05' },
      { text: '骗他：喊的是阿德安', if: 'flag.gc04_b', result: ['（待写）'], goto: 'gd_c_05' },
      { text: '对他说：我不告诉你', if: 'flag.gc04_b', result: ['（待写）'], goto: 'gd_c_05' },
    ],
  },
  gd_c_05: {
    id: 'gd_c_05', title: '四十一句', art: 'ev_piety', loc: '天上，神王的屋子',
    text: ['（待写）'],
    choices: [
      {
        text: '说：真的死了，死了一千四百四十四年',
        effects: [
          'flag korgus_gone',
          'unflag korgus_here',
          'quest q_korgus done',
          'world white =0',
          { if: "origin == 'corintar' && !flag.own_done", then: ['flag own_done', 'quest q_o_corintar stage 3', 'quest q_o_corintar done'] },
          { if: "origin == 'sons' && !flag.own_done", then: ['flag own_done', 'quest q_o_sons stage 3', 'quest q_o_sons done'] },
          { if: "origin == 'wex' && !flag.own_done", then: ['flag own_done', 'quest q_o_wex stage 3', 'quest q_o_wex done'] },
          { if: "origin == 'grudge' && !flag.own_done", then: ['flag own_done', 'quest q_o_grudge stage 3', 'quest q_o_grudge done'] },
          { if: "origin == 'tide' && !flag.own_done", then: ['flag own_done', 'quest q_o_tide stage 3', 'quest q_o_tide done'] },
        ],
        result: ['（待写）'], goto: 'gd_c_end',
      },
      {
        text: '说真的，再坐下来陪老人一宿',
        effects: [
          'flag korgus_gone',
          'unflag korgus_here',
          'quest q_korgus done',
          'world white =0',
          { if: "origin == 'corintar' && !flag.own_done", then: ['flag own_done', 'quest q_o_corintar stage 3', 'quest q_o_corintar done'] },
          { if: "origin == 'sons' && !flag.own_done", then: ['flag own_done', 'quest q_o_sons stage 3', 'quest q_o_sons done'] },
          { if: "origin == 'wex' && !flag.own_done", then: ['flag own_done', 'quest q_o_wex stage 3', 'quest q_o_wex done'] },
          { if: "origin == 'grudge' && !flag.own_done", then: ['flag own_done', 'quest q_o_grudge stage 3', 'quest q_o_grudge done'] },
          { if: "origin == 'tide' && !flag.own_done", then: ['flag own_done', 'quest q_o_tide stage 3', 'quest q_o_tide done'] },
        ],
        result: ['（待写）'], goto: 'gd_c_end',
      },
      {
        text: '对老人说：你自己告诉他',
        effects: [
          'flag korgus_gone',
          'unflag korgus_here',
          'quest q_korgus done',
          'world white =0',
          { if: "origin == 'corintar' && !flag.own_done", then: ['flag own_done', 'quest q_o_corintar stage 3', 'quest q_o_corintar done'] },
          { if: "origin == 'sons' && !flag.own_done", then: ['flag own_done', 'quest q_o_sons stage 3', 'quest q_o_sons done'] },
          { if: "origin == 'wex' && !flag.own_done", then: ['flag own_done', 'quest q_o_wex stage 3', 'quest q_o_wex done'] },
          { if: "origin == 'grudge' && !flag.own_done", then: ['flag own_done', 'quest q_o_grudge stage 3', 'quest q_o_grudge done'] },
          { if: "origin == 'tide' && !flag.own_done", then: ['flag own_done', 'quest q_o_tide stage 3', 'quest q_o_tide done'] },
        ],
        result: ['（待写）'], goto: 'gd_c_end',
      },
      {
        text: '问那副骨头：你自己愿意让人知道吗', tag: '神', if: 'is.god',
        effects: [
          'flag korgus_gone',
          'unflag korgus_here',
          'quest q_korgus done',
          'world white =0',
          { if: "origin == 'corintar' && !flag.own_done", then: ['flag own_done', 'quest q_o_corintar stage 3', 'quest q_o_corintar done'] },
          { if: "origin == 'sons' && !flag.own_done", then: ['flag own_done', 'quest q_o_sons stage 3', 'quest q_o_sons done'] },
          { if: "origin == 'wex' && !flag.own_done", then: ['flag own_done', 'quest q_o_wex stage 3', 'quest q_o_wex done'] },
          { if: "origin == 'grudge' && !flag.own_done", then: ['flag own_done', 'quest q_o_grudge stage 3', 'quest q_o_grudge done'] },
          { if: "origin == 'tide' && !flag.own_done", then: ['flag own_done', 'quest q_o_tide stage 3', 'quest q_o_tide done'] },
        ],
        result: ['（待写）'], goto: 'gd_c_end',
      },
    ],
  },
  gd_c_end: {
    id: 'gd_c_end', title: '送神', chapter: '结局', art: 'ev_far_and_wide', loc: '卡斯托纳斯', date: '1445年春',
    enter: ['flag fin_gd_c', 'quest q_c done'],
    ending: 'send_off',
    text: ['（待写）'],
  },
};
