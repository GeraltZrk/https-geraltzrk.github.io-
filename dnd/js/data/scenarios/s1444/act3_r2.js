// s1444《送神》第三幕和终章，试炼。
// 骨架：正文都是“（待写）”，写手只改文字。选项、旗标、出口按 ROUTES.md 和 SCENES_*.md，改动见 ROUTES.md 末尾的“骨架说明”。
export const SCENES = {
  a3t_01: {
    id: 'a3t_01', title: '你自己的坟', chapter: '第三幕 · 试炼', art: 'ev_undead_army', loc: '试炼山 · 山脚老坟地', date: '1444年真霜月22日',
    first: [
      'world days =10',
      { if: 'item.wooden_leg', then: ['item -wooden_leg'] },
      {
        if: 'flag.crossed',
        then: [
          'companion +garaele',
          'companion +belgrak',
          'companion +tan',
          'flag t_golem',
          'flag t_oath',
          'flag arm_truth',
          'unflag korgus_here',
          'unflag tan_voice',
          'codex oathstone',
          'quest q_t start',
          'quest q_t stage 2',
          { if: 'flag.rt_h', then: ['quest q_h fail'] },
          { if: 'flag.rt_c', then: ['quest q_c fail'] },
        ],
      },
      {
        if: '!flag.crossed',
        then: ['companion +garaele', { if: '!flag.belgrak_dead', then: ['companion +belgrak'] }, { if: '!flag.tan_lost', then: ['companion +tan'] }],
      },
      { if: "origin == 'tide' && !flag.own_turn", then: ['flag own_turn', 'quest q_o_tide start', 'quest q_o_tide stage 2'] },
    ],
    text: ['（待写）'],
    choices: [
      // 第一步
      { text: '从碑后伸手抓住那个卖指甲的脚脖子', if: '!flag.t3_01_b', effects: ['gold +10', 'flag t3_01_b', 'flag t_dead_name'], result: ['（待写）'], goto: 'a3t_01' },
      { text: '等人走了，端走坟前那碗粥', if: '!flag.t3_01_b', effects: ['heal 2d6', 'flag t3_01_b', 'flag t_dead_name'], result: ['（待写）'], goto: 'a3t_01' },
      {
        text: '躲在碑后，照实答老霍恩：你儿子在城南的坑里，跟我埋在一个坑', if: '!flag.t3_01_b && !flag.horn_told',
        effects: ['flag horn_told', { if: '!flag.name_will', then: ['flag name_will', 'var names +1'] }, 'flag t3_01_b', 'flag t_dead_name'],
        result: ['（待写）'], goto: 'a3t_01',
      },
      { text: '冲碑后面的草丛学两声鸟叫，叫加莱尔过来', if: '!flag.t3_01_b', effects: ['flag t3_01_b', 'flag t_dead_name'], result: ['（待写）'], goto: 'a3t_01' },
      {
        text: '小声说：这里面没人', if: '!flag.t3_01_b && flag.t_oath', req: '!flag.t_oath', reqText: '誓石不让你说假话',
        effects: ['flag t3_01_b', 'flag t_dead_name'], result: ['（待写）'], goto: 'a3t_01',
      },
      // 第二步
      {
        text: '对加莱尔说：疼。那一刀更疼', if: "flag.t3_01_b && ((origin != 'tide' || flag.mabug_dead))", effects: ['approval garaele +1'],
        result: ['（待写）'], goto: 'a3t_02',
      },
      { text: '对加莱尔说：你先打完，我站着', if: "flag.t3_01_b && ((origin != 'tide' || flag.mabug_dead))", result: ['（待写）'], goto: 'a3t_02' },
      { text: '亲加莱尔', if: "flag.t3_01_b && (flag.garaele_love && (origin != 'tide' || flag.mabug_dead))", result: ['（待写）'], goto: 'a3t_02' },
      {
        text: '对加莱尔说：不疼', if: "flag.t3_01_b && flag.t_oath && ((origin != 'tide' || flag.mabug_dead))", req: '!flag.t_oath',
        reqText: '誓石不让你说假话', result: ['（待写）'], goto: 'a3t_02',
      },
      { text: '对马布格说：剐，你发过誓的', tag: '退潮的人', if: "flag.t3_01_b && origin == 'tide' && !flag.mabug_dead", result: ['（待写）'], goto: 'a3t_02' },
      { text: '对马布格说：先欠着，我得去找洛朗，完了你再来', tag: '退潮的人', if: "flag.t3_01_b && origin == 'tide' && !flag.mabug_dead", result: ['（待写）'], goto: 'a3t_02' },
      {
        text: '拿他的刀在自己胳膊上划三道，三年一年一道', tag: '退潮的人', if: "flag.t3_01_b && origin == 'tide' && !flag.mabug_dead", effects: ['damage 1d4'],
        result: ['（待写）'], goto: 'a3t_02',
      },
    ],
  },
  a3t_02: {
    id: 'a3t_02', title: '死人点名', art: 'ev_undead_army', loc: '洛朗的死人营地', date: '1444年真霜月23日',
    text: ['（待写）'],
    choices: [
      // 第一步
      { text: '报：被人从背后捅死的', if: '!flag.t3_02_b', effects: ['flag t3_02_b'], result: ['（待写）'], goto: 'a3t_02' },
      { text: '报：被活埋的，埋过两次', if: '!flag.t3_02_b', effects: ['flag t3_02_b'], result: ['（待写）'], goto: 'a3t_02' },
      { text: '报：我没死透', if: '!flag.t3_02_b', effects: ['flag t3_02_b'], result: ['（待写）'], goto: 'a3t_02' },
      {
        text: '报：老死的', if: '!flag.t3_02_b && flag.t_oath', req: '!flag.t_oath', reqText: '誓石不让你说假话', effects: ['flag t3_02_b'],
        result: ['（待写）'], goto: 'a3t_02',
      },
      // 第二步
      { text: '跟左边那位说话', if: 'flag.t3_02_b', effects: ['flag t_boots'], result: ['（待写）'], goto: 'a3t_03' },
      {
        text: '挤到队伍最前面，把罐子上那根黑羽毛拔了', if: 'flag.t3_02_b', check: { skill: 'stealth', dc: 14 }, ok: { text: ['（待写）'], goto: 'a3t_03' },
        fail: { text: ['（待写）'], goto: 'a3t_03' },
      },
      { text: '小声问大家：想躺下的，举手', if: 'flag.t3_02_b', result: ['（待写）'], goto: 'a3t_03' },
      { text: '摘下手套举起来', tag: '左手', if: 'flag.t3_02_b', effects: [{ if: '!is.god', then: ['world white +1'] }], result: ['（待写）'], goto: 'a3t_03' },
    ],
  },
  a3t_03: {
    id: 'a3t_03', title: '四千只罐子', art: 'ev_priest_phantom', loc: '洛朗的死人营地 · 罐子帐', date: '1444年真霜月24日',
    first: ['codex soul_jars', { if: "origin == 'sons' && !flag.own_turn", then: ['flag own_turn', 'quest q_o_sons start', 'quest q_o_sons stage 2'] }],
    text: ['（待写）'],
    choices: [
      // 第一步
      { text: '直奔他的枕头', if: '!flag.t3_03_b && flag.t_boots', effects: ['flag t3_03_b'], result: ['（待写）'], goto: 'a3t_03' },
      { text: '喊一声：有吃的吗？', if: '!flag.t3_03_b', effects: ['flag t3_03_b'], result: ['（待写）'], goto: 'a3t_03' },
      {
        text: '一只一只问过去：你是谁', if: '!flag.t3_03_b', check: { skill: 'insight', dc: 14 }, effects: ['flag t3_03_b'],
        ok: { text: ['（待写）'], goto: 'a3t_03' }, fail: { text: ['（待写）'], goto: 'a3t_03' },
      },
      {
        text: '摘下手套一只一只摸过去，烫手的那只就是她', tag: '左手', if: '!flag.t3_03_b', effects: [{ if: '!is.god', then: ['world white +1'] }, 'flag t3_03_b'],
        result: ['（待写）'], goto: 'a3t_03',
      },
      {
        text: '我是洛朗，都睡吧', if: '!flag.t3_03_b && flag.t_oath', req: '!flag.t_oath', reqText: '誓石不让你说假话', effects: ['flag t3_03_b'],
        result: ['（待写）'], goto: 'a3t_03',
      },
      // 第二步
      {
        text: '全砸了，连她那只一起：都走吧', if: 'flag.t3_03_b', effects: ['flag jars_smashed', 'rep companies +2'], result: ['（待写）'],
        combat: {
          title: '四千只罐子', intro: '（待写）', enemies: [{ id: 'laurens_guard' }],
          beats: [{ when: 'round 2', text: ['（待写）'] }, { when: 'foe 30%', text: ['（待写）'] }], fleeable: false,
          win: { text: ['（待写）'], goto: 'a3t_04' }, lose: { effects: ['damage 2d6'], text: ['（待写）'], goto: 'a3t_04' },
        },
      },
      {
        text: '答应他们：新年那天我来放你们，一个不落', if: 'flag.t3_03_b', effects: ['flag t_jar', 'item +corin_jar'], result: ['（待写）'],
        combat: {
          title: '四千只罐子', intro: '（待写）', enemies: [{ id: 'laurens_guard' }, { id: 'jar_dead', n: 3 }],
          beats: [{ when: 'round 2', text: ['（待写）'] }, { when: 'foe 30%', text: ['（待写）'] }], fleeable: false,
          win: { text: ['（待写）'], goto: 'a3t_04' }, lose: { effects: ['damage 2d6'], text: ['（待写）'], goto: 'a3t_04' },
        },
      },
      {
        text: '说实话：我只有两只手，今天只能带她', if: 'flag.t3_03_b', effects: ['flag t_jar', 'item +corin_jar'], result: ['（待写）'],
        combat: {
          title: '四千只罐子', intro: '（待写）', enemies: [{ id: 'laurens_guard' }, { id: 'jar_dead', n: 3 }],
          beats: [{ when: 'round 2', text: ['（待写）'] }, { when: 'foe 30%', text: ['（待写）'] }], fleeable: false,
          win: { text: ['（待写）'], goto: 'a3t_04' }, lose: { effects: ['damage 2d6'], text: ['（待写）'], goto: 'a3t_04' },
        },
      },
      {
        text: '对他们说：洛朗会放你们走的', if: 'flag.t3_03_b && flag.t_oath', req: '!flag.t_oath', reqText: '誓石不让你说假话', result: ['（待写）'], goto: 'a3t_04',
        effects: ['flag t_jar', 'item +corin_jar'],
      },
    ],
  },
  a3t_04: {
    id: 'a3t_04', title: '倒着念', art: 'ev_piety', loc: '试炼山 · 你的坟前', date: '1444年真霜月25日',
    text: ['（待写）'],
    choices: [
      // 第一步
      {
        text: '全告诉多米尼克：腿是洛朗的，人是洛朗捅死的，她的腿长在他身上', if: '!flag.t3_04_b', effects: ['flag t_dominic', 'flag t3_04_b', 'item +wooden_leg'],
        result: ['（待写）'], goto: 'a3t_04',
      },
      {
        text: '把罐子递给他：你自己问她', if: '!flag.t3_04_b && flag.t_jar', effects: ['flag t_dominic', 'flag t3_04_b', 'item +wooden_leg'],
        result: ['（待写）'], goto: 'a3t_04',
      },
      {
        text: '先问他：那天的判词，你还留着吗', if: '!flag.t3_04_b', effects: ['flag t_dominic', 'flag t3_04_b', 'item +wooden_leg'], result: ['（待写）'],
        goto: 'a3t_04',
      },
      { text: '滚开', if: '!flag.t3_04_b', effects: ['item +wooden_leg'], result: ['（待写）'], goto: 'a3t_05' },
      {
        text: '告诉他：我自己的', if: '!flag.t3_04_b && flag.t_oath', req: '!flag.t_oath', reqText: '誓石不让你说假话',
        effects: ['flag t3_04_b', 'item +wooden_leg'], result: ['（待写）'], goto: 'a3t_04',
      },
      // 第二步
      {
        text: '接过棍子，打，二十下，一下不少', if: 'flag.t3_04_b', effects: ['flag t_rod', 'approval garaele -1', 'rep temples +2', 'world word +2'],
        result: ['（待写）'], goto: 'a3t_05',
      },
      { text: '把棍子在膝盖上折断', if: 'flag.t3_04_b', effects: ['rep temples +1', 'rep temples +2', 'world word +2'], result: ['（待写）'], goto: 'a3t_05' },
      {
        text: '让他起来，把判词倒着再念一遍，这次叫三千人跟着念', if: 'flag.t3_04_b', effects: ['world word +1', 'rep temples +2', 'world word +2'],
        result: ['（待写）'], goto: 'a3t_05',
      },
    ],
  },
  a3t_05: {
    id: 'a3t_05', title: '她开口了', art: 'ev_high_temple_city', loc: '卡斯托纳斯 · 奈拉特神殿门口', date: '1444年真霜月27日',
    first: [
      'level 7',
      'rest long',
      'world days =5',
      { if: "origin == 'corintar' && !flag.own_turn", then: ['flag own_turn', 'quest q_o_corintar start', 'quest q_o_corintar stage 2'] },
    ],
    text: ['（待写）'],
    choices: [
      // 第一步
      {
        text: '撞开守卫，几步冲上台阶', if: '!flag.t3_05_b', check: { skill: 'athletics', dc: 15 }, effects: ['flag t3_05_b', 'flag t_corin_body'],
        ok: { text: ['（待写）'], goto: 'a3t_05' }, fail: { text: ['（待写）'], effects: ['damage 2d8'], goto: 'a3t_05' },
      },
      {
        text: '把装着科琳的罐子举过头顶，让她自己骂', if: '!flag.t3_05_b && flag.t_jar', effects: ['damage 1d6', 'flag t3_05_b', 'flag t_corin_body'],
        result: ['（待写）'], goto: 'a3t_05',
      },
      { text: '朝她扔一块馅饼：接着！', if: '!flag.t3_05_b', effects: ['flag t3_05_b', 'flag t_corin_body'], result: ['（待写）'], goto: 'a3t_05' },
      {
        text: '伸出去够她', tag: '左手', if: '!flag.t3_05_b',
        effects: [{ if: '!is.god', then: ['world white +1'] }, 'flag t3_05_b', 'flag t_corin_body'], result: ['（待写）'], goto: 'a3t_05',
      },
      {
        text: '跪下来喊：恭迎女神！', if: '!flag.t3_05_b && flag.t_oath', req: '!flag.t_oath', reqText: '誓石不让你说假话',
        effects: ['flag t3_05_b', 'flag t_corin_body'], result: ['（待写）'], goto: 'a3t_05',
      },
      // 第二步
      { text: '抢过愚足手里的整块馅饼，塞进嘴里', if: 'flag.t3_05_b', result: ['（待写）'], goto: 'a3t_06' },
      { text: '说一句别的真话：她左脚的靴子是空的，那条腿在你身上', if: 'flag.t3_05_b', effects: ['world word +1'], result: ['（待写）'], goto: 'a3t_06' },
      { text: '一拳打在他脸上', if: 'flag.t3_05_b', effects: ['damage 2d6', 'rep corintar +1'], result: ['（待写）'], goto: 'a3t_06' },
      { text: '对洛朗说：什么也没摸到', if: 'flag.t3_05_b && flag.t_oath', req: '!flag.t_oath', reqText: '誓石不让你说假话', result: ['（待写）'], goto: 'a3t_06' },
    ],
  },
  a3t_06: {
    id: 'a3t_06', title: '三摞信', art: 'ev_diverse_court', loc: '卡斯托纳斯 · 奥特拉克家', date: '1444年真霜月27日',
    first: [{ if: "origin == 'wex' && !flag.own_turn", then: ['flag own_turn', 'quest q_o_wex start', 'quest q_o_wex stage 2'] }],
    text: ['（待写）'],
    choices: [
      // 第一步
      {
        text: '问奥特拉克：你替他写了多久了', if: '!flag.t3_06_b', effects: ['flag t3_06_b', 'flag t_letters', 'item +voice_letters', 'codex kazraiel'],
        result: ['（待写）'],
        combat: {
          title: '三摞信', intro: '（待写）', enemies: [{ id: 'morningstar_bravo', n: 3 }],
          beats: [{ when: 'round 2', text: ['（待写）'] }, { when: 'foes 1', text: ['（待写）'] }], fleeable: false,
          win: { text: ['（待写）'], goto: 'a3t_06' }, lose: { effects: ['damage 2d6'], text: ['（待写）'], goto: 'a3t_06' },
        },
      },
      {
        text: '替我问问那只罐子：你到底是谁', if: '!flag.t3_06_b', effects: ['flag t3_06_b', 'flag t_letters', 'item +voice_letters', 'codex kazraiel'],
        result: ['（待写）'],
        combat: {
          title: '三摞信', intro: '（待写）', enemies: [{ id: 'morningstar_bravo', n: 3 }],
          beats: [{ when: 'round 2', text: ['（待写）'] }, { when: 'foes 1', text: ['（待写）'] }], fleeable: false,
          win: { text: ['（待写）'], goto: 'a3t_06' }, lose: { effects: ['damage 2d6'], text: ['（待写）'], goto: 'a3t_06' },
        },
      },
      {
        text: '让阿坦来问他：您从小给我送面包，是怕我饿，还是想听我祷告？', if: '!flag.t3_06_b && party.tan',
        effects: ['flag t3_06_b', 'flag t_letters', 'item +voice_letters', 'codex kazraiel'], result: ['（待写）'],
        combat: {
          title: '三摞信', intro: '（待写）', enemies: [{ id: 'morningstar_bravo', n: 3 }],
          beats: [{ when: 'round 2', text: ['（待写）'] }, { when: 'foes 1', text: ['（待写）'] }], fleeable: false,
          win: { text: ['（待写）'], goto: 'a3t_06' }, lose: { effects: ['damage 2d6'], text: ['（待写）'], goto: 'a3t_06' },
        },
      },
      {
        text: '夸他：汤真好喝', if: '!flag.t3_06_b && flag.t_oath', req: '!flag.t_oath', reqText: '誓石不让你说假话',
        effects: ['flag t3_06_b', 'flag t_letters', 'item +voice_letters', 'codex kazraiel'], result: ['（待写）'],
        combat: {
          title: '三摞信', intro: '（待写）', enemies: [{ id: 'morningstar_bravo', n: 3 }],
          beats: [{ when: 'round 2', text: ['（待写）'] }, { when: 'foes 1', text: ['（待写）'] }], fleeable: false,
          win: { text: ['（待写）'], goto: 'a3t_06' }, lose: { effects: ['damage 2d6'], text: ['（待写）'], goto: 'a3t_06' },
        },
      },
      // 第二步
      { text: '押他上山，叫他当着三路大军再说一遍', if: 'flag.t3_06_b', effects: ['flag ottrac_held'], result: ['（待写）'], goto: 'a3t_07' },
      { text: '把他锁进自己的地窖，跟他关着的人换一换', if: 'flag.t3_06_b', effects: ['rep companies +1'], result: ['（待写）'], goto: 'a3t_07' },
      { text: '放他走，叫他带句话：椅子我来坐，叫鸦王滚下来', if: 'flag.t3_06_b', effects: ['world word +1'], result: ['（待写）'], goto: 'a3t_07' },
      {
        text: '把三摞信按在他脸上，让他自己吃下去一封', tag: '左手', if: 'flag.t3_06_b', effects: [{ if: '!is.god', then: ['world white +1'] }], result: ['（待写）'],
        goto: 'a3t_07',
      },
    ],
  },
  a3t_07: {
    id: 'a3t_07', title: '他要他的手', art: 'ev_orc_with_axe', loc: '试炼山 · 冰桥', date: '1444年真霜月28日',
    first: ['rest short', 'codex ducaniel', 'codex hul_jorkad'],
    text: ['（待写）'],
    choices: [
      // 第一步
      {
        text: '拔剑', if: '!flag.t3_07_b',
        effects: ['companion -garaele', 'companion -belgrak', 'companion -tan', 'flag t3_07_b', 'item +corin_sword', 'flag korgus_here'],
        result: ['（待写）'],
        combat: {
          title: '他要他的手', intro: '（待写）', enemies: [{ id: 'korgus_dead', hpMult: 0.18 }],
          specials: [
            {
              id: 'foot', name: '照他教的，左脚往前', check: { skill: 'athletics', dc: 14 }, success: { text: '（待写）', dmgAll: '5d8', type: 'bludgeoning' },
              fail: { text: '（待写）', selfDmg: '2d6' },
            },
          ],
          beats: [{ when: 'foe 60%', text: ['（待写）'] }, { when: 'foe 25%', text: ['（待写）'] }], fleeable: false, noAwe: true,
          win: {
            effects: ['companion +garaele', { if: '!flag.belgrak_dead', then: ['companion +belgrak'] }, { if: '!flag.tan_lost', then: ['companion +tan'] }],
            text: ['（待写）'], goto: 'a3t_07',
          },
          lose: {
            effects: [
              'companion +garaele',
              { if: '!flag.belgrak_dead', then: ['companion +belgrak'] },
              { if: '!flag.tan_lost', then: ['companion +tan'] },
              'damage 2d6',
            ],
            text: ['（待写）'], goto: 'a3t_07',
          },
        },
      },
      {
        text: '先喂饱他', if: '!flag.t3_07_b',
        effects: ['flag t_fed', 'companion -garaele', 'companion -belgrak', 'companion -tan', 'flag t3_07_b', 'item +corin_sword', 'flag korgus_here'],
        result: ['（待写）'],
        combat: {
          title: '他要他的手', intro: '（待写）', enemies: [{ id: 'korgus_dead', hpMult: 0.24 }],
          specials: [
            {
              id: 'foot', name: '照他教的，左脚往前', check: { skill: 'athletics', dc: 14 }, success: { text: '（待写）', dmgAll: '5d8', type: 'bludgeoning' },
              fail: { text: '（待写）', selfDmg: '2d6' },
            },
          ],
          beats: [{ when: 'foe 60%', text: ['（待写）'] }, { when: 'foe 25%', text: ['（待写）'] }], fleeable: false, noAwe: true,
          win: {
            effects: ['companion +garaele', { if: '!flag.belgrak_dead', then: ['companion +belgrak'] }, { if: '!flag.tan_lost', then: ['companion +tan'] }],
            text: ['（待写）'], goto: 'a3t_07',
          },
          lose: {
            effects: [
              'companion +garaele',
              { if: '!flag.belgrak_dead', then: ['companion +belgrak'] },
              { if: '!flag.tan_lost', then: ['companion +tan'] },
              'damage 2d6',
            ],
            text: ['（待写）'], goto: 'a3t_07',
          },
        },
      },
      {
        text: '实话说：我不想打', if: '!flag.t3_07_b',
        effects: ['companion -garaele', 'companion -belgrak', 'companion -tan', 'flag t3_07_b', 'item +corin_sword', 'flag korgus_here'],
        result: ['（待写）'],
        combat: {
          title: '他要他的手', intro: '（待写）', enemies: [{ id: 'korgus_dead', hpMult: 0.18 }],
          specials: [
            {
              id: 'foot', name: '照他教的，左脚往前', check: { skill: 'athletics', dc: 14 }, success: { text: '（待写）', dmgAll: '5d8', type: 'bludgeoning' },
              fail: { text: '（待写）', selfDmg: '2d6' },
            },
          ],
          beats: [{ when: 'foe 60%', text: ['（待写）'] }, { when: 'foe 25%', text: ['（待写）'] }], fleeable: false, noAwe: true,
          win: {
            effects: ['companion +garaele', { if: '!flag.belgrak_dead', then: ['companion +belgrak'] }, { if: '!flag.tan_lost', then: ['companion +tan'] }],
            text: ['（待写）'], goto: 'a3t_07',
          },
          lose: {
            effects: [
              'companion +garaele',
              { if: '!flag.belgrak_dead', then: ['companion +belgrak'] },
              { if: '!flag.tan_lost', then: ['companion +tan'] },
              'damage 2d6',
            ],
            text: ['（待写）'], goto: 'a3t_07',
          },
        },
      },
      {
        text: '问他：你活回来想干什么', if: '!flag.t3_07_b',
        effects: ['companion -garaele', 'companion -belgrak', 'companion -tan', 'flag t3_07_b', 'item +corin_sword', 'flag korgus_here'],
        result: ['（待写）'],
        combat: {
          title: '他要他的手', intro: '（待写）', enemies: [{ id: 'korgus_dead', hpMult: 0.18 }],
          specials: [
            {
              id: 'foot', name: '照他教的，左脚往前', check: { skill: 'athletics', dc: 14 }, success: { text: '（待写）', dmgAll: '5d8', type: 'bludgeoning' },
              fail: { text: '（待写）', selfDmg: '2d6' },
            },
          ],
          beats: [{ when: 'foe 60%', text: ['（待写）'] }, { when: 'foe 25%', text: ['（待写）'] }], fleeable: false, noAwe: true,
          win: {
            effects: ['companion +garaele', { if: '!flag.belgrak_dead', then: ['companion +belgrak'] }, { if: '!flag.tan_lost', then: ['companion +tan'] }],
            text: ['（待写）'], goto: 'a3t_07',
          },
          lose: {
            effects: [
              'companion +garaele',
              { if: '!flag.belgrak_dead', then: ['companion +belgrak'] },
              { if: '!flag.tan_lost', then: ['companion +tan'] },
              'damage 2d6',
            ],
            text: ['（待写）'], goto: 'a3t_07',
          },
        },
      },
      {
        text: '骗他：手我还不了，砍不下来', if: '!flag.t3_07_b && flag.t_oath', req: '!flag.t_oath', reqText: '誓石不让你说假话',
        effects: ['flag t3_07_b', 'item +corin_sword', 'flag korgus_here'], result: ['（待写）'], goto: 'a3t_07',
      },
      // 第二步
      { text: '收剑，伸手拉他起来', if: 'flag.t3_07_b', effects: ['flag t_korgus_done', 'quest q_korgus stage 3'], result: ['（待写）'], goto: 'a3t_08' },
      { text: '用左手攥住他，问他服不服', if: 'flag.t3_07_b', effects: ['flag t_korgus_done', 'quest q_korgus stage 3'], result: ['（待写）'], goto: 'a3t_08' },
      { text: '趴在冰上，跟他一起笑', if: 'flag.t3_07_b', effects: ['flag t_korgus_done', 'quest q_korgus stage 3'], result: ['（待写）'], goto: 'a3t_08' },
    ],
  },
  a3t_08: {
    id: 'a3t_08', title: '这一具还热着', art: 'ev_multi_racial_merc', loc: '试炼山 · 北要塞山门', date: '1444年真霜月29日',
    first: [{ if: "origin == 'grudge' && !flag.own_turn", then: ['flag own_turn', 'quest q_o_grudge start', 'quest q_o_grudge stage 2'] }],
    text: ['（待写）'],
    choices: [
      // 第一步
      {
        text: '推着尸车直撞他们的队尾', if: '!flag.t3_08_b', check: { skill: 'athletics', dc: 15 }, effects: ['flag t3_08_b'],
        ok: { text: ['（待写）'], goto: 'a3t_08' }, fail: { text: ['（待写）'], effects: ['damage 1d8'], goto: 'a3t_08' },
      },
      {
        text: '冲冈瑟喊：出来，跟我单打', if: '!flag.t3_08_b', check: { skill: 'intimidation', dc: 16 }, effects: ['flag t3_08_b'],
        ok: { text: ['（待写）'], goto: 'a3t_08' }, fail: { text: ['（待写）'], effects: ['damage 2d8'], goto: 'a3t_08' },
      },
      {
        text: '冲钴蓝兵喊：你们团长欠你们几个月饷？放下刀，粥管够', if: '!flag.t3_08_b', check: { skill: 'persuasion', dc: 14 }, effects: ['flag t3_08_b'],
        ok: { text: ['（待写）'], goto: 'a3t_08' }, fail: { text: ['（待写）'], goto: 'a3t_08' },
      },
      { text: '大酋长不用推了，自己从车上走下来', if: '!flag.t3_08_b', effects: ['flag t3_08_b'], result: ['（待写）'], goto: 'a3t_08' },
      {
        text: '把冻死的山门从外面拽开', tag: '左手', if: '!flag.t3_08_b', effects: [{ if: '!is.god', then: ['world white +1'] }, 'flag t3_08_b'],
        result: ['（待写）'], goto: 'a3t_08',
      },
      // 第二步
      {
        text: '敲敲车板：这一具还热着', if: 'flag.t3_08_b',
        effects: ['flag t_cobalt', 'flag gunther_hid', 'flag t_citadel', { if: 'flag.tan_lost', then: ['companion +tan'] }],
        result: ['（待写）'], goto: 'a3t_09',
      },
      {
        text: '不答话，推着车往粥锅走，一路颠他', if: 'flag.t3_08_b',
        effects: ['flag t_cobalt', 'flag gunther_hid', 'flag t_citadel', { if: 'flag.tan_lost', then: ['companion +tan'] }],
        result: ['（待写）'], goto: 'a3t_09',
      },
      {
        text: '一脚把车踹翻：自己爬起来，一具一具捡回去', if: 'flag.t3_08_b',
        effects: ['flag t_cobalt', 'flag gunther_hid', 'flag t_citadel', { if: 'flag.tan_lost', then: ['companion +tan'] }],
        result: ['（待写）'], goto: 'a3t_09',
      },
      {
        text: '对兵说：没有，都是死的', if: 'flag.t3_08_b && flag.t_oath', req: '!flag.t_oath', reqText: '誓石不让你说假话',
        effects: ['flag t_cobalt', 'flag gunther_hid', 'flag t_citadel', { if: 'flag.tan_lost', then: ['companion +tan'] }],
        result: ['（待写）'], goto: 'a3t_09',
      },
    ],
  },
  a3t_09: {
    id: 'a3t_09', title: '加冕前夜', art: 'ev_piety', loc: '试炼山 · 北要塞伙房', date: '1444年真霜月31日',
    first: ['level 8', 'rest long', 'world days =1', 'quest q_t stage 3'],
    text: ['（待写）'],
    choices: [
      // 第一步
      { text: '答应他：我砍', if: '!flag.t3_09_b && !flag.t3_09_c', effects: ['flag t_word', 'flag t3_09_b'], result: ['（待写）'], goto: 'a3t_09' },
      { text: '不答应：你别坐，就不用我砍', if: '!flag.t3_09_b && !flag.t3_09_c', effects: ['flag t3_09_b'], result: ['（待写）'], goto: 'a3t_09' },
      { text: '用左手攥住他的手，问他：你后悔吗', if: '!flag.t3_09_b && !flag.t3_09_c', effects: ['flag t3_09_b'], result: ['（待写）'], goto: 'a3t_09' },
      { text: '把鸦王写给你的那封信拿给他看', if: '!flag.t3_09_b && !flag.t3_09_c && flag.t_letters', effects: ['flag t3_09_b'], result: ['（待写）'], goto: 'a3t_09' },
      {
        text: '告诉他：坐上去不会有事的', if: '!flag.t3_09_b && !flag.t3_09_c && flag.t_oath', req: '!flag.t_oath', reqText: '誓石不让你说假话',
        effects: ['flag t3_09_b'], result: ['（待写）'], goto: 'a3t_09',
      },
      // 第二步
      {
        text: '坐着别动，让加莱尔画一张活着的你', if: 'flag.t3_09_b && !flag.t3_09_c', effects: ['flag t_eve_draw', 'flag t3_09_c'], result: ['（待写）'],
        goto: 'a3t_09',
      },
      {
        text: '跟蓝牙坐在火边，把科琳的罐子放在当中', if: 'flag.t3_09_b && !flag.t3_09_c', effects: ['flag t_eve_jar', 'flag t3_09_c'], result: ['（待写）'],
        goto: 'a3t_09',
      },
      {
        text: '教阿坦骂那个声音', if: 'flag.t3_09_b && !flag.t3_09_c && party.tan', effects: ['flag t_eve_tan', 'flag t3_09_c'], result: ['（待写）'],
        goto: 'a3t_09',
      },
      // 第三步
      { text: '明天当着三路大军揭穿他，把椅子抢过来', if: 'flag.t3_09_c', result: ['（待写）'], goto: 'f_t_01' },
      {
        text: '先不抢椅子。把科琳抬上山，让她自己说', if: 'flag.t3_09_c', req: 'is.god || (flag.t_jar && flag.t_corin_body && flag.t_dominic)',
        reqText: '需要：装科琳的罐子在你手里，她的遗体还在，并且多米尼克知道她是被人捅死的', result: ['（待写）'], goto: 'rw_t_01',
      },
      {
        text: '不等新年，现在就上去坐', tag: '神', if: 'flag.t3_09_c && is.god',
        effects: ['unflag gd_from_a1', 'unflag gd_from_a2', 'unflag gd_from_f', 'flag gd_from_a3'], result: ['（待写）'], goto: 'gd_t_01',
      },
      { text: '我不争了，推我的车去（故事到此结束）', if: 'flag.t3_09_c', effects: ['flag walked_away'], result: ['（待写）'], goto: 'end_cart' },
    ],
  },
  f_t_01: {
    id: 'f_t_01', title: '一寸', chapter: '终章 · 试炼', art: 'ev_the_covenant', loc: '试炼山 · 山顶，椅子前', date: '1445年卡斯坦月1日',
    first: ['level 9', 'world days =0'],
    text: ['（待写）'],
    choices: [
      { text: '摘下兜帽，一句话不说', result: ['（待写）'], goto: 'f_t_02' },
      { text: '把半截石矛往石阶上一顿', if: '!flag.crossed', result: ['（待写）'], goto: 'f_t_02' },
      { text: '把那块刻错字的墓碑扛上来，往地上一扔：谁埋的？字都刻错了！', result: ['（待写）'], goto: 'f_t_02' },
      { text: '喊他：洛朗！我那年不是一千四百一十九年生的！', result: ['（待写）'], goto: 'f_t_02' },
      {
        text: '王冠你留着，我坐上面那把', tag: '神', if: 'is.god',
        effects: ['unflag gd_from_a1', 'unflag gd_from_a2', 'unflag gd_from_a3', 'flag gd_from_f'], result: ['（待写）'], goto: 'gd_t_01',
      },
      { text: '喊：别看我，我是来磕头的', if: 'flag.t_oath', req: '!flag.t_oath', reqText: '誓石不让你说假话', result: ['（待写）'], goto: 'f_t_02' },
    ],
  },
  f_t_02: {
    id: 'f_t_02', title: '喊山', art: 'ev_castellos_is_dead', loc: '试炼山 · 山顶，椅子前', date: '1445年卡斯坦月1日',
    text: ['（待写）'],
    choices: [
      // 第一步
      { text: '波利！粥好了没有！', if: '!flag.t_f02_b', effects: ['flag t_f02_b', 'world word =10'], result: ['（待写）'], goto: 'f_t_02' },
      { text: '小威尔·霍恩！', if: '!flag.t_f02_b', effects: ['flag t_f02_b', 'world word =10'], result: ['（待写）'], goto: 'f_t_02' },
      { text: '科琳是洛朗捅死的！', if: '!flag.t_f02_b', effects: ['flag t_f02_b', 'world word =10'], result: ['（待写）'], goto: 'f_t_02' },
      { text: '我叫{pc}！大酋长是我杀的，椅子我来坐！', if: '!flag.t_f02_b', effects: ['flag t_f02_b', 'world word =10'], result: ['（待写）'], goto: 'f_t_02' },
      {
        text: '喊：洛朗喊得比我好听', if: '!flag.t_f02_b && flag.t_oath', req: '!flag.t_oath', reqText: '誓石不让你说假话',
        effects: ['flag t_f02_b', 'world word =10'], result: ['（待写）'], goto: 'f_t_02',
      },
      // 第二步
      { text: '让他们喊，你不出声', if: 'flag.t_f02_b', result: ['（待写）'], goto: 'f_t_03' },
      { text: '对他说：别按了，你那只手只剩三根指头', if: 'flag.t_f02_b', effects: ['approval garaele +1'], result: ['（待写）'], goto: 'f_t_03' },
      { text: '替他把罐子接过来：这次别叫死人替你说', if: 'flag.t_f02_b', result: ['（待写）'], goto: 'f_t_03' },
    ],
  },
  f_t_03: {
    id: 'f_t_03', title: '那条腿', art: 'ev_excalibur', loc: '试炼山 · 山顶，椅子前', date: '1445年卡斯坦月1日',
    text: ['（待写）'],
    choices: [
      // 第一步
      {
        text: '拔剑，挡在他和椅子中间', if: '!flag.t_f03_b && !flag.t_f03_lost', result: ['（待写）'],
        combat: {
          title: '那条腿', intro: '（待写）', enemies: [{ id: 'laurens', hpMult: 0.5 }],
          specials: [
            {
              id: 'half', name: '往前那半步', check: { skill: 'athletics', dc: 16, adv: 'flag.laurens_lesson' },
              success: { text: '（待写）', dmgAll: '6d8', type: 'slashing' }, fail: { text: '（待写）', selfDmg: '2d8' },
            },
          ],
          beats: [
            { when: 'round 3', text: ['（待写）'] },
            { when: 'foe 0%', even_if_dead: true, healFoe: '8d10', text: ['（待写）'] },
            { when: 'foe 0%', even_if_dead: true, end: 'win', text: ['（待写）'] },
          ],
          fleeable: false, win: { effects: ['flag t_f03_b'], text: ['（待写）'], goto: 'f_t_03' },
          lose: { effects: ['flag t_f03_lost'], text: ['（待写）'], goto: 'f_t_03' },
        },
      },
      {
        text: '爬起来，再打', if: '!flag.t_f03_b && flag.t_f03_lost', effects: ['rest short', 'heal 20'], result: ['（待写）'],
        combat: {
          title: '那条腿', intro: '（待写）', enemies: [{ id: 'laurens', hpMult: 0.35 }],
          specials: [
            {
              id: 'half', name: '往前那半步', check: { skill: 'athletics', dc: 16, adv: 'flag.laurens_lesson' },
              success: { text: '（待写）', dmgAll: '6d8', type: 'slashing' }, fail: { text: '（待写）', selfDmg: '2d8' },
            },
          ],
          beats: [
            { when: 'round 3', text: ['（待写）'] },
            { when: 'foe 0%', even_if_dead: true, healFoe: '8d10', text: ['（待写）'] },
            { when: 'foe 0%', even_if_dead: true, end: 'win', text: ['（待写）'] },
          ],
          fleeable: false, win: { effects: ['flag t_f03_b'], text: ['（待写）'], goto: 'f_t_03' },
          lose: { effects: ['flag t_f03_lost'], text: ['（待写）'], goto: 'f_t_03' },
        },
      },
      { text: '松手（故事到此结束）', if: '!flag.t_f03_b && flag.t_f03_lost', effects: ['flag walked_away'], result: ['（待写）'], goto: 'end_cart' },
      // 第二步
      { text: '把木腿和空罐子放在他面前：这条才是你的。这一步，你自己走回来', if: 'flag.t_f03_b', effects: ['flag laurens_walks'], result: ['（待写）'], goto: 'f_t_04' },
      { text: '放他走，带着他的罐子滚', if: 'flag.t_f03_b', effects: ['flag laurens_free'], result: ['（待写）'], goto: 'f_t_04' },
      { text: '打断那条腿', if: 'flag.t_f03_b', effects: ['flag laurens_lamed'], result: ['（待写）'], goto: 'f_t_04' },
      { text: '杀了他', if: 'flag.t_f03_b', effects: ['flag laurens_dead', 'flag has_both'], result: ['（待写）'], goto: 'f_t_04' },
      { text: '跟他说：十二个人没有白死', if: 'flag.t_f03_b && flag.t_oath', req: '!flag.t_oath', reqText: '誓石不让你说假话', result: ['（待写）'], goto: 'f_t_04' },
    ],
  },
  f_t_04: {
    id: 'f_t_04', title: '椅子', art: 'ev_god_fragment', loc: '试炼山 · 山顶，椅子', date: '1445年卡斯坦月1日',
    first: ['level 10'],
    text: ['（待写）'],
    choices: [
      // 第一步
      {
        text: '对他说：你站起来，下来拉我一把', if: '!flag.t_f04_b && !flag.t_f04_c && !flag.t_f04_lost', result: ['（待写）'],
        combat: {
          title: '椅子', intro: '（待写）', enemies: [{ id: 'crow_king_shadow' }],
          beats: [{ when: 'foe 60%', applyFoes: { cond: 'sundered', turns: 4 }, text: ['（待写）'] }, { when: 'foe 25%', text: ['（待写）'] }],
          fleeable: false, noAwe: true, win: { effects: ['flag t_f04_b'], text: ['（待写）'], goto: 'f_t_04' },
          lose: { effects: ['flag t_f04_lost'], text: ['（待写）'], goto: 'f_t_04' },
        },
      },
      {
        text: '走过去，一屁股坐到他腿上', if: '!flag.t_f04_b && !flag.t_f04_c && !flag.t_f04_lost', effects: ['flag t_sat'], result: ['（待写）'],
        combat: {
          title: '椅子', intro: '（待写）', enemies: [{ id: 'crow_king_shadow' }],
          beats: [{ when: 'foe 60%', applyFoes: { cond: 'sundered', turns: 4 }, text: ['（待写）'] }, { when: 'foe 25%', text: ['（待写）'] }],
          fleeable: false, noAwe: true, win: { effects: ['flag t_f04_b'], text: ['（待写）'], goto: 'f_t_04' },
          lose: { effects: ['flag t_f04_lost'], text: ['（待写）'], goto: 'f_t_04' },
        },
      },
      {
        text: '把他写给你的那封信大声念给他听', if: '!flag.t_f04_b && !flag.t_f04_c && flag.t_letters && !flag.t_f04_lost', result: ['（待写）'],
        combat: {
          title: '椅子', intro: '（待写）', enemies: [{ id: 'crow_king_shadow' }],
          beats: [{ when: 'foe 60%', applyFoes: { cond: 'sundered', turns: 4 }, text: ['（待写）'] }, { when: 'foe 25%', text: ['（待写）'] }],
          fleeable: false, noAwe: true, win: { effects: ['flag t_f04_b'], text: ['（待写）'], goto: 'f_t_04' },
          lose: { effects: ['flag t_f04_lost'], text: ['（待写）'], goto: 'f_t_04' },
        },
      },
      {
        text: '让阿坦骂他', if: '!flag.t_f04_b && !flag.t_f04_c && party.tan && !flag.t_f04_lost', result: ['（待写）'],
        combat: {
          title: '椅子', intro: '（待写）', enemies: [{ id: 'crow_king_shadow' }],
          beats: [{ when: 'foe 60%', applyFoes: { cond: 'sundered', turns: 4 }, text: ['（待写）'] }, { when: 'foe 25%', text: ['（待写）'] }],
          fleeable: false, noAwe: true, win: { effects: ['flag t_f04_b'], text: ['（待写）'], goto: 'f_t_04' },
          lose: { effects: ['flag t_f04_lost'], text: ['（待写）'], goto: 'f_t_04' },
        },
      },
      {
        text: '说：您坐着吧，我信您', if: '!flag.t_f04_b && !flag.t_f04_c && flag.t_oath && !flag.t_f04_lost', req: '!flag.t_oath',
        reqText: '誓石不让你说假话', effects: ['flag t_f04_b'], result: ['（待写）'], goto: 'f_t_04',
      },
      {
        text: '爬起来，再打', if: '!flag.t_f04_b && !flag.t_f04_c && flag.t_f04_lost', effects: ['rest short', 'heal 20'], result: ['（待写）'],
        combat: {
          title: '椅子', intro: '（待写）', enemies: [{ id: 'crow_king_shadow', hpMult: 0.5 }],
          beats: [{ when: 'foe 60%', applyFoes: { cond: 'sundered', turns: 4 }, text: ['（待写）'] }, { when: 'foe 25%', text: ['（待写）'] }],
          fleeable: false, noAwe: true, win: { effects: ['flag t_f04_b'], text: ['（待写）'], goto: 'f_t_04' },
          lose: { effects: ['flag t_f04_lost'], text: ['（待写）'], goto: 'f_t_04' },
        },
      },
      { text: '松手（故事到此结束）', if: '!flag.t_f04_b && !flag.t_f04_c && flag.t_f04_lost', effects: ['flag walked_away'], result: ['（待写）'], goto: 'end_cart' },
      // 第二步
      {
        text: '你自己坐上去，坐一会儿', if: 'flag.t_f04_b && !flag.t_f04_c',
        effects: [
          'flag t_sat',
          'flag t_f04_c',
          { if: "origin == 'corintar' && !flag.own_done", then: ['flag own_done', 'quest q_o_corintar stage 3', 'quest q_o_corintar done'] },
          { if: "origin == 'sons' && !flag.own_done", then: ['flag own_done', 'quest q_o_sons stage 3', 'quest q_o_sons done'] },
          { if: "origin == 'wex' && !flag.own_done", then: ['flag own_done', 'quest q_o_wex stage 3', 'quest q_o_wex done'] },
          { if: "origin == 'grudge' && !flag.own_done", then: ['flag own_done', 'quest q_o_grudge stage 3', 'quest q_o_grudge done'] },
          { if: "origin == 'tide' && !flag.own_done", then: ['flag own_done', 'quest q_o_tide stage 3', 'quest q_o_tide done'] },
          'quest q_korgus done',
        ],
        result: ['（待写）'], goto: 'f_t_04',
      },
      {
        text: '不坐，拍拍椅子上的灰', if: 'flag.t_f04_b && !flag.t_f04_c',
        effects: [
          'flag t_f04_c',
          { if: "origin == 'corintar' && !flag.own_done", then: ['flag own_done', 'quest q_o_corintar stage 3', 'quest q_o_corintar done'] },
          { if: "origin == 'sons' && !flag.own_done", then: ['flag own_done', 'quest q_o_sons stage 3', 'quest q_o_sons done'] },
          { if: "origin == 'wex' && !flag.own_done", then: ['flag own_done', 'quest q_o_wex stage 3', 'quest q_o_wex done'] },
          { if: "origin == 'grudge' && !flag.own_done", then: ['flag own_done', 'quest q_o_grudge stage 3', 'quest q_o_grudge done'] },
          { if: "origin == 'tide' && !flag.own_done", then: ['flag own_done', 'quest q_o_tide stage 3', 'quest q_o_tide done'] },
          'quest q_korgus done',
        ],
        result: ['（待写）'], goto: 'f_t_04',
      },
      // 第三步
      { text: '把奥特拉克扔下山', if: 'flag.t_f04_c', effects: ['flag ottrac_dead'], result: ['（待写）'], goto: 'end_t' },
      { text: '把奥特拉克关起来，每天给他一碗他自己熬的汤', if: 'flag.t_f04_c', effects: ['flag ottrac_jailed'], result: ['（待写）'], goto: 'end_t' },
    ],
  },
  end_t: {
    id: 'end_t', title: '北要塞', chapter: '结局', art: 'ev_adventurers_estate', loc: '试炼山 · 北要塞', date: '1445年春',
    enter: ['flag fin_t', 'quest q_t done'],
    ending: 'north_citadel',
    text: ['（待写）'],
  },
};
