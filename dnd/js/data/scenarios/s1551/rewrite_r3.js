export const SCENES = {
  rw_d_01: {
    id: 'rw_d_01',
    title: '偷鼓',
    chapter: '改写 · 军 · 偷鼓',
    art: 'ev_centaur_campfire',
    loc: '加马克里特，北岸大营',
    date: '1562年3月，决战前夜，四更',
    text: ['（待写）'],
    first: [
      'level 10',
      'quest q_main stage 4',
      'quest q_duty stage 4',
      { if: '!party.kamala', then: ['companion +kamala', 'unflag kamala_left', 'unflag kamala_jailed'] },
      { if: '!party.sahrek && !flag.sahrek_dead', then: ['companion +sahrek', 'unflag sahrek_gone'] }
    ],
    choices: [
      { text: '爬到鼓堆上，把明天的打算说给亲兵听', effects: ['world host +2'], result: ['（待写）'], goto: 'rw_d_02' },
      { text: '叫人在亲兵营门口讲笑话，你从后面进去搬', effects: ['rep legion +1'], result: ['（待写）'], goto: 'rw_d_02' },
      { text: '让你的老仇人去骗：鼓抬去换皮', effects: ['world host +1'], result: ['（待写）'], goto: 'rw_d_02' },
      { text: '把骨灰坛给阿莉亚斯拉，请她射穿六张鼓皮', effects: ['flag ari_promised'], result: ['（待写）'], goto: 'rw_d_02' }
    ]
  },

  rw_d_02: {
    id: 'rw_d_02',
    title: '收谁',
    art: 'ev_undead_army',
    loc: '加马克里特，浅滩',
    date: '1562年3月，正午',
    text: ['（待写）'],
    choices: [
      { text: '走三步停一步，空着手往前走', if: '!flag.rw_d_02_heard', effects: ['flag rw_d_02_heard', 'hp -8'], result: ['（待写）'], goto: 'rw_d_02' },
      { text: '叫毗罗阇也吹，一边一把号', if: '!flag.rw_d_02_heard', effects: ['flag rw_d_02_heard', 'rep raj +1'], result: ['（待写）'], goto: 'rw_d_02' },
      { text: '叫死人营先敲锅', if: '!flag.rw_d_02_heard', effects: ['flag rw_d_02_heard', 'world host -1'], result: ['（待写）'], goto: 'rw_d_02' },
      { text: '吹收尸号，停一口气，再吹第二声', if: 'flag.rw_d_02_heard', effects: ['flag truce_call'], result: ['（待写）'], goto: 'rw_d_03' }
    ]
  },

  rw_d_03: {
    id: 'rw_d_03',
    title: '他一个人握着刀',
    loc: '加马克里特，浅滩',
    date: '1562年3月，正午过后',
    text: ['（待写）'],
    choices: [
      {
        text: '跟他打',
        effects: [
          { if: 'party.layena', then: ['flag duel_layena', 'companion -layena'] },
          { if: 'party.kamala', then: ['flag duel_kamala', 'companion -kamala'] },
          { if: 'party.sahrek', then: ['flag duel_sahrek', 'companion -sahrek'] },
          { if: 'party.viraj', then: ['flag duel_viraj', 'companion -viraj'] }
        ],
        result: ['（待写）'],
        combat: {
          title: '他一个人握着刀',
          intro: ['（待写）'],
          enemies: [{ id: 's1551_jahid_3', hpMult: 0.5 }],
          noAwe: true,
          beats: [{ when: 'foe 50%', text: ['（待写）'] }, { when: 'foe 15%', end: 'win', text: ['（待写）'] }],
          fleeable: false,
          win: {
            text: ['（待写）'],
            goto: 'rw_d_04',
            effects: [
              { if: 'flag.duel_layena', then: ['companion +layena', 'unflag duel_layena'] },
              { if: 'flag.duel_kamala', then: ['companion +kamala', 'unflag duel_kamala'] },
              { if: 'flag.duel_sahrek', then: ['companion +sahrek', 'unflag duel_sahrek'] },
              { if: 'flag.duel_viraj', then: ['companion +viraj', 'unflag duel_viraj'] }
            ]
          },
          lose: {
            effects: [
              { if: 'flag.duel_layena', then: ['companion +layena', 'unflag duel_layena'] },
              { if: 'flag.duel_kamala', then: ['companion +kamala', 'unflag duel_kamala'] },
              { if: 'flag.duel_sahrek', then: ['companion +sahrek', 'unflag duel_sahrek'] },
              { if: 'flag.duel_viraj', then: ['companion +viraj', 'unflag duel_viraj'] },
              'hp -5',
              'flag rw_d_03_lost'
            ],
            text: ['（待写）'],
            goto: 'rw_d_04'
          }
        }
      },
      { text: '扔了刀，空着手抱住他的腰往岸上拖', effects: ['hp -6'], result: ['（待写）'], goto: 'rw_d_04' },
      { text: '叫埃兰多过来，把他的刀拿走', effects: ['approval kamala +1'], result: ['（待写）'], goto: 'rw_d_04' }
    ]
  },

  rw_d_04: {
    id: 'rw_d_04',
    title: '你说的家是哪里',
    art: 'ev_piety',
    loc: '加马克里特，浅滩',
    date: '1562年3月，下午',
    text: ['（待写）'],
    choices: [
      {
        text: '问他：你那年九岁。你说的家，是哪里？',
        if: '!flag.rw_d_04_home',
        effects: [
          'flag rw_d_04_home',
          { if: 'origin == \'book\'', then: ['quest q_book done'] },
          { if: 'origin == \'clerk\'', then: ['quest q_clerk done'] },
          { if: 'origin == \'convert\'', then: ['quest q_convert done'] }
        ],
        result: ['（待写）'],
        goto: 'rw_d_04'
      },
      {
        text: '蹲下来，跟他一样高，再问一遍',
        if: '!flag.rw_d_04_home',
        effects: [
          'flag rw_d_04_home',
          { if: 'origin == \'book\'', then: ['quest q_book done'] },
          { if: 'origin == \'clerk\'', then: ['quest q_clerk done'] },
          { if: 'origin == \'convert\'', then: ['quest q_convert done'] }
        ],
        result: ['（待写）'],
        goto: 'rw_d_04'
      },
      {
        text: '先说你自己家在哪里',
        if: '!flag.rw_d_04_home',
        effects: [
          'flag rw_d_04_home',
          { if: 'origin == \'book\'', then: ['quest q_book done'] },
          { if: 'origin == \'clerk\'', then: ['quest q_clerk done'] },
          { if: 'origin == \'convert\'', then: ['quest q_convert done'] },
          'rep commons +1'
        ],
        result: ['（待写）'],
        goto: 'rw_d_04'
      },
      { text: '告诉先知：他一个人说了不算，今天每个人自己说', if: 'flag.rw_d_04_home', effects: ['flag rw_won', 'flag rw_d_won'], result: ['（待写）'], goto: 'rw_d_05' }
    ]
  },

  rw_d_05: {
    id: 'rw_d_05',
    title: '一万袋土，一万个地名',
    art: 'ev_multi_racial_merc',
    loc: '全军背后那条壕沟边',
    date: '1562年3月，傍晚',
    text: ['（待写）'],
    first: ['codex s1551_1446'],
    choices: [
      { text: '你也报一个地名，倒一袋土', once: true, result: ['（待写）'] },
      { text: '帮报不出地名的人想', once: true, effects: ['rep commons +1'], result: ['（待写）'] },
      { text: '叫阇耶僧背一袋土，报一个地名', once: true, effects: ['rep claw -1'], result: ['（待写）'] },
      { text: '叫到最后一个人：贾希德', effects: ['world shadow 0', 'flag prince_alive'], result: ['（待写）'], goto: 'rw_d_06' }
    ]
  },

  rw_d_06: {
    id: 'rw_d_06',
    title: '门槛',
    art: 'ev_sun_cult_priest',
    loc: '西去的路上，埃兰多女儿家门口',
    date: '1562年秋',
    text: ['（待写）'],
    first: ['rest long'],
    choices: [
      { text: '对埃兰多说：进去吧，早饭好了', if: '!flag.rw_d_06_in', effects: ['flag rw_d_06_in', 'flag elando_in'], result: ['（待写）'], goto: 'rw_d_06' },
      { text: '对埃兰多说：再坐一天', if: '!flag.rw_d_06_in', effects: ['flag rw_d_06_in', 'flag elando_one_day'], result: ['（待写）'], goto: 'rw_d_06' },
      { text: '对埃兰多说：别进了，跟我走', if: '!flag.rw_d_06_in', effects: ['flag rw_d_06_in', 'flag elando_walks'], result: ['（待写）'], goto: 'rw_d_06' },
      {
        text: '带贾希德回明见山脚下',
        if: 'flag.rw_d_06_in',
        effects: ['quest q_main done', 'quest q_duty done', 'quest q_layena done', 'quest q_kamala done', 'quest q_sahrek done', 'quest q_viraj done'],
        result: ['（待写）'],
        goto: 'rw_d_end'
      }
    ]
  },

  rw_d_end: {
    id: 'rw_d_end',
    title: '一万个地名',
    loc: '明见山脚下',
    date: '1562年冬',
    text: ['（待写）'],
    enter: ['flag fin_place_names'],
    ending: 'place_names'
  },

  gd_d_01: {
    id: 'gd_d_01',
    title: '又走回来了',
    chapter: '神 · 军 · 又走回来了',
    art: 'ev_looming_death',
    loc: '军团营门口',
    date: '天亮',
    text: ['（待写）'],
    first: [
      'level 10',
      'quest q_main stage 4',
      'quest q_duty start',
      'quest q_duty stage 4',
      { if: '!party.kamala', then: ['companion +kamala', 'unflag kamala_left', 'unflag kamala_jailed'] },
      { if: '!party.sahrek && !flag.sahrek_dead', then: ['companion +sahrek', 'unflag sahrek_gone'] }
    ],
    choices: [
      { text: '接着吃早饭，让他们再走一次', tag: '神', if: 'is.god', effects: ['world host +1'], result: ['（待写）'], goto: 'gd_d_02' },
      { text: '告诉五万人：想走的现在往西走，这次走得通', tag: '神', if: 'is.god', effects: ['rep legion +1'], result: ['（待写）'], goto: 'gd_d_02' },
      { text: '牵住贾希德的马，把他牵回中军帐', tag: '神', if: 'is.god', effects: ['world radiance +1'], result: ['（待写）'], goto: 'gd_d_02' },
      {
        text: '退回庙里，照凡人的办法再走三年',
        if: 'flag.gd_from_a1',
        effects: ['unflag gd_from_a1', 'unflag gd_from_a2', 'unflag gd_from_a3', 'unflag gd_from_f', 'unflag rt_l', 'unflag rt_h', 'unflag rt_d'],
        result: ['（待写）'],
        goto: 'a1_19'
      },
      {
        text: '收回手，照凡人的办法把眼前的事办完',
        if: 'flag.gd_from_a2',
        effects: ['unflag gd_from_a1', 'unflag gd_from_a2', 'unflag gd_from_a3', 'unflag gd_from_f'],
        result: ['（待写）'],
        goto: 'a2d_11'
      },
      {
        text: '抹掉脸上的血，接着打这一仗',
        if: '!is.god && flag.gd_from_f',
        effects: ['unflag gd_from_a1', 'unflag gd_from_a2', 'unflag gd_from_a3', 'unflag gd_from_f'],
        result: ['（待写）'],
        goto: 'f_d_01'
      },
      {
        text: '先不出手，照凡人的办法打',
        if: '!flag.gd_from_a1 && !flag.gd_from_a2',
        effects: ['unflag gd_from_a1', 'unflag gd_from_a2', 'unflag gd_from_a3', 'unflag gd_from_f'],
        result: ['（待写）'],
        goto: 'f_d_01'
      }
    ]
  },

  gd_d_02: {
    id: 'gd_d_02',
    title: '点名',
    art: 'ev_undead_army',
    loc: '军团营场',
    date: '同一天',
    text: ['（待写）'],
    first: ['codex s1551_three_thousand'],
    choices: [
      { text: '念塞利姆的名字', once: true, result: ['（待写）'] },
      { text: '念那些填沟的人', once: true, result: ['（待写）'] },
      { text: '念你自己的名字：军册上，你也死在一五五一年', once: true, result: ['（待写）'] },
      { text: '念到第十一天，念完最后一页', result: ['（待写）'], goto: 'gd_d_03' }
    ]
  },

  gd_d_03: {
    id: 'gd_d_03',
    title: '等你下令',
    loc: '军团营场',
    date: '第十一天',
    text: ['（待写）'],
    choices: [
      { text: '叫贾希德对着脸，把他们的名字一个个叫出来', effects: ['flag gd_won', 'flag gd_d_won', 'flag gd_jahid_named'], result: ['（待写）'], goto: 'gd_d_04' },
      { text: '叫塞利姆来定怎么罚贾希德', effects: ['flag gd_won', 'flag gd_d_won', 'flag gd_jahid_selim'], result: ['（待写）'], goto: 'gd_d_04' },
      { text: '放贾希德走，全军解散，各回各家', effects: ['flag gd_won', 'flag gd_d_won', 'flag gd_jahid_let_go'], result: ['（待写）'], goto: 'gd_d_04' }
    ]
  },

  gd_d_04: {
    id: 'gd_d_04',
    title: '河对岸也有死人',
    art: 'ev_multi_racial_merc',
    loc: '雄流河两岸',
    date: '第十二天',
    text: ['（待写）'],
    choices: [
      { text: '按死的日子排，不分哪边', if: '!flag.gd_d_04_order', effects: ['flag gd_d_04_order', 'flag gd_order_years'], result: ['（待写）'], goto: 'gd_d_04' },
      { text: '按谁先开口说对不起排', if: '!flag.gd_d_04_order', effects: ['flag gd_d_04_order', 'flag gd_order_sorry'], result: ['（待写）'], goto: 'gd_d_04' },
      { text: '叫两边统帅自己下河去接', if: '!flag.gd_d_04_order', effects: ['flag gd_d_04_order', 'flag gd_order_fetch'], result: ['（待写）'], goto: 'gd_d_04' },
      { text: '带王后去见阇耶僧', if: 'flag.gd_d_04_order', result: ['（待写）'], goto: 'gd_d_05' }
    ]
  },

  gd_d_05: {
    id: 'gd_d_05',
    title: '骰子',
    art: 'ev_centaur_campfire',
    loc: '营火边',
    date: '第十二天，夜',
    text: ['（待写）'],
    first: ['codex s1551_1446'],
    choices: [
      { text: '告诉塞利姆：那天晚上我就在旁边，我没有喊', if: '!flag.gd_d_05_said', effects: ['flag gd_d_05_said'], result: ['（待写）'], goto: 'gd_d_05' },
      { text: '告诉塞利姆：手指头是我拿走的，我骗了你', if: '!flag.gd_d_05_said && flag.selim_lied', effects: ['flag gd_d_05_said'], result: ['（待写）'], goto: 'gd_d_05' },
      { text: '跟塞利姆再掷一把', if: '!flag.gd_d_05_said', effects: ['flag gd_d_05_said'], result: ['（待写）'], goto: 'gd_d_05' },
      {
        text: '带他去找你家里的人',
        if: 'flag.gd_d_05_said',
        effects: [
          { if: 'origin == \'book\'', then: ['quest q_book done'] },
          { if: 'origin == \'clerk\'', then: ['quest q_clerk done'] },
          { if: 'origin == \'convert\'', then: ['quest q_convert done'] }
        ],
        result: ['（待写）'],
        goto: 'gd_d_06'
      }
    ]
  },

  gd_d_06: {
    id: 'gd_d_06',
    title: '家里坐不下了',
    art: 'ev_sun_cult_priest',
    loc: '军团营场外的沙丘',
    date: '一个月以后',
    text: ['（待写）'],
    choices: [
      { text: '下令：出兵以前，先去自己家的坟上问一声', if: '!flag.gd_d_06_first', effects: ['flag gd_d_06_first', 'rep legion +1'], result: ['（待写）'], goto: 'gd_d_06' },
      {
        text: '下令：全军改去修路修桥，先给没粮的人家发粮',
        if: '!flag.gd_d_06_first',
        effects: ['flag gd_d_06_first', 'rep commons +1'],
        result: ['（待写）'],
        goto: 'gd_d_06'
      },
      { text: '下令：谁家没有碗，先从军营里搬', if: '!flag.gd_d_06_first', effects: ['flag gd_d_06_first'], result: ['（待写）'], goto: 'gd_d_06' },
      {
        text: '送先知走',
        if: 'flag.gd_d_06_first',
        effects: [
          'world shadow 0',
          'quest q_main done',
          'quest q_duty done',
          'quest q_layena done',
          'quest q_kamala done',
          'quest q_sahrek done',
          'quest q_viraj done'
        ],
        result: ['（待写）'],
        goto: 'gd_d_end'
      }
    ]
  },

  gd_d_end: {
    id: 'gd_d_end',
    title: '归队',
    loc: '军团营场',
    date: '许多年以后',
    text: ['（待写）'],
    enter: ['flag fin_fall_in'],
    ending: 'fall_in'
  }
};
