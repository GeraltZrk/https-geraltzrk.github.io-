export const SCENES = {

a2g_01: {
  id: 'a2g_01',
  title: '数清楚了',
  chapter: '第二幕 · 数清楚了',
  text: ['（待写）'],
  first: ['companion -varila', 'flag varila_cellar', 'companion -nikki', 'flag nikki_inside', 'quest q_main_g start'],
  choices: [
    {
      text: '按住怪物，一声不出，让他数完',
      check: { skill: 'animal', dc: 12, adv: 'flag.beasts_obey' },
      ok: { text: '（待写）', effects: ['rep blade +1'], goto: 'a2g_02' },
      fail: { text: '（待写）', effects: ['damage 1d8', 'world war +1'], goto: 'a2g_02' },
    },
    { text: '让三千只怪物一起站起来', effects: ['world war +1', 'rep blade -1', 'rep kwineh +1'], goto: 'a2g_02' },
    {
      text: '从雪里扑出来，把他拽下马',
      combat: {
        title: '雪地',
        intro: '（待写）',
        enemies: [{ id: 'man_at_arms', n: 2 }, { id: 'crossbowman', n: 2 }],
        allies: [{ id: 's1563_feeder', n: 2, name: '跟着你的怪物' }],
        specials: [
          {
            id: 'sp1',
            name: '把雪堆往马肚子下面踹',
            desc: '马已经惊了，再吓它一下。',
            check: { skill: 'athletics', dc: 13 },
            success: { text: '（待写）', dmgAll: '2d6' },
            fail: { text: '（待写）' },
          },
        ],
        fleeable: false,
        beats: [{ when: 'round 3', end: 'win', text: ['（待写）'] }],
        win: { goto: 'a2g_02', text: '（待写）' },
        lose: { effects: ['damage 1d8'], goto: 'a2g_02', text: '（待写）' },
      },
    },
  ],
},

a2g_02: {
  id: 'a2g_02',
  title: '我第三天就认出你了',
  text: ['（待写）'],
  first: ['companion +sena', 'flag met_sena', 'codex bloodgroves'],
  choices: [
    { text: '把右手按到树皮上：是我按的，苇湾的路是我这只手开的', effects: ['flag sena_told', 'rep kwineh +1'], goto: 'a2g_03' },
    { text: '岔开话，问她清林队是谁下的命令', effects: ['damage 1d8'], goto: 'a2g_03' },
    {
      text: '抓住刀刃往自己脖子上送：现在就喝，喝完放它们进来',
      check: { skill: 'intimidation', dc: 14 },
      ok: { text: '（待写）', effects: ['flag sena_told', 'rep kwineh +1'], goto: 'a2g_03' },
      fail: { text: '（待写）', effects: ['flag sena_told', 'damage 1d6'], goto: 'a2g_03' },
    },
    {
      text: '不等她划，先把手掌割开递过去：我认得你的刀',
      if: "origin == 'coast'",
      tag: '血林',
      effects: ['flag sena_told', 'approval sena +2', 'damage 1d4'],
      goto: 'a2g_03',
    },
  ],
},

a2g_03: {
  id: 'a2g_03',
  title: '有名字的就是人',
  text: ['（待写）'],
  first: ['flag g_firstname'],
  choices: [
    { text: '脱掉靴子，把光脚也伸过去：巴恩，给我补补', if: '!flag.t_a2g_03_2', effects: ['flag t_a2g_03_2'], once: true, result: ['（待写）'] },
    {
      text: '空手攥住落下来的斧子',
      if: '!flag.t_a2g_03_2',
      check: { skill: 'athletics', dc: 13 },
      ok: { text: '（待写）', effects: ['flag t_a2g_03_2'] },
      fail: { text: '（待写）', effects: ['damage 1d8', 'flag t_a2g_03_2'] },
      once: true,
    },
    { text: '拿起那只小鞋问它：给谁做的？', if: '!flag.t_a2g_03_2', effects: ['flag t_a2g_03_2'], once: true, result: ['（待写）'] },
    { text: '告诉哈兹格：玛茹那句誓，按的是我的手', if: 'flag.t_a2g_03_2 && !flag.gurzan_told', effects: ['flag gurzan_told', 'damage 1d6'], goto: 'a2g_04' },
    { text: '拍拍哈兹格的肩膀：叫得回来，走，去看看他们吃什么', if: 'flag.t_a2g_03_2', goto: 'a2g_04' },
  ],
},

a2g_04: {
  id: 'a2g_04',
  title: '谁先拔刀谁输',
  text: ['（待写）'],
  first: ['date 1565年秋'],
  choices: [
    { text: '当着他两百个兵，抽他一耳光', effects: ['flag g_bet', 'damage 2d6', 'world groves -1'], goto: 'a2g_05' },
    {
      text: '指着他斗篷里子上第一个名字，问他蕾雅是谁',
      check: { skill: 'intimidation', dc: 14 },
      ok: { text: '（待写）', effects: ['flag g_bet', 'world groves -1'], goto: 'a2g_05' },
      fail: { text: '（待写）', effects: ['damage 1d10', 'world groves -1'], goto: 'a2g_05' },
    },
    { text: '坐到绳子上跟他耗，让瑟那从背后把玉米往外搬', effects: ['rep kwineh +2', 'world trust +1', 'world groves -1'], goto: 'a2g_05' },
    { text: '等他把火点着，走进去把火拎起来，还给他', if: 'is.god', tag: '神', effects: ['flag g_bet', 'world groves +2', 'world war -1'], goto: 'a2g_05' },
  ],
},

a2g_05: {
  id: 'a2g_05',
  title: '三十只怪物排队领饭',
  text: ['（待写）'],
  first: ['flag g_camp'],
  choices: [
    {
      text: '替那只怪物谢恩：他高兴得说不出话来',
      check: { skill: 'deception', dc: 13 },
      ok: {
        text: '（待写）',
        combat: {
          title: '断流营',
          intro: '（待写）',
          enemies: [{ id: 's1563_hand_police', n: 2 }, { id: 'man_at_arms' }],
          allies: [{ id: 's1563_feeder', n: 2, name: '跟着你的怪物' }],
          specials: [
            {
              id: 'sp1',
              name: '掀翻那口大锅',
              desc: '一整锅滚汤正对着他们。',
              check: { skill: 'athletics', dc: 13 },
              success: { text: '（待写）', dmgAll: '2d6', type: 'fire' },
              fail: { text: '（待写）' },
            },
          ],
          fleeable: false,
          beats: [{ when: 'foe 50%', applyFoes: { cond: 'dazed', turns: 1 }, text: ['（待写）'] }],
          win: { goto: 'a2g_06', text: '（待写）' },
          lose: { effects: ['damage 2d6'], goto: 'a2g_06', text: '（待写）' },
        },
      },
      fail: {
        text: '（待写）',
        combat: {
          title: '断流营',
          intro: '（待写）',
          enemies: [{ id: 's1563_hand_police', n: 2 }, { id: 'man_at_arms', n: 2 }],
          allies: [{ id: 's1563_feeder', n: 2, name: '跟着你的怪物' }],
          specials: [
            {
              id: 'sp1',
              name: '掀翻那口大锅',
              desc: '一整锅滚汤正对着他们。',
              check: { skill: 'athletics', dc: 13 },
              success: { text: '（待写）', dmgAll: '2d6', type: 'fire' },
              fail: { text: '（待写）' },
            },
          ],
          fleeable: false,
          beats: [{ when: 'foe 50%', applyFoes: { cond: 'dazed', turns: 1 }, text: ['（待写）'] }],
          win: { goto: 'a2g_06', text: '（待写）' },
          lose: { effects: ['damage 2d6'], goto: 'a2g_06', text: '（待写）' },
        },
      },
    },
    {
      text: '趁全营笑成一团，摸到笼子后面撬锁',
      check: { skill: 'sleight', dc: 14 },
      ok: {
        text: '（待写）',
        combat: {
          title: '断流营',
          intro: '（待写）',
          enemies: [{ id: 's1563_hand_police', n: 2 }, { id: 'man_at_arms', n: 2 }],
          allies: [{ id: 's1563_feeder', n: 2, name: '跟着你的怪物' }],
          specials: [
            {
              id: 'sp1',
              name: '掀翻那口大锅',
              desc: '一整锅滚汤正对着他们。',
              check: { skill: 'athletics', dc: 13 },
              success: { text: '（待写）', dmgAll: '2d6', type: 'fire' },
              fail: { text: '（待写）' },
            },
          ],
          fleeable: false,
          beats: [{ when: 'foe 50%', applyFoes: { cond: 'dazed', turns: 1 }, text: ['（待写）'] }],
          win: { goto: 'a2g_06', text: '（待写）' },
          lose: { effects: ['damage 2d6'], goto: 'a2g_06', text: '（待写）' },
        },
      },
      fail: {
        text: '（待写）',
        effects: ['damage 1d6'],
        combat: {
          title: '断流营',
          intro: '（待写）',
          enemies: [{ id: 's1563_hand_police', n: 2 }, { id: 'man_at_arms', n: 2 }],
          allies: [{ id: 's1563_feeder', n: 2, name: '跟着你的怪物' }],
          specials: [
            {
              id: 'sp1',
              name: '掀翻那口大锅',
              desc: '一整锅滚汤正对着他们。',
              check: { skill: 'athletics', dc: 13 },
              success: { text: '（待写）', dmgAll: '2d6', type: 'fire' },
              fail: { text: '（待写）' },
            },
          ],
          fleeable: false,
          beats: [{ when: 'foe 50%', applyFoes: { cond: 'dazed', turns: 1 }, text: ['（待写）'] }],
          win: { goto: 'a2g_06', text: '（待写）' },
          lose: { effects: ['damage 2d6'], goto: 'a2g_06', text: '（待写）' },
        },
      },
    },
    {
      text: '抢在弩手前面大喊：开饭！',
      combat: {
        title: '断流营',
        intro: '（待写）',
        enemies: [{ id: 's1563_hand_police', n: 2 }, { id: 'man_at_arms' }],
        allies: [{ id: 's1563_feeder', n: 2, name: '跟着你的怪物' }],
        specials: [
          {
            id: 'sp1',
            name: '掀翻那口大锅',
            desc: '一整锅滚汤正对着他们。',
            check: { skill: 'athletics', dc: 13 },
            success: { text: '（待写）', dmgAll: '2d6', type: 'fire' },
            fail: { text: '（待写）' },
          },
        ],
        fleeable: false,
        beats: [{ when: 'foe 50%', applyFoes: { cond: 'dazed', turns: 1 }, text: ['（待写）'] }],
        win: { goto: 'a2g_06', text: '（待写）' },
        lose: { effects: ['damage 2d6'], goto: 'a2g_06', text: '（待写）' },
      },
    },
    { text: '这种笼子你睡过八个月，一脚踹开底板', if: "origin == 'chain'", tag: '锁链', effects: ['rep commons +1'], goto: 'a2g_06' },
  ],
},

a2g_06: {
  id: 'a2g_06',
  title: '只许摘头盔',
  text: ['（待写）'],
  first: ['date 1565年头场雪', 'rest short', { if: 'world.rings > 2', then: ['world rings -1'] }, 'codex unpaid_army'],
  choices: [
    { text: '自己先上，空着手去摘第一排那顶头盔', effects: ['damage 2d6'], goto: 'a2g_07' },
    {
      text: '站在最前面下令：不许咬，只许摘',
      check: { skill: 'animal', dc: 14, adv: 'flag.beasts_obey' },
      ok: { text: '（待写）', goto: 'a2g_07' },
      fail: { text: '（待写）', effects: ['damage 2d6'], goto: 'a2g_07' },
    },
    {
      text: '念出他的原话：我的矛不指向塞拉人',
      if: '!flag.called_sic',
      effects: ['flag called_sic', { if: 'world.rings > 2', then: ['world rings -1'] }],
      goto: 'a2g_07',
    },
    {
      text: '冲进伞下，抓住西克雷奥',
      combat: {
        title: '伞下面',
        intro: '（待写）',
        enemies: [{ id: 's1563_sicrheior' }, { id: 's1563_beast_soldier' }],
        allies: [{ id: 's1563_feeder', n: 2, name: '跟着你的怪物' }],
        specials: [
          {
            id: 'sp1',
            name: '把那顶大伞拽下来罩住他',
            desc: '伞面浸了雪水，有几十斤重。',
            check: { skill: 'athletics', dc: 14 },
            success: { text: '（待写）', applyAll: { cond: 'blinded', turns: 1 } },
            fail: { text: '（待写）' },
          },
        ],
        fleeable: false,
        beats: [
          { when: 'round 2', text: ['（待写）'] },
          { when: 'foe 50%', applyFoes: { cond: 'dazed', turns: 1 }, text: ['（待写）'] },
          { when: 'round 4', end: 'win', text: ['（待写）'] },
        ],
        win: { goto: 'a2g_07', text: '（待写）' },
        lose: { effects: ['damage 2d6'], goto: 'a2g_07', text: '（待写）' },
      },
    },
    {
      text: '不等了，今晚就去把地和人的事了结',
      tag: '神',
      if: 'is.god',
      goto: 'gd_g_01',
      effects: ['unflag gd_from_a1', 'unflag gd_from_a3', 'unflag gd_from_f', 'flag gd_from_a2'],
    },
  ],
},

a2g_07: {
  id: 'a2g_07',
  title: '三十七个活人',
  text: ['（待写）'],
  first: ['flag know_debt', 'flag sena_truth', { if: 'item.s1563_note < 1', then: ['item +s1563_note'] }, 'codex debt_1494', 'quest q_main_g stage 2'],
  choices: [
    { text: '挡在玛伊珂前面：她得活着，把那天早上的事说给全塞拉听', effects: ['rep kwineh -1'], goto: 'a2g_08' },
    { text: '把刀捡起来，还给瑟那：你师父，你定', effects: ['flag mayike_sent', 'approval sena +2'], goto: 'a2g_08' },
    { text: '让玛伊珂当众报出那三十七个人的名字', effects: ['rep kwineh +1', 'world groves -1'], goto: 'a2g_08' },
    { text: '看一眼半张借据的断口：这是蜡封裂的，当场给他们对上', if: "origin == 'craft'", tag: '工坊', effects: ['damage 1d8', 'rep kwineh +1'], goto: 'a2g_08' },
  ],
},

a2g_08: {
  id: 'a2g_08',
  title: '斗篷里第一个名字',
  text: ['（待写）'],
  first: ['date 1566年11月', 'flag kayd_daughter', 'codex leya', 'quest q_talren stage 2'],
  choices: [
    { text: '告诉他：那一夜你叫她一声名字，她就醒了', effects: ['rep blade -2', 'flag kayd_mad'], goto: 'a2g_09' },
    { text: '抓起他的手，按到巴恩的脖子上：热的，你自己摸', effects: ['rep blade +1'], goto: 'a2g_09' },
    { text: '问他：皇帝是怎么死的？你在桥头看见了什么？', goto: 'a2g_09' },
    {
      text: '趁他手里没刀，扑上去扣住他',
      check: { skill: 'athletics', dc: 16 },
      ok: { text: '（待写）', goto: 'a2g_09' },
      fail: { text: '（待写）', effects: ['damage 2d6'], goto: 'a2g_09' },
    },
  ],
},

a2g_09: {
  id: 'a2g_09',
  title: '三十条船一起漏水',
  text: ['（待写）'],
  first: ['codex sornicande', { if: '!flag.gurzan_told', then: ['flag gurzan_away'] }],
  choices: [
    {
      text: '跳进水里拿肩膀顶住船底，喊怪物都下来顶',
      check: { skill: 'persuasion', dc: 13, adv: 'flag.beasts_obey' },
      ok: { text: '（待写）', effects: ['flag g_backs', 'rep kwineh +2'], goto: 'a2g_10' },
      fail: { text: '（待写）', effects: ['flag g_backs', 'damage 2d8'], goto: 'a2g_10' },
    },
    {
      text: '游到对岸，抢钻船人的船回来接人',
      combat: {
        title: '对岸',
        intro: '（待写）',
        enemies: [{ id: 's1563_zealot', n: 3 }, { id: 'man_at_arms' }],
        specials: [
          {
            id: 'sp1',
            name: '把他们拖进水里打',
            desc: '他们穿着厚袍子，一沾水就沉。',
            check: { skill: 'athletics', dc: 13 },
            success: { text: '（待写）', dmgAll: '2d6' },
            fail: { text: '（待写）' },
          },
        ],
        fleeable: false,
        beats: [{ when: 'foe 50%', applyFoes: { cond: 'dazed', turns: 1 }, text: ['（待写）'] }],
        win: { goto: 'a2g_10', text: '（待写）' },
        lose: { effects: ['damage 2d6'], goto: 'a2g_10', text: '（待写）' },
      },
    },
    {
      text: '解下缆绳，把三十条船捆成一张筏子',
      check: { skill: 'survival', dc: 14 },
      ok: { text: '（待写）', goto: 'a2g_10' },
      fail: { text: '（待写）', effects: ['damage 1d10'], goto: 'a2g_10' },
    },
    { text: '吹响骨哨，喊他们下船，踩着石埂跟你走', if: "origin == 'coast'", tag: '血林', effects: ['approval sena +2'], goto: 'a2g_10' },
  ],
},

a2g_10: {
  id: 'a2g_10',
  title: '圣火',
  text: ['（待写）'],
  first: ['codex dahvar', 'codex maru'],
  choices: [
    { text: '按下瑟那的弓，让哈兹格一个人走过去', effects: ['flag maru_free', 'approval gurzan +2'], goto: 'a2g_11' },
    {
      text: '念出达瓦尔的原话：我不说一句假神谕',
      if: '!flag.called_dah',
      effects: ['flag called_dah', { if: 'world.rings > 2', then: ['world rings -1'] }, 'flag maru_free'],
      goto: 'a2g_11',
    },
    {
      text: '告诉达瓦尔：雪停了吗，那句话我也听见过',
      check: { skill: 'insight', dc: 13 },
      ok: { text: '（待写）', effects: ['flag maru_free'], goto: 'a2g_11' },
      fail: {
        text: '（待写）',
        effects: ['flag maru_free'],
        combat: {
          title: '火把',
          intro: '（待写）',
          enemies: [{ id: 's1563_dahvar' }, { id: 's1563_zealot', n: 2 }],
          specials: [
            {
              id: 'sp1',
              name: '抢过铁杖，敲响那口大钟',
              desc: '钟就挂在他们头顶。',
              check: { skill: 'athletics', dc: 14 },
              success: { text: '（待写）', applyAll: { cond: 'dazed', turns: 1 } },
              fail: { text: '（待写）' },
            },
          ],
          fleeable: false,
          beats: [{ when: 'round 2', text: ['（待写）'] }, { when: 'foe 50%', applyFoes: { cond: 'dazed', turns: 1 }, text: ['（待写）'] }],
          win: { goto: 'a2g_11', text: '（待写）' },
          lose: { effects: ['damage 2d6'], goto: 'a2g_11', text: '（待写）' },
        },
      },
    },
    {
      text: '当众念莫雷尔的账本：达瓦尔买你，花了三百金冠',
      effects: ['flag maru_broken', 'world groves -1'],
      combat: {
        title: '火把',
        intro: '（待写）',
        enemies: [{ id: 's1563_dahvar' }, { id: 's1563_zealot', n: 2 }],
        specials: [
          {
            id: 'sp1',
            name: '抢过铁杖，敲响那口大钟',
            desc: '钟就挂在他们头顶。',
            check: { skill: 'athletics', dc: 14 },
            success: { text: '（待写）', applyAll: { cond: 'dazed', turns: 1 } },
            fail: { text: '（待写）' },
          },
        ],
        fleeable: false,
        beats: [{ when: 'round 2', text: ['（待写）'] }, { when: 'foe 50%', applyFoes: { cond: 'dazed', turns: 1 }, text: ['（待写）'] }],
        win: { goto: 'a2g_11', text: '（待写）' },
        lose: { effects: ['damage 2d6'], goto: 'a2g_11', text: '（待写）' },
      },
    },
    { text: '接着玛茹的歌往下唱，那是她哥哥教的摇篮曲', if: "class == 'bard'", tag: '吟游诗人', effects: ['flag maru_free'], goto: 'a2g_11' },
  ],
},

a2g_11: {
  id: 'a2g_11',
  title: '钥匙',
  text: ['（待写）'],
  first: ['flag own_oath_g', { if: 'flag.maru_free', then: ['quest q_gurzan done'] }],
  choices: [
    { text: '把右手按到树上：我绝不把你一个人留下', goto: 'a2g_12' },
    { text: '先解开锁，再发誓：今晚不锁你', effects: ['damage 1d8'], goto: 'a2g_12' },
    { text: '发完誓，吻他', effects: ['unflag love_varila', 'unflag love_lithiel', 'flag love_talren'], goto: 'a2g_12' },
    { text: '先听他说完，再告诉他：换了我也冷，今晚我不走', effects: ['approval talren +2'], goto: 'a2g_12' },
  ],
},

a2g_12: {
  id: 'a2g_12',
  title: '天亮，他来了',
  text: ['（待写）'],
  first: ['rest long', 'companion -varila', 'companion -gurzan', 'companion -nikki', 'companion -talren', 'companion -sena'],
  choices: [
    {
      text: '往东跑，去救六百个人',
      effects: ['flag fangs'],
      combat: {
        title: '东边的出口',
        intro: '（待写）',
        enemies: [{ id: 's1563_old_blade', hpMult: 0.4 }, { id: 'man_at_arms', n: 2, hpMult: 0.5 }],
        allies: [{ id: 's1563_feeder', n: 2, name: '跟着你的怪物', hpMult: 1.8 }],
        specials: [
          {
            id: 'sp1',
            name: '推倒那棵烧着的树',
            desc: '树干已经烧空了，一推就倒。',
            check: { skill: 'athletics', dc: 14 },
            success: { text: '（待写）', dmgAll: '2d8', type: 'fire' },
            fail: { text: '（待写）' },
          },
        ],
        fleeable: false,
        beats: [{ when: 'round 1', applyFoes: { cond: 'blinded', turns: 2 }, text: ['（待写）'] }, { when: 'round 3', text: ['（待写）'] }],
        win: { goto: 'a2g_13', text: '（待写）' },
        lose: { effects: ['damage 2d6'], goto: 'a2g_13', text: '（待写）' },
      },
    },
    { text: '往西跑，先去给塔尔伦开锁', effects: ['flag went_west', 'flag fangs', 'damage 2d6'], goto: 'a2g_13' },
    { text: '把钥匙挂到你亲人的脖子上让它往西，自己往东', effects: ['flag key_sent', 'flag fangs'], goto: 'a2g_13' },
    { text: '两边都去', if: 'is.god', tag: '神', effects: ['flag god_fire', 'world groves +2', 'world war -2'], goto: 'a2g_13' },
  ],
},

a2g_13: {
  id: 'a2g_13',
  title: '头场雪，还能说一句话',
  text: ['（待写）'],
  first: ['date 1566年头场雪', 'level 6', 'rest long'],
  choices: [
    {
      text: '让她按：你要的是我的命，还是我的胳膊？',
      if: '!flag.ring_done',
      once: true,
      effects: ['flag ring_done', 'flag ring_let', 'flag life_paid'],
      result: ['（待写）'],
    },
    {
      text: '推开她的手：离我远一点',
      if: '!flag.ring_done',
      once: true,
      effects: ['flag ring_done', 'flag ring_refused', 'flag life_paid', { if: 'world.rings > 2', then: ['world rings -1'] }],
      result: ['（待写）'],
    },
    {
      text: '反过来攥住她的手，把它焐热',
      if: '!flag.ring_done',
      once: true,
      effects: ['flag ring_done', 'flag ring_warmed', 'damage 1d8', 'flag life_paid'],
      result: ['（待写）'],
    },
    {
      text: '趁她弯腰，夺她的剑',
      if: '!flag.ring_done',
      once: true,
      check: { skill: 'athletics', alt: ['sleight'], dc: 16 },
      ok: { text: '（待写）', effects: ['flag ring_done', 'flag ring_seized', 'flag life_paid', { if: 'world.rings > 2', then: ['world rings -1'] }] },
      fail: {
        text: '（待写）',
        effects: ['flag ring_done', 'flag ring_seized', 'damage 2d8', 'flag life_paid', { if: 'world.rings > 2', then: ['world rings -1'] }],
      },
    },
    { text: '爬进林子去，趁你还记得自己叫什么', if: 'flag.ring_done', goto: 'a3g_01' },
    { text: '去下城，叫瓦丽拉剁了这只手', if: 'flag.ring_done', goto: 'a3b_01', effects: ['flag crossed', 'unflag fangs', 'flag lost_hand', 'damage 3d6'] },
    { text: '走到凯德面前，叫他把你扔下山谷', if: 'flag.ring_done', goto: 'a3c_01', effects: ['flag crossed', 'rep blade +1'] },
    { text: '不打了，上归潮号', goto: 'end_away', effects: ['flag walked_away'] },
  ],
},

};
