export const SCENES = {
  rw_k_01: {
    id: 'rw_k_01',
    title: '合身',
    chapter: '改写 · 护庙 · 让他穿上我',
    art: 'ev_tiger_throne',
    loc: '天楼高庙，主座',
    date: '1751年6月18日夜',
    first: ['level 10', 'world wards =0', 'quest q_temples stage 6', 'quest q_keep stage 5'],
    text: ['（待写）'],
    choices: [
      {
        text: '真打，打到站不起来为止',
        if: '!flag.t_wk1',
        result: ['（待写）'],
        combat: {
          title: '主座前，打四轮',
          intro: ['（待写）'],
          enemies: [{ id: 's1751_harimar', name: '诃利秣' }],
          noAwe: true,
          rounds: 4,
          roundsOutcome: 'win',
          beats: [{ when: 'round 3', dmgParty: '1d6', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'rw_k_01', effects: ['flag t_wk1'] },
          lose: { effects: ['flag t_wk1', 'hp -5'], text: ['（待写）'], goto: 'rw_k_01' }
        }
      },
      {
        text: '照他教的三招打，让他一招一招拆',
        if: '!flag.t_wk1',
        effects: ['hp -5'],
        result: ['（待写）'],
        combat: {
          title: '主座前，打四轮',
          intro: ['（待写）'],
          enemies: [{ id: 's1751_harimar', name: '诃利秣' }],
          noAwe: true,
          rounds: 4,
          roundsOutcome: 'win',
          beats: [{ when: 'round 3', dmgParty: '1d6', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'rw_k_01', effects: ['flag t_wk1'] },
          lose: { effects: ['flag t_wk1', 'hp -5'], text: ['（待写）'], goto: 'rw_k_01' }
        }
      },
      { text: '把凿子钉进自己的左手', if: 'flag.t_wk1', effects: ['hp -10', 'flag k_left_hand'], result: ['（待写）'], goto: 'rw_k_02' },
      { text: '冲门外喊韩肃：等会儿看我的左手，别看脸', if: 'flag.t_wk1 && !flag.hansu_dead', result: ['（待写）'], goto: 'rw_k_02' },
      { text: '冲他笑：进来吧', if: 'flag.t_wk1', result: ['（待写）'], goto: 'rw_k_02' },
      { text: '把手伸给他，自己让开半个身子', tag: '神', if: 'flag.t_wk1 && is.god', result: ['（待写）'], goto: 'rw_k_02' }
    ]
  },

  rw_k_02: {
    id: 'rw_k_02',
    title: '他用我的脸',
    art: 'ev_the_heroine',
    loc: '天楼大街',
    date: '1751年6月18日夜',
    first: [{ if: 'flag.k_told_fear', then: ['hp -4'] }],
    text: ['（待写）'],
    choices: [
      { text: '敲抬轿的木杠，两长一短，一直敲', if: 'flag.k_left_hand', result: ['（待写）'], goto: 'rw_k_03' },
      {
        text: '敲抬轿的木杠，两长一短，一直敲',
        if: '!flag.k_left_hand',
        check: { skill: 'sleight', dc: 14 },
        ok: { text: ['（待写）'], goto: 'rw_k_03' },
        fail: { text: ['（待写）'], effects: ['hp -5'], goto: 'rw_k_03' }
      },
      { text: '拔剑，拿歪了，举给大家看', if: 'flag.k_crooked', result: ['（待写）'], goto: 'rw_k_03' },
      {
        text: '拔剑，拿歪了，举给大家看',
        if: '!flag.k_crooked',
        check: { skill: 'sleight', dc: 14 },
        ok: { text: ['（待写）'], goto: 'rw_k_03' },
        fail: { text: ['（待写）'], goto: 'rw_k_03' }
      },
      { text: '掐住韩肃的后脖子，五根手指摆好', if: '!flag.hansu_dead', result: ['（待写）'], goto: 'rw_k_03' },
      { text: '抓住街口的石狮子不撒手', effects: ['hp -8'], result: ['（待写）'], goto: 'rw_k_03' },
      { text: '叫满街的水立起来，站成一面镜子', tag: '神', if: 'is.god', result: ['（待写）'], goto: 'rw_k_03' }
    ]
  },

  rw_k_03: {
    id: 'rw_k_03',
    title: '借我的嘴',
    art: 'ev_priest_phantom',
    loc: '天楼大街，往高庙走',
    date: '1751年6月18日夜',
    text: ['（待写）'],
    choices: [
      { text: '自己把脖子往凿子上撞', effects: ['hp -10'], result: ['（待写）'], goto: 'rw_k_04' },
      {
        text: '拿左手去掰右手',
        check: { skill: 'athletics', dc: 15, alt: ['sleight'], adv: 'flag.k_left_hand' },
        ok: { text: ['（待写）'], goto: 'rw_k_04' },
        fail: { text: ['（待写）'], effects: ['hp -6'], goto: 'rw_k_04' }
      },
      { text: '让陆承礼走出来问：你叫什么', result: ['（待写）'], goto: 'rw_k_04' },
      { text: '让沈砚来问：你叫什么', effects: ['approval shenyan +2'], result: ['（待写）'], goto: 'rw_k_04' },
      { text: '借阿福的嘴，把一万五千个名字一口气报完', tag: '神', if: 'is.god', result: ['（待写）'], goto: 'rw_k_04' }
    ]
  },

  rw_k_04: {
    id: 'rw_k_04',
    title: '轮到你了',
    art: 'ev_tiger_throne',
    loc: '主座',
    date: '1751年6月18日夜',
    text: ['（待写）'],
    choices: [
      {
        text: '跟拦路的老虎骨头打，一步一步往椅子那边挪',
        if: '!flag.t_wk4',
        result: ['（待写）'],
        combat: {
          title: '一副老虎骨头',
          intro: ['（待写）'],
          enemies: [{ id: 's1751_harimar', name: '诃利秣的骨头', hpMult: 0.5 }],
          noAwe: true,
          specials: [
            {
              id: 'crooked',
              name: '歪着拿剑',
              desc: '用岑九教的那一下，他拆不了',
              check: { skill: 'athletics', dc: 14, alt: ['acrobatics'] },
              success: { text: '（待写）', dmgAll: '4d8' },
              fail: { text: '（待写）' }
            }
          ],
          beats: [{ when: 'foe 50%', dmgParty: '1d6', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'rw_k_04', effects: ['flag t_wk4'] },
          lose: { effects: ['flag t_wk4', 'hp -20'], text: ['（待写）'], goto: 'rw_k_04' }
        }
      },
      {
        text: '咬着牙，连他一起硬坐下去',
        if: 'flag.t_wk4',
        effects: ['hp -8', 'unflag harimar_daughters', 'flag harimar_forced'],
        result: ['（待写）'],
        goto: 'rw_k_05'
      },
      { text: '叫陆承礼来按住你的肩膀', if: 'flag.t_wk4', effects: ['unflag harimar_daughters', 'flag harimar_forced'], result: ['（待写）'], goto: 'rw_k_05' },
      { text: '站在门口问他：你两个女儿叫什么', if: 'flag.t_wk4', effects: ['unflag harimar_forced', 'flag harimar_daughters'], result: ['（待写）'], goto: 'rw_k_05' },
      {
        text: '坐下去，让他把坐过的人一个一个看清楚',
        tag: '神',
        if: 'flag.t_wk4 && is.god',
        effects: ['unflag harimar_forced', 'flag harimar_daughters'],
        result: ['（待写）'],
        goto: 'rw_k_05'
      }
    ]
  },

  rw_k_05: {
    id: 'rw_k_05',
    title: '九盏灯',
    art: 'ev_big_star_in_sky',
    loc: '天楼',
    date: '1751年6月19日天亮',
    first: [
      'flag rw_won',
      'flag rw_k_won',
      'world wards =9',
      'world folk +3',
      'world tide =0',
      'quest q_temples done',
      { if: 'origin == \'keeper\'', then: ['quest q_keeper done'] },
      { if: 'origin == \'hunter\'', then: ['quest q_hunter done'] },
      { if: 'origin == \'wuhyun\'', then: ['quest q_wuhyun done'] }
    ],
    text: ['（待写）'],
    choices: [
      {
        text: '把卖身契递出去，让全城一人一眼传着看',
        tag: '出身',
        if: '!flag.t_wk5a && origin == \'keeper\'',
        effects: ['flag t_wk5a'],
        result: ['（待写）'],
        goto: 'rw_k_05'
      },
      {
        text: '叫陆承礼念那张报丧帖，念完说是假的，再喊娘',
        tag: '出身',
        if: '!flag.t_wk5a && origin == \'hunter\'',
        effects: ['flag t_wk5a'],
        result: ['（待写）'],
        goto: 'rw_k_05'
      },
      { text: '把骡子挽具放在诺里科脚边', tag: '出身', if: '!flag.t_wk5a && origin == \'wuhyun\'', effects: ['flag t_wk5a'], result: ['（待写）'], goto: 'rw_k_05' },
      {
        text: '叫陆承礼背着名册，一家一家去磕头',
        if: 'flag.t_wk5a && !flag.t_wk5b',
        effects: ['flag t_wk5b', 'unflag lu_dead', 'flag lu_lives'],
        result: ['（待写）'],
        goto: 'rw_k_05'
      },
      {
        text: '按天楼的律法办他：杀人偿命',
        if: 'flag.t_wk5a && !flag.t_wk5b',
        effects: ['flag t_wk5b', 'unflag lu_lives', 'flag lu_dead'],
        result: ['（待写）'],
        goto: 'rw_k_05'
      },
      { text: '跟阿照说：饭给你留着', if: 'flag.t_wk5b', effects: ['flag azhao_goodbye'], result: ['（待写）'], goto: 'rw_k_end' },
      { text: '跟阿照说：你爹替你写了三十六封家信，字真丑', if: 'flag.t_wk5b', effects: ['flag azhao_goodbye'], result: ['（待写）'], goto: 'rw_k_end' },
      { text: '什么也不说，敲两长一短', if: 'flag.t_wk5b', effects: ['flag azhao_goodbye'], result: ['（待写）'], goto: 'rw_k_end' }
    ]
  },

  rw_k_end: {
    id: 'rw_k_end',
    title: '他来当灯',
    chapter: '结局 · 他来当灯',
    art: 'ev_tiger_throne',
    loc: '天楼高庙',
    date: '1751年12月12日夜',
    first: ['flag fin_k', 'flag fin_rw_k', 'quest q_main done', 'quest q_keep done'],
    text: ['（待写）'],
    choices: [
      { text: '把他给你缝的那件袍子盖在他腿上', result: ['（待写）'], goto: 'rw_k_end_b' },
      { text: '不给他盖，告诉他：她坐了三年，也没有被子', result: ['（待写）'], goto: 'rw_k_end_b' },
      { text: '坐下来陪他喝一杯茶', result: ['（待写）'], goto: 'rw_k_end_b' }
    ]
  },

  rw_k_end_b: {
    id: 'rw_k_end_b',
    title: '他来当灯',
    loc: '天楼高庙',
    date: '1751年以后',
    text: ['（待写）'],
    ending: 'his_turn'
  },

  gd_k_01: {
    id: 'gd_k_01',
    title: '九只手',
    chapter: '神 · 护庙 · 九只手',
    art: 'ev_god_fragment',
    loc: '天楼高庙',
    date: '1751年',
    first: ['level 10', 'quest q_keep start', 'quest q_keep stage 5'],
    text: ['（待写）'],
    choices: [
      { text: '一把全拉出来，一个也不落下', tag: '神', if: 'is.god', result: ['（待写）'], goto: 'gd_k_02' },
      { text: '一个一个拉，先问一句：你叫什么', tag: '神', if: 'is.god', result: ['（待写）'], goto: 'gd_k_02' },
      { text: '先救师父', tag: '神', if: 'is.god && flag.gd_from_a2', effects: ['flag cen_alive'], result: ['（待写）'], goto: 'gd_k_02' },
      { text: '手抽不动，坐回石座里去', if: '!is.god && flag.gd_from_a2', result: ['（待写）'], goto: 'a3k_01' },
      { text: '手抽不动，退回台阶上去', if: '!is.god && flag.gd_from_a3', result: ['（待写）'], goto: 'f_k_01' },
      { text: '手抽不动，先按原来的打算走', if: '!is.god && !flag.gd_from_a2 && !flag.gd_from_a3', result: ['（待写）'], goto: 'a2k_01' }
    ]
  },

  gd_k_02: {
    id: 'gd_k_02',
    title: '请神坐下',
    art: 'ev_tiger_throne',
    loc: '高庙底下，主座',
    date: '1751年，同一天',
    first: ['codex s1751_harimar'],
    text: ['（待写）'],
    choices: [
      {
        text: '坐着不动，叫椅子接着喝：来，喝饱',
        effects: ['hp -12'],
        result: ['（待写）'],
        combat: {
          title: '坐满一炷香',
          intro: ['（待写）'],
          enemies: [{ id: 's1751_harimar', name: '诃利秣' }],
          noAwe: true,
          rounds: 4,
          roundsOutcome: 'win',
          beats: [{ when: 'round 2', dmgParty: '1d8', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'gd_k_03' },
          lose: { effects: ['hp -8'], text: ['（待写）'], goto: 'gd_k_03' }
        }
      },
      {
        text: '不理那声救命，闭上眼睛，敲两长一短',
        result: ['（待写）'],
        combat: {
          title: '坐满一炷香',
          intro: ['（待写）'],
          enemies: [{ id: 's1751_harimar', name: '诃利秣' }],
          noAwe: true,
          rounds: 4,
          roundsOutcome: 'win',
          beats: [{ when: 'round 1', applyFoes: { cond: 'stunned', turns: 1 }, text: ['（待写）'] }, { when: 'round 2', dmgParty: '1d8', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'gd_k_03' },
          lose: { effects: ['hp -8'], text: ['（待写）'], goto: 'gd_k_03' }
        }
      },
      {
        text: '问他：坐了这么多年，有人给你送过一碗饭吗',
        result: ['（待写）'],
        combat: {
          title: '坐满一炷香',
          intro: ['（待写）'],
          enemies: [{ id: 's1751_harimar', name: '诃利秣', hpMult: 0.7 }],
          noAwe: true,
          rounds: 4,
          roundsOutcome: 'win',
          beats: [{ when: 'round 2', dmgParty: '1d8', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'gd_k_03' },
          lose: { effects: ['hp -8'], text: ['（待写）'], goto: 'gd_k_03' }
        }
      }
    ]
  },

  gd_k_03: {
    id: 'gd_k_03',
    title: '先抠哪一颗',
    art: 'ev_high_temple_city',
    loc: '天楼高庙，石龙前',
    date: '1751年，当夜',
    text: ['（待写）'],
    choices: [
      {
        text: '先抠天楼那颗，让最有钱的人先黑一次',
        effects: ['unflag gd_k_own_first', 'unflag gd_k_all_once', 'flag gd_k_rich_first'],
        result: ['（待写）'],
        goto: 'gd_k_04'
      },
      { text: '先抠刻着自己名字的那颗', effects: ['unflag gd_k_rich_first', 'unflag gd_k_all_once', 'flag gd_k_own_first'], result: ['（待写）'], goto: 'gd_k_04' },
      {
        text: '九颗一起抠，拿肩膀挡住九条河',
        effects: ['unflag gd_k_rich_first', 'unflag gd_k_own_first', 'flag gd_k_all_once'],
        result: ['（待写）'],
        goto: 'gd_k_04'
      }
    ]
  },

  gd_k_04: {
    id: 'gd_k_04',
    title: '扔高一点',
    art: 'ev_big_star_in_sky',
    loc: '高庙屋顶',
    date: '1751年，天亮前',
    first: ['flag azhao_goodbye', { if: '!flag.gd_from_a3', then: ['flag cen_alive'] }],
    text: ['（待写）'],
    choices: [
      { text: '我现在就能给你一个身子，跟从前一样', result: ['（待写）'], goto: 'gd_k_05' },
      { text: '你不回来，我怎么办', result: ['（待写）'], goto: 'gd_k_05' },
      { text: '合上手，不让她走', result: ['（待写）'], goto: 'gd_k_05' }
    ]
  },

  gd_k_05: {
    id: 'gd_k_05',
    title: '看星星，一年二两',
    art: 'ev_high_temple_city',
    loc: '天楼城门口',
    date: '1751年，第二天早上',
    first: [
      'flag gd_won',
      'flag gd_k_won',
      'world wards =9',
      'world tide =0',
      'world truce +4',
      'world folk +4',
      'quest q_temples done',
      { if: 'origin == \'keeper\'', then: ['quest q_keeper done'] },
      { if: 'origin == \'hunter\'', then: ['quest q_hunter done'] },
      { if: 'origin == \'wuhyun\'', then: ['quest q_wuhyun done'] }
    ],
    text: ['（待写）'],
    choices: [
      { text: '把第四颗星摘下来放在桌上，让她自己要', result: ['（待写）'], goto: 'gd_k_end' },
      { text: '回头问队伍：谁家点过灯，领到过钱吗', result: ['（待写）'], goto: 'gd_k_end' },
      { text: '解开那九个人的绳子，把陆承礼拴上去', result: ['（待写）'], goto: 'gd_k_end' }
    ]
  },

  gd_k_end: {
    id: 'gd_k_end',
    title: '九颗星',
    chapter: '结局 · 九颗星',
    art: 'ev_big_star_in_sky',
    loc: '天楼',
    date: '1751年，那天夜里',
    first: ['flag fin_k', 'flag fin_gd_k', 'quest q_main done', 'quest q_keep done'],
    text: ['（待写）'],
    choices: [
      { text: '把那碗饭端上屋顶，放在自己旁边', result: ['（待写）'], goto: 'gd_k_end_b' },
      { text: '教那个小孩敲碗，两长一短', result: ['（待写）'], goto: 'gd_k_end_b' },
      { text: '给诃利秣送一棵花苗', result: ['（待写）'], goto: 'gd_k_end_b' }
    ]
  },

  gd_k_end_b: {
    id: 'gd_k_end_b',
    title: '九颗星',
    loc: '天楼',
    date: '1751年以后',
    text: ['（待写）'],
    ending: 'nine_stars'
  }
};
