export const SCENES = {
  a3s_01: {
    id: 'a3s_01',
    title: '三百碗饭',
    chapter: '第三幕 · 铁律 · 问过我们没有',
    art: 'load_14',
    loc: '圣岛桥外',
    date: '1751年6月4日清晨',
    first: [
      'level 6',
      {
        if: 'flag.crossed',
        then: [
          'companion +shenyan',
          'unflag shenyan_left',
          'companion +belan',
          'companion -baiwei',
          'world wards =1',
          { if: '!flag.hansu_dead', then: ['companion +hansu'] },
          'quest q_steel start',
          'item +s1751_ledger'
        ]
      },
      { if: '!item.s1751_citizen_tag', then: ['item +s1751_citizen_tag'] },
      'quest q_main stage 5',
      'quest q_steel stage 3',
      'codex s1751_blood_lock'
    ],
    text: ['（待写）'],
    choices: [
      { text: '端起一碗饭递给宪兵：你吃了它，锁你拿走', if: '!flag.t_s31', effects: ['flag t_s31'], result: ['（待写）'], goto: 'a3s_01' },
      {
        text: '指着他的脖子问：你自己那把，谁来锯',
        if: '!flag.t_s31',
        check: { skill: 'persuasion', dc: 13 },
        ok: { text: ['（待写）'], effects: ['flag t_s31', 'rep dragon +1'], goto: 'a3s_01' },
        fail: { text: ['（待写）'], goto: 'a3s_01', effects: ['flag t_s31'] }
      },
      {
        text: '拿骡子挽具套住他的脖子，叫他自己拉一次',
        if: '!flag.t_s31',
        check: { skill: 'athletics', dc: 13 },
        ok: { text: ['（待写）'], goto: 'a3s_01', effects: ['flag t_s31'] },
        fail: { text: ['（待写）'], effects: ['flag t_s31', 'damage 1d6'], goto: 'a3s_01' }
      },
      {
        text: '先埋人，叫贝兰把九百个名字刻在桥墩上',
        if: 'flag.t_s31',
        effects: ['flag s_nine_hundred', 'hp -5', 'companion -shenyan'],
        result: ['（待写）'],
        goto: 'a3s_02'
      },
      { text: '马上动身去汊津，一天都不能耽误', if: 'flag.t_s31', effects: ['companion -shenyan'], result: ['（待写）'], goto: 'a3s_02' }
    ]
  },

  a3s_02: {
    id: 'a3s_02',
    title: '第一个签字的去坐',
    art: 'ev_diverse_court',
    loc: '圣岛大堂',
    date: '1751年6月6日',
    first: ['rep tianlou +1', 'world folk +1'],
    text: ['（待写）'],
    choices: [
      {
        text: '把他今早写的传票按在签名旁边，传着看',
        if: '!flag.t_s32',
        check: { skill: 'investigation', dc: 14, adv: 'flag.asked_signer || flag.s_trial_lesson' },
        ok: { text: ['（待写）'], effects: ['flag t_s32', 'flag s_first_signer'], goto: 'a3s_02' },
        fail: { text: ['（待写）'], effects: ['flag t_s32', 'flag s_first_signer'], goto: 'a3s_02' }
      },
      {
        text: '拿出他亲笔写的那张卖身契，对笔迹',
        tag: '出身',
        if: '!flag.t_s32 && origin == \'keeper\'',
        effects: ['flag t_s32', 'flag s_first_signer'],
        result: ['（待写）'],
        goto: 'a3s_02'
      },
      {
        text: '拿出他亲笔写的那张报丧帖，对笔迹',
        tag: '出身',
        if: '!flag.t_s32 && origin == \'hunter\'',
        effects: ['flag t_s32', 'flag s_first_signer'],
        result: ['（待写）'],
        goto: 'a3s_02'
      },
      {
        text: '拿出换俘桥上他写的收条，对笔迹',
        tag: '出身',
        if: '!flag.t_s32 && origin == \'wuhyun\'',
        effects: ['flag t_s32', 'flag s_first_signer'],
        result: ['（待写）'],
        goto: 'a3s_02'
      },
      {
        text: '叫沈砚作证：这是他抄了八年的字',
        if: '!flag.t_s32',
        effects: ['flag t_s32', 'flag s_first_signer', 'approval shenyan +1'],
        result: ['（待写）'],
        goto: 'a3s_02'
      },
      {
        text: '问他：你自己写的字，算不算数',
        if: '!flag.t_s32 && flag.s_trial_lesson',
        effects: ['flag t_s32', 'flag s_first_signer'],
        result: ['（待写）'],
        goto: 'a3s_02'
      },
      {
        text: '把沈砚拽起来：先跟我去砸锁，账往后算',
        if: 'flag.t_s32 && !flag.crossed',
        effects: ['companion +shenyan', 'quest q_shenyan stage 2', 'unflag shenyan_cursed', 'flag shenyan_forgiven', 'approval shenyan +2'],
        result: ['（待写）'],
        goto: 'a3s_03'
      },
      {
        text: '告诉沈砚：我不原谅。你把她的名字抄一万遍',
        if: 'flag.t_s32 && !flag.crossed',
        effects: ['companion +shenyan', 'quest q_shenyan stage 2', 'unflag shenyan_forgiven', 'flag shenyan_cursed'],
        result: ['（待写）'],
        goto: 'a3s_03'
      },
      {
        text: '收好灯律原件，叫上沈砚，看着他被押出门',
        if: 'flag.t_s32 && flag.crossed',
        effects: ['companion +shenyan', 'quest q_shenyan stage 2'],
        result: ['（待写）'],
        goto: 'a3s_03'
      }
    ]
  },

  a3s_03: {
    id: 'a3s_03',
    title: '将军请你当元帅',
    art: 'ev_the_heroine',
    loc: '江边大校场',
    date: '1751年6月8日',
    first: ['codex s1751_harimar'],
    text: ['（待写）'],
    choices: [
      {
        text: '接过大印下令：全军后退二十步，炮口对准索曾',
        if: '!flag.t_s33',
        result: ['（待写）'],
        combat: {
          title: '五千亲军面前',
          intro: ['（待写）'],
          enemies: [{ id: 's1751_guard_general', name: '索曾·狮裔', hpMult: 0.5 }],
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
          beats: [{ when: 'foe 50%', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'a3s_03', effects: ['flag t_s33'] },
          lose: { effects: ['flag t_s33', 'hp -10'], text: ['（待写）'], goto: 'a3s_03' }
        }
      },
      {
        text: '当场喊：诃利秣！',
        if: '!flag.t_s33',
        result: ['（待写）'],
        combat: {
          title: '五千亲军面前',
          intro: ['（待写）'],
          enemies: [{ id: 's1751_guard_general', name: '索曾·狮裔', hpMult: 0.7 }],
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
          beats: [{ when: 'foe 50%', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'a3s_03', effects: ['flag t_s33'] },
          lose: { effects: ['flag t_s33', 'hp -10'], text: ['（待写）'], goto: 'a3s_03' }
        }
      },
      {
        text: '冲上去割开他的胸甲，给五千人看',
        if: '!flag.t_s33',
        check: { skill: 'sleight', dc: 15 },
        ok: {
          text: ['（待写）'],
          effects: ['flag s_guard_doubt'],
          combat: {
            title: '五千亲军面前',
            intro: ['（待写）'],
            enemies: [{ id: 's1751_guard_general', name: '索曾·狮裔', hpMult: 0.7 }],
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
            beats: [{ when: 'foe 50%', text: ['（待写）'] }],
            fleeable: false,
            win: { text: ['（待写）'], goto: 'a3s_03', effects: ['flag t_s33'] },
            lose: { effects: ['flag t_s33', 'hp -10'], text: ['（待写）'], goto: 'a3s_03' }
          }
        },
        fail: {
          text: ['（待写）'],
          effects: ['damage 2d6'],
          combat: {
            title: '五千亲军面前',
            intro: ['（待写）'],
            enemies: [{ id: 's1751_guard_general', name: '索曾·狮裔' }],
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
            beats: [{ when: 'foe 50%', text: ['（待写）'] }],
            fleeable: false,
            win: { text: ['（待写）'], goto: 'a3s_03', effects: ['flag t_s33'] },
            lose: { effects: ['flag t_s33', 'hp -10'], text: ['（待写）'], goto: 'a3s_03' }
          }
        }
      },
      {
        text: '不接，问诺里科：你跪的是谁',
        if: '!flag.t_s33',
        result: ['（待写）'],
        combat: {
          title: '五千亲军面前',
          intro: ['（待写）'],
          enemies: [{ id: 's1751_guard_general', name: '索曾·狮裔' }],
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
          beats: [{ when: 'foe 50%', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'a3s_03', effects: ['flag t_s33'] },
          lose: { effects: ['flag t_s33', 'hp -10'], text: ['（待写）'], goto: 'a3s_03' }
        }
      },
      { text: '掀开他的头盔，举起来给五千人看', if: 'flag.t_s33 && !flag.s_guard_doubt', effects: ['flag s_guard_doubt', 'hp -4'], result: ['（待写）'], goto: 'a3s_04' },
      { text: '骑上亲军老兵牵来的三百匹马，去汊津', if: 'flag.t_s33 && flag.s_guard_doubt', result: ['（待写）'], goto: 'a3s_04' },
      { text: '不耽误了，上马去汊津', if: 'flag.t_s33 && !flag.s_guard_doubt', result: ['（待写）'], goto: 'a3s_04' }
    ]
  },

  a3s_04: {
    id: 'a3s_04',
    title: '以公民的身份',
    art: 'ev_forge',
    loc: '汊津的铁匠营',
    date: '1751年6月10日',
    first: ['level 7', 'flag s_locks'],
    text: ['（待写）'],
    shop: {
      name: '铁匠营',
      blurb: '四百个有角食人魔铁匠刚放下打锁的活，愿意给你打点别的。',
      stock: [
        'greater_healing_potion',
        'healing_potion',
        'antidote',
        'heroism_draught',
        'longsword',
        'warhammer',
        'greatsword',
        'greataxe',
        'halberd',
        'rapier',
        'longbow',
        'arquebus',
        'half_plate',
        'splint',
        'plate',
        'shield',
        'wand',
        'holy_symbol',
        'hold_chain',
        'hold_battleaxe'
      ]
    },
    choices: [
      {
        text: '自己先把脖子枕到铁砧上',
        effects: [{ if: '!flag.rt_paid', then: ['hp -6'] }],
        result: ['（待写）'],
        combat: {
          title: '铁匠营',
          intro: ['（待写）'],
          enemies: [{ id: 'hobgoblin_banneret', name: '旗官' }, { id: 'hobgoblin_legionary', n: 3, name: '看守' }],
          allies: [{ id: 's1751_oni_thrall', name: '希纳加手下的铁匠' }],
          beats: [{ when: 'round 2', dmgFoes: '1d10', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'a3s_05' },
          lose: { effects: ['hp -8'], text: ['（待写）'], goto: 'a3s_05' }
        }
      },
      {
        text: '让罗大勺先来，他闭着眼报菜名',
        result: ['（待写）'],
        combat: {
          title: '铁匠营',
          intro: ['（待写）'],
          enemies: [{ id: 'hobgoblin_banneret', name: '旗官' }, { id: 'hobgoblin_legionary', n: 3, name: '看守' }],
          allies: [{ id: 's1751_oni_thrall', name: '希纳加手下的铁匠' }],
          beats: [{ when: 'round 2', dmgFoes: '1d10', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'a3s_05' },
          lose: { effects: ['hp -8'], text: ['（待写）'], goto: 'a3s_05' }
        }
      },
      {
        text: '叫铁匠先砸旗官脖子上那把',
        result: ['（待写）'],
        combat: {
          title: '铁匠营',
          intro: ['（待写）'],
          enemies: [{ id: 'hobgoblin_legionary', n: 2, name: '看守' }],
          allies: [{ id: 's1751_oni_thrall', name: '希纳加手下的铁匠' }],
          beats: [{ when: 'round 2', dmgFoes: '1d10', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'a3s_05' },
          lose: { effects: ['hp -8'], text: ['（待写）'], goto: 'a3s_05' }
        }
      },
      {
        text: '教他们把销子朝外，一锤只断一根',
        effects: ['approval belan +1'],
        result: ['（待写）'],
        combat: {
          title: '铁匠营',
          intro: ['（待写）'],
          enemies: [{ id: 'hobgoblin_banneret', name: '旗官' }, { id: 'hobgoblin_legionary', n: 2, name: '看守' }],
          allies: [{ id: 's1751_oni_thrall', name: '希纳加手下的铁匠' }],
          beats: [{ when: 'round 2', dmgFoes: '1d10', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'a3s_05' },
          lose: { effects: ['hp -8'], text: ['（待写）'], goto: 'a3s_05' }
        }
      }
    ]
  },

  a3s_05: {
    id: 'a3s_05',
    title: '第一道令',
    art: 'ev_oni_fortress',
    loc: '汊津北山的狮鬼堡',
    date: '1751年6月12日夜',
    first: ['item +s1751_first_order', 'codex s1751_oni_oath', 'rest short'],
    text: ['（待写）'],
    choices: [
      {
        text: '听他报拳，他喊哪边，你就躲哪边',
        if: '!flag.t_s35',
        check: { skill: 'acrobatics', dc: 14 },
        ok: { text: ['（待写）'], goto: 'a3s_05', effects: ['flag t_s35'] },
        fail: { text: ['（待写）'], effects: ['flag t_s35', 'damage 2d8'], goto: 'a3s_05' }
      },
      { text: '当着他的面折断公民牌：我不是公民了', if: '!flag.t_s35', effects: ['flag t_s35', 'item -s1751_citizen_tag'], result: ['（待写）'], goto: 'a3s_05' },
      {
        text: '从两个守卫中间硬闯过去',
        if: '!flag.t_s35',
        result: ['（待写）'],
        combat: {
          title: '台阶口',
          intro: ['（待写）'],
          enemies: [{ id: 's1751_oni_thrall', n: 2, name: '不想打你的守卫' }],
          beats: [{ when: 'foe 50%', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'a3s_05', effects: ['flag t_s35'] },
          lose: { effects: ['flag t_s35', 'hp -8', 'item -s1751_citizen_tag'], text: ['（待写）'], goto: 'a3s_05' }
        }
      },
      {
        text: '把原件扔还给他，只抓旁边那张抄本就走（只放得走大营里那一千二百个人）',
        if: '!flag.t_s35',
        effects: ['quest q_conspiracy done', 'item -s1751_first_order'],
        result: ['（待写）'],
        goto: 'a3s_06'
      },
      {
        text: '下最后一道令：从今往后，谁的令都别听',
        if: 'flag.t_s35 && item.s1751_citizen_tag',
        effects: ['flag s_order', 'flag kasira_free', 'quest q_conspiracy done', 'rep spirits +1', 'item -s1751_first_order'],
        result: ['（待写）'],
        goto: 'a3s_06'
      },
      {
        text: '问他们：我说话不算数了。你们现在想干什么',
        if: 'flag.t_s35 && !item.s1751_citizen_tag',
        effects: ['flag s_order', 'flag kasira_free', 'quest q_conspiracy done', 'rep spirits +1', 'item -s1751_first_order'],
        result: ['（待写）'],
        goto: 'a3s_06'
      }
    ]
  },

  a3s_06: {
    id: 'a3s_06',
    title: '转过身去',
    art: 'ev_invasion_allies',
    loc: '龙令七个大营',
    date: '1751年6月13日到15日',
    first: ['quest q_shenyan done'],
    text: ['（待写）'],
    choices: [
      {
        text: '第一营：照着枪口念，是那五个朝你开过枪的兵',
        tag: '出身',
        if: 'origin == \'wuhyun\'',
        once: true,
        effects: ['var s_battalions +1', { if: 'var.s_battalions >= 5', then: ['flag s_names'] }],
        result: ['（待写）'],
        goto: 'a3s_06'
      },
      {
        text: '第一营：照着枪口，念刘二柱',
        if: 'origin != \'wuhyun\'',
        once: true,
        check: { skill: 'persuasion', dc: 13, alt: ['history'] },
        ok: { text: ['（待写）'], effects: ['var s_battalions +1', { if: 'var.s_battalions >= 5', then: ['flag s_names'] }], goto: 'a3s_06' },
        fail: { text: ['（待写）'], effects: ['hp -4'], goto: 'a3s_06' }
      },
      {
        text: '第二营：放出来的二十六个人，已经替你念完了',
        if: 'flag.s_27_freed',
        once: true,
        effects: ['var s_battalions +1', { if: 'var.s_battalions >= 5', then: ['flag s_names'] }],
        result: ['（待写）'],
        goto: 'a3s_06'
      },
      {
        text: '第二营：念给丁阿谷喂过的那些伤兵听',
        if: '!flag.s_27_freed && !flag.crossed',
        once: true,
        check: { skill: 'persuasion', dc: 14 },
        ok: { text: ['（待写）'], effects: ['var s_battalions +1', { if: 'var.s_battalions >= 5', then: ['flag s_names'] }], goto: 'a3s_06' },
        fail: { text: ['（待写）'], goto: 'a3s_06' }
      },
      {
        text: '第二营：念给伤兵棚里的人听',
        if: '!flag.s_27_freed && flag.crossed',
        once: true,
        check: { skill: 'persuasion', dc: 13 },
        ok: { text: ['（待写）'], effects: ['var s_battalions +1', { if: 'var.s_battalions >= 5', then: ['flag s_names'] }], goto: 'a3s_06' },
        fail: { text: ['（待写）'], goto: 'a3s_06' }
      },
      {
        text: '第三营：叫他们低头看看脚上的冬鞋',
        if: '!flag.crossed',
        once: true,
        effects: ['var s_battalions +1', { if: 'var.s_battalions >= 5', then: ['flag s_names'] }],
        result: ['（待写）'],
        goto: 'a3s_06'
      },
      {
        text: '第三营：念给穿着焦鞋的兵听',
        if: 'flag.crossed',
        once: true,
        check: { skill: 'persuasion', dc: 13 },
        ok: { text: ['（待写）'], effects: ['var s_battalions +1', { if: 'var.s_battalions >= 5', then: ['flag s_names'] }], goto: 'a3s_06' },
        fail: { text: ['（待写）'], goto: 'a3s_06' }
      },
      {
        text: '第四营：叫波休自己爬上炮筒去骂',
        if: 'flag.s_boxiu_lives',
        once: true,
        effects: ['var s_battalions +1', { if: 'var.s_battalions >= 5', then: ['flag s_names'] }],
        result: ['（待写）'],
        goto: 'a3s_06'
      },
      {
        text: '第四营：念给波休的旧部听',
        if: '!flag.s_boxiu_lives',
        once: true,
        effects: ['hp -6'],
        check: { skill: 'persuasion', dc: 14 },
        ok: { text: ['（待写）'], effects: ['var s_battalions +1', { if: 'var.s_battalions >= 5', then: ['flag s_names'] }], goto: 'a3s_06' },
        fail: { text: ['（待写）'], goto: 'a3s_06' }
      },
      {
        text: '第五营：告诉他们，第一个签字的人十九号去坐',
        once: true,
        effects: ['var s_battalions +1', { if: 'var.s_battalions >= 5', then: ['flag s_names'] }],
        result: ['（待写）'],
        goto: 'a3s_06'
      },
      {
        text: '第六营：盯着收了钱的营官念',
        once: true,
        check: { skill: 'intimidation', dc: 14 },
        ok: { text: ['（待写）'], effects: ['var s_battalions +1', { if: 'var.s_battalions >= 5', then: ['flag s_names'] }], goto: 'a3s_06' },
        fail: { text: ['（待写）'], goto: 'a3s_06' }
      },
      {
        text: '第七营：把账本最后一页递给老营官',
        once: true,
        effects: ['var s_battalions +1', { if: 'var.s_battalions >= 5', then: ['flag s_names'] }],
        result: ['（待写）'],
        goto: 'a3s_06'
      },
      {
        text: '不靠嘴，每个营多念十个名字，多花一天',
        if: '!flag.s_names',
        effects: ['var s_battalions =7', 'flag s_names', 'flag s_slow_names'],
        result: ['（待写）'],
        goto: 'a3s_07'
      },
      { text: '天黑了，收起账本', result: ['（待写）'], goto: 'a3s_07' }
    ]
  },

  a3s_07: {
    id: 'a3s_07',
    title: '元帅来吃饭',
    art: 'ev_oni_humans',
    loc: '骡子营的火堆',
    date: '1751年6月15日夜',
    first: ['rest short'],
    text: ['（待写）'],
    choices: [
      { text: '叫罗大勺给她盛饭', if: '!flag.t_s37', effects: ['flag t_s37'], result: ['（待写）'], goto: 'a3s_07' },
      { text: '把碗端走：先告诉我，关门那天你哭了没有', if: '!flag.t_s37', effects: ['flag t_s37'], result: ['（待写）'], goto: 'a3s_07' },
      {
        text: '跟她在火堆边打一场，输的听赢的说一句话',
        if: '!flag.t_s37',
        effects: ['companion -shenyan', 'companion -belan', 'companion -hansu'],
        result: ['（待写）'],
        combat: {
          title: '火堆边，一个对一个',
          intro: ['（待写）'],
          enemies: [{ id: 's1751_noriko', name: '诺里科·龙裔', hpMult: 0.35 }],
          noAwe: true,
          beats: [{ when: 'round 1', applyFoes: { cond: 'weakened', turns: 4 }, text: ['（待写）'] }, { when: 'foe 70%', text: ['（待写）'] }, { when: 'foe 45%', end: 'win', text: ['（待写）'] }],
          fleeable: false,
          win: {
            effects: ['flag t_s37', 'flag s_duel_won', 'companion +shenyan', 'companion +belan', { if: '!flag.hansu_dead', then: ['companion +hansu'] }],
            text: ['（待写）'],
            goto: 'a3s_07'
          },
          lose: {
            effects: ['flag t_s37', 'hp -2', 'companion +shenyan', 'companion +belan', { if: '!flag.hansu_dead', then: ['companion +hansu'] }],
            text: ['（待写）'],
            goto: 'a3s_07'
          }
        }
      },
      { text: '当夜就去朱阁，把松莉背出来', if: 'flag.t_s37 && !flag.crossed', effects: ['hp -8', 'flag s_songli'], result: ['（待写）'], goto: 'a3s_08' },
      { text: '松莉就躺在大营里，不吃不喝，陪她坐一夜', if: 'flag.t_s37 && flag.crossed', effects: ['hp -8', 'flag s_songli'], result: ['（待写）'], goto: 'a3s_08' },
      { text: '不去，十八号要拼命，让大家睡一觉', if: 'flag.t_s37', effects: ['rest long'], result: ['（待写）'], goto: 'a3s_08' }
    ]
  },

  a3s_08: {
    id: 'a3s_08',
    title: '喊活人的名字',
    art: 'ev_great_spirit_yanhe_plain',
    loc: '两军之间的河滩',
    date: '1751年6月17日夜',
    first: ['world folk +2', 'codex s1751_true_name'],
    text: ['（待写）'],
    choices: [
      { text: '抢在诃利秣前面替李有田答应一声：在', if: '!flag.t_s38', effects: ['flag t_s38', 'flag s_answered_dead'], result: ['（待写）'], goto: 'a3s_08' },
      { text: '冲过去捂住那个女人的嘴', if: '!flag.t_s38', effects: ['flag t_s38', 'hp -3'], result: ['（待写）'], goto: 'a3s_08' },
      { text: '朝对岸喊你自己要找的人', if: '!flag.t_s38', effects: ['flag t_s38'], result: ['（待写）'], goto: 'a3s_08' },
      {
        text: '让每一个名字都送到那个人耳边',
        tag: '神',
        if: '!flag.t_s38 && is.god',
        effects: ['flag t_s38', 'flag s_answered_dead'],
        result: ['（待写）'],
        goto: 'a3s_08'
      },
      { text: '没有人喊诺里科。你喊她一声', if: 'flag.t_s38', effects: ['flag s_called_noriko'], result: ['（待写）'], goto: 'a3s_09' },
      { text: '没有人喊诺里科。你也不喊', if: 'flag.t_s38', result: ['（待写）'], goto: 'a3s_09' }
    ]
  },

  a3s_09: {
    id: 'a3s_09',
    title: '天黑以前',
    art: 'load_12',
    loc: '圣岛平原',
    date: '1751年6月18日午后',
    first: ['level 8', { if: 'flag.s_songli && !flag.crossed', then: ['rest short'], else: ['rest long'] }, 'quest q_main stage 6', 'quest q_steel stage 4'],
    text: ['（待写）'],
    choices: [
      {
        text: '找贝兰修那两门旧炮',
        if: 'var.s_eve < 2',
        once: true,
        effects: ['var s_eve +1', 'flag s_cannon_fixed', 'flag belan_dora', 'quest q_belan stage 2', 'approval belan +1'],
        result: ['（待写）'],
        goto: 'a3s_09'
      },
      {
        text: '去河边，白苇来了',
        if: 'var.s_eve < 2',
        once: true,
        effects: ['var s_eve +1', 'companion +baiwei', 'quest q_baiwei done', 'approval baiwei +1'],
        result: ['（待写）'],
        goto: 'a3s_09'
      },
      {
        text: '叫韩肃教你左手拿刀',
        if: 'var.s_eve < 2 && !flag.hansu_dead',
        once: true,
        effects: ['var s_eve +1', 'approval hansu +1'],
        result: ['（待写）'],
        goto: 'a3s_09'
      },
      { text: '去韩肃坟上坐一会儿', if: 'var.s_eve < 2 && flag.hansu_dead', once: true, effects: ['var s_eve +1'], result: ['（待写）'], goto: 'a3s_09' },
      { text: '去看岑九', if: 'var.s_eve < 2', once: true, effects: ['var s_eve +1'], result: ['（待写）'], goto: 'a3s_09' },
      { text: '替罗大勺写遗书', if: 'var.s_eve < 2', once: true, effects: ['var s_eve +1', 'world folk +1'], result: ['（待写）'], goto: 'a3s_09' },
      { text: '走过去，请五万人吃饭', result: ['（待写）'], goto: 'f_s_01' },
      {
        text: '不打这一仗。把皇帝和元帅都请上来，当众审',
        tag: '改写',
        req: 'is.god || (flag.s_names && flag.s_order && flag.s_songli)',
        reqText: '需要：至少五个大营转过身去，鬼居的第一道令已经烧掉，松莉活着从灯座里出来',
        result: ['（待写）'],
        goto: 'rw_s_01'
      },
      {
        text: '走到诺里科桌边坐下，等她下令',
        tag: '神',
        if: 'is.god',
        effects: ['unflag gd_from_a1', 'unflag gd_from_a2', 'flag gd_from_a3'],
        result: ['（待写）'],
        goto: 'gd_s_01'
      }
    ]
  },

  f_s_01: {
    id: 'f_s_01',
    title: '三百人走过去',
    chapter: '终章 · 铁律 · 开饭',
    art: 'ev_undead_army',
    loc: '圣岛平原',
    date: '1751年6月18日傍晚',
    first: ['level 10'],
    text: ['（待写）'],
    choices: [
      { text: '喊三百个人抓住车后的绳子，一起往回拉', if: '!flag.t_sf1a', effects: ['flag t_sf1a', 'hp -4'], result: ['（待写）'], goto: 'f_s_01' },
      {
        text: '跳上车，把骡子往河沟里赶',
        if: '!flag.t_sf1a',
        check: { skill: 'athletics', dc: 14 },
        ok: { text: ['（待写）'], goto: 'f_s_01', effects: ['flag t_sf1a'] },
        fail: { text: ['（待写）'], effects: ['flag t_sf1a', 'damage 2d6'], goto: 'f_s_01' }
      },
      { text: '爬上车割绳子，把人推下去，自己最后跳', if: '!flag.t_sf1a', effects: ['flag t_sf1a', 'hp -10'], result: ['（待写）'], goto: 'f_s_01' },
      {
        text: '车官带着马队冲过来了，迎上去',
        if: 'flag.t_sf1a && !flag.t_sf1b && !flag.s_boxiu_lives && !flag.s_slow_names',
        result: ['（待写）'],
        combat: {
          title: '车官的马队',
          intro: ['（待写）'],
          enemies: [{ id: 'hobgoblin_banneret', name: '车官' }, { id: 'hobgoblin_banneret', name: '旗官' }, { id: 'hobgoblin_legionary', n: 3, name: '马队' }],
          specials: [
            {
              id: 'bucket',
              name: '拿饭桶当盾',
              desc: '饭洒了，马会低头吃',
              check: { skill: 'athletics', dc: 14 },
              success: { text: '（待写）', applyAll: { cond: 'stunned', turns: 1 } },
              fail: { text: '（待写）' }
            }
          ],
          beats: [{ when: 'foe 50%', dmgFoes: '2d6', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'f_s_01', effects: ['flag t_sf1b'] },
          lose: { effects: ['flag t_sf1b', 'hp -15'], text: ['（待写）'], goto: 'f_s_01' }
        }
      },
      {
        text: '车官带着马队冲过来了，迎上去',
        if: 'flag.t_sf1a && !flag.t_sf1b && !flag.s_boxiu_lives && flag.s_slow_names',
        result: ['（待写）'],
        combat: {
          title: '车官的马队',
          intro: ['（待写）'],
          enemies: [{ id: 'hobgoblin_banneret', name: '车官' }, { id: 'hobgoblin_banneret', n: 2, name: '旗官' }, { id: 'hobgoblin_legionary', n: 3, name: '马队' }],
          specials: [
            {
              id: 'bucket',
              name: '拿饭桶当盾',
              desc: '饭洒了，马会低头吃',
              check: { skill: 'athletics', dc: 14 },
              success: { text: '（待写）', applyAll: { cond: 'stunned', turns: 1 } },
              fail: { text: '（待写）' }
            }
          ],
          beats: [{ when: 'foe 50%', dmgFoes: '2d6', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'f_s_01', effects: ['flag t_sf1b'] },
          lose: { effects: ['flag t_sf1b', 'hp -15'], text: ['（待写）'], goto: 'f_s_01' }
        }
      },
      {
        text: '车官带着马队冲过来了，迎上去',
        if: 'flag.t_sf1a && !flag.t_sf1b && flag.s_boxiu_lives && !flag.s_slow_names',
        result: ['（待写）'],
        combat: {
          title: '车官的马队',
          intro: ['（待写）'],
          enemies: [{ id: 'hobgoblin_banneret', name: '车官' }, { id: 'hobgoblin_legionary', n: 2, name: '马队' }],
          specials: [
            {
              id: 'bucket',
              name: '拿饭桶当盾',
              desc: '饭洒了，马会低头吃',
              check: { skill: 'athletics', dc: 14 },
              success: { text: '（待写）', applyAll: { cond: 'stunned', turns: 1 } },
              fail: { text: '（待写）' }
            }
          ],
          beats: [{ when: 'foe 50%', dmgFoes: '2d6', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'f_s_01', effects: ['flag t_sf1b'] },
          lose: { effects: ['flag t_sf1b', 'hp -15'], text: ['（待写）'], goto: 'f_s_01' }
        }
      },
      {
        text: '车官带着马队冲过来了，迎上去',
        if: 'flag.t_sf1a && !flag.t_sf1b && flag.s_boxiu_lives && flag.s_slow_names',
        result: ['（待写）'],
        combat: {
          title: '车官的马队',
          intro: ['（待写）'],
          enemies: [{ id: 'hobgoblin_banneret', name: '车官' }, { id: 'hobgoblin_banneret', name: '旗官' }, { id: 'hobgoblin_legionary', n: 2, name: '马队' }],
          specials: [
            {
              id: 'bucket',
              name: '拿饭桶当盾',
              desc: '饭洒了，马会低头吃',
              check: { skill: 'athletics', dc: 14 },
              success: { text: '（待写）', applyAll: { cond: 'stunned', turns: 1 } },
              fail: { text: '（待写）' }
            }
          ],
          beats: [{ when: 'foe 50%', dmgFoes: '2d6', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'f_s_01', effects: ['flag t_sf1b'] },
          lose: { effects: ['flag t_sf1b', 'hp -15'], text: ['（待写）'], goto: 'f_s_01' }
        }
      },
      { text: '走在最前面，每走一百步念一个名字', if: 'flag.t_sf1b', result: ['（待写）'], goto: 'f_s_02' },
      { text: '把九百只空碗敲响，一步一声', if: 'flag.t_sf1b', result: ['（待写）'], goto: 'f_s_02' },
      { text: '起头唱骡子营拉炮的号子', tag: '专长', if: 'flag.t_sf1b && class == \'bard\'', effects: ['world folk +1'], result: ['（待写）'], goto: 'f_s_02' },
      {
        text: '起头唱骡子营拉炮的号子',
        if: 'flag.t_sf1b && class != \'bard\'',
        check: { skill: 'performance', dc: 14 },
        ok: { text: ['（待写）'], effects: ['world folk +1'], goto: 'f_s_02' },
        fail: { text: ['（待写）'], goto: 'f_s_02' }
      }
    ]
  },

  f_s_02: {
    id: 'f_s_02',
    title: '私账',
    art: 'ev_the_covenant',
    loc: '两军阵前',
    date: '1751年6月18日天黑',
    first: [
      { if: 'flag.crossed && !flag.hansu_dead && !flag.hansu_forgiven && !flag.hansu_owed', then: ['flag hansu_owed'] },
      'quest q_hansu done',
      { if: 'origin == \'keeper\'', then: ['quest q_keeper done'] },
      { if: 'origin == \'hunter\'', then: ['quest q_hunter done'] },
      { if: 'origin == \'wuhyun\'', then: ['quest q_wuhyun done'] }
    ],
    text: ['（待写）'],
    choices: [
      {
        text: '念完自己的卖身契，撕了，问还有谁是被卖来的',
        tag: '出身',
        if: '!flag.t_sf2 && origin == \'keeper\'',
        effects: ['flag t_sf2', 'world folk +1'],
        result: ['（待写）'],
        goto: 'f_s_02'
      },
      { text: '念完卖身契，叫陆承礼把它吃下去', tag: '出身', if: '!flag.t_sf2 && origin == \'keeper\'', effects: ['flag t_sf2'], result: ['（待写）'], goto: 'f_s_02' },
      { text: '把报丧帖拍在陆承礼脸上，叫他大声念', tag: '出身', if: '!flag.t_sf2 && origin == \'hunter\'', effects: ['flag t_sf2'], result: ['（待写）'], goto: 'f_s_02' },
      {
        text: '举起1744年那一页，把挽具扔到诺里科面前',
        tag: '出身',
        if: '!flag.t_sf2 && origin == \'wuhyun\'',
        effects: ['flag t_sf2'],
        result: ['（待写）'],
        goto: 'f_s_02'
      },
      { text: '告诉陆承礼：不用你坐，你活着，一家一家去赔', if: 'flag.t_sf2', effects: ['unflag lu_dead', 'flag lu_lives'], result: ['（待写）'], goto: 'f_s_03' },
      { text: '让陆承礼去坐第九座', if: 'flag.t_sf2', effects: ['unflag lu_lives', 'flag lu_dead'], result: ['（待写）'], goto: 'f_s_03' }
    ]
  },

  f_s_03: {
    id: 'f_s_03',
    title: '开饭',
    art: 'ev_ogre_feast',
    loc: '两军中间',
    date: '1751年6月18日夜',
    first: ['world truce +3', 'rest short'],
    text: ['（待写）'],
    choices: [
      {
        text: '冲着五万人喊两个字：开饭',
        if: '!flag.t_sf3 && flag.s_called_noriko',
        result: ['（待写）'],
        combat: {
          title: '诺里科歪过头来',
          intro: ['（待写）'],
          enemies: [{ id: 's1751_harimar_host', name: '诺里科的身子', hpMult: 0.6 }],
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
          beats: [{ when: 'round 3', dmgFoes: '3d8', type: 'radiant', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'f_s_03', effects: ['flag t_sf3'] },
          lose: { effects: ['flag t_sf3', 'hp -15'], text: ['（待写）'], goto: 'f_s_03' }
        }
      },
      {
        text: '冲着五万人喊两个字：开饭',
        if: '!flag.t_sf3 && !flag.s_called_noriko',
        result: ['（待写）'],
        combat: {
          title: '诺里科歪过头来',
          intro: ['（待写）'],
          enemies: [{ id: 's1751_harimar_host', name: '诺里科的身子' }],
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
          beats: [{ when: 'round 3', dmgFoes: '3d8', type: 'radiant', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'f_s_03', effects: ['flag t_sf3'] },
          lose: { effects: ['flag t_sf3', 'hp -15'], text: ['（待写）'], goto: 'f_s_03' }
        }
      },
      {
        text: '盛满一碗，先端给诺里科，再回头喊：开饭',
        if: '!flag.t_sf3 && flag.s_called_noriko',
        result: ['（待写）'],
        combat: {
          title: '诺里科歪过头来',
          intro: ['（待写）'],
          enemies: [{ id: 's1751_harimar_host', name: '诺里科的身子', hpMult: 0.6 }],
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
          beats: [{ when: 'round 3', dmgFoes: '3d8', type: 'radiant', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'f_s_03', effects: ['flag t_sf3'] },
          lose: { effects: ['flag t_sf3', 'hp -15'], text: ['（待写）'], goto: 'f_s_03' }
        }
      },
      {
        text: '盛满一碗，先端给诺里科，再回头喊：开饭',
        if: '!flag.t_sf3 && !flag.s_called_noriko',
        result: ['（待写）'],
        combat: {
          title: '诺里科歪过头来',
          intro: ['（待写）'],
          enemies: [{ id: 's1751_harimar_host', name: '诺里科的身子' }],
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
          beats: [{ when: 'round 3', dmgFoes: '3d8', type: 'radiant', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'f_s_03', effects: ['flag t_sf3'] },
          lose: { effects: ['flag t_sf3', 'hp -15'], text: ['（待写）'], goto: 'f_s_03' }
        }
      },
      {
        text: '叫刚救下来的九个人排第一个，再喊：开饭',
        if: '!flag.t_sf3 && flag.s_called_noriko',
        result: ['（待写）'],
        combat: {
          title: '诺里科歪过头来',
          intro: ['（待写）'],
          enemies: [{ id: 's1751_harimar_host', name: '诺里科的身子', hpMult: 0.6 }],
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
          beats: [{ when: 'round 3', dmgFoes: '3d8', type: 'radiant', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'f_s_03', effects: ['flag t_sf3'] },
          lose: { effects: ['flag t_sf3', 'hp -15'], text: ['（待写）'], goto: 'f_s_03' }
        }
      },
      {
        text: '叫刚救下来的九个人排第一个，再喊：开饭',
        if: '!flag.t_sf3 && !flag.s_called_noriko',
        result: ['（待写）'],
        combat: {
          title: '诺里科歪过头来',
          intro: ['（待写）'],
          enemies: [{ id: 's1751_harimar_host', name: '诺里科的身子' }],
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
          beats: [{ when: 'round 3', dmgFoes: '3d8', type: 'radiant', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'f_s_03', effects: ['flag t_sf3'] },
          lose: { effects: ['flag t_sf3', 'hp -15'], text: ['（待写）'], goto: 'f_s_03' }
        }
      },
      {
        text: '叫她接着当，往后每道令先念给全军听',
        if: 'flag.t_sf3',
        effects: ['unflag noriko_stripped', 'unflag noriko_wall', 'flag noriko_kept'],
        result: ['（待写）'],
        goto: 'f_s_04'
      },
      {
        text: '让五万人投票，票箱用喂猫的破碗',
        if: 'flag.t_sf3',
        effects: ['unflag noriko_kept', 'unflag noriko_wall', 'flag noriko_stripped'],
        result: ['（待写）'],
        goto: 'f_s_04'
      },
      {
        text: '叫她先去松莉床前跪一夜，再回来带兵',
        if: 'flag.t_sf3',
        effects: ['unflag noriko_kept', 'unflag noriko_stripped', 'flag noriko_wall'],
        result: ['（待写）'],
        goto: 'f_s_04'
      }
    ]
  },

  f_s_04: {
    id: 'f_s_04',
    title: '两门旧炮',
    art: 'ev_tiger_throne',
    loc: '天楼高庙，主座',
    date: '1751年6月19日天亮前',
    text: ['（待写）'],
    choices: [
      {
        text: '问他：你自己写的字，算不算数',
        if: '!flag.t_sf4 && flag.s_trial_lesson',
        result: ['（待写）'],
        combat: {
          title: '主座前',
          intro: ['（待写）'],
          enemies: [{ id: 's1751_harimar', name: '诃利秣', hpMult: 0.7 }],
          specials: [
            {
              id: 'left_gun',
              name: '点左边那门炮',
              desc: '站着的打不过坐着的，炮打得过',
              check: { skill: 'arcana', dc: 14, alt: ['sleight'], adv: 'origin == \'keeper\'' },
              success: { text: '（待写）', dmgAll: '6d8', type: 'fire' },
              fail: { text: '（待写）' }
            },
            {
              id: 'right_gun',
              name: '点右边那门炮',
              desc: '还有一门',
              check: { skill: 'arcana', dc: 14, alt: ['sleight'] },
              success: { text: '（待写）', dmgAll: '6d8', type: 'fire' },
              fail: { text: '（待写）' }
            }
          ],
          beats: [{ when: 'foe 50%', text: ['（待写）'] }],
          fleeable: false,
          win: {
            effects: [
              'flag t_sf4',
              { if: '!flag.s_cannon_fixed', then: ['damage 3d6'] },
              'world wards =0',
              'world tide =8',
              'quest q_belan done',
              'quest q_temples stage 6'
            ],
            text: ['（待写）'],
            goto: 'f_s_04'
          },
          lose: {
            effects: [
              'flag t_sf4',
              'hp -20',
              { if: '!flag.s_cannon_fixed', then: ['damage 3d6'] },
              'world wards =0',
              'world tide =8',
              'quest q_belan done',
              'quest q_temples stage 6'
            ],
            text: ['（待写）'],
            goto: 'f_s_04'
          }
        }
      },
      {
        text: '告诉他：站起来你会死，坐着你吃人，你选',
        if: '!flag.t_sf4',
        result: ['（待写）'],
        combat: {
          title: '主座前',
          intro: ['（待写）'],
          enemies: [{ id: 's1751_harimar', name: '诃利秣', hpMult: 0.7 }],
          specials: [
            {
              id: 'left_gun',
              name: '点左边那门炮',
              desc: '站着的打不过坐着的，炮打得过',
              check: { skill: 'arcana', dc: 14, alt: ['sleight'], adv: 'origin == \'keeper\'' },
              success: { text: '（待写）', dmgAll: '6d8', type: 'fire' },
              fail: { text: '（待写）' }
            },
            {
              id: 'right_gun',
              name: '点右边那门炮',
              desc: '还有一门',
              check: { skill: 'arcana', dc: 14, alt: ['sleight'] },
              success: { text: '（待写）', dmgAll: '6d8', type: 'fire' },
              fail: { text: '（待写）' }
            }
          ],
          beats: [{ when: 'foe 50%', text: ['（待写）'] }],
          fleeable: false,
          win: {
            effects: [
              'flag t_sf4',
              { if: '!flag.s_cannon_fixed', then: ['damage 3d6'] },
              'world wards =0',
              'world tide =8',
              'quest q_belan done',
              'quest q_temples stage 6'
            ],
            text: ['（待写）'],
            goto: 'f_s_04'
          },
          lose: {
            effects: [
              'flag t_sf4',
              'hp -20',
              { if: '!flag.s_cannon_fixed', then: ['damage 3d6'] },
              'world wards =0',
              'world tide =8',
              'quest q_belan done',
              'quest q_temples stage 6'
            ],
            text: ['（待写）'],
            goto: 'f_s_04'
          }
        }
      },
      {
        text: '不审了，叫贝兰装药',
        if: '!flag.t_sf4',
        result: ['（待写）'],
        combat: {
          title: '主座前',
          intro: ['（待写）'],
          enemies: [{ id: 's1751_harimar', name: '诃利秣', hpMult: 0.7 }],
          specials: [
            {
              id: 'left_gun',
              name: '点左边那门炮',
              desc: '站着的打不过坐着的，炮打得过',
              check: { skill: 'arcana', dc: 14, alt: ['sleight'], adv: 'origin == \'keeper\'' },
              success: { text: '（待写）', dmgAll: '6d8', type: 'fire' },
              fail: { text: '（待写）' }
            },
            {
              id: 'right_gun',
              name: '点右边那门炮',
              desc: '还有一门',
              check: { skill: 'arcana', dc: 14, alt: ['sleight'] },
              success: { text: '（待写）', dmgAll: '6d8', type: 'fire' },
              fail: { text: '（待写）' }
            }
          ],
          beats: [{ when: 'foe 50%', text: ['（待写）'] }],
          fleeable: false,
          win: {
            effects: [
              'flag t_sf4',
              { if: '!flag.s_cannon_fixed', then: ['damage 3d6'] },
              'world wards =0',
              'world tide =8',
              'quest q_belan done',
              'quest q_temples stage 6'
            ],
            text: ['（待写）'],
            goto: 'f_s_04'
          },
          lose: {
            effects: [
              'flag t_sf4',
              'hp -20',
              { if: '!flag.s_cannon_fixed', then: ['damage 3d6'] },
              'world wards =0',
              'world tide =8',
              'quest q_belan done',
              'quest q_temples stage 6'
            ],
            text: ['（待写）'],
            goto: 'f_s_04'
          }
        }
      },
      { text: '冲墙里喊：饭我留着呢', if: 'flag.t_sf4', effects: ['flag azhao_goodbye'], result: ['（待写）'], goto: 'end_s' },
      { text: '冲墙里喊：你爹还活着，他天天骂我', if: 'flag.t_sf4', effects: ['flag azhao_goodbye'], result: ['（待写）'], goto: 'end_s' },
      { text: '冲墙里喊：你的名字，我刻在凿子上了', if: 'flag.t_sf4', effects: ['flag azhao_goodbye'], result: ['（待写）'], goto: 'end_s' }
    ]
  },

  end_s: {
    id: 'end_s',
    title: '汊津',
    chapter: '结局 · 汊津',
    art: 'ev_high_temple_city',
    loc: '汊津城头',
    date: '1783年',
    first: ['flag fin_s', 'quest q_main done', 'quest q_steel done', 'quest q_temples done'],
    text: ['（待写）'],
    choices: [
      { text: '告诉使者：收，先去洗碗', result: ['（待写）'], goto: 'end_s_b' },
      { text: '把多出来的那只碗盛满，放在旁边', result: ['（待写）'], goto: 'end_s_b' },
      { text: '教城下的新兵喊那句话', result: ['（待写）'], goto: 'end_s_b' }
    ]
  },

  end_s_b: {
    id: 'end_s_b',
    title: '汊津',
    loc: '汊津城头',
    date: '1783年',
    text: ['（待写）'],
    ending: 'chatzin_1783'
  }
};
