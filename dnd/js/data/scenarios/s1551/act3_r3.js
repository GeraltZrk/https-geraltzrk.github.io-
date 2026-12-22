export const SCENES = {
  a3d_01: {
    id: 'a3d_01',
    title: '一万袋土',
    chapter: '第三幕 · 军 · 一万袋土',
    art: 'ev_undead_army',
    loc: '罗耶瓦沙帕尔内城，沟边',
    date: '1561年秋，天亮到正午',
    text: ['（待写）'],
    first: [
      { if: 'flag.crossed && flag.rt_l', then: ['quest q_light fail'] },
      { if: 'flag.crossed && flag.rt_h', then: ['quest q_home fail'] },
      'unflag kamala_jailed',
      { if: 'party.viraj', then: ['companion -viraj', 'flag viraj_foe'] },
      { if: '!party.kamala', then: ['companion +kamala'] },
      { if: '!party.sahrek && !flag.sahrek_dead', then: ['companion +sahrek', 'unflag sahrek_gone'] },
      { if: 'flag.sahrek_dead && !party.layena', then: ['companion +layena', 'unflag layena_gone'] },
      'world host +2',
      'item +s1551_soil_bag',
      'quest q_duty stage 3'
    ],
    choices: [
      { text: '举起指骨，对着三千把刀喊出那句话', if: '!flag.a3d_01_turned', effects: ['flag a3d_01_turned'], result: ['（待写）'], goto: 'a3d_01' },
      { text: '不回头接着倒土，跟着那孩子一遍一遍念', if: '!flag.a3d_01_turned', effects: ['flag a3d_01_turned'], result: ['（待写）'], goto: 'a3d_01' },
      {
        text: '唱起祖母的歌',
        tag: '出身',
        if: '!flag.a3d_01_turned && origin == \'convert\'',
        effects: ['flag a3d_01_turned', 'rep faithful +1'],
        result: ['（待写）'],
        goto: 'a3d_01'
      },
      { text: '只倒了一袋土，沟就平了', tag: '神', if: '!flag.a3d_01_turned && is.god', effects: ['flag a3d_01_turned'], result: ['（待写）'], goto: 'a3d_01' },
      { text: '指着贾希德告诉全军：说这句话的孩子就是他', if: 'flag.a3d_01_turned', effects: ['flag jahid_child_known'], result: ['（待写）'], goto: 'a3d_02' },
      { text: '把军令举到贾希德面前：现在就念', if: 'flag.a3d_01_turned && flag.kill_order', effects: ['rep legion +1'], result: ['（待写）'], goto: 'a3d_02' },
      { text: '带一万人空着手去敲内城的门', if: 'flag.a3d_01_turned', effects: ['rep raj +1', 'rep commons +1'], result: ['（待写）'], goto: 'a3d_02' }
    ]
  },

  a3d_02: {
    id: 'a3d_02',
    title: '谁死在一四四六年',
    loc: '死人营，你的帐篷',
    date: '1561年秋，当天夜里',
    text: ['（待写）'],
    first: ['codex s1551_1446', 'codex s1551_zokka'],
    choices: [
      { text: '掀开帐帘，说给三千人听', effects: ['flag vets_know', 'world host +1'], result: ['（待写）'], goto: 'a3d_03' },
      { text: '叫埃兰多自己去跟弟兄们说', effects: ['flag vets_know', 'approval kamala +1'], result: ['（待写）'], goto: 'a3d_03' },
      { text: '只让埃兰多一个人知道，叫他烂在肚子里', result: ['（待写）'], goto: 'a3d_03' },
      {
        text: '撒谎：是圣光叫你们转的',
        check: { skill: 'deception', dc: 16 },
        ok: { text: ['（待写）'], goto: 'a3d_03' },
        fail: { text: ['（待写）'], effects: ['world host -1'], goto: 'a3d_03' }
      }
    ]
  },

  a3d_03: {
    id: 'a3d_03',
    title: '一个营，两个统帅',
    loc: '军团大营，号塔',
    date: '1561年秋，次日',
    text: ['（待写）'],
    choices: [
      {
        text: '踩着楼梯，朝泽隆达尔一层一层打上去',
        tag: '出身',
        if: '!flag.a3d_03_top && origin == \'book\'',
        result: ['（待写）'],
        combat: {
          title: '号塔',
          intro: ['（待写）'],
          enemies: [{ id: 's1551_zelondar' }, { id: 's1551_provost', n: 2, name: '督战队' }],
          specials: [
            {
              id: 'stairs',
              name: '踹翻楼梯',
              desc: '把号塔的木楼梯踹翻',
              check: { skill: 'athletics', dc: 14 },
              success: { text: '（待写）', dmgAll: '3d6', type: 'bludgeoning', applyAll: { cond: 'prone', turns: 1 } },
              fail: { text: '（待写）' }
            }
          ],
          beats: [{ when: 'round 3', effects: ['heal 2d8'], text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'a3d_03', effects: ['flag a3d_03_top'] },
          lose: { effects: ['flag a3d_03_top', 'hp -6'], text: ['（待写）'], goto: 'a3d_03' }
        }
      },
      {
        text: '踩着楼梯，朝那罗延雇的人一层一层打上去',
        tag: '出身',
        if: '!flag.a3d_03_top && origin == \'clerk\'',
        result: ['（待写）'],
        combat: {
          title: '号塔',
          intro: ['（待写）'],
          enemies: [{ id: 's1551_provost', n: 4, name: '那罗延雇的督战队' }],
          specials: [
            {
              id: 'stairs',
              name: '踹翻楼梯',
              desc: '把号塔的木楼梯踹翻',
              check: { skill: 'athletics', dc: 14 },
              success: { text: '（待写）', dmgAll: '3d6', type: 'bludgeoning', applyAll: { cond: 'prone', turns: 1 } },
              fail: { text: '（待写）' }
            }
          ],
          beats: [{ when: 'round 3', effects: ['heal 2d8'], text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'a3d_03', effects: ['flag a3d_03_top'] },
          lose: { effects: ['flag a3d_03_top', 'hp -6'], text: ['（待写）'], goto: 'a3d_03' }
        }
      },
      {
        text: '踩着楼梯，朝卡尔宗一层一层打上去',
        tag: '出身',
        if: '!flag.a3d_03_top && origin == \'convert\'',
        result: ['（待写）'],
        combat: {
          title: '号塔',
          intro: ['（待写）'],
          enemies: [{ id: 's1551_karzon' }, { id: 's1551_provost', n: 2, name: '督战队' }],
          specials: [
            {
              id: 'stairs',
              name: '踹翻楼梯',
              desc: '把号塔的木楼梯踹翻',
              check: { skill: 'athletics', dc: 14 },
              success: { text: '（待写）', dmgAll: '3d6', type: 'bludgeoning', applyAll: { cond: 'prone', turns: 1 } },
              fail: { text: '（待写）' }
            }
          ],
          beats: [{ when: 'round 3', effects: ['heal 2d8'], text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'a3d_03', effects: ['flag a3d_03_top'] },
          lose: { effects: ['flag a3d_03_top', 'hp -6'], text: ['（待写）'], goto: 'a3d_03' }
        }
      },
      { text: '吹开饭号', if: 'flag.a3d_03_top', effects: ['flag tower_won', 'world host +1'], result: ['（待写）'], goto: 'a3d_04' },
      { text: '吹集合号，叫他们现在就选边', if: 'flag.a3d_03_top', effects: ['flag tower_won', 'rep legion +1'], result: ['（待写）'], goto: 'a3d_04' },
      { text: '把号塞给拉津，叫他吹', if: 'flag.a3d_03_top', effects: ['flag tower_won', 'flag lajin_blew'], result: ['（待写）'], goto: 'a3d_04' },
      {
        text: '把老仇人倒提在塔沿上，叫他喊：换人了',
        if: 'flag.a3d_03_top',
        effects: ['flag tower_won', 'rep faithful +1', 'rep raj -1'],
        result: ['（待写）'],
        goto: 'a3d_04'
      }
    ]
  },

  a3d_04: {
    id: 'a3d_04',
    title: '每个时辰砍一个',
    art: 'ev_looming_death',
    loc: '亲兵营，刑场',
    date: '1561年冬',
    text: ['（待写）'],
    choices: [
      {
        text: '劫刑场',
        result: ['（待写）'],
        combat: {
          title: '劫刑场',
          intro: ['（待写）'],
          enemies: [{ id: 's1551_provost', name: '行刑官' }, { id: 's1551_provost', n: 2, name: '督战队' }],
          specials: [
            {
              id: 'stake',
              name: '砍断铁链',
              desc: '砍断拉津身上的铁链',
              check: { skill: 'athletics', dc: 15 },
              success: { text: '（待写）', end: 'win' },
              fail: { text: '（待写）' }
            }
          ],
          fleeable: false,
          win: { effects: ['flag kill_order', { if: '!item.s1551_kill_order', then: ['item +s1551_kill_order'] }], text: ['（待写）'], goto: 'a3d_05' },
          lose: { effects: ['flag lajin_dead'], text: ['（待写）'], goto: 'a3d_05' }
        }
      },
      {
        text: '冲拉津喊：写错了，划掉重写！',
        check: { skill: 'deception', dc: 13 },
        ok: { text: ['（待写）'], effects: ['world host +1'], goto: 'a3d_05' },
        fail: { text: ['（待写）'], effects: ['hp -6', 'world host +1'], goto: 'a3d_05' }
      },
      { text: '走过去，把脖子放到木桩上：换他', effects: ['world host +1', 'rep legion +1'], result: ['（待写）'], goto: 'a3d_05' },
      {
        text: '叫行刑官照军规，先把军令从头念一遍',
        effects: ['flag kill_order', { if: '!item.s1551_kill_order', then: ['item +s1551_kill_order'] }],
        result: ['（待写）'],
        goto: 'a3d_05'
      },
      { text: '对着名册吹一口气，把字全吹走', tag: '神', if: 'is.god', effects: ['world host +2'], result: ['（待写）'], goto: 'a3d_05' }
    ]
  },

  a3d_05: {
    id: 'a3d_05',
    title: '隔着河骂人',
    art: 'ev_elephants_and_peasants',
    loc: '雄流河边',
    date: '1562年1月',
    text: ['（待写）'],
    choices: [
      { text: '喊回去：是我偷的，羊骨头也是我磨的', effects: ['flag owned_theft', 'world host +1'], result: ['（待写）'], goto: 'a3d_06' },
      { text: '空着手走到河中间，吹收尸号', effects: ['flag truce_call', 'flag owned_theft'], result: ['（待写）'], goto: 'a3d_06' },
      {
        text: '过河去跟毗罗阇打一场',
        effects: [
          { if: 'party.layena', then: ['flag duel_layena', 'companion -layena'] },
          { if: 'party.kamala', then: ['flag duel_kamala', 'companion -kamala'] },
          { if: 'party.sahrek', then: ['flag duel_sahrek', 'companion -sahrek'] },
          { if: 'party.viraj', then: ['flag duel_viraj', 'companion -viraj'] }
        ],
        result: ['（待写）'],
        combat: {
          title: '河滩上的单挑',
          intro: ['（待写）'],
          enemies: [{ id: 's1551_viraj_foe', hpMult: 0.6 }],
          fleeable: false,
          win: {
            effects: [
              { if: 'flag.duel_layena', then: ['companion +layena', 'unflag duel_layena'] },
              { if: 'flag.duel_kamala', then: ['companion +kamala', 'unflag duel_kamala'] },
              { if: 'flag.duel_sahrek', then: ['companion +sahrek', 'unflag duel_sahrek'] },
              { if: 'flag.duel_viraj', then: ['companion +viraj', 'unflag duel_viraj'] },
              'flag owned_theft',
              'rep raj +1'
            ],
            text: ['（待写）'],
            goto: 'a3d_06'
          },
          lose: {
            effects: [
              { if: 'flag.duel_layena', then: ['companion +layena', 'unflag duel_layena'] },
              { if: 'flag.duel_kamala', then: ['companion +kamala', 'unflag duel_kamala'] },
              { if: 'flag.duel_sahrek', then: ['companion +sahrek', 'unflag duel_sahrek'] },
              { if: 'flag.duel_viraj', then: ['companion +viraj', 'unflag duel_viraj'] },
              'flag owned_theft',
              'rep raj +1'
            ],
            text: ['（待写）'],
            goto: 'a3d_06'
          }
        }
      },
      { text: '牵圣羊出来作证', effects: ['rep faithful +1', 'world peril +1'], result: ['（待写）'], goto: 'a3d_06' }
    ]
  },

  a3d_06: {
    id: 'a3d_06',
    title: '她教你怎么杀他',
    art: 'ev_genie_ruins',
    loc: '老兵营',
    date: '1562年2月，夜',
    text: ['（待写）'],
    choices: [
      { text: '答应联手，叫她把三千人叫起来当面讲清楚', effects: ['flag kalesh_ally', 'flag vets_know', 'world radiance -1'], result: ['（待写）'], goto: 'a3d_07' },
      { text: '攥紧骨头问她：一四四六年，是谁吃了谁？', effects: ['world radiance -1'], result: ['（待写）'], goto: 'a3d_07' },
      { text: '攥紧骨头问她：你疼不疼？', effects: ['flag asked_pain'], result: ['（待写）'], goto: 'a3d_07' },
      { text: '夺回你的刀：他们是我的人，你再捅一个试试', effects: ['world host +1', 'world peril +1'], result: ['（待写）'], goto: 'a3d_07' }
    ]
  },

  a3d_07: {
    id: 'a3d_07',
    title: '浮桥上的火船',
    loc: '雄流河，浮桥',
    date: '1562年2月，同一夜',
    text: ['（待写）'],
    first: [
      { if: 'flag.layena_gone && !party.layena', then: ['companion +layena', 'unflag layena_gone', 'flag layena_even'] },
      'flag jahid_wound_seen',
      'quest q_layena start',
      'quest q_layena stage 2'
    ],
    choices: [
      {
        text: '砍断浮桥中间的缆绳，跟他一起掉下去',
        check: { skill: 'athletics', dc: 15 },
        ok: { text: ['（待写）'], goto: 'a3d_08' },
        fail: { text: ['（待写）'], effects: ['hp -8', 'world host -1'], goto: 'a3d_08' }
      },
      {
        text: '堵在桥上跟他打，把他逼下桥',
        result: ['（待写）'],
        combat: {
          title: '浮桥',
          intro: ['（待写）'],
          enemies: [{ id: 's1551_jahid_1' }],
          noAwe: true,
          rounds: 4,
          roundsOutcome: 'win',
          specials: [
            {
              id: 'finger',
              name: '掰他的小指头',
              desc: '这一招是他教你的',
              check: { skill: 'sleight', dc: 15 },
              success: { text: '（待写）', applyAll: { cond: 'sundered', turns: 2 } },
              fail: { text: '（待写）' }
            }
          ],
          beats: [{ when: 'round 2', dmgParty: '2d6 fire', text: ['（待写）'] }, { when: 'round 4', end: 'win', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'a3d_08' },
          lose: { effects: ['hp -6'], text: ['（待写）'], goto: 'a3d_08' }
        }
      },
      { text: '喊他一起推火船：先把人放走，你我再打', effects: ['hp -8', 'world host +1'], result: ['（待写）'], goto: 'a3d_08' },
      { text: '踩着水面走过去，把三条火船推回上游', tag: '神', if: 'is.god', effects: ['world host +2'], result: ['（待写）'], goto: 'a3d_08' }
    ]
  },

  a3d_08: {
    id: 'a3d_08',
    title: '今晚办丧事',
    art: 'ev_piety',
    loc: '老兵营外的河滩',
    date: '1562年2月，三天以后，夜',
    text: ['（待写）'],
    first: ['rest long', 'var eve_n =0', 'item +s1551_no_belly', 'quest q_kamala stage 3'],
    shop: {
      name: '货郎的酒车',
      blurb: '办丧事的酒，按喜酒的价钱卖。',
      stock: [
        'greater_healing_potion',
        'healing_potion',
        'strong_antitoxin',
        'heroism_draught',
        'healers_satchel',
        'haste_potion',
        'flash_powder',
        'alchemist_fire',
        'half_plate',
        'splint',
        'shield',
        'elven_cloak'
      ],
      markup: 1.2
    },
    choices: [
      { text: '跳进坑里替埃兰多量长短', if: 'var.eve_n < 2', once: true, effects: ['var eve_n +1', 'flag elando_brow'], result: ['（待写）'] },
      {
        text: '帮沙雷克给三千个坑抹没药',
        if: 'var.eve_n < 2 && !flag.sahrek_dead',
        once: true,
        effects: ['var eve_n +1', 'approval sahrek +2', 'quest q_sahrek stage 3'],
        result: ['（待写）']
      },
      {
        text: '叫迦摩罗和莱耶娜来哭丧，吻莱耶娜',
        if: 'var.eve_n < 2 && party.layena && flag.layena_table && !flag.layena_love',
        once: true,
        effects: ['var eve_n +1', 'flag layena_love', 'approval layena +1'],
        result: ['（待写）']
      },
      {
        text: '叫迦摩罗和莱耶娜来哭丧',
        if: 'var.eve_n < 2 && (!party.layena || !flag.layena_table || flag.layena_love)',
        once: true,
        effects: ['var eve_n +1', 'approval kamala +1'],
        result: ['（待写）']
      },
      { text: '去看那个没有人的坑', if: 'var.eve_n < 2', once: true, effects: ['var eve_n +1', 'flag jahid_wound_seen', 'flag a3d_08_pit'], result: ['（待写）'] },
      {
        text: '给死人营每人发一张路条，想走现在就走',
        if: 'var.eve_n < 2',
        once: true,
        effects: ['var eve_n +1', 'world host +1', 'flag passes_given'],
        result: ['（待写）']
      },
      { text: '去看看是谁还在挖', result: ['（待写）'], goto: 'a3d_09' }
    ]
  },

  a3d_09: {
    id: 'a3d_09',
    title: '左肩是旧伤',
    loc: '加马克里特，北岸',
    date: '1562年3月，黄昏',
    text: ['（待写）'],
    first: ['level 8', 'world shadow 1', 'codex s1551_ghamakrit'],
    choices: [
      { text: '答应她：明天打完，手指和骨灰全归你', if: '!flag.a3d_09_ari', effects: ['flag a3d_09_ari', 'flag ari_promised'], result: ['（待写）'], goto: 'a3d_09' },
      { text: '咬紧了不给：你射吧，射碎了你爹就少一块', if: '!flag.a3d_09_ari', effects: ['flag a3d_09_ari', 'rep legion +1'], result: ['（待写）'], goto: 'a3d_09' },
      {
        text: '不打。今晚就动手，叫十万人明天打不起来',
        if: 'flag.a3d_09_ari',
        req: 'is.god || (flag.truce_call && flag.vets_know && flag.kill_order)',
        reqText: '两岸的兵都听得懂收尸号，三千老兵知道自己早就死了还肯跟你，你手里有杀塞利姆的那道军令',
        result: ['（待写）'],
        goto: 'rw_d_01'
      },
      { text: '拔起刀：回去告诉他，明天正午，我来', if: 'flag.a3d_09_ari', result: ['（待写）'], goto: 'f_d_01' },
      { text: '把刀还给她：我用自己的', if: 'flag.a3d_09_ari', effects: ['flag a3d_09_own_blade'], result: ['（待写）'], goto: 'f_d_01' },
      {
        text: '告诉她：我现在就去，用不着刀',
        tag: '神',
        if: 'flag.a3d_09_ari && is.god',
        effects: ['unflag gd_from_a1', 'unflag gd_from_a2', 'unflag gd_from_a3', 'unflag gd_from_f', 'flag gd_from_a3'],
        result: ['（待写）'],
        goto: 'gd_d_01'
      }
    ]
  },

  f_d_01: {
    id: 'f_d_01',
    title: '两岸看着',
    chapter: '终章 · 军 · 两岸看着',
    art: 'ev_undead_army',
    loc: '加马克里特，河心沙洲',
    date: '1562年3月，正午',
    text: ['（待写）'],
    first: ['level 10', 'quest q_main stage 4', 'quest q_duty stage 4'],
    choices: [
      {
        text: '捡起大印，当场下令：贾希德，出列，念军令',
        effects: [
          'rep legion +1',
          { if: 'party.layena', then: ['flag duel_layena', 'companion -layena'] },
          { if: 'party.kamala', then: ['flag duel_kamala', 'companion -kamala'] },
          { if: 'party.sahrek', then: ['flag duel_sahrek', 'companion -sahrek'] },
          { if: 'party.viraj', then: ['flag duel_viraj', 'companion -viraj'] }
        ],
        result: ['（待写）'],
        combat: {
          title: '两岸看着',
          intro: ['（待写）'],
          enemies: [{ id: 's1551_jahid_2', hpMult: 0.6 }],
          noAwe: true,
          specials: [
            {
              id: 'shoulder',
              name: '打左肩',
              desc: '阿莉亚斯拉说过，左肩是旧伤',
              check: { skill: 'athletics', dc: 16 },
              success: { text: '（待写）', dmgAll: '4d6', type: 'slashing' },
              fail: { text: '（待写）' }
            },
            {
              id: 'finger',
              name: '掰他的小指头',
              desc: '夺下他手里的刀，这一招是他教你的',
              check: { skill: 'sleight', dc: 16 },
              success: { text: '（待写）', applyAll: { cond: 'sundered', turns: 2 } },
              fail: { text: '（待写）' }
            },
            { id: 'nine', name: '喊出那句话', desc: '他九岁那年说过的那句话', success: { text: '（待写）', applyAll: { cond: 'dazed', turns: 1 } }, once: true }
          ],
          beats: [
            { when: 'foe 60%', text: [{ cls: 'reveal', text: '（待写）' }] },
            { when: 'foe 30%', text: ['（待写）'] },
            { when: 'hero 20%', end: 'win', text: ['（待写）'] }
          ],
          fleeable: false,
          win: {
            text: ['（待写）'],
            goto: 'f_d_02',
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
              'flag f_lost'
            ],
            text: ['（待写）'],
            goto: 'f_d_02'
          }
        }
      },
      {
        text: '一脚把大印踢进河里',
        effects: [
          'world host +1',
          { if: 'party.layena', then: ['flag duel_layena', 'companion -layena'] },
          { if: 'party.kamala', then: ['flag duel_kamala', 'companion -kamala'] },
          { if: 'party.sahrek', then: ['flag duel_sahrek', 'companion -sahrek'] },
          { if: 'party.viraj', then: ['flag duel_viraj', 'companion -viraj'] }
        ],
        result: ['（待写）'],
        combat: {
          title: '两岸看着',
          intro: ['（待写）'],
          enemies: [{ id: 's1551_jahid_2', hpMult: 0.6 }],
          noAwe: true,
          specials: [
            {
              id: 'shoulder',
              name: '打左肩',
              desc: '阿莉亚斯拉说过，左肩是旧伤',
              check: { skill: 'athletics', dc: 16 },
              success: { text: '（待写）', dmgAll: '4d6', type: 'slashing' },
              fail: { text: '（待写）' }
            },
            {
              id: 'finger',
              name: '掰他的小指头',
              desc: '夺下他手里的刀，这一招是他教你的',
              check: { skill: 'sleight', dc: 16 },
              success: { text: '（待写）', applyAll: { cond: 'sundered', turns: 2 } },
              fail: { text: '（待写）' }
            },
            { id: 'nine', name: '喊出那句话', desc: '他九岁那年说过的那句话', success: { text: '（待写）', applyAll: { cond: 'dazed', turns: 1 } }, once: true }
          ],
          beats: [
            { when: 'foe 60%', text: [{ cls: 'reveal', text: '（待写）' }] },
            { when: 'foe 30%', text: ['（待写）'] },
            { when: 'hero 20%', end: 'win', text: ['（待写）'] }
          ],
          fleeable: false,
          win: {
            text: ['（待写）'],
            goto: 'f_d_02',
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
              'flag f_lost'
            ],
            text: ['（待写）'],
            goto: 'f_d_02'
          }
        }
      },
      {
        text: '问他：塞利姆那双份的钱，寄到谁手里了？',
        effects: [
          { if: 'party.layena', then: ['flag duel_layena', 'companion -layena'] },
          { if: 'party.kamala', then: ['flag duel_kamala', 'companion -kamala'] },
          { if: 'party.sahrek', then: ['flag duel_sahrek', 'companion -sahrek'] },
          { if: 'party.viraj', then: ['flag duel_viraj', 'companion -viraj'] }
        ],
        result: ['（待写）'],
        combat: {
          title: '两岸看着',
          intro: ['（待写）'],
          enemies: [{ id: 's1551_jahid_2', hpMult: 0.6 }],
          noAwe: true,
          specials: [
            {
              id: 'shoulder',
              name: '打左肩',
              desc: '阿莉亚斯拉说过，左肩是旧伤',
              check: { skill: 'athletics', dc: 16 },
              success: { text: '（待写）', dmgAll: '4d6', type: 'slashing' },
              fail: { text: '（待写）' }
            },
            {
              id: 'finger',
              name: '掰他的小指头',
              desc: '夺下他手里的刀，这一招是他教你的',
              check: { skill: 'sleight', dc: 16 },
              success: { text: '（待写）', applyAll: { cond: 'sundered', turns: 2 } },
              fail: { text: '（待写）' }
            },
            { id: 'nine', name: '喊出那句话', desc: '他九岁那年说过的那句话', success: { text: '（待写）', applyAll: { cond: 'dazed', turns: 1 } }, once: true }
          ],
          beats: [
            { when: 'round 1', applyFoes: { cond: 'dazed', turns: 1 }, text: ['（待写）'] },
            { when: 'foe 60%', text: [{ cls: 'reveal', text: '（待写）' }] },
            { when: 'foe 30%', text: ['（待写）'] },
            { when: 'hero 20%', end: 'win', text: ['（待写）'] }
          ],
          fleeable: false,
          win: {
            text: ['（待写）'],
            goto: 'f_d_02',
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
              'flag f_lost'
            ],
            text: ['（待写）'],
            goto: 'f_d_02'
          }
        }
      },
      {
        text: '站着不动，让他先砍',
        tag: '神',
        if: 'is.god',
        effects: [
          { if: 'party.layena', then: ['flag duel_layena', 'companion -layena'] },
          { if: 'party.kamala', then: ['flag duel_kamala', 'companion -kamala'] },
          { if: 'party.sahrek', then: ['flag duel_sahrek', 'companion -sahrek'] },
          { if: 'party.viraj', then: ['flag duel_viraj', 'companion -viraj'] }
        ],
        result: ['（待写）'],
        combat: {
          title: '两岸看着',
          intro: ['（待写）'],
          enemies: [{ id: 's1551_jahid_2', hpMult: 0.3 }],
          noAwe: true,
          specials: [
            {
              id: 'shoulder',
              name: '打左肩',
              desc: '阿莉亚斯拉说过，左肩是旧伤',
              check: { skill: 'athletics', dc: 16 },
              success: { text: '（待写）', dmgAll: '4d6', type: 'slashing' },
              fail: { text: '（待写）' }
            },
            {
              id: 'finger',
              name: '掰他的小指头',
              desc: '夺下他手里的刀，这一招是他教你的',
              check: { skill: 'sleight', dc: 16 },
              success: { text: '（待写）', applyAll: { cond: 'sundered', turns: 2 } },
              fail: { text: '（待写）' }
            },
            { id: 'nine', name: '喊出那句话', desc: '他九岁那年说过的那句话', success: { text: '（待写）', applyAll: { cond: 'dazed', turns: 1 } }, once: true }
          ],
          beats: [
            { when: 'foe 60%', text: [{ cls: 'reveal', text: '（待写）' }] },
            { when: 'foe 30%', text: ['（待写）'] },
            { when: 'hero 20%', end: 'win', text: ['（待写）'] }
          ],
          fleeable: false,
          win: {
            text: ['（待写）'],
            goto: 'f_d_02',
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
              'flag f_lost'
            ],
            text: ['（待写）'],
            goto: 'f_d_02'
          }
        }
      },
      {
        text: '不打了，往他的大营走',
        tag: '神',
        if: 'is.god',
        effects: ['unflag gd_from_a1', 'unflag gd_from_a2', 'unflag gd_from_a3', 'unflag gd_from_f', 'flag gd_from_f'],
        result: ['（待写）'],
        goto: 'gd_d_01'
      }
    ]
  },

  f_d_02: {
    id: 'f_d_02',
    title: '小指头',
    loc: '河心沙洲',
    date: '1562年3月，正午过后',
    text: ['（待写）'],
    choices: [
      { text: '扔了刀，从背后捂住他的嘴', result: ['（待写）'], goto: 'f_d_03' },
      { text: '说出那句话：让他们站起来，带我们回家', result: ['（待写）'], goto: 'f_d_03' },
      { text: '把刀扔进河里，转身往回走', result: ['（待写）'], goto: 'f_d_03' },
      { text: '叫埃兰多来，把他手里的刀拿走', if: 'flag.vets_know', result: ['（待写）'], goto: 'f_d_03' }
    ]
  },

  f_d_03: {
    id: 'f_d_03',
    title: '念',
    art: 'ev_piety',
    loc: '河心沙洲',
    date: '1562年3月，下午',
    text: ['（待写）'],
    choices: [
      {
        text: '答：到',
        if: '!flag.f_d_03_read',
        effects: [
          'flag f_d_03_read',
          { if: 'origin == \'book\'', then: ['quest q_book done'] },
          { if: 'origin == \'clerk\'', then: ['quest q_clerk done'] },
          { if: 'origin == \'convert\'', then: ['quest q_convert done'] }
        ],
        result: ['（待写）'],
        goto: 'f_d_03'
      },
      {
        text: '不出声，看他怎么念下去',
        if: '!flag.f_d_03_read',
        effects: [
          'flag f_d_03_read',
          { if: 'origin == \'book\'', then: ['quest q_book done'] },
          { if: 'origin == \'clerk\'', then: ['quest q_clerk done'] },
          { if: 'origin == \'convert\'', then: ['quest q_convert done'] }
        ],
        result: ['（待写）'],
        goto: 'f_d_03'
      },
      { text: '砍下去', if: 'flag.f_d_03_read', effects: ['flag jahid_struck'], result: ['（待写）'], goto: 'f_d_04' },
      { text: '等三千人的事办完，叫他跟他们一起走', if: 'flag.f_d_03_read', effects: ['flag jahid_waits'], result: ['（待写）'], goto: 'f_d_04' },
      { text: '叫三千老兵来判', if: 'flag.f_d_03_read', effects: ['flag jahid_judged'], result: ['（待写）'], goto: 'f_d_04' },
      { text: '把刀还给他：走反了就走回去', if: 'flag.f_d_03_read', effects: ['flag jahid_loosed'], result: ['（待写）'], goto: 'f_d_04' },
      { text: '不打了，拿骨头换金子', if: 'flag.f_d_03_read && flag.f_lost', effects: ['flag walked_away'], result: ['（待写）'], goto: 'end_away' }
    ]
  },

  f_d_04: {
    id: 'f_d_04',
    title: '我还站着',
    art: 'ev_tiger_bodyguard',
    loc: '河心沙洲',
    date: '1562年3月，黄昏',
    text: ['（待写）'],
    first: ['rest short'],
    choices: [
      {
        text: '拔刀，按规矩跟国王打',
        effects: [
          { if: 'party.layena', then: ['flag duel_layena', 'companion -layena'] },
          { if: 'party.kamala', then: ['flag duel_kamala', 'companion -kamala'] },
          { if: 'party.sahrek', then: ['flag duel_sahrek', 'companion -sahrek'] },
          { if: 'party.viraj', then: ['flag duel_viraj', 'companion -viraj'] }
        ],
        result: ['（待写）'],
        combat: {
          title: '国王来抢军团',
          intro: ['（待写）'],
          enemies: [{ id: 's1551_hemantsen_shot' }],
          noAwe: true,
          beats: [{ when: 'foe 40%', text: ['（待写）'] }],
          fleeable: false,
          win: {
            effects: [
              { if: 'flag.duel_layena', then: ['companion +layena', 'unflag duel_layena'] },
              { if: 'flag.duel_kamala', then: ['companion +kamala', 'unflag duel_kamala'] },
              { if: 'flag.duel_sahrek', then: ['companion +sahrek', 'unflag duel_sahrek'] },
              { if: 'flag.duel_viraj', then: ['companion +viraj', 'unflag duel_viraj'] },
              { if: 'flag.prince_saved', then: ['flag prince_alive'] }
            ],
            text: ['（待写）'],
            goto: 'f_d_05'
          },
          lose: {
            effects: [
              { if: 'flag.duel_layena', then: ['companion +layena', 'unflag duel_layena'] },
              { if: 'flag.duel_kamala', then: ['companion +kamala', 'unflag duel_kamala'] },
              { if: 'flag.duel_sahrek', then: ['companion +sahrek', 'unflag duel_sahrek'] },
              { if: 'flag.duel_viraj', then: ['companion +viraj', 'unflag duel_viraj'] },
              'flag f_d_04_tenbreaths',
              { if: 'flag.prince_saved', then: ['flag prince_alive'] }
            ],
            text: ['（待写）'],
            goto: 'f_d_05'
          }
        }
      },
      { text: '扔了刀躺进水里：我倒了，军团归您，下令吧', effects: ['flag prince_alive', 'flag f_d_04_tenbreaths', 'world host +1'], result: ['（待写）'], goto: 'f_d_05' },
      { text: '吹收尸号', if: 'flag.truce_call', effects: ['flag prince_alive', 'rep raj +1'], result: ['（待写）'], goto: 'f_d_05' },
      { text: '叫王子去拦他父亲', if: 'flag.prince_saved', effects: ['flag prince_alive'], result: ['（待写）'], goto: 'f_d_05' },
      { text: '把他背上四支箭拔出来，让伤口合上', tag: '神', if: 'is.god', effects: ['flag prince_alive', 'world host +1'], result: ['（待写）'], goto: 'f_d_05' }
    ]
  },

  f_d_05: {
    id: 'f_d_05',
    title: '床底下那面旗',
    art: 'ev_raj_settings',
    loc: '雄流城，黄金宫',
    date: '1563年春',
    text: ['（待写）'],
    first: ['var eve_n =0', 'codex s1551_empire'],
    choices: [
      { text: '发路费，叫三千人轮流回家看一眼', if: 'var.eve_n < 2', once: true, effects: ['var eve_n +1'], result: ['（待写）'] },
      { text: '叫拉津教他们写信', if: 'var.eve_n < 2', once: true, effects: ['var eve_n +1'], result: ['（待写）'] },
      { text: '陪埃兰多去看他女儿', if: 'var.eve_n < 2', once: true, effects: ['var eve_n +1'], result: ['（待写）'] },
      {
        text: '定瑟拉迪来管这个国家',
        if: 'var.eve_n < 2 && !flag.f_d_05_heir',
        once: true,
        effects: ['var eve_n +1', 'flag heir_theladi', 'flag f_d_05_heir'],
        result: ['（待写）']
      },
      {
        text: '定苏尼塔来管这个国家',
        if: 'var.eve_n < 2 && !flag.f_d_05_heir',
        once: true,
        effects: ['var eve_n +1', 'flag heir_suneta', 'flag f_d_05_heir'],
        result: ['（待写）']
      },
      {
        text: '定沙雷克来管这个国家',
        if: 'var.eve_n < 2 && !flag.f_d_05_heir && !flag.sahrek_dead',
        once: true,
        effects: ['var eve_n +1', 'flag heir_sahrek', 'flag f_d_05_heir'],
        result: ['（待写）']
      },
      {
        text: '定下来：谁也不当使者',
        if: 'var.eve_n < 2 && !flag.f_d_05_heir',
        once: true,
        effects: ['var eve_n +1', 'flag heir_none', 'flag f_d_05_heir'],
        result: ['（待写）']
      },
      {
        text: '跟埃兰多一起爬上去插旗',
        effects: [
          { if: '!flag.f_d_05_heir', then: ['flag heir_none'] },
          'world shadow 0',
          'quest q_main done',
          'quest q_duty done',
          'quest q_layena done',
          'quest q_kamala done',
          'quest q_sahrek done',
          'quest q_viraj done'
        ],
        result: ['（待写）'],
        goto: 'end_duty'
      },
      {
        text: '站在台阶下面喊：往前走，别回头',
        effects: [
          { if: '!flag.f_d_05_heir', then: ['flag heir_none'] },
          'world shadow 0',
          'quest q_main done',
          'quest q_duty done',
          'quest q_layena done',
          'quest q_kamala done',
          'quest q_sahrek done',
          'quest q_viraj done'
        ],
        result: ['（待写）'],
        goto: 'end_duty'
      },
      {
        text: '抱住旗杆不松手：再等一年',
        effects: [
          { if: '!flag.f_d_05_heir', then: ['flag heir_none'] },
          'world shadow 0',
          'quest q_main done',
          'quest q_duty done',
          'quest q_layena done',
          'quest q_kamala done',
          'quest q_sahrek done',
          'quest q_viraj done'
        ],
        result: ['（待写）'],
        goto: 'end_duty'
      }
    ]
  },

  end_duty: {
    id: 'end_duty',
    title: '没有醒来的三千人',
    loc: '雄流城',
    date: '1563年春',
    text: ['（待写）'],
    enter: ['flag fin_never_woke'],
    ending: 'never_woke'
  }
};
