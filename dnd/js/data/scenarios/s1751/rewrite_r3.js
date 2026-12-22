export const SCENES = {
  rw_s_01: {
    id: 'rw_s_01',
    title: '总锁',
    chapter: '改写 · 铁律 · 公审',
    art: 'ev_undead_army',
    loc: '圣岛平原',
    date: '1751年6月18日夜',
    first: ['level 10', 'quest q_main stage 6', 'quest q_steel stage 5'],
    text: ['（待写）'],
    choices: [
      {
        text: '把一百桶饭全倒在地上，拿饭车拉人',
        check: { skill: 'athletics', dc: 16 },
        ok: {
          text: ['（待写）'],
          combat: {
            title: '歪柳树下',
            intro: ['（待写）'],
            enemies: [{ id: 's1751_ninyu', n: 3, name: '亲军' }],
            allies: [{ id: 'man_at_arms', n: 2, name: '骡子营的人' }],
            rounds: 4,
            roundsOutcome: 'win',
            beats: [{ when: 'round 3', dmgFoes: '1d8', text: ['（待写）'] }],
            fleeable: false,
            win: { text: ['（待写）'], goto: 'rw_s_02' },
            lose: { effects: ['hp -8'], text: ['（待写）'], goto: 'rw_s_02' }
          }
        },
        fail: {
          text: ['（待写）'],
          effects: ['hp -8'],
          combat: {
            title: '歪柳树下',
            intro: ['（待写）'],
            enemies: [{ id: 's1751_ninyu', n: 3, name: '亲军' }],
            allies: [{ id: 'man_at_arms', n: 2, name: '骡子营的人' }],
            rounds: 4,
            roundsOutcome: 'win',
            beats: [{ when: 'round 3', dmgFoes: '1d8', text: ['（待写）'] }],
            fleeable: false,
            win: { text: ['（待写）'], goto: 'rw_s_02' },
            lose: { effects: ['hp -8'], text: ['（待写）'], goto: 'rw_s_02' }
          }
        }
      },
      {
        text: '求推炮的有角食人魔：你们愿意帮我扛人吗',
        if: 'flag.s_order || is.god',
        result: ['（待写）'],
        combat: {
          title: '歪柳树下',
          intro: ['（待写）'],
          enemies: [{ id: 's1751_ninyu', n: 3, name: '亲军' }],
          allies: [{ id: 'man_at_arms', n: 2, name: '骡子营的人' }],
          rounds: 4,
          roundsOutcome: 'win',
          beats: [{ when: 'round 3', dmgFoes: '1d8', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'rw_s_02' },
          lose: { effects: ['hp -8'], text: ['（待写）'], goto: 'rw_s_02' }
        }
      },
      {
        text: '骑马直冲赫孔的大象，把他的枪引到自己身上',
        effects: ['hp -12'],
        result: ['（待写）'],
        combat: {
          title: '歪柳树下',
          intro: ['（待写）'],
          enemies: [{ id: 's1751_ninyu', n: 3, name: '亲军' }],
          allies: [{ id: 'man_at_arms', n: 2, name: '骡子营的人' }],
          rounds: 4,
          roundsOutcome: 'win',
          beats: [{ when: 'round 3', dmgFoes: '1d8', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'rw_s_02' },
          lose: { effects: ['hp -8'], text: ['（待写）'], goto: 'rw_s_02' }
        }
      },
      {
        text: '举着手走出去：抓我，松开他们',
        check: { skill: 'deception', dc: 16 },
        ok: {
          text: ['（待写）'],
          combat: {
            title: '歪柳树下',
            intro: ['（待写）'],
            enemies: [{ id: 's1751_ninyu', n: 3, name: '亲军' }],
            allies: [{ id: 'man_at_arms', n: 2, name: '骡子营的人' }],
            rounds: 4,
            roundsOutcome: 'win',
            beats: [{ when: 'round 3', dmgFoes: '1d8', text: ['（待写）'] }],
            fleeable: false,
            win: { text: ['（待写）'], goto: 'rw_s_02' },
            lose: { effects: ['hp -8'], text: ['（待写）'], goto: 'rw_s_02' }
          }
        },
        fail: {
          text: ['（待写）'],
          effects: ['damage 2d8'],
          combat: {
            title: '歪柳树下',
            intro: ['（待写）'],
            enemies: [{ id: 's1751_ninyu', n: 3, name: '亲军' }],
            allies: [{ id: 'man_at_arms', n: 2, name: '骡子营的人' }],
            rounds: 4,
            roundsOutcome: 'win',
            beats: [{ when: 'round 3', dmgFoes: '1d8', text: ['（待写）'] }],
            fleeable: false,
            win: { text: ['（待写）'], goto: 'rw_s_02' },
            lose: { effects: ['hp -8'], text: ['（待写）'], goto: 'rw_s_02' }
          }
        }
      }
    ]
  },

  rw_s_02: {
    id: 'rw_s_02',
    title: '这次没有人命令我',
    art: 'ev_oni_fortress',
    loc: '江都城下',
    date: '1751年6月24日',
    first: ['rest short'],
    text: ['（待写）'],
    choices: [
      {
        text: '问希纳加：你愿不愿意把我扔上去',
        if: '!flag.t_ws2a',
        effects: ['hp -6'],
        result: ['（待写）'],
        combat: {
          title: '象背上',
          intro: ['（待写）'],
          enemies: [{ id: 's1751_hekong', name: '赫孔' }, { id: 's1751_ninyu', n: 2, name: '亲军' }],
          allies: [{ id: 's1751_oni_thrall', name: '希纳加' }],
          beats: [{ when: 'foe:s1751_hekong 50%', dmgFoes: '2d8', text: ['（待写）'] }],
          fleeable: false,
          win: { effects: ['flag t_ws2a', 'item +s1751_master_key'], text: ['（待写）'], goto: 'rw_s_02' },
          lose: { effects: ['flag t_ws2a', 'item +s1751_master_key', 'hp -15'], text: ['（待写）'], goto: 'rw_s_02' }
        }
      },
      {
        text: '从塌了的城墙上往下跳',
        if: '!flag.t_ws2a',
        check: { skill: 'acrobatics', dc: 16 },
        ok: {
          text: ['（待写）'],
          combat: {
            title: '象背上',
            intro: ['（待写）'],
            enemies: [{ id: 's1751_hekong', name: '赫孔' }, { id: 's1751_ninyu', n: 2, name: '亲军' }],
            allies: [{ id: 's1751_oni_thrall', name: '希纳加' }],
            beats: [
              { when: 'round 1', applyFoes: { cond: 'stunned', turns: 1 }, text: ['（待写）'] },
              { when: 'foe:s1751_hekong 50%', dmgFoes: '2d8', text: ['（待写）'] }
            ],
            fleeable: false,
            win: { effects: ['flag t_ws2a', 'item +s1751_master_key'], text: ['（待写）'], goto: 'rw_s_02' },
            lose: { effects: ['flag t_ws2a', 'item +s1751_master_key', 'hp -15'], text: ['（待写）'], goto: 'rw_s_02' }
          }
        },
        fail: {
          text: ['（待写）'],
          effects: ['damage 2d6'],
          combat: {
            title: '象背上',
            intro: ['（待写）'],
            enemies: [{ id: 's1751_hekong', name: '赫孔' }, { id: 's1751_ninyu', n: 2, name: '亲军' }],
            allies: [{ id: 's1751_oni_thrall', name: '希纳加' }],
            beats: [{ when: 'foe:s1751_hekong 50%', dmgFoes: '2d8', text: ['（待写）'] }],
            fleeable: false,
            win: { effects: ['flag t_ws2a', 'item +s1751_master_key'], text: ['（待写）'], goto: 'rw_s_02' },
            lose: { effects: ['flag t_ws2a', 'item +s1751_master_key', 'hp -15'], text: ['（待写）'], goto: 'rw_s_02' }
          }
        }
      },
      {
        text: '让诺里科的骑兵从后面冲，你从前面爬',
        if: '!flag.t_ws2a',
        check: { skill: 'athletics', dc: 15 },
        ok: {
          text: ['（待写）'],
          combat: {
            title: '象背上',
            intro: ['（待写）'],
            enemies: [{ id: 's1751_hekong', name: '赫孔' }, { id: 's1751_ninyu', n: 2, name: '亲军' }],
            allies: [{ id: 's1751_oni_thrall', name: '希纳加' }],
            beats: [
              { when: 'round 1', applyFoes: { cond: 'stunned', turns: 1 }, text: ['（待写）'] },
              { when: 'foe:s1751_hekong 50%', dmgFoes: '2d8', text: ['（待写）'] }
            ],
            fleeable: false,
            win: { effects: ['flag t_ws2a', 'item +s1751_master_key'], text: ['（待写）'], goto: 'rw_s_02' },
            lose: { effects: ['flag t_ws2a', 'item +s1751_master_key', 'hp -15'], text: ['（待写）'], goto: 'rw_s_02' }
          }
        },
        fail: {
          text: ['（待写）'],
          combat: {
            title: '象背上',
            intro: ['（待写）'],
            enemies: [{ id: 's1751_hekong', name: '赫孔' }, { id: 's1751_ninyu', n: 2, name: '亲军' }],
            allies: [{ id: 's1751_oni_thrall', name: '希纳加' }],
            beats: [{ when: 'foe:s1751_hekong 50%', dmgFoes: '2d8', text: ['（待写）'] }],
            fleeable: false,
            win: { effects: ['flag t_ws2a', 'item +s1751_master_key'], text: ['（待写）'], goto: 'rw_s_02' },
            lose: { effects: ['flag t_ws2a', 'item +s1751_master_key', 'hp -15'], text: ['（待写）'], goto: 'rw_s_02' }
          }
        }
      },
      { text: '自己掰断总钥匙', if: 'flag.t_ws2a && !flag.t_ws2b', effects: ['flag t_ws2b', 'item -s1751_master_key'], result: ['（待写）'], goto: 'rw_s_02' },
      {
        text: '扔给刚才小声说话的那个亲军，让他来掰',
        if: 'flag.t_ws2a && !flag.t_ws2b',
        effects: ['flag t_ws2b', 'item -s1751_master_key'],
        result: ['（待写）'],
        goto: 'rw_s_02'
      },
      {
        text: '先问赫孔：你自己拧一下，敢不敢？再掰断',
        if: 'flag.t_ws2a && !flag.t_ws2b',
        effects: ['flag t_ws2b', 'item -s1751_master_key'],
        result: ['（待写）'],
        goto: 'rw_s_02'
      },
      {
        text: '押赫孔进城，给他一把椅子旁听',
        if: 'flag.t_ws2b',
        effects: ['unflag hekong_dead', 'flag hekong_lives', 'companion -shenyan'],
        result: ['（待写）'],
        goto: 'rw_s_03'
      },
      {
        text: '把赫孔交给第六营那一千一百个人',
        if: 'flag.t_ws2b',
        effects: ['unflag hekong_lives', 'flag hekong_dead', 'companion -shenyan'],
        result: ['（待写）'],
        goto: 'rw_s_03'
      },
      {
        text: '把茶壶还给赫孔，叫他等着当证人',
        if: 'flag.t_ws2b',
        effects: ['unflag hekong_dead', 'flag hekong_lives', 'companion -shenyan'],
        result: ['（待写）'],
        goto: 'rw_s_03'
      }
    ]
  },

  rw_s_03: {
    id: 'rw_s_03',
    title: '轮到我问了吗',
    art: 'ev_diverse_court',
    loc: '江都城外，公审台',
    date: '1751年7月2日',
    first: ['rest long'],
    text: ['（待写）'],
    choices: [
      { text: '认：我喊的是别让他们回来', if: '!flag.t_ws3a && flag.order_lost', effects: ['flag t_ws3a'], result: ['（待写）'], goto: 'rw_s_03' },
      {
        text: '撒谎：是希纳加听错了',
        if: '!flag.t_ws3a && flag.order_lost',
        effects: ['flag t_ws3a', 'hp -6', 'flag s_lied'],
        result: ['（待写）'],
        goto: 'rw_s_03'
      },
      { text: '告诉他：我喊的是护着他们，谁也不许死', if: '!flag.t_ws3a && flag.order_safe', effects: ['flag t_ws3a'], result: ['（待写）'], goto: 'rw_s_03' },
      {
        text: '认：我喊的是滚，后来怎么样我没有去问',
        if: '!flag.t_ws3a && !flag.order_lost && !flag.order_safe',
        effects: ['flag t_ws3a'],
        result: ['（待写）'],
        goto: 'rw_s_03'
      },
      { text: '说：没有去换她，我怕死', if: 'flag.t_ws3a && !flag.t_ws3b', effects: ['flag t_ws3b'], result: ['（待写）'], goto: 'rw_s_03' },
      { text: '说：是我的印，我认', if: 'flag.t_ws3a && !flag.t_ws3b && visited.a2s_04', effects: ['flag t_ws3b'], result: ['（待写）'], goto: 'rw_s_03' },
      { text: '说：她不让', if: 'flag.t_ws3a && !flag.t_ws3b', effects: ['flag t_ws3b', 'hp -3'], result: ['（待写）'], goto: 'rw_s_03' },
      { text: '站到台前挡住：问我，别问他们', if: 'flag.t_ws3b', result: ['（待写）'], goto: 'rw_s_04' },
      { text: '拿他教的办法问他：你自己坐了几年', if: 'flag.t_ws3b && flag.s_trial_lesson', result: ['（待写）'], goto: 'rw_s_04' },
      { text: '冲台下喊：谁家有人去坐过灯，站起来', if: 'flag.t_ws3b', effects: ['world folk +1'], result: ['（待写）'], goto: 'rw_s_04' }
    ]
  },

  rw_s_04: {
    id: 'rw_s_04',
    title: '站起来',
    art: 'ev_tiger_throne',
    loc: '江都城外，公审台',
    date: '1751年7月3日',
    first: ['companion +shenyan'],
    text: ['（待写）'],
    choices: [
      {
        text: '把链子套在他脖子上问：不烧人，庙会不会塌',
        if: '!flag.t_ws4',
        result: ['（待写）'],
        combat: {
          title: '诃利秣往城门跑',
          intro: ['（待写）'],
          enemies: [{ id: 's1751_harimar_host', name: '被他抢去的卫兵' }],
          rounds: 2,
          roundsOutcome: 'win',
          specials: [
            {
              id: 'call_1',
              name: '喊他的名字：第一声',
              desc: '冲着他喊诃利秣',
              check: { abil: 'con', save: true, dc: 13 },
              success: { text: '（待写）', dmgAll: '4d8', type: 'radiant', applyAll: { cond: 'stunned', turns: 1 } },
              fail: { text: '（待写）' }
            },
            {
              id: 'call_2',
              name: '喊他的名字：第二声',
              desc: '再喊一声，他已经站不直了',
              check: { abil: 'con', save: true, dc: 13 },
              success: { text: '（待写）', dmgAll: '4d8', type: 'radiant', applyAll: { cond: 'stunned', turns: 1 } },
              fail: { text: '（待写）' }
            },
            {
              id: 'call_3',
              name: '喊他的名字：第三声',
              desc: '喊完这一声，他就得出来',
              check: { abil: 'con', save: true, dc: 13 },
              success: { text: '（待写）', dmgAll: '4d8', type: 'radiant', applyAll: { cond: 'stunned', turns: 1 } },
              fail: { text: '（待写）' }
            }
          ],
          beats: [{ when: 'round 2', dmgFoes: '4d8', type: 'radiant', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'rw_s_04', effects: ['flag t_ws4'] },
          lose: { effects: ['flag t_ws4', 'hp -15'], text: ['（待写）'], goto: 'rw_s_04' }
        }
      },
      {
        text: '问台下二十万人：这八天，谁家淹了，举手',
        if: '!flag.t_ws4',
        result: ['（待写）'],
        combat: {
          title: '诃利秣往城门跑',
          intro: ['（待写）'],
          enemies: [{ id: 's1751_harimar_host', name: '被他抢去的卫兵' }],
          rounds: 2,
          roundsOutcome: 'win',
          specials: [
            {
              id: 'call_1',
              name: '喊他的名字：第一声',
              desc: '冲着他喊诃利秣',
              check: { abil: 'con', save: true, dc: 13 },
              success: { text: '（待写）', dmgAll: '4d8', type: 'radiant', applyAll: { cond: 'stunned', turns: 1 } },
              fail: { text: '（待写）' }
            },
            {
              id: 'call_2',
              name: '喊他的名字：第二声',
              desc: '再喊一声，他已经站不直了',
              check: { abil: 'con', save: true, dc: 13 },
              success: { text: '（待写）', dmgAll: '4d8', type: 'radiant', applyAll: { cond: 'stunned', turns: 1 } },
              fail: { text: '（待写）' }
            },
            {
              id: 'call_3',
              name: '喊他的名字：第三声',
              desc: '喊完这一声，他就得出来',
              check: { abil: 'con', save: true, dc: 13 },
              success: { text: '（待写）', dmgAll: '4d8', type: 'radiant', applyAll: { cond: 'stunned', turns: 1 } },
              fail: { text: '（待写）' }
            }
          ],
          beats: [{ when: 'round 2', dmgFoes: '4d8', type: 'radiant', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'rw_s_04', effects: ['flag t_ws4'] },
          lose: { effects: ['flag t_ws4', 'hp -15'], text: ['（待写）'], goto: 'rw_s_04' }
        }
      },
      {
        text: '把八张水位条递给陆承礼，叫他念',
        if: '!flag.t_ws4',
        result: ['（待写）'],
        combat: {
          title: '诃利秣往城门跑',
          intro: ['（待写）'],
          enemies: [{ id: 's1751_harimar_host', name: '被他抢去的卫兵' }],
          rounds: 2,
          roundsOutcome: 'win',
          specials: [
            {
              id: 'call_1',
              name: '喊他的名字：第一声',
              desc: '冲着他喊诃利秣',
              check: { abil: 'con', save: true, dc: 13 },
              success: { text: '（待写）', dmgAll: '4d8', type: 'radiant', applyAll: { cond: 'stunned', turns: 1 } },
              fail: { text: '（待写）' }
            },
            {
              id: 'call_2',
              name: '喊他的名字：第二声',
              desc: '再喊一声，他已经站不直了',
              check: { abil: 'con', save: true, dc: 13 },
              success: { text: '（待写）', dmgAll: '4d8', type: 'radiant', applyAll: { cond: 'stunned', turns: 1 } },
              fail: { text: '（待写）' }
            },
            {
              id: 'call_3',
              name: '喊他的名字：第三声',
              desc: '喊完这一声，他就得出来',
              check: { abil: 'con', save: true, dc: 13 },
              success: { text: '（待写）', dmgAll: '4d8', type: 'radiant', applyAll: { cond: 'stunned', turns: 1 } },
              fail: { text: '（待写）' }
            }
          ],
          beats: [{ when: 'round 2', dmgFoes: '4d8', type: 'radiant', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'rw_s_04', effects: ['flag t_ws4'] },
          lose: { effects: ['flag t_ws4', 'hp -15'], text: ['（待写）'], goto: 'rw_s_04' }
        }
      },
      { text: '判他：站起来', if: 'flag.t_ws4', result: ['（待写）'], goto: 'rw_s_04b' },
      { text: '走到他跟前伸出手：站起来，我扶你', if: 'flag.t_ws4', result: ['（待写）'], goto: 'rw_s_04b' },
      { text: '判他先说出一个他吃过的人叫什么，再站起来', if: 'flag.t_ws4', result: ['（待写）'], goto: 'rw_s_04b' }
    ]
  },

  rw_s_04b: {
    id: 'rw_s_04b',
    title: '元帅坐进去',
    art: 'ev_the_heroine',
    loc: '江都公审台',
    date: '1751年7月3日',
    text: ['（待写）'],
    choices: [
      { text: '先请罗大勺说话', if: '!flag.t_ws4b', effects: ['flag t_ws4b'], result: ['（待写）'], goto: 'rw_s_04b' },
      { text: '先请松莉说话', if: '!flag.t_ws4b', effects: ['flag t_ws4b'], result: ['（待写）'], goto: 'rw_s_04b' },
      { text: '先请李有田的女人说话', if: '!flag.t_ws4b', effects: ['flag t_ws4b'], result: ['（待写）'], goto: 'rw_s_04b' },
      {
        text: '判她死',
        if: 'flag.t_ws4b',
        effects: ['unflag noriko_jailed', 'unflag noriko_pardoned', 'flag noriko_dead'],
        result: ['（待写）'],
        goto: 'rw_s_05'
      },
      {
        text: '判她坐牢，松莉管钥匙',
        if: 'flag.t_ws4b',
        effects: ['unflag noriko_dead', 'unflag noriko_pardoned', 'flag noriko_jailed'],
        result: ['（待写）'],
        goto: 'rw_s_05'
      },
      {
        text: '判她脱了军装去种菜，每天背一遍九百个名字',
        if: 'flag.t_ws4b',
        effects: ['unflag noriko_dead', 'unflag noriko_jailed', 'flag noriko_pardoned'],
        result: ['（待写）'],
        goto: 'rw_s_05'
      }
    ]
  },

  rw_s_05: {
    id: 'rw_s_05',
    title: '第十条',
    art: 'ev_great_spirit_yanhe',
    loc: '江都',
    date: '1751年7月4日',
    first: [
      'flag rw_won',
      'flag rw_s_won',
      'world wards =9',
      'world tide =0',
      'world truce =10',
      'world folk +3',
      'quest q_temples done',
      'quest q_hansu done',
      'quest q_belan done',
      { if: 'origin == \'keeper\'', then: ['quest q_keeper done'] },
      { if: 'origin == \'hunter\'', then: ['quest q_hunter done'] },
      { if: 'origin == \'wuhyun\'', then: ['quest q_wuhyun done'] }
    ],
    text: ['（待写）'],
    choices: [
      { text: '抢过笔，第一个签上自己的名字：来抓我', if: '!flag.t_ws5a', effects: ['flag t_ws5a'], result: ['（待写）'], goto: 'rw_s_05' },
      { text: '跳上车抱住那个姑娘，问使者：她叫什么', if: '!flag.t_ws5a', effects: ['flag t_ws5a'], result: ['（待写）'], goto: 'rw_s_05' },
      { text: '问希纳加：你愿不愿意替我护着她', if: '!flag.t_ws5a', effects: ['flag t_ws5a'], result: ['（待写）'], goto: 'rw_s_05' },
      { text: '第二个叫那个使者，当着秋穗的面签', if: 'flag.t_ws5a && !flag.t_ws5b', effects: ['flag t_ws5b'], result: ['（待写）'], goto: 'rw_s_05' },
      { text: '第二个叫希纳加', if: 'flag.t_ws5a && !flag.t_ws5b', effects: ['flag t_ws5b'], result: ['（待写）'], goto: 'rw_s_05' },
      {
        text: '第二个叫陆承礼：1700年那张你签过，再签一回',
        if: 'flag.t_ws5a && !flag.t_ws5b',
        effects: ['flag t_ws5b', 'unflag lu_dead', 'flag lu_lives'],
        result: ['（待写）'],
        goto: 'rw_s_05'
      },
      {
        text: '罚岑九把九颗宝石上的名字一个一个刮干净',
        if: 'flag.t_ws5b',
        effects: ['unflag cen_jailed', 'flag cen_pardoned', 'flag azhao_goodbye'],
        result: ['（待写）'],
        goto: 'rw_s_end'
      },
      {
        text: '判岑九坐牢，五年',
        if: 'flag.t_ws5b',
        effects: ['unflag cen_pardoned', 'flag cen_jailed', 'flag azhao_goodbye'],
        result: ['（待写）'],
        goto: 'rw_s_end'
      }
    ]
  },

  rw_s_end: {
    id: 'rw_s_end',
    title: '第十条',
    chapter: '结局 · 第十条',
    art: 'ev_high_temple_city',
    loc: '江都',
    date: '1751年以后',
    first: ['flag fin_s', 'flag fin_rw_s', 'quest q_main done', 'quest q_steel done'],
    text: ['（待写）'],
    choices: [
      { text: '嘴里还塞着面，跟着伸出大拇指', result: ['（待写）'], goto: 'rw_s_end_b' },
      { text: '走过去，亲手给那三个人解开绳子', result: ['（待写）'], goto: 'rw_s_end_b' },
      { text: '请客商也去罗大勺摊上吃一碗', result: ['（待写）'], goto: 'rw_s_end_b' }
    ]
  },

  rw_s_end_b: {
    id: 'rw_s_end_b',
    title: '第十条',
    loc: '江都',
    date: '1751年以后',
    text: ['（待写）'],
    ending: 'article_ten'
  },

  gd_s_01: {
    id: 'gd_s_01',
    title: '凭什么',
    chapter: '神 · 铁律 · 没有人听她的',
    art: 'ev_god_fragment',
    loc: '圣岛',
    date: '1751年',
    first: ['level 10', 'quest q_main stage 6', 'quest q_steel start', 'quest q_steel stage 5'],
    text: ['（待写）'],
    choices: [
      { text: '指着身后的胖厨子：他', tag: '神', if: 'is.god', effects: ['unflag gd_s_noriko', 'flag gd_s_dashao'], result: ['（待写）'], goto: 'gd_s_02' },
      { text: '把帅印推回去：你接着发，先问他们想吃什么', tag: '神', if: 'is.god', effects: ['unflag gd_s_dashao', 'flag gd_s_noriko'], result: ['（待写）'], goto: 'gd_s_02' },
      { text: '掀开帐帘，叫五万人自己选', tag: '神', if: 'is.god', effects: ['unflag gd_s_noriko', 'flag gd_s_dashao'], result: ['（待写）'], goto: 'gd_s_02' },
      { text: '跟着罗大勺，跑回桥外那口锅旁边', if: '!is.god && flag.gd_from_a2', result: ['（待写）'], goto: 'a3s_01' },
      { text: '跟着罗大勺，跑回饭桶旁边', if: '!is.god && flag.gd_from_a3', result: ['（待写）'], goto: 'f_s_01' },
      { text: '跟着罗大勺，跑进骡子营', if: '!is.god && !flag.gd_from_a2 && !flag.gd_from_a3', result: ['（待写）'], goto: 'a2s_01' }
    ]
  },

  gd_s_02: {
    id: 'gd_s_02',
    title: '二十万人一张脸',
    art: 'ev_undead_army',
    loc: '圣岛平原',
    date: '1751年，三天以后',
    first: ['codex s1751_harimar'],
    text: ['（待写）'],
    choices: [
      { text: '命令二十万人：回家', once: true, effects: ['hp -10'], result: ['（待写）'], goto: 'gd_s_02' },
      { text: '喊他的名字，三声', once: true, effects: ['flag gd_s_shouted'], result: ['（待写）'], goto: 'gd_s_02' },
      {
        text: '问那二十万人：你们自己叫什么',
        if: 'flag.gd_s_shouted',
        result: ['（待写）'],
        combat: {
          title: '他从二十万张嘴里摔出来',
          intro: ['（待写）'],
          enemies: [{ id: 's1751_harimar', name: '诃利秣', hpMult: 0.7 }],
          noAwe: true,
          specials: [
            {
              id: 'neck',
              name: '捏住他的后颈',
              desc: '他已经比你高不了多少了',
              check: { skill: 'athletics', dc: 13, alt: ['sleight'] },
              success: { text: '（待写）', dmgAll: '6d8' },
              fail: { text: '（待写）' }
            },
            {
              id: 'pot',
              name: '拿罗大勺的锅扣住他',
              desc: '锅还是热的',
              check: { skill: 'athletics', dc: 13, alt: ['sleight'] },
              success: { text: '（待写）', dmgAll: '4d8', applyAll: { cond: 'stunned', turns: 1 } },
              fail: { text: '（待写）' }
            }
          ],
          beats: [{ when: 'foe 80%', text: ['（待写）'] }, { when: 'foe 50%', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'gd_s_03' },
          lose: { effects: ['hp -8'], text: ['（待写）'], goto: 'gd_s_03' }
        }
      },
      {
        text: '问那二十万人：你们自己叫什么',
        if: '!flag.gd_s_shouted',
        result: ['（待写）'],
        combat: {
          title: '他从二十万张嘴里摔出来',
          intro: ['（待写）'],
          enemies: [{ id: 's1751_harimar', name: '诃利秣' }],
          noAwe: true,
          specials: [
            {
              id: 'neck',
              name: '捏住他的后颈',
              desc: '他已经比你高不了多少了',
              check: { skill: 'athletics', dc: 13, alt: ['sleight'] },
              success: { text: '（待写）', dmgAll: '6d8' },
              fail: { text: '（待写）' }
            },
            {
              id: 'pot',
              name: '拿罗大勺的锅扣住他',
              desc: '锅还是热的',
              check: { skill: 'athletics', dc: 13, alt: ['sleight'] },
              success: { text: '（待写）', dmgAll: '4d8', applyAll: { cond: 'stunned', turns: 1 } },
              fail: { text: '（待写）' }
            }
          ],
          beats: [{ when: 'foe 80%', text: ['（待写）'] }, { when: 'foe 50%', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'gd_s_03' },
          lose: { effects: ['hp -8'], text: ['（待写）'], goto: 'gd_s_03' }
        }
      }
    ]
  },

  gd_s_03: {
    id: 'gd_s_03',
    title: '不许照办',
    art: 'ev_great_spirit_yanhe_plain',
    loc: '平原上',
    date: '1751年，当夜',
    text: ['（待写）'],
    choices: [
      { text: '说一句明摆着的蠢话，看谁先笑', effects: ['unflag gd_s_beg', 'unflag gd_s_voice', 'flag gd_s_joke'], result: ['（待写）'], goto: 'gd_s_04' },
      { text: '跪在水里求他们帮你洗碗，他们可以不答应', effects: ['unflag gd_s_joke', 'unflag gd_s_voice', 'flag gd_s_beg'], result: ['（待写）'], goto: 'gd_s_04' },
      { text: '把自己的声音摘下来，交给罗大勺保管一年', effects: ['unflag gd_s_joke', 'unflag gd_s_beg', 'flag gd_s_voice'], result: ['（待写）'], goto: 'gd_s_04' }
    ]
  },

  gd_s_04: {
    id: 'gd_s_04',
    title: '钥匙',
    art: 'ev_invasion_allies',
    loc: '圣岛平原',
    date: '1751年，第二天',
    text: ['（待写）'],
    choices: [
      { text: '一个人走过去，伸出手：钥匙', if: '!flag.t_gs4', effects: ['flag t_gs4'], result: ['（待写）'], goto: 'gd_s_04' },
      { text: '跪下去，给倒下的一千个人一把一把捏开', if: '!flag.t_gs4', effects: ['flag t_gs4', 'world folk +1'], result: ['（待写）'], goto: 'gd_s_04' },
      { text: '问那六万人：你们想不想戴着', if: '!flag.t_gs4', effects: ['flag t_gs4'], result: ['（待写）'], goto: 'gd_s_04' },
      { text: '两根手指一捏，替他把脖子上那把也捏开', if: 'flag.t_gs4', result: ['（待写）'], goto: 'gd_s_05' },
      { text: '叫前排那个刚倒下的兵来替他开', if: 'flag.t_gs4', result: ['（待写）'], goto: 'gd_s_05' },
      { text: '不开，叫他自己去汊津排队', if: 'flag.t_gs4', result: ['（待写）'], goto: 'gd_s_05' }
    ]
  },

  gd_s_05: {
    id: 'gd_s_05',
    title: '有一把没人领',
    art: 'ev_forge',
    loc: '圣岛平原',
    date: '1751年6月19日',
    first: [
      'flag gd_won',
      'flag gd_s_won',
      'flag cen_alive',
      'world wards =9',
      'world tide =0',
      'world truce =10',
      'world folk +4',
      'quest q_temples done',
      { if: 'origin == \'keeper\'', then: ['quest q_keeper done'] },
      { if: 'origin == \'hunter\'', then: ['quest q_hunter done'] },
      { if: 'origin == \'wuhyun\'', then: ['quest q_wuhyun done'] }
    ],
    text: ['（待写）'],
    choices: [
      { text: '把锁扣在自己脖子上，钥匙塞给他：来，锁我', if: '!flag.t_gs5a', effects: ['flag t_gs5a'], result: ['（待写）'], goto: 'gd_s_05' },
      { text: '问那个俘虏：他弟弟死的时候，你在不在旁边', if: '!flag.t_gs5a', effects: ['flag t_gs5a'], result: ['（待写）'], goto: 'gd_s_05' },
      { text: '请大元帅过来说一句话', if: '!flag.t_gs5a', effects: ['flag t_gs5a'], result: ['（待写）'], goto: 'gd_s_05' },
      { text: '给岑九一把刮刀，叫他把石头上的名字刮干净', if: 'flag.t_gs5a && !flag.t_gs5b', effects: ['flag t_gs5b'], result: ['（待写）'], goto: 'gd_s_05' },
      { text: '给岑九一只碗，叫他先吃饭', if: 'flag.t_gs5a && !flag.t_gs5b', effects: ['flag t_gs5b'], result: ['（待写）'], goto: 'gd_s_05' },
      { text: '自己掰断最后那把钥匙', if: 'flag.t_gs5b', effects: ['flag azhao_goodbye'], result: ['（待写）'], goto: 'gd_s_end' },
      { text: '把钥匙递给岑九，让他掰', if: 'flag.t_gs5b', effects: ['flag azhao_goodbye'], result: ['（待写）'], goto: 'gd_s_end' },
      { text: '把钥匙放在凿子旁边，等一等', if: 'flag.t_gs5b', effects: ['flag azhao_goodbye'], result: ['（待写）'], goto: 'gd_s_end' }
    ]
  },

  gd_s_end: {
    id: 'gd_s_end',
    title: '交钥匙',
    chapter: '结局 · 交钥匙',
    art: 'ev_ogre_feast',
    loc: '圣岛',
    date: '1751年以后',
    first: ['flag fin_s', 'flag fin_gd_s', 'quest q_main done', 'quest q_steel done'],
    text: ['（待写）'],
    choices: [
      { text: '跟着队伍往前挪一步', result: ['（待写）'], goto: 'gd_s_end_b' },
      { text: '告诉前面腰疼的老汉：你先', result: ['（待写）'], goto: 'gd_s_end_b' },
      { text: '去后厨帮诺里科端碗', result: ['（待写）'], goto: 'gd_s_end_b' }
    ]
  },

  gd_s_end_b: {
    id: 'gd_s_end_b',
    title: '交钥匙',
    loc: '圣岛',
    date: '1751年以后',
    text: ['（待写）'],
    ending: 'hand_over_keys'
  }
};
