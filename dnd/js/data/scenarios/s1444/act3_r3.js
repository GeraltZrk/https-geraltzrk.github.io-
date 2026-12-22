// s1444《送神》第三幕和终章，无冕。
// 骨架：正文都是“（待写）”，写手只改文字。选项、旗标、出口按 ROUTES.md 和 SCENES_*.md，改动见 ROUTES.md 末尾的“骨架说明”。
export const SCENES = {
  a3c_01: {
    id: 'a3c_01', title: '一个一个念', chapter: '第三幕 · 无冕', art: 'ev_the_heroine', loc: '卡斯托纳斯 · 神殿广场，火刑台', date: '1444年真霜月21日',
    first: [
      {
        if: 'flag.crossed',
        then: [
          'companion +ushka',
          'flag nixee_sold',
          'flag tan_voice',
          'flag arm_truth',
          'flag korgus_here',
          'companion -nixee',
          'quest q_c start',
          'quest q_c stage 2',
          { if: 'flag.rt_h', then: ['quest q_h fail'] },
          { if: 'flag.rt_t', then: ['quest q_t fail'] },
        ],
      },
      { if: "origin == 'tide' && !flag.own_turn", then: ['flag own_turn', 'quest q_o_tide start', 'quest q_o_tide stage 2'] },
    ],
    text: ['（待写）'],
    choices: [
      // 第一步
      {
        text: '先喊：小威尔·霍恩！埋在城南的坑里，脚上那双靴子被人扒走了！', if: '!flag.c31_b', effects: ['flag c31_b', 'flag c_names', 'flag horn_told'],
        result: ['（待写）'], goto: 'a3c_01',
      },
      {
        text: '先喊：老布兰多克！给科琳擦了一辈子甲，箭从喉咙穿过去的！', if: '!flag.c31_b',
        effects: ['rep corintar +2', 'flag c31_b', 'flag c_names', 'flag horn_told'], result: ['（待写）'], goto: 'a3c_01',
      },
      {
        text: '先喊：布罗克！抱着账本死的，手里攥着黑羽毛！', if: '!flag.c31_b', effects: ['flag c31_b', 'flag c_names', 'flag horn_told'], result: ['（待写）'],
        goto: 'a3c_01',
      },
      { text: '先喊奥托格和达拉斯', if: '!flag.c31_b', effects: ['flag c31_b', 'flag c_names', 'flag horn_told'], result: ['（待写）'], goto: 'a3c_01' },
      // 第二步
      { text: '最后喊：科尔古斯·杜坎森！他也是那天死的！', if: 'flag.c31_b', result: ['（待写）'], goto: 'a3c_02' },
      { text: '最后喊：科琳！', if: 'flag.c31_b', result: ['（待写）'], goto: 'a3c_02' },
      { text: '最后喊：你们家死的是谁？自己喊！', if: 'flag.c31_b', result: ['（待写）'], goto: 'a3c_02' },
      { text: '最后喊你自己：{pc}！', if: 'flag.c31_b', result: ['（待写）'], goto: 'a3c_02' },
    ],
  },
  a3c_02: {
    id: 'a3c_02', title: '绳子断了以后', art: 'ev_multi_racial_merc', loc: '卡斯托纳斯 · 神殿广场', date: '1444年真霜月22日',
    first: [
      'world days =10',
      { if: "origin == 'corintar' && !flag.own_turn", then: ['flag own_turn', 'quest q_o_corintar start', 'quest q_o_corintar stage 2'] },
    ],
    text: ['（待写）'],
    choices: [
      { text: '爬上柴堆，砍断绳子，把多米尼克扛下来', effects: ['damage 1d8', 'flag dominic_owes'], result: ['（待写）'], goto: 'a3c_03' },
      { text: '让多米尼克自己念：你写过多少个无名，今天一个个念回来', effects: ['world embers -1'], result: ['（待写）'], goto: 'a3c_03' },
      {
        text: '这边交给蓝牙，去追阿坦', check: { skill: 'stealth', dc: 15 }, effects: ['flag c_shoe'], ok: { text: ['（待写）'], goto: 'a3c_03' },
        fail: { text: ['（待写）'], goto: 'a3c_03' },
      },
      {
        text: '把火刑柱连根拔起来，扔进河里：今天谁也不烧了', tag: '左手', effects: ['world word +1', { if: '!is.god', then: ['world white +1'] }], result: ['（待写）'],
        goto: 'a3c_03',
      },
      { text: '骗子学着大酋长的声音喊乌什卡，教她拿蜡堵耳朵', if: '!flag.ushka_wax', once: true, effects: ['flag ushka_wax'], result: ['（待写）'] },
    ],
  },
  a3c_03: {
    id: 'a3c_03', title: '给冈瑟办丧事', art: 'ev_fat_loot', loc: '卡斯托纳斯 · 下城街上', date: '1444年真霜月23日',
    first: [{ if: "origin == 'sons' && !flag.own_turn", then: ['flag own_turn', 'quest q_o_sons start', 'quest q_o_sons stage 2'] }],
    text: ['（待写）'],
    choices: [
      // 第一步
      {
        text: '先念悼词：冈瑟，生前欠饷半年', if: '!flag.c33_b', effects: ['flag c33_b', 'flag c_company', 'flag gunther_hid', 'rep companies +2'],
        result: ['（待写）'], goto: 'a3c_03',
      },
      {
        text: '磨骨头，从膝盖磨起', if: '!flag.c33_b', effects: ['flag c33_b', 'flag c_company', 'flag gunther_hid', 'rep companies +2'],
        result: ['（待写）'], goto: 'a3c_03',
      },
      {
        text: '跟大酋长合葬，两个挤一口棺材', if: '!flag.c33_b', effects: ['flag c33_b', 'flag c_company', 'flag gunther_hid', 'rep companies +2'],
        result: ['（待写）'], goto: 'a3c_03',
      },
      {
        text: '埋，往他脸上铲第一锹土', if: '!flag.c33_b', effects: ['flag c33_b', 'flag c_company', 'flag gunther_hid', 'rep companies +2'],
        result: ['（待写）'], goto: 'a3c_03',
      },
      {
        text: '先一个打三个，打到他的兵肯听你说话', if: '!flag.c33_b', effects: ['flag c33_b', 'flag c_company', 'flag gunther_hid', 'rep companies +2'],
        result: ['（待写）'],
        combat: {
          title: '一个打三个', intro: '（待写）', enemies: [{ id: 'sellsword', n: 3, name: '钴蓝兵' }],
          beats: [{ when: 'round 2', end: 'win', text: ['（待写）'] }], fleeable: false, win: { text: ['（待写）'], goto: 'a3c_03' },
          lose: { text: ['（待写）'], goto: 'a3c_03' },
        },
      },
      // 第二步
      { text: '让洛朗跟车走，把他害死的人的名字一个一个还给人家', if: 'flag.c33_b', effects: ['flag laurens_walks'], result: ['（待写）'], goto: 'a3c_04' },
      { text: '把洛朗交给蓝牙', if: 'flag.c33_b', result: ['（待写）'], goto: 'a3c_04' },
      { text: '让洛朗去守神殿地牢，看着多米尼克关的人别再丢一个', if: 'flag.c33_b', result: ['（待写）'], goto: 'a3c_04' },
    ],
  },
  a3c_04: {
    id: 'a3c_04', title: '跟着念', art: 'ev_female_spy', loc: '卡斯托纳斯 · 神殿门口', date: '1444年真霜月25日',
    text: ['（待写）'],
    choices: [
      {
        text: '不停，喊到底', check: { skill: 'performance', dc: 14 },
        effects: ['flag c_truebook', 'companion +garaele', 'world word +2', { if: '!flag.c_rubbing', then: ['flag c_rubbing', 'item +mural_piece'] }],
        ok: { text: ['（待写）'], goto: 'a3c_05' }, fail: { text: ['（待写）'], effects: ['damage 2d6'], goto: 'a3c_05' },
      },
      {
        text: '冲上去替玛莎婆婆挨这二十棍',
        effects: [
          'damage 2d6',
          'flag c_truebook',
          'companion +garaele',
          'world word +2',
          { if: '!flag.c_rubbing', then: ['flag c_rubbing', 'item +mural_piece'] },
        ],
        result: ['（待写）'], goto: 'a3c_05',
      },
      {
        text: '冲人堆里摘下帽子，叫钴蓝兵动手', if: 'flag.c_company',
        effects: ['flag c_truebook', 'companion +garaele', 'world word +2', { if: '!flag.c_rubbing', then: ['flag c_rubbing', 'item +mural_piece'] }],
        result: ['（待写）'], goto: 'a3c_05',
      },
      {
        text: '把真话唱出来', tag: '吟游诗人', if: "class == 'bard'",
        effects: ['flag c_truebook', 'companion +garaele', 'world word +2', { if: '!flag.c_rubbing', then: ['flag c_rubbing', 'item +mural_piece'] }],
        result: ['（待写）'], goto: 'a3c_05',
      },
      {
        text: '一把攥住落下来的棍子，掰断，把半截递给玛莎婆婆：该您打了', tag: '左手',
        effects: [
          { if: '!is.god', then: ['world white +1'] },
          'flag c_truebook',
          'companion +garaele',
          'world word +2',
          { if: '!flag.c_rubbing', then: ['flag c_rubbing', 'item +mural_piece'] },
        ],
        result: ['（待写）'], goto: 'a3c_05',
      },
    ],
  },
  a3c_05: {
    id: 'a3c_05', title: '死人长队', art: 'ev_undead_army', loc: '卡斯托纳斯 · 城外路上', date: '1444年真霜月27日',
    first: [
      'level 7',
      'rest long',
      'world days =5',
      { if: 'flag.crossed', then: ['flag gurzan_joined'] },
      { if: "origin == 'grudge' && !flag.own_turn", then: ['flag own_turn', 'quest q_o_grudge start', 'quest q_o_grudge stage 2'] },
    ],
    text: ['（待写）'],
    choices: [
      { text: '对大酋长说：抬头，看着他们的脸', effects: ['approval ushka +2', 'flag ushka_dirge', 'flag korgus_walked'], result: ['（待写）'], goto: 'a3c_06' },
      { text: '把他胸口那把剑的剑柄让出来：谁想报仇，来转一下', effects: ['flag ushka_dirge', 'flag korgus_walked'], result: ['（待写）'], goto: 'a3c_06' },
      { text: '让他把记得的名字说出来', effects: ['flag ushka_dirge', 'flag korgus_walked'], result: ['（待写）'], goto: 'a3c_06' },
      { text: '替他说：是那个声音骗了他', effects: ['flag ushka_dirge', 'flag korgus_walked'], result: ['（待写）'], goto: 'a3c_06' },
      { text: '让他们的死人回来站一站', tag: '神', if: 'is.god', effects: ['flag ushka_dirge', 'flag korgus_walked'], result: ['（待写）'], goto: 'a3c_06' },
    ],
  },
  a3c_06: {
    id: 'a3c_06', title: '狗洞里爬出来的人', art: 'ev_diverse_court', loc: '卡斯托纳斯 · 奥特拉克家后墙', date: '1444年真霜月28日',
    first: [
      { if: "origin == 'wex' && !flag.own_turn", then: ['flag own_turn', 'quest q_o_wex start', 'quest q_o_wex stage 2'] },
      'codex ducaniel',
      'codex hul_jorkad',
    ],
    text: ['（待写）'],
    choices: [
      // 第一步
      {
        text: '先收拾护着他的刺客', if: '!flag.c36_b', result: ['（待写）'],
        combat: {
          title: '护着他的黑羽刺客', intro: '（待写）', enemies: [{ id: 'black_feather', n: 2 }, { id: 'morningstar_young', n: 2 }],
          specials: [
            {
              id: 'soup', name: '把汤泼进火里', check: { skill: 'sleight', dc: 13 }, success: { text: '（待写）', applyAll: { cond: 'blinded', turns: 1 } },
              fail: { text: '（待写）', selfDmg: '1d8' },
            },
          ],
          fleeable: false, win: { effects: ['flag c36_b'], text: ['（待写）'], goto: 'a3c_06' },
          lose: { effects: ['flag c36_b', 'damage 2d6'], text: ['（待写）'], goto: 'a3c_06' },
        },
      },
      { text: '不理刺客，叫古尔赞拿门板压住他们，直奔狗洞', if: '!flag.c36_b', effects: ['damage 1d8', 'flag c36_b'], result: ['（待写）'], goto: 'a3c_06' },
      // 第二步
      {
        text: '蹲下来，把他家公子哥的原话还给他：收尸的，走这边', if: 'flag.c36_b',
        effects: ['rep league -2', 'flag c_letters', 'item +voice_letters', 'codex kazraiel'], result: ['（待写）'], goto: 'a3c_07',
      },
      {
        text: '冲进火里抢还没烧完的信', if: 'flag.c36_b', check: { abil: 'con', dc: 14, save: true },
        effects: ['flag c_letters', 'item +voice_letters', 'codex kazraiel'], ok: { text: ['（待写）'], goto: 'a3c_07' },
        fail: { text: ['（待写）'], effects: ['damage 2d6'], goto: 'a3c_07' },
      },
      {
        text: '把他拖出来，押在车前面，让他一路喊自己干过的事', if: 'flag.c36_b',
        effects: ['flag ottrac_held', 'flag c_letters', 'item +voice_letters', 'codex kazraiel'], result: ['（待写）'], goto: 'a3c_07',
      },
      {
        text: '把他推回狗洞里，拿石头堵上', if: 'flag.c36_b', effects: ['flag ottrac_held', 'flag c_letters', 'item +voice_letters', 'codex kazraiel'],
        result: ['（待写）'], goto: 'a3c_07',
      },
    ],
  },
  a3c_07: {
    id: 'a3c_07', title: '喂他假话', art: 'ev_priest_phantom', loc: '卡斯托纳斯 · 圣座后面的小屋', date: '1444年真霜月29日',
    first: [{ if: 'flag.c_shoe', then: ['flag c37_b'] }],
    text: ['（待写）'],
    choices: [
      // 第一步
      {
        text: '贴着墙摸过去，一扇门一扇门找', if: '!flag.c37_b', check: { skill: 'stealth', dc: 14 }, effects: ['flag c37_b'],
        ok: { text: ['（待写）'], goto: 'a3c_07' }, fail: { text: ['（待写）'], effects: ['damage 1d8'], goto: 'a3c_07' },
      },
      { text: '从守门的兵面前走过去：多米尼克欠我一条命', if: '!flag.c37_b && flag.dominic_owes', effects: ['flag c37_b'], result: ['（待写）'], goto: 'a3c_07' },
      // 第二步
      { text: '把面包掰一半给他，陪他把晨祷念完', if: 'flag.c37_b', effects: ['flag c_tan'], result: ['（待写）'], goto: 'a3c_08' },
      { text: '把第三摞信给他看', if: 'flag.c37_b', effects: ['flag c_tan'], result: ['（待写）'], goto: 'a3c_08' },
      { text: '问他：新年那天，你真信他会从椅子上走下来，抱那三百个孩子？', if: 'flag.c37_b', effects: ['flag c_tan'], result: ['（待写）'], goto: 'a3c_08' },
      {
        text: '扛起他就走', if: 'flag.c37_b', check: { skill: 'athletics', dc: 16 }, ok: { text: ['（待写）'], goto: 'a3c_08' },
        fail: {
          text: ['（待写）'],
          combat: {
            title: '喂他假话', intro: '（待写）', enemies: [{ id: 'black_feather', n: 2 }], beats: [{ when: 'round 2', text: ['（待写）'] }],
            fleeable: false, win: { text: ['（待写）'], goto: 'a3c_08' }, lose: { effects: ['damage 2d6'], text: ['（待写）'], goto: 'a3c_08' },
          },
        },
      },
      { text: '告诉他：他们的病我来治，你跟我走', tag: '神', if: 'flag.c37_b && is.god', effects: ['flag c_tan'], result: ['（待写）'], goto: 'a3c_08' },
    ],
  },
  a3c_08: {
    id: 'a3c_08', title: '按在他们背上', art: 'ev_the_covenant', loc: '卡斯托纳斯 · 下城，磨坊街', date: '1444年真霜月30日',
    text: ['（待写）'],
    choices: [
      // 第一步
      {
        text: '收下妮克西的契约，把地给她：你的人自己去挑，挑中哪块写哪块', if: '!flag.c38_b', effects: ['flag nixee_paid', 'companion +nixee', 'flag c38_b'],
        result: ['（待写）'], goto: 'a3c_08',
      },
      {
        text: '收下妮克西的契约，要她先去给淹死了人的那几家磕头', if: '!flag.c38_b', effects: ['companion +nixee', 'flag nixee_paid', 'flag c38_b'],
        result: ['（待写）'], goto: 'a3c_08',
      },
      { text: '把契约当着妮克西的面撕了：账清了，你留不留随便', if: '!flag.c38_b', effects: ['companion +nixee', 'flag c38_b'], result: ['（待写）'], goto: 'a3c_08' },
      // 第二步
      {
        text: '摘下手套，把白手印按在元老脸上', if: 'flag.c38_b', effects: ['flag c_pact2'], result: ['（待写）'],
        combat: {
          title: '按在他们背上', intro: '（待写）', enemies: [{ id: 'morningstar_elder' }, { id: 'morningstar_young', n: 2 }],
          beats: [
            { when: 'round 1', applyFoes: { cond: 'dazed', turns: 1 }, text: ['（待写）'] },
            { when: 'foe 50%', applyFoes: { cond: 'blinded', turns: 1 }, text: ['（待写）'] },
          ],
          fleeable: false, win: { text: ['（待写）'], goto: 'a3c_09' }, lose: { effects: ['damage 2d6'], text: ['（待写）'], goto: 'a3c_09' },
        },
      },
      {
        text: '踢翻石灰桶：都把手伸进来！', if: 'flag.c38_b', effects: ['flag c_pact2'], result: ['（待写）'],
        combat: {
          title: '按在他们背上', intro: '（待写）', enemies: [{ id: 'morningstar_elder' }, { id: 'morningstar_young' }],
          beats: [{ when: 'foe 50%', applyFoes: { cond: 'blinded', turns: 1 }, text: ['（待写）'] }], fleeable: false,
          win: { text: ['（待写）'], goto: 'a3c_09' }, lose: { effects: ['damage 2d6'], text: ['（待写）'], goto: 'a3c_09' },
        },
      },
      {
        text: '抱住一个刀手，从头按到脚', tag: '绿皮', if: 'flag.c38_b && is.greenskin', effects: ['flag c_pact2'], result: ['（待写）'],
        combat: {
          title: '按在他们背上', intro: '（待写）', enemies: [{ id: 'morningstar_elder' }, { id: 'morningstar_young', n: 2 }],
          beats: [
            { when: 'round 1', applyFoes: { cond: 'stunned', turns: 1 }, text: ['（待写）'] },
            { when: 'foe 50%', applyFoes: { cond: 'blinded', turns: 1 }, text: ['（待写）'] },
          ],
          fleeable: false, win: { text: ['（待写）'], goto: 'a3c_09' }, lose: { effects: ['damage 2d6'], text: ['（待写）'], goto: 'a3c_09' },
        },
      },
      { text: '叫钴蓝兵从后面把两头街口堵上', if: 'flag.c38_b && flag.c_company', effects: ['flag c_pact2'], result: ['（待写）'], goto: 'a3c_09' },
      {
        text: '让大酋长来', if: 'flag.c38_b', effects: ['flag c_pact2'], result: ['（待写）'],
        combat: {
          title: '按在他们背上', intro: '（待写）', enemies: [{ id: 'morningstar_elder' }, { id: 'morningstar_young', n: 2 }],
          beats: [
            { when: 'round 1', applyFoes: { cond: 'exposed', turns: 1 }, text: ['（待写）'] },
            { when: 'foe 50%', applyFoes: { cond: 'blinded', turns: 1 }, text: ['（待写）'] },
          ],
          fleeable: false, win: { text: ['（待写）'], goto: 'a3c_09' }, lose: { effects: ['damage 2d6'], text: ['（待写）'], goto: 'a3c_09' },
        },
      },
    ],
  },
  a3c_09: {
    id: 'a3c_09', title: '你说话', art: 'ev_piety', loc: '卡斯托纳斯 · 神殿地窖，多米尼克的屋子', date: '1444年真霜月31日',
    first: ['level 8', 'rest long', 'world days =1', 'quest q_c stage 3'],
    text: ['（待写）'],
    choices: [
      // 第一步
      { text: '对多米尼克说：你怕了', if: '!flag.c39_b', effects: ['flag c39_b'], result: ['（待写）'], goto: 'a3c_09' },
      { text: '那天是我把你从火刑柱上扛下来的，现在还', if: '!flag.c39_b && flag.dominic_owes', effects: ['flag c39_b'], result: ['（待写）'], goto: 'a3c_09' },
      {
        text: '你捅科琳那一刀，天上管了没有？洛朗捅她那一刀，天上又管了没有？', if: '!flag.c39_b', check: { skill: 'persuasion', dc: 14 }, effects: ['flag c39_b'],
        ok: { text: ['（待写）'], goto: 'a3c_09' }, fail: { text: ['（待写）'], effects: ['damage 1d8'], goto: 'a3c_09' },
      },
      { text: '把塔顶钥匙放在他手里：你自己说的，十一个月没睡过一个整觉', if: '!flag.c39_b && flag.c_dominic_key', effects: ['flag c39_b'], result: ['（待写）'], goto: 'a3c_09' },
      // 第二步
      { text: '就在广场上，当着这一万人', if: 'flag.c39_b', result: ['（待写）'], goto: 'f_c_01' },
      {
        text: '到全天下祭司投票的大会上去请他', if: 'flag.c39_b', req: 'is.god || (flag.c_rubbing && flag.c_pact2 && flag.c_tan)',
        reqText: '需要：壁画的拓片在你手里，三千个手印按在了墙上，并且阿坦答应过你：他撒谎我就闭嘴', result: ['（待写）'], goto: 'rw_c_01',
      },
      {
        text: '不用请他，我上去找他', tag: '神', if: 'flag.c39_b && is.god',
        effects: ['unflag gd_from_a1', 'unflag gd_from_a2', 'unflag gd_from_f', 'flag gd_from_a3'], result: ['（待写）'], goto: 'gd_c_01',
      },
      { text: '我不请了，明天你们自己过（故事到此结束）', if: 'flag.c39_b', effects: ['flag walked_away'], result: ['（待写）'], goto: 'end_cart' },
    ],
  },
  f_c_01: {
    id: 'f_c_01', title: '他是不是不在家', chapter: '终章 · 无冕', art: 'ev_castellos_is_dead', loc: '卡斯托纳斯 · 神殿广场', date: '1445年卡斯坦月1日',
    first: ['level 9', 'world days =0'],
    text: ['（待写）'],
    choices: [
      { text: '坐下来吃饼，掰一半递给前排', effects: ['rep companies +1'], result: ['（待写）'], goto: 'f_c_02' },
      {
        text: '替多米尼克接着喊：神王！往这里劈！劈准一点，旁边站着人！', check: { skill: 'performance', dc: 14 }, ok: { text: ['（待写）'], goto: 'f_c_02' },
        fail: { text: ['（待写）'], goto: 'f_c_02' },
      },
      {
        text: '抬头看屋顶', check: { skill: 'perception', dc: 15, adv: 'flag.c_company' }, ok: { text: ['（待写）'], goto: 'f_c_02' },
        fail: { text: ['（待写）'], effects: ['damage 2d8'], goto: 'f_c_02' },
      },
      { text: '多米尼克，你胳膊酸不酸？放下来歇会儿', effects: ['rep temples +1'], result: ['（待写）'], goto: 'f_c_02' },
      {
        text: '别等了，我上去敲门', tag: '神', if: 'is.god',
        effects: ['unflag gd_from_a1', 'unflag gd_from_a2', 'unflag gd_from_a3', 'flag gd_from_f'], result: ['（待写）'], goto: 'gd_c_01',
      },
    ],
  },
  f_c_02: {
    id: 'f_c_02', title: '别吵', art: 'ev_looming_death', loc: '卡斯托纳斯 · 神殿广场', date: '1445年卡斯坦月1日',
    first: [{ if: "origin == 'corintar' && !flag.own_done", then: ['flag own_done', 'quest q_o_corintar stage 3', 'quest q_o_corintar done'] }],
    text: ['（待写）'],
    choices: [
      { text: '站着不跪，冲天上喊：我在这里站了一个时辰，你怎么才应？', effects: ['flag dominic_stood'], result: ['（待写）'], goto: 'f_c_03' },
      { text: '把车推到台前，让大酋长认声音', effects: ['flag dominic_stood'], result: ['（待写）'], goto: 'f_c_03' },
      { text: '对高台上喊：阿坦，今天念到第几句了？', effects: ['flag dominic_stood'], result: ['（待写）'], goto: 'f_c_03' },
      {
        text: '把左手举起来：要，就下来拿', tag: '左手', effects: [{ if: '!is.god', then: ['world white +1'] }, 'flag dominic_stood'], result: ['（待写）'],
        goto: 'f_c_03',
      },
    ],
  },
  f_c_03: {
    id: 'f_c_03', title: '你站起来走两步', art: 'ev_dragon_fly', loc: '卡斯托纳斯 · 神殿广场', date: '1445年卡斯坦月1日',
    first: ['level 10'],
    text: ['（待写）'],
    choices: [
      // 第一步
      {
        text: '抄起家伙，迎着那片黑羽毛上去', if: '!flag.fc03_b && !flag.fc03_c && !flag.fc03_lost', result: ['（待写）'],
        combat: {
          title: '你站起来走两步', intro: '（待写）', enemies: [{ id: 'crow_king_shadow' }], allies: [{ id: 'gurzan' }],
          beats: [{ when: 'round 2', dmgFoes: '4d6 lightning', text: ['（待写）'] }, { when: 'foe 50%', end: 'win', text: ['（待写）'] }],
          fleeable: false, noAwe: true, win: { effects: ['flag fc03_b'], text: ['（待写）'], goto: 'f_c_03' },
          lose: { effects: ['flag fc03_lost'], text: ['（待写）'], goto: 'f_c_03' },
        },
      },
      { text: '爬起来，再打', if: '!flag.fc03_b && !flag.fc03_c && flag.fc03_lost', effects: ['heal 20', 'flag fc03_b'], result: ['（待写）'], goto: 'f_c_03' },
      { text: '松手（故事到此结束）', if: '!flag.fc03_b && !flag.fc03_c && flag.fc03_lost', effects: ['flag walked_away'], result: ['（待写）'], goto: 'end_cart' },
      // 第二步
      { text: '冲天上喊：你站起来走两步！', if: 'flag.fc03_b && !flag.fc03_c', effects: ['flag fc03_c'], result: ['（待写）'], goto: 'f_c_03' },
      { text: '冲天上喊：你左边袖子怎么是空的？左腿呢？', if: 'flag.fc03_b && !flag.fc03_c', effects: ['flag fc03_c'], result: ['（待写）'], goto: 'f_c_03' },
      { text: '问阿坦：他答应过你什么？', if: 'flag.fc03_b && !flag.fc03_c && flag.c_tan', effects: ['flag fc03_c'], result: ['（待写）'], goto: 'f_c_03' },
      {
        text: '用兽人话喊：大酋长都坐起来了，你怎么不站？', tag: '绿皮', if: "flag.fc03_b && !flag.fc03_c && (is.greenskin || origin == 'tide')",
        effects: ['flag fc03_c'], result: ['（待写）'], goto: 'f_c_03',
      },
      // 第三步
      { text: '什么也不做，信阿坦', if: 'flag.fc03_c && flag.c_tan', result: ['（待写）'], goto: 'f_c_04' },
      {
        text: '伸手把阿坦从高台边沿拽回来', tag: '左手', if: 'flag.fc03_c', effects: [{ if: '!is.god', then: ['world white +2'] }], result: ['（待写）'],
        goto: 'f_c_04',
      },
      { text: '让加莱尔替阿坦把四十一句念完', if: 'flag.fc03_c', result: ['（待写）'], goto: 'f_c_04' },
      {
        text: '冲上去抢，跟鸦王比谁快', if: 'flag.fc03_c', check: { skill: 'athletics', dc: 17 }, ok: { text: ['（待写）'], goto: 'f_c_04' },
        fail: { text: ['（待写）'], effects: ['flag tan_dead'], goto: 'f_c_04' },
      },
    ],
  },
  f_c_04: {
    id: 'f_c_04', title: '物归原主', art: 'ev_the_covenant', loc: '卡斯托纳斯 · 万神道，神王像前', date: '1445年卡斯坦月1日',
    text: ['（待写）'],
    choices: [
      // 第一步
      {
        text: '把“冒功”的木牌挂到多米尼克脖子上，走遍十二营', if: '!flag.fc04_b && !flag.fc04_c && !flag.fc04_d',
        effects: ['flag dominic_placard', 'flag fc04_b'], result: ['（待写）'], goto: 'f_c_04',
      },
      {
        text: '叫多米尼克去瘟疫营端盆，端到开春', if: '!flag.fc04_b && !flag.fc04_c && !flag.fc04_d', effects: ['flag dominic_spared', 'flag fc04_b'],
        result: ['（待写）'], goto: 'f_c_04',
      },
      {
        text: '照多米尼克自己的判词办', if: '!flag.fc04_b && !flag.fc04_c && !flag.fc04_d', effects: ['flag dominic_dead', 'flag fc04_b'],
        result: ['（待写）'], goto: 'f_c_04',
      },
      // 第二步
      {
        text: '把奥特拉克交给下城的人', if: 'flag.fc04_b && !flag.fc04_c && !flag.fc04_d',
        effects: ['flag ottrac_dead', { if: 'flag.laurens_walks || flag.laurens_dead', then: ['flag fc04_d'] }, 'flag fc04_c'],
        result: ['（待写）'], goto: 'f_c_04',
      },
      {
        text: '把奥特拉克关进神殿地牢，隔壁就是他关过的那些人', if: 'flag.fc04_b && !flag.fc04_c && !flag.fc04_d',
        effects: ['flag ottrac_jailed', { if: 'flag.laurens_walks || flag.laurens_dead', then: ['flag fc04_d'] }, 'flag fc04_c'],
        result: ['（待写）'], goto: 'f_c_04',
      },
      // 第三步
      { text: '接过蓝牙递来的剑，对洛朗动手', if: 'flag.fc04_c && !flag.fc04_d', effects: ['flag laurens_dead', 'flag fc04_d'], result: ['（待写）'], goto: 'f_c_04' },
      {
        text: '让洛朗活着，把他害死的人的名字还给人家', if: 'flag.fc04_c && !flag.fc04_d', effects: ['flag laurens_walks', 'flag fc04_d'], result: ['（待写）'],
        goto: 'f_c_04',
      },
      // 第四步
      {
        text: '使出全力跟大酋长掰手腕', if: 'flag.fc04_d', check: { skill: 'athletics', dc: 15 },
        effects: [
          'rep clans +1',
          'flag korgus_gone',
          'unflag korgus_here',
          'item +corin_sword',
          'world white =0',
          { if: '!flag.tan_dead', then: ['companion +tan'] },
          'quest q_korgus done',
          { if: "origin == 'corintar' && !flag.own_done", then: ['flag own_done', 'quest q_o_corintar stage 3', 'quest q_o_corintar done'] },
          { if: "origin == 'sons' && !flag.own_done", then: ['flag own_done', 'quest q_o_sons stage 3', 'quest q_o_sons done'] },
          { if: "origin == 'wex' && !flag.own_done", then: ['flag own_done', 'quest q_o_wex stage 3', 'quest q_o_wex done'] },
          { if: "origin == 'grudge' && !flag.own_done", then: ['flag own_done', 'quest q_o_grudge stage 3', 'quest q_o_grudge done'] },
          { if: "origin == 'tide' && !flag.own_done", then: ['flag own_done', 'quest q_o_tide stage 3', 'quest q_o_tide done'] },
        ],
        ok: { text: ['（待写）'], goto: 'end_c' }, fail: { text: ['（待写）'], goto: 'end_c' },
      },
      { text: '对大酋长说：不用打，手给你，你活着', if: 'flag.fc04_d', once: true, result: ['（待写）'] },
      {
        text: '问古尔赞和乌什卡：你们要不要他活？', if: 'flag.fc04_d',
        effects: [
          'approval ushka +1',
          'flag korgus_gone',
          'unflag korgus_here',
          'item +corin_sword',
          'world white =0',
          { if: '!flag.tan_dead', then: ['companion +tan'] },
          'quest q_korgus done',
          { if: "origin == 'corintar' && !flag.own_done", then: ['flag own_done', 'quest q_o_corintar stage 3', 'quest q_o_corintar done'] },
          { if: "origin == 'sons' && !flag.own_done", then: ['flag own_done', 'quest q_o_sons stage 3', 'quest q_o_sons done'] },
          { if: "origin == 'wex' && !flag.own_done", then: ['flag own_done', 'quest q_o_wex stage 3', 'quest q_o_wex done'] },
          { if: "origin == 'grudge' && !flag.own_done", then: ['flag own_done', 'quest q_o_grudge stage 3', 'quest q_o_grudge done'] },
          { if: "origin == 'tide' && !flag.own_done", then: ['flag own_done', 'quest q_o_tide stage 3', 'quest q_o_tide done'] },
        ],
        result: ['（待写）'], goto: 'end_c',
      },
    ],
  },
  end_c: {
    id: 'end_c', title: '无人认领', chapter: '结局', art: 'ev_far_and_wide', loc: '卡斯托纳斯', date: '1445年春',
    enter: ['flag fin_c', 'quest q_c done'],
    ending: 'unclaimed',
    text: ['（待写）'],
  },
};
