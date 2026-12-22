export const SCENES = {

rw_g_01: {
  id: 'rw_g_01',
  title: '淹了它',
  chapter: '凡人改写 · 雪停了',
  text: ['（待写）'],
  first: ['level 10', 'rest long', 'item +s1563_cloak', 'quest q_main_g stage 4'],
  choices: [
    { text: '坐到刨开的口子上：要淹，先淹我', goto: 'rw_g_02' },
    {
      text: '把兽群叫到坝下面站好：你们掘，先冲走的是他们',
      check: { skill: 'persuasion', dc: 15, adv: 'flag.beasts_obey' },
      ok: { text: '（待写）', goto: 'rw_g_02' },
      fail: { text: '（待写）', effects: ['damage 2d6'], goto: 'rw_g_02' },
    },
    { text: '让玛伊珂说话', goto: 'rw_g_02' },
    { text: '让那两个踩着怪物的背过了河的头人先开口', if: 'flag.g_backs', goto: 'rw_g_02' },
  ],
},

rw_g_02: {
  id: 'rw_g_02',
  title: '一个人守一座桥',
  text: ['（待写）'],
  choices: [
    { text: '叫巴恩：补鞋匠一个人走在最前面', if: '!flag.t_rw_g_02_2', effects: ['item -s1563_cloak', 'flag t_rw_g_02_2'], once: true, result: ['（待写）'] },
    {
      text: '自己走在他们最前面，让他先砍你',
      if: '!flag.t_rw_g_02_2',
      effects: ['item -s1563_cloak', 'damage 3d6', 'flag t_rw_g_02_2'],
      once: true,
      result: ['（待写）'],
    },
    {
      text: '拔刀打一场',
      if: '!flag.t_rw_g_02_2',
      effects: ['item -s1563_cloak'],
      combat: {
        title: '桥中间',
        intro: '（待写）',
        enemies: [{ id: 's1563_kayd' }],
        specials: [
          {
            id: 'sp1',
            name: '拽住他斗篷上的线头',
            desc: '斗篷里子上绣满了名字，线早就松了。',
            check: { skill: 'sleight', dc: 16 },
            success: { text: '（待写）', applyAll: { cond: 'restrained', turns: 1 } },
            fail: { text: '（待写）' },
          },
        ],
        fleeable: false,
        beats: [{ when: 'round 2', text: ['（待写）'] }, { when: 'foe 50%', end: 'win', text: ['（待写）'] }],
        win: { effects: ['item -s1563_cloak', 'flag t_rw_g_02_2'], goto: 'rw_g_02', text: '（待写）' },
        lose: { effects: ['damage 3d6', 'flag t_rw_g_02_2'], goto: 'rw_g_02', text: '（待写）' },
      },
    },
    { text: '叫奥林：他驮着儿子走上桥', if: '!flag.t_rw_g_02_2', effects: ['item -s1563_cloak', 'flag t_rw_g_02_2'], once: true, result: ['（待写）'] },
    { text: '让凯德走在最前面，把皇帝送到河口', if: 'flag.t_rw_g_02_2', effects: ['flag kayd_guard'], goto: 'rw_g_03' },
    { text: '让凯德跟老婆回家', if: 'flag.t_rw_g_02_2', effects: ['flag kayd_walks'], goto: 'rw_g_03' },
  ],
},

rw_g_03: {
  id: 'rw_g_03',
  title: '皇帝走到河口',
  text: ['（待写）'],
  choices: [
    {
      text: '告诉她：他们有地方住了，你不用再拦了',
      if: '!flag.lith_ally',
      check: { skill: 'persuasion', dc: 16, mods: [{ if: 'flag.ring_warmed', n: 3, why: '你焐热过她的手' }, { if: 'flag.told_lith', n: 2, why: '你把艾莉莎的话带给过她' }] },
      ok: { text: '（待写）', goto: 'rw_g_04' },
      fail: { text: '（待写）', effects: ['damage 2d8'], goto: 'rw_g_04' },
    },
    {
      text: '打穿她的冰甲兵，背起皇帝就走',
      if: '!flag.lith_ally',
      combat: {
        title: '冰墙',
        intro: '（待写）',
        enemies: [{ id: 's1563_ice_guard', n: 2 }],
        allies: [{ id: 's1563_feeder', n: 2, name: '跟着你的怪物' }],
        specials: [
          {
            id: 'sp1',
            name: '把火把扔进他们脚下的油里',
            desc: '桥上点着一排油灯。',
            check: { skill: 'sleight', dc: 15 },
            success: { text: '（待写）', dmgAll: '3d6', type: 'fire' },
            fail: { text: '（待写）' },
          },
        ],
        fleeable: false,
        beats: [{ when: 'foe 50%', applyFoes: { cond: 'slowed', turns: 1 }, text: ['（待写）'] }],
        win: { goto: 'rw_g_04', text: '（待写）' },
        lose: { effects: ['damage 3d6'], goto: 'rw_g_04', text: '（待写）' },
      },
    },
    { text: '让凯德去拦她', if: '!flag.lith_ally && !flag.kayd_walks', goto: 'rw_g_04' },
    { text: '背起皇帝冲过火去', if: 'flag.lith_ally', effects: ['damage 2d8'], goto: 'rw_g_04' },
    {
      text: '把西克雷奥从马上拽下来',
      if: 'flag.lith_ally',
      combat: {
        title: '着火的桥',
        intro: '（待写）',
        enemies: [{ id: 's1563_sicrheior' }, { id: 'man_at_arms', n: 2 }],
        specials: [
          {
            id: 'sp1',
            name: '把油桶踢回他们那边',
            desc: '桶里还剩半桶油，火已经烧到桶边。',
            check: { skill: 'athletics', dc: 15 },
            success: { text: '（待写）', dmgAll: '3d6', type: 'fire' },
            fail: { text: '（待写）' },
          },
        ],
        fleeable: false,
        beats: [{ when: 'round 2', text: ['（待写）'] }, { when: 'foe 50%', applyFoes: { cond: 'dazed', turns: 1 }, text: ['（待写）'] }],
        win: { goto: 'rw_g_04', text: '（待写）' },
        lose: { effects: ['damage 3d6'], goto: 'rw_g_04', text: '（待写）' },
      },
    },
    { text: '踩着莉希尔铺的冰，从桥下面走过去', if: 'flag.lith_ally', goto: 'rw_g_04' },
  ],
},

rw_g_04: {
  id: 'rw_g_04',
  title: '他把话说完',
  text: ['（待写）'],
  choices: [
    { text: '用拳头砸，砸到底', if: '!flag.t_rw_g_04_2', effects: ['damage 2d8', 'flag t_rw_g_04_2'], once: true, result: ['（待写）'] },
    {
      text: '喊兽群一起砸',
      if: '!flag.t_rw_g_04_2',
      check: { skill: 'animal', dc: 14, adv: 'flag.beasts_obey' },
      ok: { text: '（待写）', effects: ['flag t_rw_g_04_2'] },
      fail: { text: '（待写）', effects: ['damage 2d6', 'flag t_rw_g_04_2'] },
      once: true,
    },
    {
      text: '朝岸上喊：拿锤子来！',
      if: '!flag.t_rw_g_04_2 && (flag.hagen_friend || world.trust >= 5)',
      effects: ['world trust +1', 'flag t_rw_g_04_2'],
      once: true,
      result: ['（待写）'],
    },
    { text: '站在冰上，一个人喊出来：阿尔达里安！', if: 'flag.t_rw_g_04_2', effects: ['flag rw_won', 'flag rw_g_won'], goto: 'rw_g_05' },
    { text: '跳进水里扶住他，贴着他的耳朵喊：阿尔达里安', if: 'flag.t_rw_g_04_2', effects: ['flag rw_won', 'flag rw_g_won', 'damage 1d8'], goto: 'rw_g_05' },
    { text: '朝岸上喊：他叫阿尔达里安，都跟我一起喊！', if: 'flag.t_rw_g_04_2', effects: ['flag rw_won', 'flag rw_g_won', 'world trust +2'], goto: 'rw_g_05' },
  ],
},

rw_g_05: {
  id: 'rw_g_05',
  title: '小板凳',
  text: ['（待写）'],
  first: ['flag cala_spared'],
  choices: [
    { text: '掰开地缝，伸手下去拉她', if: '!flag.t_rw_g_05_2', effects: ['flag t_rw_g_05_2'], once: true, result: ['（待写）'] },
    { text: '把莉希尔拽到缝旁边：你来拉，你答应过的', if: '!flag.t_rw_g_05_2', effects: ['flag t_rw_g_05_2'], once: true, result: ['（待写）'] },
    { text: '叫醒卡拉桑杜尔，让他把锯子递给你', if: '!flag.t_rw_g_05_2', effects: ['flag t_rw_g_05_2'], once: true, result: ['（待写）'] },
    { text: '替莉希尔圆过去：真的，出去抖抖就掉了', if: 'flag.t_rw_g_05_2', effects: ['flag lie_kept'], goto: 'rw_g_06' },
    { text: '告诉艾莉莎：七十三年了', if: 'flag.t_rw_g_05_2', effects: ['flag lie_broken'], goto: 'rw_g_06' },
  ],
},

rw_g_06: {
  id: 'rw_g_06',
  title: '三千个名字',
  text: ['（待写）'],
  first: [
    'flag pv_done',
    { if: "origin == 'craft'", then: ['flag ise_back'] },
    { if: "origin == 'chain'", then: ['flag sawen_back'] },
    { if: "origin == 'coast'", then: ['flag sena_paid'] },
  ],
  choices: [
    { text: '先叫自己的亲人', if: '!flag.t_rw_g_06_2', effects: ['flag first_call_pv', 'flag t_rw_g_06_2'], once: true, result: ['（待写）'] },
    { text: '先叫莎妮亚', if: '!flag.t_rw_g_06_2', effects: ['flag first_call_shaniya', 'flag t_rw_g_06_2'], once: true, result: ['（待写）'] },
    { text: '先叫站在最前面那个孩子的妈妈', if: '!flag.t_rw_g_06_2', effects: ['flag first_call_kid', 'flag t_rw_g_06_2'], once: true, result: ['（待写）'] },
    { text: '租给他三亩地，年年交租', if: 'flag.t_rw_g_06_2', effects: ['gold +10'], goto: 'rw_g_end' },
    { text: '不租，让他去扫马棚', if: 'flag.t_rw_g_06_2', goto: 'rw_g_end' },
    { text: '问他：四十一号值多少钱？', if: "flag.t_rw_g_06_2 && origin == 'chain'", tag: '锁链', goto: 'rw_g_end' },
  ],
},

rw_g_end: {
  id: 'rw_g_end',
  title: '雪停了',
  text: ['（待写）'],
  first: [
    'codex new_world',
    'codex coalition',
    'quest q_main_g done',
    {
      if: 'flag.pv_done',
      then: [
        { if: "origin == 'craft'", then: ['quest q_craft done'] },
        { if: "origin == 'chain'", then: ['quest q_chain done'] },
        { if: "origin == 'coast'", then: ['quest q_coast done'] },
      ],
    },
  ],
  enter: ['flag fin_snow_stopped'],
  ending: 'snow_stopped',
},

gd_g_01: {
  id: 'gd_g_01',
  title: '都起来',
  chapter: '神的改写 · 回家的树',
  text: ['（待写）'],
  choices: [
    { text: '拍拍将军的椅子：你也起来', if: 'is.god', goto: 'gd_g_02', effects: ['world groves +4', 'world war -2'] },
    { text: '把斧子塞回最前面那个兵手里：再砍一下试试', if: 'is.god', goto: 'gd_g_02', effects: ['world groves +4', 'rep spear +2'] },
    { text: '问瑟那：你说，拿这五千个人怎么办？', if: 'is.god', goto: 'gd_g_02', effects: ['world groves +4', 'rep kwineh +2'] },
    {
      text: '回去，照原来的路走',
      if: '!is.god && flag.gd_from_a1',
      goto: 'a1_12',
      effects: ['unflag rt_b', 'unflag rt_c', 'unflag rt_g', 'unflag gd_from_a1'],
    },
    { text: '回去接着办没办完的事', if: '!is.god && flag.gd_from_a2', goto: 'a2g_07', effects: ['unflag gd_from_a2'] },
    { text: '回到桥头去', if: '!is.god && flag.gd_from_f', goto: 'f_g_02', effects: ['unflag gd_from_f'] },
    { text: '退回林子里，从长计议', if: '!is.god && !flag.gd_from_a1 && !flag.gd_from_a2 && !flag.gd_from_f', goto: 'a3g_09', effects: ['unflag gd_from_a3'] },
  ],
},

gd_g_02: {
  id: 'gd_g_02',
  title: '线头',
  text: ['（待写）'],
  first: ['quest q_main_g stage 4'],
  choices: [
    { text: '把线头塞进凯德手里：自己拉', if: '!flag.t_gd_g_02_2', effects: ['flag t_gd_g_02_2'], once: true, result: ['（待写）'] },
    { text: '问他：你不敢拉，是怕那头没人，还是怕有人？', if: '!flag.t_gd_g_02_2', effects: ['flag t_gd_g_02_2'], once: true, result: ['（待写）'] },
    { text: '自己顺着线走进雾里去接', if: '!flag.t_gd_g_02_2', effects: ['flag t_gd_g_02_2'], once: true, result: ['（待写）'] },
    { text: '对凯德说：回家吃饭去', if: 'flag.t_gd_g_02_2', effects: ['flag kayd_walks'], goto: 'gd_g_03' },
    { text: '对凯德说：桥头还缺个守夜的', if: 'flag.t_gd_g_02_2', effects: ['flag kayd_guard'], goto: 'gd_g_03' },
  ],
},

gd_g_03: {
  id: 'gd_g_03',
  title: '两边都在求你',
  text: ['（待写）'],
  choices: [
    { text: '让林子一口气长回来', effects: ['flag gd_won', 'flag gd_g_won', 'flag cala_spared', 'world groves +4', 'world trust +4'], goto: 'gd_g_04' },
    { text: '先问塞拉人：树长在哪里不碍你们的事？', effects: ['flag gd_won', 'flag gd_g_won', 'flag cala_spared', 'world trust +4'], goto: 'gd_g_04' },
    { text: '先让瑟那走进城，告诉你哪里是祠屋、哪里是灶台', effects: ['flag gd_won', 'flag gd_g_won', 'flag cala_spared', 'rep kwineh +3'], goto: 'gd_g_04' },
  ],
},

gd_g_04: {
  id: 'gd_g_04',
  title: '洗得掉的',
  text: ['（待写）'],
  choices: [
    { text: '把站在你身后的莉希尔推到前面', if: '!flag.t_gd_g_04_2', effects: ['flag t_gd_g_04_2'], once: true, result: ['（待写）'] },
    { text: '告诉艾莉莎：外面雪停了，出来吧', if: '!flag.t_gd_g_04_2', effects: ['flag t_gd_g_04_2'], once: true, result: ['（待写）'] },
    { text: '蹲下来，让她把你手上、脸上的红印洗干净', if: '!flag.t_gd_g_04_2', effects: ['flag t_gd_g_04_2'], once: true, result: ['（待写）'] },
    { text: '艾莉莎问她是谁，你替莉希尔圆过去', if: 'flag.t_gd_g_04_2', effects: ['flag lie_kept'], goto: 'gd_g_05' },
    { text: '告诉艾莉莎：这就是莉希尔，七十三年了', if: 'flag.t_gd_g_04_2', effects: ['flag lie_broken'], goto: 'gd_g_05' },
  ],
},

gd_g_05: {
  id: 'gd_g_05',
  title: '先洗手',
  text: ['（待写）'],
  first: [
    'flag pv_done',
    { if: "origin == 'craft'", then: ['flag ise_back'] },
    { if: "origin == 'chain'", then: ['flag sawen_back'] },
    { if: "origin == 'coast'", then: ['flag sena_paid'] },
  ],
  choices: [
    { text: '把自己的亲人拉到最前面，亲手给他洗', effects: ['unflag gurzan_dead', 'unflag gurzan_left', 'unflag talren_dead', 'unflag shaniya_dead'], goto: 'gd_g_end' },
    { text: '朝岸上喊：都是你们家的人，自己下来洗！', effects: ['unflag gurzan_dead', 'unflag gurzan_left', 'unflag talren_dead', 'unflag shaniya_dead'], goto: 'gd_g_end' },
    { text: '去帮莎妮亚盛饭，洗干净一个盛一碗', effects: ['unflag gurzan_dead', 'unflag gurzan_left', 'unflag talren_dead', 'unflag shaniya_dead'], goto: 'gd_g_end' },
  ],
},

gd_g_end: {
  id: 'gd_g_end',
  title: '回家的树',
  text: ['（待写）'],
  first: [
    'codex new_world',
    'codex coalition',
    'quest q_main_g done',
    {
      if: 'flag.pv_done',
      then: [
        { if: "origin == 'craft'", then: ['quest q_craft done'] },
        { if: "origin == 'chain'", then: ['quest q_chain done'] },
        { if: "origin == 'coast'", then: ['quest q_coast done'] },
      ],
    },
  ],
  enter: ['flag fin_trees_home'],
  ending: 'trees_home',
},

};
