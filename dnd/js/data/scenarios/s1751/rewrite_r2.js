export const SCENES = {
  rw_r_01: {
    id: 'rw_r_01',
    title: '他喝干了海湾',
    chapter: '改写 · 共约 · 请他吃河',
    art: 'ev_oni_fortress',
    loc: '天楼港',
    date: '1751年6月18日夜',
    first: ['level 10', 'quest q_accord stage 6'],
    text: ['（待写）'],
    choices: [
      {
        text: '站在他脚边骂他：就这么一口？',
        effects: ['rep spirits +1'],
        result: ['（待写）'],
        combat: {
          title: '天楼港，水没到腰',
          intro: ['（待写）'],
          enemies: [{ id: 's1751_kasira_river', name: '希纳加·卡西拉' }],
          allies: [{ id: 'man_at_arms', n: 2, name: '铁舰上的兵' }],
          rounds: 4,
          roundsOutcome: 'win',
          specials: [
            {
              id: 'hook',
              name: '扣上一把铁扣',
              desc: '把铁链扣在他脚脖子上',
              check: { skill: 'athletics', dc: 15, alt: ['sleight'] },
              success: { text: '（待写）', applyAll: { cond: 'stunned', turns: 1 } },
              fail: { text: '（待写）' }
            }
          ],
          beats: [
            { when: 'round 2', dmgParty: '1d10', text: ['（待写）'] },
            { when: 'round 3', text: ['（待写）'] },
            { when: 'foe 50%', dmgFoes: '1d8', text: ['（待写）'] }
          ],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'rw_r_02' },
          lose: { effects: ['hp -10'], text: ['（待写）'], goto: 'rw_r_02' }
        }
      },
      {
        text: '四十门炮全打他左边的下巴',
        effects: ['flag r_jaw_hooked', 'rep dragon -1'],
        result: ['（待写）'],
        combat: {
          title: '天楼港，水没到腰',
          intro: ['（待写）'],
          enemies: [{ id: 's1751_kasira_river', name: '希纳加·卡西拉' }],
          allies: [{ id: 'man_at_arms', n: 2, name: '铁舰上的兵' }],
          rounds: 4,
          roundsOutcome: 'win',
          specials: [
            {
              id: 'hook',
              name: '扣上一把铁扣',
              desc: '把铁链扣在他脚脖子上',
              check: { skill: 'athletics', dc: 15, alt: ['sleight'] },
              success: { text: '（待写）', applyAll: { cond: 'stunned', turns: 1 } },
              fail: { text: '（待写）' }
            }
          ],
          beats: [
            { when: 'round 2', dmgParty: '1d10', text: ['（待写）'] },
            { when: 'round 3', text: ['（待写）'] },
            { when: 'foe 50%', dmgFoes: '1d8', text: ['（待写）'] }
          ],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'rw_r_02' },
          lose: { effects: ['hp -10'], text: ['（待写）'], goto: 'rw_r_02' }
        }
      },
      {
        text: '上去抱住他一条腿',
        check: { skill: 'athletics', dc: 16 },
        ok: {
          text: ['（待写）'],
          combat: {
            title: '天楼港，水没到腰',
            intro: ['（待写）'],
            enemies: [{ id: 's1751_kasira_river', name: '希纳加·卡西拉' }],
            allies: [{ id: 'man_at_arms', n: 2, name: '铁舰上的兵' }],
            rounds: 4,
            roundsOutcome: 'win',
            specials: [
              {
                id: 'hook',
                name: '扣上一把铁扣',
                desc: '把铁链扣在他脚脖子上',
                check: { skill: 'athletics', dc: 15, alt: ['sleight'] },
                success: { text: '（待写）', applyAll: { cond: 'stunned', turns: 1 } },
                fail: { text: '（待写）' }
              }
            ],
            beats: [
              { when: 'round 1', applyFoes: { cond: 'stunned', turns: 1 }, text: ['（待写）'] },
              { when: 'round 2', dmgParty: '1d10', text: ['（待写）'] },
              { when: 'round 3', text: ['（待写）'] },
              { when: 'foe 50%', dmgFoes: '1d8', text: ['（待写）'] }
            ],
            fleeable: false,
            win: { text: ['（待写）'], goto: 'rw_r_02' },
            lose: { effects: ['hp -10'], text: ['（待写）'], goto: 'rw_r_02' }
          }
        },
        fail: {
          text: ['（待写）'],
          effects: ['hp -10'],
          combat: {
            title: '天楼港，水没到腰',
            intro: ['（待写）'],
            enemies: [{ id: 's1751_kasira_river', name: '希纳加·卡西拉' }],
            allies: [{ id: 'man_at_arms', n: 2, name: '铁舰上的兵' }],
            rounds: 4,
            roundsOutcome: 'win',
            specials: [
              {
                id: 'hook',
                name: '扣上一把铁扣',
                desc: '把铁链扣在他脚脖子上',
                check: { skill: 'athletics', dc: 15, alt: ['sleight'] },
                success: { text: '（待写）', applyAll: { cond: 'stunned', turns: 1 } },
                fail: { text: '（待写）' }
              }
            ],
            beats: [
              { when: 'round 2', dmgParty: '1d10', text: ['（待写）'] },
              { when: 'round 3', text: ['（待写）'] },
              { when: 'foe 50%', dmgFoes: '1d8', text: ['（待写）'] }
            ],
            fleeable: false,
            win: { text: ['（待写）'], goto: 'rw_r_02' },
            lose: { effects: ['hp -10'], text: ['（待写）'], goto: 'rw_r_02' }
          }
        }
      },
      {
        text: '问他：那天是我喊的停，你还记得吗',
        if: 'flag.kasira_dignity',
        result: ['（待写）'],
        combat: {
          title: '天楼港，水没到腰',
          intro: ['（待写）'],
          enemies: [{ id: 's1751_kasira_river', name: '希纳加·卡西拉' }],
          allies: [{ id: 'man_at_arms', n: 2, name: '铁舰上的兵' }],
          rounds: 3,
          roundsOutcome: 'win',
          specials: [
            {
              id: 'hook',
              name: '扣上一把铁扣',
              desc: '把铁链扣在他脚脖子上',
              check: { skill: 'athletics', dc: 15, alt: ['sleight'] },
              success: { text: '（待写）', applyAll: { cond: 'stunned', turns: 1 } },
              fail: { text: '（待写）' }
            }
          ],
          beats: [
            { when: 'round 2', dmgParty: '1d10', text: ['（待写）'] },
            { when: 'round 3', text: ['（待写）'] },
            { when: 'foe 50%', dmgFoes: '1d8', text: ['（待写）'] }
          ],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'rw_r_02' },
          lose: { effects: ['hp -10'], text: ['（待写）'], goto: 'rw_r_02' }
        }
      }
    ]
  },

  rw_r_02: {
    id: 'rw_r_02',
    title: '九百九十九个你',
    art: 'ev_feyforest',
    loc: '干河口',
    date: '1751年6月18日夜',
    first: ['world folk +1', 'rep spirits +1', 'rest short'],
    text: ['（待写）'],
    choices: [
      {
        text: '混在狐狸里跟着喊：我才是真的',
        if: '!flag.t_wr2',
        check: { skill: 'deception', dc: 14 },
        ok: { text: ['（待写）'], goto: 'rw_r_02', effects: ['flag t_wr2'] },
        fail: { text: ['（待写）'], effects: ['flag t_wr2', 'approval baiwei +1'], goto: 'rw_r_02' }
      },
      { text: '自己走出来：别踩他们，我在这里', if: '!flag.t_wr2', effects: ['flag t_wr2', 'rep yinquan +1'], result: ['（待写）'], goto: 'rw_r_02' },
      {
        text: '钻到他脚下，扣上最后一把铁扣',
        if: '!flag.t_wr2',
        check: { skill: 'sleight', dc: 15 },
        ok: { text: ['（待写）'], goto: 'rw_r_02', effects: ['flag t_wr2'] },
        fail: { text: ['（待写）'], effects: ['flag t_wr2', 'hp -10'], goto: 'rw_r_02' }
      },
      {
        text: '去雾里找那个关门的师弟来帮手',
        tag: '出身',
        if: '!flag.t_wr2 && origin == \'keeper\'',
        effects: ['flag t_wr2', 'rep spirits +1'],
        result: ['（待写）'],
        goto: 'rw_r_02'
      },
      {
        text: '去雾里找娘替你认的那三个孩子来帮手',
        tag: '出身',
        if: '!flag.t_wr2 && origin == \'hunter\'',
        effects: ['flag t_wr2', 'rep spirits +1'],
        result: ['（待写）'],
        goto: 'rw_r_02'
      },
      {
        text: '去雾里找黑石岭那一营的弟兄来帮手',
        tag: '出身',
        if: '!flag.t_wr2 && origin == \'wuhyun\'',
        effects: ['flag t_wr2', 'rep spirits +1'],
        result: ['（待写）'],
        goto: 'rw_r_02'
      },
      { text: '把铁链缠在腰上，跟他说：吃啊', if: 'flag.t_wr2', result: ['（待写）'], goto: 'rw_r_03' },
      { text: '一口咬在他手指头上', if: 'flag.t_wr2', result: ['（待写）'], goto: 'rw_r_03' }
    ]
  },

  rw_r_03: {
    id: 'rw_r_03',
    title: '里外一起使劲',
    art: 'ev_dragon_fly',
    loc: '他的嘴里',
    date: '1751年6月18日夜',
    text: ['（待写）'],
    choices: [
      {
        text: '顺着铁链滑进他嘴里，去够阿照的手',
        if: '!flag.t_wr3a',
        result: ['（待写）'],
        combat: {
          title: '他的嘴里',
          intro: ['（待写）'],
          enemies: [{ id: 's1751_kasira_river', name: '希纳加的喉咙', hpMult: 0.6 }],
          specials: [
            { id: 'ship', name: '把战船竖起来，撑住他的上牙', desc: '他合不上嘴，就咽不下去', success: { text: '（待写）', applyAll: { cond: 'stunned', turns: 1 } } },
            { id: 'pull', name: '跟阿照喊一二三，一起拉', desc: '每拉一次，龙头就往外出来一截', success: { text: '（待写）', dmgAll: '3d8' }, once: false }
          ],
          beats: [{ when: 'round 2', dmgParty: '1d10', text: ['（待写）'] }, { when: 'foe 40%', end: 'win', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'rw_r_03', effects: ['flag t_wr3a'] },
          lose: { effects: ['flag t_wr3a', 'hp -10'], text: ['（待写）'], goto: 'rw_r_03' }
        }
      },
      { text: '跟他说：那就吐，我接着', if: 'flag.t_wr3a && !flag.t_wr3b', effects: ['flag t_wr3b'], result: ['（待写）'], goto: 'rw_r_03' },
      { text: '不理他，跟阿照数到三，一起拉', if: 'flag.t_wr3a && !flag.t_wr3b', effects: ['flag t_wr3b', 'hp -8'], result: ['（待写）'], goto: 'rw_r_03' },
      {
        text: '下最后一道令：谁的令都别听，我的也别听',
        if: 'flag.t_wr3b',
        effects: ['unflag kasira_dead', 'unflag kasira_barks', 'flag kasira_free'],
        result: ['（待写）'],
        goto: 'rw_r_04'
      },
      {
        text: '杀了他',
        if: 'flag.t_wr3b',
        effects: ['unflag kasira_free', 'unflag kasira_barks', 'flag kasira_dead'],
        result: ['（待写）'],
        goto: 'rw_r_04'
      },
      {
        text: '让他把那声狗叫还给你，叫完滚',
        if: 'flag.t_wr3b',
        effects: ['unflag kasira_free', 'unflag kasira_dead', 'flag kasira_barks'],
        result: ['（待写）'],
        goto: 'rw_r_04'
      }
    ]
  },

  rw_r_04: {
    id: 'rw_r_04',
    title: '一夜拆完',
    art: 'ev_high_temple_in_distance',
    loc: '天楼高庙',
    date: '1751年6月18日夜',
    first: ['world wards =0', 'quest q_temples stage 6', 'rest short'],
    text: ['（待写）'],
    choices: [
      {
        text: '站到主座门口，拿身子堵住他',
        if: '!flag.t_wr4',
        result: ['（待写）'],
        combat: {
          title: '主座门口',
          intro: ['（待写）'],
          enemies: [{ id: 's1751_harimar_host', n: 2, name: '诃利秣抢来的身子' }],
          rounds: 3,
          roundsOutcome: 'win',
          beats: [{ when: 'round 2', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'rw_r_04', effects: ['flag t_wr4'] },
          lose: { effects: ['flag t_wr4', 'hp -8'], text: ['（待写）'], goto: 'rw_r_04' }
        }
      },
      { text: '把一块石头递给他：陛下，搭把手', if: '!flag.t_wr4', effects: ['flag t_wr4'], result: ['（待写）'], goto: 'rw_r_04' },
      { text: '把名字告诉他：青莲，红莲', if: 'flag.t_wr4', effects: ['flag harimar_daughters'], result: ['（待写）'], goto: 'rw_r_05' },
      { text: '叫他自己把那把椅子搬出去', if: 'flag.t_wr4', result: ['（待写）'], goto: 'rw_r_05' },
      { text: '问他：你叫什么', if: 'flag.t_wr4', result: ['（待写）'], goto: 'rw_r_05' }
    ]
  },

  rw_r_05: {
    id: 'rw_r_05',
    title: '三十六道闸',
    art: 'ev_great_spirit_yanhe_plain',
    loc: '烟河两岸',
    date: '1751年6月19日天亮',
    first: [
      'flag rw_won',
      'flag rw_r_won',
      'flag azhao_goodbye',
      'world tide =0',
      'world folk +4',
      'world truce +2',
      'quest q_temples done',
      { if: 'origin == \'keeper\'', then: ['quest q_keeper done'] },
      { if: 'origin == \'hunter\'', then: ['quest q_hunter done'] },
      { if: 'origin == \'wuhyun\'', then: ['quest q_wuhyun done'] }
    ],
    text: ['（待写）'],
    choices: [
      { text: '告诉他们：要送人，从签字的人送起', if: '!flag.t_wr5', effects: ['flag t_wr5'], result: ['（待写）'], goto: 'rw_r_05' },
      { text: '把灯律第九条撕下来，按进水里', if: '!flag.t_wr5', effects: ['flag t_wr5'], result: ['（待写）'], goto: 'rw_r_05' },
      { text: '把卖身契折成纸船，放走', tag: '出身', if: 'flag.t_wr5 && origin == \'keeper\'', result: ['（待写）'], goto: 'rw_r_end' },
      { text: '叫买你的人当着全城把卖身契念一遍', tag: '出身', if: 'flag.t_wr5 && origin == \'keeper\'', result: ['（待写）'], goto: 'rw_r_end' },
      { text: '站在水里，喊一声：娘', tag: '出身', if: 'flag.t_wr5 && origin == \'hunter\'', result: ['（待写）'], goto: 'rw_r_end' },
      { text: '先叫人把报丧帖念出来认假，再喊娘', tag: '出身', if: 'flag.t_wr5 && origin == \'hunter\'', result: ['（待写）'], goto: 'rw_r_end' },
      { text: '叫诺里科套上挽具，把战船拉回水里', tag: '出身', if: 'flag.t_wr5 && origin == \'wuhyun\'', result: ['（待写）'], goto: 'rw_r_end' },
      { text: '下去套上另一副挽具，跟她一起拉', tag: '出身', if: 'flag.t_wr5 && origin == \'wuhyun\'', result: ['（待写）'], goto: 'rw_r_end' },
      { text: '什么账也不算，先去坐在师父旁边', if: 'flag.t_wr5', effects: ['approval belan +1'], result: ['（待写）'], goto: 'rw_r_end' }
    ]
  },

  rw_r_end: {
    id: 'rw_r_end',
    title: '还河',
    chapter: '结局 · 还河',
    art: 'ev_great_spirit_yanhe_plain',
    loc: '烟河两岸',
    date: '1751年以后',
    first: ['flag fin_r', 'flag fin_rw_r', 'quest q_main done', 'quest q_accord done'],
    text: ['（待写）'],
    choices: [
      { text: '往河里倒一碗饭，喊一声阿照', result: ['（待写）'], goto: 'rw_r_end_b' },
      { text: '把凿子挂在渡口的门上', result: ['（待写）'], goto: 'rw_r_end_b' },
      { text: '拉白苇坐在闸上看水', result: ['（待写）'], goto: 'rw_r_end_b' }
    ]
  },

  rw_r_end_b: {
    id: 'rw_r_end_b',
    title: '还河',
    loc: '烟河两岸',
    date: '1751年以后',
    text: ['（待写）'],
    ending: 'river_returned'
  },

  gd_r_01: {
    id: 'gd_r_01',
    title: '拔钉子',
    chapter: '神 · 共约 · 把庙拔出来',
    art: 'ev_god_fragment',
    loc: '天楼',
    date: '1751年',
    first: ['level 10', 'quest q_accord start', 'quest q_accord stage 6', 'companion +baiwei'],
    text: ['（待写）'],
    choices: [
      { text: '把庙端平，让里面的人先走下来', tag: '神', if: 'is.god', effects: ['rep tianlou +2'], result: ['（待写）'], goto: 'gd_r_02' },
      { text: '把庙倒过来，抖一抖', tag: '神', if: 'is.god', effects: ['rep commons +2'], result: ['（待写）'], goto: 'gd_r_02' },
      { text: '把那碗灰还给石匠，叫他再来搬一块', tag: '神', if: 'is.god', result: ['（待写）'], goto: 'gd_r_02' },
      { text: '拔不动，爬回河床上去', if: '!is.god && flag.gd_from_a2', result: ['（待写）'], goto: 'a3r_01' },
      { text: '拔不动，退回河口去', if: '!is.god && flag.gd_from_a3', result: ['（待写）'], goto: 'f_r_01' },
      { text: '拔不动，先坐船过河', if: '!is.god && !flag.gd_from_a2 && !flag.gd_from_a3', result: ['（待写）'], goto: 'a2r_01' }
    ]
  },

  gd_r_02: {
    id: 'gd_r_02',
    title: '他也想当神',
    art: 'ev_oni_fortress',
    loc: '天楼河口',
    date: '1751年，同一天',
    first: ['world tide -2'],
    text: ['（待写）'],
    choices: [
      {
        text: '让他先动手',
        if: '!flag.t_gr2',
        result: ['（待写）'],
        combat: {
          title: '天楼河口',
          intro: ['（待写）'],
          enemies: [{ id: 's1751_kasira_river', name: '希纳加·卡西拉' }],
          noAwe: true,
          specials: [{ id: 'temple', name: '把庙插进他脚下', desc: '你手里还提着一座庙', success: { text: '（待写）', dmgAll: '6d8', applyAll: { cond: 'stunned', turns: 1 } } }],
          beats: [{ when: 'round 2', dmgParty: '1d10', text: ['（待写）'] }, { when: 'foe 50%', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'gd_r_02', effects: ['flag t_gr2'] },
          lose: { effects: ['flag t_gr2', 'hp -8'], text: ['（待写）'], goto: 'gd_r_02' }
        }
      },
      {
        text: '把围裙捡给他：这座灯塔缺个做饭的',
        if: 'flag.t_gr2',
        effects: ['unflag kasira_dead', 'unflag kasira_barks', 'flag kasira_free'],
        result: ['（待写）'],
        goto: 'gd_r_03'
      },
      {
        text: '告诉他：走吧，谁再叫你跪，你叫他来找我',
        if: 'flag.t_gr2',
        effects: ['unflag kasira_dead', 'unflag kasira_barks', 'flag kasira_free'],
        result: ['（待写）'],
        goto: 'gd_r_03'
      },
      {
        text: '吹一口气，把他吹成河滩上的沙子',
        if: 'flag.t_gr2',
        effects: ['unflag kasira_free', 'unflag kasira_barks', 'flag kasira_dead'],
        result: ['（待写）'],
        goto: 'gd_r_03'
      },
      {
        text: '学一声狗叫给他听',
        if: 'flag.t_gr2 && flag.kasira_laughed',
        effects: ['unflag kasira_dead', 'unflag kasira_barks', 'flag kasira_free', 'rep spirits +2'],
        result: ['（待写）'],
        goto: 'gd_r_03'
      }
    ]
  },

  gd_r_03: {
    id: 'gd_r_03',
    title: '一炷香的门',
    art: 'ev_undead_army',
    loc: '天楼高庙的旧地基上',
    date: '1751年，当夜',
    first: ['rep spirits +2'],
    text: ['（待写）'],
    choices: [
      {
        text: '叫死人先走，从三万把刀中间走过去',
        effects: ['unflag gd_r_spirits_first', 'unflag gd_r_ten_thousand', 'flag gd_r_dead_first'],
        result: ['（待写）'],
        goto: 'gd_r_04'
      },
      {
        text: '叫灵先过来，刀放在门槛外面',
        effects: ['unflag gd_r_dead_first', 'unflag gd_r_ten_thousand', 'flag gd_r_spirits_first'],
        result: ['（待写）'],
        goto: 'gd_r_04'
      },
      {
        text: '把门拆成一万扇小的，一家一扇',
        effects: ['unflag gd_r_dead_first', 'unflag gd_r_spirits_first', 'flag gd_r_ten_thousand'],
        result: ['（待写）'],
        goto: 'gd_r_04'
      }
    ]
  },

  gd_r_04: {
    id: 'gd_r_04',
    title: '龙困了',
    art: 'ev_dragon_attack',
    loc: '烟河',
    date: '1751年6月18日夜',
    first: ['flag azhao_alive'],
    text: ['（待写）'],
    choices: [
      { text: '把三个县连房子带床，整个端起来', result: ['（待写）'], goto: 'gd_r_05' },
      { text: '叫它盘成一圈睡，把头搁在你膝盖上', effects: ['world folk +1'], result: ['（待写）'], goto: 'gd_r_05' },
      { text: '叫它弓着背睡，人从它肚子下面过', result: ['（待写）'], goto: 'gd_r_05' }
    ]
  },

  gd_r_05: {
    id: 'gd_r_05',
    title: '贺礼',
    art: 'ev_diverse_court',
    loc: '天楼河口',
    date: '1751年6月19日',
    first: [
      'flag gd_won',
      'flag gd_r_won',
      'flag cen_alive',
      'world wards =0',
      'world tide =0',
      'world folk +4',
      'world truce +3',
      'quest q_temples done',
      { if: 'origin == \'keeper\'', then: ['quest q_keeper done'] },
      { if: 'origin == \'hunter\'', then: ['quest q_hunter done'] },
      { if: 'origin == \'wuhyun\'', then: ['quest q_wuhyun done'] }
    ],
    text: ['（待写）'],
    choices: [
      { text: '一个一个解开绳子，问他们想要什么', if: '!flag.t_gr5', effects: ['flag t_gr5', 'world folk +1'], result: ['（待写）'], goto: 'gd_r_05' },
      { text: '把绳子换到陆承礼和诺里科手腕上', if: '!flag.t_gr5', effects: ['flag t_gr5', 'rep commons +2'], result: ['（待写）'], goto: 'gd_r_05' },
      { text: '告诉排队的人：二百两我给，人我不要', if: '!flag.t_gr5', effects: ['flag t_gr5', 'world truce +1'], result: ['（待写）'], goto: 'gd_r_05' },
      { text: '把卖身契扔进灯里', tag: '出身', if: 'flag.t_gr5 && origin == \'keeper\'', result: ['（待写）'], goto: 'gd_r_end' },
      { text: '叫陆承礼每天给灯添油，按月发工钱', tag: '出身', if: 'flag.t_gr5 && origin == \'keeper\'', result: ['（待写）'], goto: 'gd_r_end' },
      { text: '冲着岸上喊一声：娘', tag: '出身', if: 'flag.t_gr5 && origin == \'hunter\'', result: ['（待写）'], goto: 'gd_r_end' },
      { text: '叫陆承礼一家一家把报丧帖收回来', tag: '出身', if: 'flag.t_gr5 && origin == \'hunter\'', result: ['（待写）'], goto: 'gd_r_end' },
      { text: '看着诺里科套上挽具，把灯塔拉正', tag: '出身', if: 'flag.t_gr5 && origin == \'wuhyun\'', result: ['（待写）'], goto: 'gd_r_end' },
      { text: '把挽具扔进河里', tag: '出身', if: 'flag.t_gr5 && origin == \'wuhyun\'', result: ['（待写）'], goto: 'gd_r_end' }
    ]
  },

  gd_r_end: {
    id: 'gd_r_end',
    title: '万门开',
    chapter: '结局 · 万门开',
    art: 'ev_genie_ruins',
    loc: '烟河下游',
    date: '1751年以后',
    first: ['flag fin_r', 'flag fin_gd_r', 'quest q_main done', 'quest q_accord done'],
    text: ['（待写）'],
    choices: [
      { text: '就用她这一条', result: ['（待写）'], goto: 'gd_r_end_b' },
      { text: '再加一条：开门的人先说一声来了', result: ['（待写）'], goto: 'gd_r_end_b' },
      { text: '叫河灵先把伞还了', result: ['（待写）'], goto: 'gd_r_end_b' }
    ]
  },

  gd_r_end_b: {
    id: 'gd_r_end_b',
    title: '万门开',
    loc: '烟河下游',
    date: '1751年以后',
    text: ['（待写）'],
    ending: 'ten_thousand_doors'
  }
};
