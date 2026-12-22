export const SCENES = {
  a3r_01: {
    id: 'a3r_01',
    title: '河停了',
    chapter: '第三幕 · 共约 · 这位是谁',
    art: 'ev_great_spirit_yanhe_evil',
    loc: '烟河河床',
    date: '1751年6月4日',
    first: [
      'level 6',
      { if: 'flag.crossed', then: ['companion +baiwei', 'companion +belan', 'companion -hansu', 'world wards =1', 'quest q_accord start'] },
      'flag r_forgot',
      'quest q_main stage 5',
      'quest q_accord stage 4',
      'codex s1751_true_name'
    ],
    text: ['（待写）'],
    choices: [
      { text: '攥住她的手腕：不换，我不干', effects: ['approval baiwei +2'], result: ['（待写）'], goto: 'a3r_02' },
      { text: '抢过她的匕首，在左胳膊上划两个字：信她', effects: ['flag r_wrote_trust', 'hp -3'], result: ['（待写）'], goto: 'a3r_02' },
      { text: '把没说完的话说完', if: 'flag.love_baiwei', effects: ['approval baiwei +3'], result: ['（待写）'], goto: 'a3r_02' },
      { text: '叫贝兰替你记着她的事', effects: ['flag r_belan_note', 'approval belan +1'], result: ['（待写）'], goto: 'a3r_02' }
    ]
  },

  a3r_02: {
    id: 'a3r_02',
    title: '陌生女子',
    art: 'ev_treasure_fleet_ship',
    loc: '干河床上的渡船',
    date: '1751年6月6日',
    text: ['（待写）'],
    shop: {
      name: '船上卖药的老太太',
      blurb: '老太太认得你，说你昏着的时候已经欠了她三贴膏药。',
      stock: [
        'greater_healing_potion',
        'healing_potion',
        'superior_healing_potion',
        'antidote',
        'heroism_draught',
        'longsword',
        'longbow',
        'rapier',
        'half_plate',
        'splint',
        'wand'
      ]
    },
    choices: [
      {
        text: '抓起船桨，听她喊左右',
        if: '!flag.t_r32',
        result: ['（待写）'],
        combat: {
          title: '干河床上的船',
          intro: ['（待写）'],
          enemies: [{ id: 's1751_temple_soldier', n: 3, name: '庙兵' }, { id: 'assassin', name: '杀手头子' }],
          specials: [
            { id: 'left', name: '听她喊：左边', desc: '她一喊，你身子先动了', success: { text: '（待写）', dmgAll: '2d8' } },
            { id: 'right', name: '听她喊：右边', desc: '她又喊了一声', success: { text: '（待写）', dmgAll: '2d8' } }
          ],
          beats: [{ when: 'round 2', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'a3r_02', effects: ['flag t_r32'] },
          lose: { effects: ['flag t_r32', 'hp -8'], text: ['（待写）'], goto: 'a3r_02' }
        }
      },
      { text: '问她为什么哭', if: 'flag.t_r32', effects: ['flag r_kind_to_her'], result: ['（待写）'], goto: 'a3r_03' },
      {
        text: '卷起袖子，给她看胳膊上那两个字',
        if: 'flag.t_r32 && flag.r_wrote_trust',
        effects: ['flag r_kind_to_her', 'approval baiwei +2'],
        result: ['（待写）'],
        goto: 'a3r_03'
      },
      { text: '请她下船：跟着我会没命，你走吧', if: 'flag.t_r32', result: ['（待写）'], goto: 'a3r_03' },
      { text: '问她：我好像有个相好的，你见过没有', if: 'flag.t_r32 && flag.love_baiwei', effects: ['flag r_kind_to_her'], result: ['（待写）'], goto: 'a3r_03' }
    ]
  },

  a3r_03: {
    id: 'a3r_03',
    title: '祭河',
    art: 'ev_high_temple_city',
    loc: '天楼城外河床',
    date: '1751年6月7日日落',
    first: ['world folk +1', 'rest short'],
    text: ['（待写）'],
    choices: [
      {
        text: '骑着贝兰改过的钻机撞进去',
        if: '!flag.r3_done && flag.r_drill_taken',
        result: ['（待写）'],
        combat: {
          title: '九根桩子',
          intro: ['（待写）'],
          enemies: [{ id: 's1751_temple_soldier', n: 3, name: '庙兵' }, { id: 's1751_temple_captain', name: '统领' }],
          allies: [{ id: 'village_militia', n: 2, name: '跳下城墙的人' }],
          specials: [
            { id: 'cut_1', name: '砍断第一根绳子', desc: '放下来一个人，城墙上就跳下来一个帮手', success: { text: '（待写）', applyAll: { cond: 'stunned', turns: 1 } } },
            { id: 'cut_2', name: '砍断第二根绳子', desc: '再放一个', success: { text: '（待写）', dmgAll: '1d8' } },
            { id: 'cut_3', name: '砍断第三根绳子', desc: '第三个是罗婆婆的孙女', success: { text: '（待写）', dmgAll: '1d8' } }
          ],
          beats: [{ when: 'round 3', dmgFoes: '1d8', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'a3r_03', effects: ['flag r3_done'] },
          lose: { effects: ['flag r3_done', 'hp -10'], text: ['（待写）'], goto: 'a3r_03' }
        }
      },
      {
        text: '自己走过去：名册第一个是我，放了那九个',
        if: '!flag.r3_done',
        effects: ['hp -5'],
        result: ['（待写）'],
        combat: {
          title: '九根桩子',
          intro: ['（待写）'],
          enemies: [{ id: 's1751_temple_soldier', n: 4, name: '庙兵' }, { id: 's1751_temple_captain', name: '统领' }],
          allies: [{ id: 'village_militia', n: 2, name: '跳下城墙的人' }],
          specials: [
            { id: 'cut_1', name: '砍断第一根绳子', desc: '放下来一个人，城墙上就跳下来一个帮手', success: { text: '（待写）', applyAll: { cond: 'stunned', turns: 1 } } },
            { id: 'cut_2', name: '砍断第二根绳子', desc: '再放一个', success: { text: '（待写）', dmgAll: '1d8' } },
            { id: 'cut_3', name: '砍断第三根绳子', desc: '第三个是罗婆婆的孙女', success: { text: '（待写）', dmgAll: '1d8' } }
          ],
          beats: [{ when: 'round 1', applyFoes: { cond: 'stunned', turns: 1 }, text: ['（待写）'] }, { when: 'round 3', dmgFoes: '1d8', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'a3r_03', effects: ['flag r3_done'] },
          lose: { effects: ['flag r3_done', 'hp -10'], text: ['（待写）'], goto: 'a3r_03' }
        }
      },
      {
        text: '冲城墙上喊：下一次轮到谁家，你们自己数',
        if: '!flag.r3_done',
        check: { skill: 'persuasion', dc: 14 },
        ok: {
          text: ['（待写）'],
          combat: {
            title: '九根桩子',
            intro: ['（待写）'],
            enemies: [{ id: 's1751_temple_soldier', n: 2, name: '庙兵' }, { id: 's1751_temple_captain', name: '统领' }],
            allies: [{ id: 'village_militia', n: 2, name: '跳下城墙的人' }],
            specials: [
              { id: 'cut_1', name: '砍断第一根绳子', desc: '放下来一个人，城墙上就跳下来一个帮手', success: { text: '（待写）', applyAll: { cond: 'stunned', turns: 1 } } },
              { id: 'cut_2', name: '砍断第二根绳子', desc: '再放一个', success: { text: '（待写）', dmgAll: '1d8' } },
              { id: 'cut_3', name: '砍断第三根绳子', desc: '第三个是罗婆婆的孙女', success: { text: '（待写）', dmgAll: '1d8' } }
            ],
            beats: [{ when: 'round 3', dmgFoes: '1d8', text: ['（待写）'] }],
            fleeable: false,
            win: { text: ['（待写）'], goto: 'a3r_03', effects: ['flag r3_done'] },
            lose: { effects: ['flag r3_done', 'hp -10'], text: ['（待写）'], goto: 'a3r_03' }
          }
        },
        fail: {
          text: ['（待写）'],
          combat: {
            title: '九根桩子',
            intro: ['（待写）'],
            enemies: [{ id: 's1751_temple_soldier', n: 4, name: '庙兵' }, { id: 's1751_temple_captain', name: '统领' }],
            allies: [{ id: 'village_militia', n: 2, name: '跳下城墙的人' }],
            specials: [
              { id: 'cut_1', name: '砍断第一根绳子', desc: '放下来一个人，城墙上就跳下来一个帮手', success: { text: '（待写）', applyAll: { cond: 'stunned', turns: 1 } } },
              { id: 'cut_2', name: '砍断第二根绳子', desc: '再放一个', success: { text: '（待写）', dmgAll: '1d8' } },
              { id: 'cut_3', name: '砍断第三根绳子', desc: '第三个是罗婆婆的孙女', success: { text: '（待写）', dmgAll: '1d8' } }
            ],
            beats: [{ when: 'round 3', dmgFoes: '1d8', text: ['（待写）'] }],
            fleeable: false,
            win: { text: ['（待写）'], goto: 'a3r_03', effects: ['flag r3_done'] },
            lose: { effects: ['flag r3_done', 'hp -10'], text: ['（待写）'], goto: 'a3r_03' }
          }
        }
      },
      {
        text: '当众问他：灯律上第一个签字的是谁',
        if: '!flag.r3_done && flag.asked_signer',
        result: ['（待写）'],
        combat: {
          title: '九根桩子',
          intro: ['（待写）'],
          enemies: [{ id: 's1751_temple_soldier', name: '庙兵' }, { id: 's1751_temple_captain', name: '统领' }],
          allies: [{ id: 'village_militia', n: 2, name: '跳下城墙的人' }],
          specials: [
            { id: 'cut_1', name: '砍断第一根绳子', desc: '放下来一个人，城墙上就跳下来一个帮手', success: { text: '（待写）', applyAll: { cond: 'stunned', turns: 1 } } },
            { id: 'cut_2', name: '砍断第二根绳子', desc: '再放一个', success: { text: '（待写）', dmgAll: '1d8' } },
            { id: 'cut_3', name: '砍断第三根绳子', desc: '第三个是罗婆婆的孙女', success: { text: '（待写）', dmgAll: '1d8' } }
          ],
          beats: [{ when: 'round 3', dmgFoes: '1d8', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'a3r_03', effects: ['flag r3_done'] },
          lose: { effects: ['flag r3_done', 'hp -10'], text: ['（待写）'], goto: 'a3r_03' }
        }
      },
      { text: '蹚回去，把陆承礼扛上岸', if: 'flag.r3_done', effects: ['unflag lu_dead', 'flag lu_lives', 'hp -4'], result: ['（待写）'], goto: 'a3r_04' },
      { text: '站在岸上，不动', if: 'flag.r3_done', effects: ['unflag lu_lives', 'flag lu_dead'], result: ['（待写）'], goto: 'a3r_04' }
    ]
  },

  a3r_04: {
    id: 'a3r_04',
    title: '轮到他下令了',
    art: 'ev_oni_think_hobgoblin',
    loc: '江口的龙令炮台',
    date: '1751年6月9日',
    first: ['level 7', 'item -s1751_citizen_tag', 'world truce +1'],
    text: ['（待写）'],
    choices: [
      {
        text: '一把扯下公民牌',
        check: { skill: 'athletics', dc: 15 },
        ok: {
          text: ['（待写）'],
          combat: {
            title: '江口炮台',
            intro: ['（待写）'],
            enemies: [{ id: 's1751_oni_thrall', n: 3, name: '有角食人魔' }],
            allies: [{ id: 'man_at_arms', name: '塞着棉花的炮手' }],
            rounds: 4,
            roundsOutcome: 'win',
            beats: [{ when: 'round 2', text: ['（待写）'] }, { when: 'round 4', end: 'win', text: ['（待写）'] }],
            fleeable: false,
            win: { text: ['（待写）'], goto: 'a3r_04b' },
            lose: { effects: ['hp -8'], text: ['（待写）'], goto: 'a3r_04b' }
          }
        },
        fail: {
          text: ['（待写）'],
          effects: ['hp -8'],
          combat: {
            title: '江口炮台',
            intro: ['（待写）'],
            enemies: [{ id: 's1751_oni_thrall', n: 3, name: '有角食人魔' }],
            allies: [{ id: 'man_at_arms', name: '塞着棉花的炮手' }],
            rounds: 4,
            roundsOutcome: 'win',
            beats: [{ when: 'round 2', text: ['（待写）'] }, { when: 'round 4', end: 'win', text: ['（待写）'] }],
            fleeable: false,
            win: { text: ['（待写）'], goto: 'a3r_04b' },
            lose: { effects: ['hp -8'], text: ['（待写）'], goto: 'a3r_04b' }
          }
        }
      },
      {
        text: '跟着叫，一路叫，一路爬到他脚边',
        effects: ['flag r_heard_knock', 'approval baiwei +1'],
        result: ['（待写）'],
        combat: {
          title: '江口炮台',
          intro: ['（待写）'],
          enemies: [{ id: 's1751_oni_thrall', n: 3, name: '有角食人魔' }],
          allies: [{ id: 'man_at_arms', name: '塞着棉花的炮手' }],
          rounds: 4,
          roundsOutcome: 'win',
          beats: [{ when: 'round 2', text: ['（待写）'] }, { when: 'round 4', end: 'win', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'a3r_04b' },
          lose: { effects: ['hp -8'], text: ['（待写）'], goto: 'a3r_04b' }
        }
      },
      {
        text: '抬起头看着他，不叫',
        if: 'flag.kasira_dignity',
        effects: ['flag r_heard_knock'],
        result: ['（待写）'],
        combat: {
          title: '江口炮台',
          intro: ['（待写）'],
          enemies: [{ id: 's1751_oni_thrall', n: 3, name: '有角食人魔' }],
          allies: [{ id: 'man_at_arms', name: '塞着棉花的炮手' }],
          rounds: 4,
          roundsOutcome: 'win',
          beats: [{ when: 'round 2', text: ['（待写）'] }, { when: 'round 4', end: 'win', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'a3r_04b' },
          lose: { effects: ['hp -8'], text: ['（待写）'], goto: 'a3r_04b' }
        }
      },
      {
        text: '叫一声给他听',
        if: 'flag.kasira_laughed',
        result: ['（待写）'],
        combat: {
          title: '江口炮台',
          intro: ['（待写）'],
          enemies: [{ id: 's1751_oni_thrall', n: 3, name: '有角食人魔' }],
          allies: [{ id: 'man_at_arms', name: '塞着棉花的炮手' }],
          rounds: 4,
          roundsOutcome: 'win',
          beats: [{ when: 'round 2', text: ['（待写）'] }, { when: 'round 4', end: 'win', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'a3r_04b' },
          lose: { effects: ['hp -8'], text: ['（待写）'], goto: 'a3r_04b' }
        }
      }
    ]
  },

  a3r_04b: {
    id: 'a3r_04b',
    title: '韩肃的手',
    art: 'load_14',
    loc: '芦苇荡',
    date: '1751年6月9日夜',
    text: ['（待写）'],
    choices: [
      {
        text: '拿凿子割断他脖子上的牌子绳',
        if: '!flag.r4b_loose',
        check: { skill: 'sleight', dc: 14 },
        ok: { text: ['（待写）'], goto: 'a3r_04b', effects: ['flag r4b_loose'] },
        fail: { text: ['（待写）'], effects: ['flag r4b_loose', 'hp -8'], goto: 'a3r_04b' }
      },
      {
        text: '不挣了，看着他说：这次你自己说了算',
        if: '!flag.r4b_loose',
        effects: ['flag r4b_loose', { if: '!flag.hansu_dead', then: ['companion +hansu', 'approval hansu +2'] }],
        result: ['（待写）'],
        goto: 'a3r_04b'
      },
      {
        text: '喊一声：韩肃，换岗！',
        tag: '出身',
        if: '!flag.r4b_loose && origin == \'wuhyun\' && !flag.hansu_dead',
        effects: ['flag r4b_loose'],
        result: ['（待写）'],
        goto: 'a3r_04b'
      },
      {
        text: '喊一声：开饭了！',
        tag: '出身',
        if: '!flag.r4b_loose && origin == \'wuhyun\' && flag.hansu_dead',
        effects: ['flag r4b_loose'],
        result: ['（待写）'],
        goto: 'a3r_04b'
      },
      { text: '对着河对岸说：这道令不算', tag: '神', if: '!flag.r4b_loose && is.god', effects: ['flag r4b_loose'], result: ['（待写）'], goto: 'a3r_04b' },
      {
        text: '伸手接住诺里科的刀：他归我，不归你',
        if: 'flag.r4b_loose',
        effects: [
          { if: '!flag.hansu_dead', then: ['companion +hansu', 'quest q_hansu stage 2'] },
          'hp -6',
          { if: '!flag.hansu_dead', then: ['unflag hansu_owed', 'flag hansu_forgiven', 'approval hansu +2'] }
        ],
        result: ['（待写）'],
        goto: 'a3r_05'
      },
      {
        text: '把刀拿过来，自己在他脖子上划一道',
        if: 'flag.r4b_loose',
        effects: [
          { if: '!flag.hansu_dead', then: ['companion +hansu', 'quest q_hansu stage 2'] },
          { if: '!flag.hansu_dead', then: ['unflag hansu_forgiven', 'flag hansu_owed'] }
        ],
        result: ['（待写）'],
        goto: 'a3r_05'
      },
      {
        text: '告诉诺里科：砍完了，大旗你自己扛',
        if: 'flag.r4b_loose',
        effects: [
          { if: '!flag.hansu_dead', then: ['companion +hansu', 'quest q_hansu stage 2'] },
          { if: '!flag.hansu_dead', then: ['unflag hansu_forgiven', 'flag hansu_owed'] }
        ],
        result: ['（待写）'],
        goto: 'a3r_05'
      },
      {
        text: '按住她拿刀的手：你写的，念给他们听',
        if: 'flag.r4b_loose && !visited.a2s_10',
        effects: [
          { if: '!flag.hansu_dead', then: ['companion +hansu', 'quest q_hansu stage 2'] },
          'rep dragon +1',
          { if: '!flag.hansu_dead', then: ['unflag hansu_owed', 'flag hansu_forgiven'] }
        ],
        result: ['（待写）'],
        goto: 'a3r_05'
      },
      {
        text: '问诺里科：桥门是谁叫关的',
        if: 'flag.r4b_loose && visited.a2s_10',
        effects: [
          { if: '!flag.hansu_dead', then: ['companion +hansu', 'quest q_hansu stage 2'] },
          { if: '!flag.hansu_dead', then: ['unflag hansu_owed', 'flag hansu_forgiven'] }
        ],
        result: ['（待写）'],
        goto: 'a3r_05'
      }
    ]
  },

  a3r_05: {
    id: 'a3r_05',
    title: '肚子里有人敲',
    art: 'ev_ogre_feast',
    loc: '希纳加的水宫',
    date: '1751年6月10日',
    first: ['quest q_conspiracy done'],
    text: ['（待写）'],
    choices: [
      { text: '趴在他肚皮上替他问：你松手，就能出来，松不松', if: '!flag.r5_asked', effects: ['flag r5_asked'], result: ['（待写）'], goto: 'a3r_05' },
      { text: '自己回他：不换', if: '!flag.r5_asked', effects: ['flag r5_asked'], result: ['（待写）'], goto: 'a3r_05' },
      {
        text: '把凿子塞进年糕里，夹到他碗里',
        if: 'flag.r5_asked && !flag.t_chisel_seen',
        check: { skill: 'sleight', dc: 14 },
        ok: { text: ['（待写）'], effects: ['flag r_inside'], goto: 'a3r_06' },
        fail: { text: ['（待写）'], effects: ['flag t_chisel_seen'], goto: 'a3r_05' }
      },
      { text: '说实话：这是她的东西，请你还给她', if: 'flag.r5_asked', effects: ['flag r_inside'], result: ['（待写）'], goto: 'a3r_06' },
      { text: '拿凿子跟他换那三千个兵', if: 'flag.r5_asked', effects: ['world folk +2', 'rep dragon +2'], result: ['（待写）'], goto: 'a3r_06' }
    ]
  },

  a3r_06: {
    id: 'a3r_06',
    title: '九百九十九',
    art: 'ev_feyforest',
    loc: '木林狐祠',
    date: '1751年6月12日夜',
    first: ['rest short'],
    text: ['（待写）'],
    choices: [
      { text: '拽住她的袖子：我不认识你，可是你别去', if: '!flag.t_r36', effects: ['flag t_r36'], result: ['（待写）'], goto: 'a3r_06' },
      {
        text: '拦在林白蘅面前：不换了，仗我自己打',
        if: '!flag.t_r36',
        result: ['（待写）'],
        combat: {
          title: '木林狐祠',
          intro: ['（待写）'],
          enemies: [{ id: 's1751_liho_guard', n: 2, name: '护阵兵' }],
          beats: [{ when: 'round 2', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'a3r_06', effects: ['flag t_r36'] },
          lose: { effects: ['flag t_r36', 'hp -8'], text: ['（待写）'], goto: 'a3r_06' }
        }
      },
      {
        text: '卷起袖子问狐狸们：这两个字，写的是谁',
        if: '!flag.t_r36 && flag.r_wrote_trust',
        effects: ['flag t_r36', 'approval baiwei +2'],
        result: ['（待写）'],
        goto: 'a3r_06'
      },
      { text: '让她去，这一仗得打赢', if: '!flag.t_r36', effects: ['approval baiwei -1'], result: ['（待写）'], goto: 'a3r_07' },
      {
        text: '冲着她喊：白苇！',
        if: 'flag.t_r36',
        effects: ['flag r_foxes', 'flag baiwei_back', 'quest q_baiwei done', 'unflag baiwei_owed', 'flag baiwei_forgiven', 'rep yinquan +1'],
        result: ['（待写）'],
        goto: 'a3r_07'
      },
      {
        text: '把那天没说完的话再说一遍，一个字不改',
        if: 'flag.t_r36 && flag.love_baiwei',
        effects: [
          'flag r_foxes',
          'flag baiwei_back',
          'quest q_baiwei done',
          'unflag baiwei_owed',
          'flag baiwei_forgiven',
          'rep yinquan +1',
          'approval baiwei +3'
        ],
        result: ['（待写）'],
        goto: 'a3r_07'
      }
    ]
  },

  a3r_07: {
    id: 'a3r_07',
    title: '三十车年糕',
    art: 'ev_elephants_and_peasants',
    loc: '下游大堤',
    date: '1751年6月14日夜',
    first: ['quest q_shenyan done'],
    text: ['（待写）'],
    choices: [
      {
        text: '站上锅台，告诉三个县的人他肚子里是谁',
        tag: '出身',
        if: 'origin == \'wuhyun\' || origin == \'keeper\'',
        effects: ['flag r_dykes', 'world folk +1'],
        result: ['（待写）'],
        goto: 'a3r_08'
      },
      {
        text: '站上锅台，告诉三个县的人他肚子里是谁',
        if: '!(origin == \'wuhyun\' || origin == \'keeper\') && !flag.t_spoke && (flag.a1_river_map || flag.r_old_channel)',
        check: { skill: 'persuasion', dc: 12 },
        ok: { text: ['（待写）'], effects: ['flag r_dykes', 'world folk +1'], goto: 'a3r_08' },
        fail: { text: ['（待写）'], effects: ['flag t_spoke', 'hp -6'], goto: 'a3r_07' }
      },
      {
        text: '站上锅台，告诉三个县的人他肚子里是谁',
        if: '!(origin == \'wuhyun\' || origin == \'keeper\') && !flag.t_spoke && !flag.a1_river_map && !flag.r_old_channel',
        check: { skill: 'persuasion', dc: 15 },
        ok: { text: ['（待写）'], effects: ['flag r_dykes', 'world folk +1'], goto: 'a3r_08' },
        fail: { text: ['（待写）'], effects: ['flag t_spoke', 'hp -6'], goto: 'a3r_07' }
      },
      {
        text: '趁黑往年糕里拌三十斤胡椒，照样送去',
        if: '!flag.t_pepper',
        check: { skill: 'sleight', dc: 14 },
        ok: { text: ['（待写）'], effects: ['flag r_dykes', 'world folk +1'], goto: 'a3r_08' },
        fail: { text: ['（待写）'], effects: ['flag t_pepper', 'hp -6'], goto: 'a3r_07' }
      },
      {
        text: '把三万亩田按双倍价钱买下来，写欠条',
        if: '!flag.shenyan_turned',
        effects: ['gold =0', 'flag r_dykes', 'world folk +1'],
        result: ['（待写）'],
        goto: 'a3r_08'
      },
      {
        text: '叫沈砚把名册上那一行指给老太太看',
        if: 'flag.shenyan_turned',
        effects: ['flag r_dykes', 'world folk +1', 'approval shenyan +1'],
        result: ['（待写）'],
        goto: 'a3r_08'
      },
      {
        text: '让你救过的人自己躺到车轮前面',
        if: 'flag.order_safe || flag.r_street_grain || flag.changshun_saved',
        effects: ['flag r_dykes', 'world folk +1'],
        result: ['（待写）'],
        goto: 'a3r_08'
      },
      {
        text: '掀翻大车，打上去把闸砸开',
        effects: ['rep commons -2'],
        result: ['（待写）'],
        combat: {
          title: '下游大堤',
          intro: ['（待写）'],
          enemies: [{ id: 'village_militia', n: 4, name: '贺家家丁' }, { id: 'merc_captain', name: '家丁头子' }],
          specials: [
            {
              id: 'cart',
              name: '掀翻年糕车',
              desc: '三十车年糕，掀一车粘住一片人',
              check: { skill: 'athletics', dc: 14 },
              success: { text: '（待写）', applyAll: { cond: 'slowed', turns: 3 } },
              fail: { text: '（待写）' }
            }
          ],
          beats: [{ when: 'round 2', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'a3r_08' },
          lose: { effects: ['hp -6'], text: ['（待写）'], goto: 'a3r_08' }
        }
      }
    ]
  },

  a3r_08: {
    id: 'a3r_08',
    title: '你女儿叫什么',
    art: 'ev_tiger_throne',
    loc: '天楼高庙主座前',
    date: '1751年6月16日夜',
    first: ['flag cen_seated'],
    text: ['（待写）'],
    choices: [
      { text: '问他：你女儿叫什么', if: '!flag.t_r38', effects: ['flag t_r38'], result: ['（待写）'], goto: 'a3r_08' },
      {
        text: '一根一根掰开他的手，先打',
        if: '!flag.t_r38',
        result: ['（待写）'],
        combat: {
          title: '第四座石座前',
          intro: ['（待写）'],
          enemies: [{ id: 's1751_harimar_host', name: '诃利秣' }],
          specials: [
            {
              id: 'pry',
              name: '掰开他的手',
              desc: '掰开一根，他换一只手',
              check: { skill: 'athletics', dc: 14 },
              success: { text: '（待写）', applyAll: { cond: 'stunned', turns: 1 } },
              fail: { text: '（待写）' }
            }
          ],
          beats: [{ when: 'foe 50%', end: 'win', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'a3r_08', effects: ['flag t_r38'] },
          lose: { effects: ['flag t_r38', 'hp -10'], text: ['（待写）'], goto: 'a3r_08' }
        }
      },
      { text: '喊师父的左手接着写', if: '!flag.t_r38 && flag.cen_left_hand && !flag.crossed', effects: ['flag t_r38'], result: ['（待写）'], goto: 'a3r_08' },
      {
        text: '让他两个女儿自己答应一声',
        tag: '神',
        if: '!flag.t_r38 && is.god',
        effects: ['flag t_r38', 'flag harimar_daughters', 'flag r_told_names'],
        result: ['（待写）'],
        goto: 'a3r_08'
      },
      { text: '把名字告诉他：青莲，红莲', if: 'flag.t_r38', effects: ['flag harimar_daughters', 'flag r_told_names'], result: ['（待写）'], goto: 'a3r_09' },
      { text: '不告诉他：你自己想', if: 'flag.t_r38', result: ['（待写）'], goto: 'a3r_09' },
      { text: '拽住岑九：跟我走，别坐', if: 'flag.t_r38', effects: ['approval belan +1'], result: ['（待写）'], goto: 'a3r_09' }
    ]
  },

  a3r_09: {
    id: 'a3r_09',
    title: '四十门炮',
    art: 'ev_war_elephant',
    loc: '干河口',
    date: '1751年6月18日傍晚',
    first: ['level 8', 'rest long', 'quest q_main stage 6', 'quest q_accord stage 5'],
    text: ['（待写）'],
    choices: [
      { text: '把主绳在诺里科腰上缠三圈，打个死结', if: '!flag.r9_guns', effects: ['flag r9_guns', 'rep dragon +1'], result: ['（待写）'], goto: 'a3r_09' },
      {
        text: '算给她听：龙死在里面，烟河就永远干了',
        if: '!flag.r9_guns',
        check: { skill: 'persuasion', dc: 14 },
        ok: { text: ['（待写）'], goto: 'a3r_09', effects: ['flag r9_guns'] },
        fail: { text: ['（待写）'], effects: ['flag r9_guns', 'world truce -1'], goto: 'a3r_09' }
      },
      { text: '一拳打在她脸上', if: '!flag.r9_guns', effects: ['flag r9_guns', 'hp -6'], result: ['（待写）'], goto: 'a3r_09' },
      { text: '去问管火绳的韩肃：你什么时候知道的', if: '!flag.r9_guns && !flag.hansu_dead', effects: ['flag r9_guns'], result: ['（待写）'], goto: 'a3r_09' },
      { text: '去问管火绳的罗大勺：你什么时候知道的', if: '!flag.r9_guns && flag.hansu_dead', effects: ['flag r9_guns'], result: ['（待写）'], goto: 'a3r_09' },
      {
        text: '去找白苇',
        if: 'flag.r9_guns && var.r_eve < 2 && flag.baiwei_back',
        once: true,
        effects: ['var r_eve +1', 'approval baiwei +2'],
        result: ['（待写）'],
        goto: 'a3r_09'
      },
      {
        text: '去找那个陌生女子',
        if: 'flag.r9_guns && var.r_eve < 2 && !flag.baiwei_back',
        once: true,
        effects: ['var r_eve +1', 'approval baiwei +2'],
        result: ['（待写）'],
        goto: 'a3r_09'
      },
      {
        text: '替贝兰写信给埋在钻道里的朵拉',
        if: 'flag.r9_guns && var.r_eve < 2',
        once: true,
        effects: ['var r_eve +1', 'flag r_wrench_ready', 'item +s1751_dora_wrench', 'quest q_belan done'],
        result: ['（待写）'],
        goto: 'a3r_09'
      },
      {
        text: '去看韩肃教壮丁拉绳子',
        if: 'flag.r9_guns && var.r_eve < 2 && !flag.hansu_dead',
        once: true,
        effects: ['var r_eve +1', 'flag r_gloves'],
        result: ['（待写）'],
        goto: 'a3r_09'
      },
      {
        text: '把韩肃的手套戴上，去教壮丁拉绳子',
        if: 'flag.r9_guns && var.r_eve < 2 && flag.hansu_dead',
        once: true,
        effects: ['var r_eve +1', 'flag r_gloves'],
        result: ['（待写）'],
        goto: 'a3r_09'
      },
      {
        text: '坐在水坑边跟雾说话',
        if: 'flag.r9_guns && var.r_eve < 2 && flag.r_mist_friend',
        once: true,
        effects: ['var r_eve +1', 'rep spirits +1'],
        result: ['（待写）'],
        goto: 'a3r_09'
      },
      {
        text: '去见关门的那个师弟',
        tag: '出身',
        if: 'flag.r9_guns && var.r_eve < 2 && origin == \'keeper\'',
        once: true,
        effects: ['var r_eve +1', 'hp -4'],
        result: ['（待写）'],
        goto: 'a3r_09'
      },
      {
        text: '去见站在十步以外的娘',
        tag: '出身',
        if: 'flag.r9_guns && var.r_eve < 2 && origin == \'hunter\'',
        once: true,
        effects: ['var r_eve +1'],
        result: ['（待写）'],
        goto: 'a3r_09'
      },
      {
        text: '去见骡子营的弟兄',
        tag: '出身',
        if: 'flag.r9_guns && var.r_eve < 2 && origin == \'wuhyun\'',
        once: true,
        effects: ['var r_eve +1'],
        result: ['（待写）'],
        goto: 'a3r_09'
      },
      { text: '爬进他嘴里，把龙拽出来', if: 'flag.r9_guns', result: ['（待写）'], goto: 'f_r_01' },
      {
        text: '不光救龙。开三十六道闸，拆光九座庙，一个人都不淹',
        tag: '改写',
        if: 'flag.r9_guns',
        req: 'is.god || (flag.r_inside && flag.r_foxes && flag.r_dykes)',
        reqText: '需要：凿子已经送进希纳加肚子里给阿照，狐狸们答应来帮忙，下游三县肯自己开闸',
        result: ['（待写）'],
        goto: 'rw_r_01'
      },
      {
        text: '把那座庙从地里拔出来',
        tag: '神',
        if: 'flag.r9_guns && is.god',
        effects: ['unflag gd_from_a1', 'unflag gd_from_a2', 'flag gd_from_a3'],
        result: ['（待写）'],
        goto: 'gd_r_01'
      }
    ]
  },

  f_r_01: {
    id: 'f_r_01',
    title: '纤夫',
    chapter: '终章 · 共约 · 把手伸进去',
    art: 'ev_oni_fortress',
    loc: '干河口',
    date: '1751年6月18日夜',
    first: ['level 10', 'quest q_hansu done', { if: 'flag.crossed && visited.a2s_13 && !flag.hansu_dead', then: ['companion +hansu'] }],
    text: ['（待写）'],
    choices: [
      {
        text: '抱起铁链的头往后跑，绕在河口的龙牙上',
        if: '!flag.r1_done',
        check: { skill: 'athletics', dc: 14 },
        ok: {
          text: ['（待写）'],
          combat: {
            title: '干河口',
            intro: ['（待写）'],
            enemies: [{ id: 's1751_kasira_river', name: '希纳加·卡西拉' }],
            allies: [{ id: 'village_militia', n: 2, name: '拉铁链的人' }],
            rounds: 4,
            roundsOutcome: 'win',
            specials: [
              {
                id: 'tooth',
                name: '再绕一条铁链到龙牙上',
                desc: '龙牙在河床里长了八千年，谁也拔不动',
                check: { skill: 'athletics', dc: 15 },
                success: { text: '（待写）', applyAll: { cond: 'stunned', turns: 1 } },
                fail: { text: '（待写）' }
              }
            ],
            beats: [{ when: 'round 3', dmgParty: '2d6', text: ['（待写）'] }],
            fleeable: false,
            win: { text: ['（待写）'], goto: 'f_r_01', effects: ['flag r1_done'] },
            lose: { effects: ['flag r1_done', 'hp -10'], text: ['（待写）'], goto: 'f_r_01' }
          }
        },
        fail: {
          text: ['（待写）'],
          effects: ['hp -8'],
          combat: {
            title: '干河口',
            intro: ['（待写）'],
            enemies: [{ id: 's1751_kasira_river', name: '希纳加·卡西拉' }],
            allies: [{ id: 'village_militia', n: 2, name: '拉铁链的人' }],
            rounds: 4,
            roundsOutcome: 'win',
            specials: [
              {
                id: 'tooth',
                name: '再绕一条铁链到龙牙上',
                desc: '龙牙在河床里长了八千年，谁也拔不动',
                check: { skill: 'athletics', dc: 15 },
                success: { text: '（待写）', applyAll: { cond: 'stunned', turns: 1 } },
                fail: { text: '（待写）' }
              }
            ],
            beats: [{ when: 'round 3', dmgParty: '2d6', text: ['（待写）'] }],
            fleeable: false,
            win: { text: ['（待写）'], goto: 'f_r_01', effects: ['flag r1_done'] },
            lose: { effects: ['flag r1_done', 'hp -10'], text: ['（待写）'], goto: 'f_r_01' }
          }
        }
      },
      {
        text: '叫活人退后，让雾站到最前面去拉',
        if: '!flag.r1_done',
        effects: [{ if: 'flag.r_mist_burnt', then: ['world folk -1'] }],
        result: ['（待写）'],
        combat: {
          title: '干河口',
          intro: ['（待写）'],
          enemies: [{ id: 's1751_kasira_river', name: '希纳加·卡西拉' }],
          allies: [{ id: 'village_militia', n: 2, name: '拉铁链的人' }],
          rounds: 4,
          roundsOutcome: 'win',
          specials: [
            {
              id: 'tooth',
              name: '再绕一条铁链到龙牙上',
              desc: '龙牙在河床里长了八千年，谁也拔不动',
              check: { skill: 'athletics', dc: 15 },
              success: { text: '（待写）', applyAll: { cond: 'stunned', turns: 1 } },
              fail: { text: '（待写）' }
            }
          ],
          beats: [{ when: 'round 3', dmgParty: '2d6', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'f_r_01', effects: ['flag r1_done'] },
          lose: { effects: ['flag r1_done', 'hp -10'], text: ['（待写）'], goto: 'f_r_01' }
        }
      },
      {
        text: '踩着绷直的铁链跑上去，钩住他的下巴',
        if: '!flag.r1_done && flag.r_dragon_used',
        check: { skill: 'acrobatics', dc: 13, alt: ['athletics'] },
        ok: {
          text: ['（待写）'],
          effects: ['flag r_jaw_hooked'],
          combat: {
            title: '干河口',
            intro: ['（待写）'],
            enemies: [{ id: 's1751_kasira_river', name: '希纳加·卡西拉' }],
            allies: [{ id: 'village_militia', n: 2, name: '拉铁链的人' }],
            rounds: 4,
            roundsOutcome: 'win',
            specials: [
              {
                id: 'tooth',
                name: '再绕一条铁链到龙牙上',
                desc: '龙牙在河床里长了八千年，谁也拔不动',
                check: { skill: 'athletics', dc: 15 },
                success: { text: '（待写）', applyAll: { cond: 'stunned', turns: 1 } },
                fail: { text: '（待写）' }
              }
            ],
            beats: [{ when: 'round 3', dmgParty: '2d6', text: ['（待写）'] }],
            fleeable: false,
            win: { text: ['（待写）'], goto: 'f_r_01', effects: ['flag r1_done'] },
            lose: { effects: ['flag r1_done', 'hp -10'], text: ['（待写）'], goto: 'f_r_01' }
          }
        },
        fail: {
          text: ['（待写）'],
          effects: ['hp -12'],
          combat: {
            title: '干河口',
            intro: ['（待写）'],
            enemies: [{ id: 's1751_kasira_river', name: '希纳加·卡西拉' }],
            allies: [{ id: 'village_militia', n: 2, name: '拉铁链的人' }],
            rounds: 4,
            roundsOutcome: 'win',
            specials: [
              {
                id: 'tooth',
                name: '再绕一条铁链到龙牙上',
                desc: '龙牙在河床里长了八千年，谁也拔不动',
                check: { skill: 'athletics', dc: 15 },
                success: { text: '（待写）', applyAll: { cond: 'stunned', turns: 1 } },
                fail: { text: '（待写）' }
              }
            ],
            beats: [{ when: 'round 3', dmgParty: '2d6', text: ['（待写）'] }],
            fleeable: false,
            win: { text: ['（待写）'], goto: 'f_r_01', effects: ['flag r1_done'] },
            lose: { effects: ['flag r1_done', 'hp -10'], text: ['（待写）'], goto: 'f_r_01' }
          }
        }
      },
      {
        text: '踩着绷直的铁链跑上去，钩住他的下巴',
        if: '!flag.r1_done && !flag.r_dragon_used',
        check: { skill: 'acrobatics', dc: 16, alt: ['athletics'] },
        ok: {
          text: ['（待写）'],
          effects: ['flag r_jaw_hooked'],
          combat: {
            title: '干河口',
            intro: ['（待写）'],
            enemies: [{ id: 's1751_kasira_river', name: '希纳加·卡西拉' }],
            allies: [{ id: 'village_militia', n: 2, name: '拉铁链的人' }],
            rounds: 4,
            roundsOutcome: 'win',
            specials: [
              {
                id: 'tooth',
                name: '再绕一条铁链到龙牙上',
                desc: '龙牙在河床里长了八千年，谁也拔不动',
                check: { skill: 'athletics', dc: 15 },
                success: { text: '（待写）', applyAll: { cond: 'stunned', turns: 1 } },
                fail: { text: '（待写）' }
              }
            ],
            beats: [{ when: 'round 3', dmgParty: '2d6', text: ['（待写）'] }],
            fleeable: false,
            win: { text: ['（待写）'], goto: 'f_r_01', effects: ['flag r1_done'] },
            lose: { effects: ['flag r1_done', 'hp -10'], text: ['（待写）'], goto: 'f_r_01' }
          }
        },
        fail: {
          text: ['（待写）'],
          effects: ['hp -12'],
          combat: {
            title: '干河口',
            intro: ['（待写）'],
            enemies: [{ id: 's1751_kasira_river', name: '希纳加·卡西拉' }],
            allies: [{ id: 'village_militia', n: 2, name: '拉铁链的人' }],
            rounds: 4,
            roundsOutcome: 'win',
            specials: [
              {
                id: 'tooth',
                name: '再绕一条铁链到龙牙上',
                desc: '龙牙在河床里长了八千年，谁也拔不动',
                check: { skill: 'athletics', dc: 15 },
                success: { text: '（待写）', applyAll: { cond: 'stunned', turns: 1 } },
                fail: { text: '（待写）' }
              }
            ],
            beats: [{ when: 'round 3', dmgParty: '2d6', text: ['（待写）'] }],
            fleeable: false,
            win: { text: ['（待写）'], goto: 'f_r_01', effects: ['flag r1_done'] },
            lose: { effects: ['flag r1_done', 'hp -10'], text: ['（待写）'], goto: 'f_r_01' }
          }
        }
      },
      {
        text: '叫贺老太太把三车年糕全倒进他嘴里',
        if: '!flag.r1_done && flag.r_dykes',
        effects: ['flag r_jaw_hooked'],
        result: ['（待写）'],
        combat: {
          title: '干河口',
          intro: ['（待写）'],
          enemies: [{ id: 's1751_kasira_river', name: '希纳加·卡西拉' }],
          allies: [{ id: 'village_militia', n: 2, name: '拉铁链的人' }],
          rounds: 4,
          roundsOutcome: 'win',
          specials: [
            {
              id: 'tooth',
              name: '再绕一条铁链到龙牙上',
              desc: '龙牙在河床里长了八千年，谁也拔不动',
              check: { skill: 'athletics', dc: 15 },
              success: { text: '（待写）', applyAll: { cond: 'stunned', turns: 1 } },
              fail: { text: '（待写）' }
            }
          ],
          beats: [{ when: 'round 3', dmgParty: '2d6', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'f_r_01', effects: ['flag r1_done'] },
          lose: { effects: ['flag r1_done', 'hp -10'], text: ['（待写）'], goto: 'f_r_01' }
        }
      },
      {
        text: '把卖身契撕了，撒进河床',
        tag: '出身',
        if: 'flag.r1_done && origin == \'keeper\'',
        effects: ['quest q_keeper done'],
        result: ['（待写）'],
        goto: 'f_r_02'
      },
      {
        text: '拿卖身契裹住铁链当垫手布',
        tag: '出身',
        if: 'flag.r1_done && origin == \'keeper\'',
        effects: ['quest q_keeper done'],
        result: ['（待写）'],
        goto: 'f_r_02'
      },
      { text: '喊一声：娘', tag: '出身', if: 'flag.r1_done && origin == \'hunter\'', effects: ['quest q_hunter done'], result: ['（待写）'], goto: 'f_r_02' },
      {
        text: '叫诺里科套上挽具，拉',
        tag: '出身',
        if: 'flag.r1_done && origin == \'wuhyun\'',
        effects: ['quest q_wuhyun done'],
        result: ['（待写）'],
        goto: 'f_r_02'
      },
      {
        text: '站到诺里科旁边，跟她一起拉',
        tag: '出身',
        if: 'flag.r1_done && origin == \'wuhyun\'',
        effects: ['quest q_wuhyun done'],
        result: ['（待写）'],
        goto: 'f_r_02'
      }
    ]
  },

  f_r_02: {
    id: 'f_r_02',
    title: '一千张嘴',
    art: 'ev_feyforest',
    loc: '干河口',
    date: '1751年6月18日夜',
    first: ['flag baiwei_back'],
    text: ['（待写）'],
    choices: [
      { text: '冲狐狸们喊：一起下令！', if: 'flag.r_foxes', result: ['（待写）'], goto: 'f_r_03' },
      { text: '叫白苇变成那个三岁的少爷', if: '!flag.r_foxes', effects: ['hp -6', 'approval baiwei +2'], result: ['（待写）'], goto: 'f_r_03' },
      {
        text: '不管他说什么，拿胳膊肘往前爬',
        check: { abil: 'con', save: true, dc: 16 },
        ok: { text: ['（待写）'], goto: 'f_r_03' },
        fail: { text: ['（待写）'], effects: ['hp -10'], goto: 'f_r_03' }
      },
      { text: '跪着跟他说：那天晚上我喊的是停', if: 'flag.kasira_dignity', result: ['（待写）'], goto: 'f_r_03' },
      { text: '站着，从八万个跪着的人中间走过去', tag: '神', if: 'is.god', result: ['（待写）'], goto: 'f_r_03' }
    ]
  },

  f_r_03: {
    id: 'f_r_03',
    title: '把手伸进去',
    art: 'ev_dragon_fly',
    loc: '他的嘴里',
    date: '1751年6月18日夜',
    text: ['（待写）'],
    choices: [
      {
        text: '抓住伸过来的那只手，一起往外拽',
        if: '!flag.t_r3f && flag.r_gloves && flag.r_wrench_ready',
        result: ['（待写）'],
        combat: {
          title: '他的嘴里',
          intro: ['（待写）'],
          enemies: [{ id: 's1751_kasira_river', name: '希纳加的喉咙', hpMult: 0.5 }],
          specials: [
            {
              id: 'horn_1',
              name: '抓住龙角，往外拽',
              desc: '第一下，先把它从肉里拔松',
              check: { skill: 'athletics', dc: 14 },
              success: { text: '（待写）', dmgAll: '4d8' },
              fail: { text: '（待写）' }
            },
            {
              id: 'horn_2',
              name: '跟阿照一起拽',
              desc: '她在里面推，你在外面拉',
              check: { skill: 'athletics', dc: 14 },
              success: { text: '（待写）', dmgAll: '5d8' },
              fail: { text: '（待写）' }
            },
            {
              id: 'horn_3',
              name: '喊号子，最后一下',
              desc: '绳子那头的人跟你一起使劲',
              check: { skill: 'athletics', dc: 14 },
              success: { text: '（待写）', dmgAll: '6d8' },
              fail: { text: '（待写）' }
            },
            { id: 'wrench', name: '拿扳手撑住他的牙', desc: '朵拉的扳手，卡得住钻机，就卡得住他的牙', success: { text: '（待写）', applyAll: { cond: 'stunned', turns: 1 } } }
          ],
          beats: [{ when: 'foe 40%', dmgParty: '1d10', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'f_r_03', effects: ['flag t_r3f'] },
          lose: { effects: ['flag t_r3f', 'hp -10'], text: ['（待写）'], goto: 'f_r_03' }
        }
      },
      {
        text: '抓住伸过来的那只手，一起往外拽',
        if: '!flag.t_r3f && flag.r_gloves && !flag.r_wrench_ready',
        result: ['（待写）'],
        combat: {
          title: '他的嘴里',
          intro: ['（待写）'],
          enemies: [{ id: 's1751_kasira_river', name: '希纳加的喉咙', hpMult: 0.5 }],
          specials: [
            {
              id: 'horn_1',
              name: '抓住龙角，往外拽',
              desc: '第一下，先把它从肉里拔松',
              check: { skill: 'athletics', dc: 14 },
              success: { text: '（待写）', dmgAll: '4d8' },
              fail: { text: '（待写）' }
            },
            {
              id: 'horn_2',
              name: '跟阿照一起拽',
              desc: '她在里面推，你在外面拉',
              check: { skill: 'athletics', dc: 14 },
              success: { text: '（待写）', dmgAll: '5d8' },
              fail: { text: '（待写）' }
            },
            {
              id: 'horn_3',
              name: '喊号子，最后一下',
              desc: '绳子那头的人跟你一起使劲',
              check: { skill: 'athletics', dc: 14 },
              success: { text: '（待写）', dmgAll: '6d8' },
              fail: { text: '（待写）' }
            }
          ],
          beats: [{ when: 'foe 40%', dmgParty: '1d10', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'f_r_03', effects: ['flag t_r3f'] },
          lose: { effects: ['flag t_r3f', 'hp -10'], text: ['（待写）'], goto: 'f_r_03' }
        }
      },
      {
        text: '抓住伸过来的那只手，一起往外拽',
        if: '!flag.t_r3f && !flag.r_gloves && flag.r_wrench_ready',
        result: ['（待写）'],
        combat: {
          title: '他的嘴里',
          intro: ['（待写）'],
          enemies: [{ id: 's1751_kasira_river', name: '希纳加的喉咙', hpMult: 0.5 }],
          specials: [
            {
              id: 'horn_1',
              name: '抓住龙角，往外拽',
              desc: '第一下，先把它从肉里拔松',
              check: { skill: 'athletics', dc: 17 },
              success: { text: '（待写）', dmgAll: '4d8' },
              fail: { text: '（待写）' }
            },
            {
              id: 'horn_2',
              name: '跟阿照一起拽',
              desc: '她在里面推，你在外面拉',
              check: { skill: 'athletics', dc: 17 },
              success: { text: '（待写）', dmgAll: '5d8' },
              fail: { text: '（待写）' }
            },
            {
              id: 'horn_3',
              name: '喊号子，最后一下',
              desc: '绳子那头的人跟你一起使劲',
              check: { skill: 'athletics', dc: 17 },
              success: { text: '（待写）', dmgAll: '6d8' },
              fail: { text: '（待写）' }
            },
            { id: 'wrench', name: '拿扳手撑住他的牙', desc: '朵拉的扳手，卡得住钻机，就卡得住他的牙', success: { text: '（待写）', applyAll: { cond: 'stunned', turns: 1 } } }
          ],
          beats: [{ when: 'foe 40%', dmgParty: '1d10', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'f_r_03', effects: ['flag t_r3f'] },
          lose: { effects: ['flag t_r3f', 'hp -10'], text: ['（待写）'], goto: 'f_r_03' }
        }
      },
      {
        text: '抓住伸过来的那只手，一起往外拽',
        if: '!flag.t_r3f && !flag.r_gloves && !flag.r_wrench_ready',
        result: ['（待写）'],
        combat: {
          title: '他的嘴里',
          intro: ['（待写）'],
          enemies: [{ id: 's1751_kasira_river', name: '希纳加的喉咙', hpMult: 0.5 }],
          specials: [
            {
              id: 'horn_1',
              name: '抓住龙角，往外拽',
              desc: '第一下，先把它从肉里拔松',
              check: { skill: 'athletics', dc: 17 },
              success: { text: '（待写）', dmgAll: '4d8' },
              fail: { text: '（待写）' }
            },
            {
              id: 'horn_2',
              name: '跟阿照一起拽',
              desc: '她在里面推，你在外面拉',
              check: { skill: 'athletics', dc: 17 },
              success: { text: '（待写）', dmgAll: '5d8' },
              fail: { text: '（待写）' }
            },
            {
              id: 'horn_3',
              name: '喊号子，最后一下',
              desc: '绳子那头的人跟你一起使劲',
              check: { skill: 'athletics', dc: 17 },
              success: { text: '（待写）', dmgAll: '6d8' },
              fail: { text: '（待写）' }
            }
          ],
          beats: [{ when: 'foe 40%', dmgParty: '1d10', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'f_r_03', effects: ['flag t_r3f'] },
          lose: { effects: ['flag t_r3f', 'hp -10'], text: ['（待写）'], goto: 'f_r_03' }
        }
      },
      {
        text: '下最后一道令：谁的令都别听，我的也别听',
        if: 'flag.t_r3f',
        effects: ['unflag kasira_dead', 'unflag kasira_barks', 'flag kasira_free'],
        result: ['（待写）'],
        goto: 'f_r_04'
      },
      {
        text: '捡起他的围裙问他：你自己想干什么',
        if: 'flag.t_r3f',
        effects: ['unflag kasira_dead', 'unflag kasira_barks', 'flag kasira_free', 'rep spirits +1'],
        result: ['（待写）'],
        goto: 'f_r_04'
      },
      { text: '杀了他', if: 'flag.t_r3f', effects: ['unflag kasira_free', 'unflag kasira_barks', 'flag kasira_dead'], result: ['（待写）'], goto: 'f_r_04' },
      {
        text: '让他把那声狗叫还给你，叫完滚',
        if: 'flag.t_r3f',
        effects: ['unflag kasira_free', 'unflag kasira_dead', 'flag kasira_barks'],
        result: ['（待写）'],
        goto: 'f_r_04'
      }
    ]
  },

  f_r_04: {
    id: 'f_r_04',
    title: '拆庙',
    art: 'ev_high_temple_in_distance',
    loc: '天楼高庙',
    date: '1751年6月19日天亮',
    first: ['world wards =0', 'world tide =8', 'quest q_temples stage 6'],
    text: ['（待写）'],
    choices: [
      { text: '先敲钟，叫半城的人上高处', if: '!flag.t_r4f', effects: ['flag t_r4f', 'world folk +1'], result: ['（待写）'], goto: 'f_r_04' },
      { text: '先冲进去，把岑九从第九座里背出来', if: '!flag.t_r4f', effects: ['flag t_r4f'], result: ['（待写）'], goto: 'f_r_04' },
      {
        text: '冲龙喊：等我数完三百个数',
        if: '!flag.t_r4f && flag.r_dragon_yes',
        check: { skill: 'persuasion', dc: 13 },
        ok: { text: ['（待写）'], effects: ['flag t_r4f', 'world folk +1'], goto: 'f_r_04' },
        fail: { text: ['（待写）'], goto: 'f_r_04', effects: ['flag t_r4f'] }
      },
      {
        text: '冲龙喊：等我数完三百个数',
        if: '!flag.t_r4f && !flag.r_dragon_yes',
        check: { skill: 'persuasion', dc: 17 },
        ok: { text: ['（待写）'], effects: ['flag t_r4f', 'world folk +1'], goto: 'f_r_04' },
        fail: { text: ['（待写）'], goto: 'f_r_04', effects: ['flag t_r4f'] }
      },
      { text: '大声喊她的名字：阿照！', if: 'flag.t_r4f', effects: ['flag azhao_goodbye'], result: ['（待写）'], goto: 'end_r' },
      { text: '敲两长一短，不说话', if: 'flag.t_r4f', effects: ['flag azhao_goodbye'], result: ['（待写）'], goto: 'end_r' },
      { text: '把一碗粥递过去', if: 'flag.t_r4f', effects: ['flag azhao_goodbye'], result: ['（待写）'], goto: 'end_r' }
    ]
  },

  end_r: {
    id: 'end_r',
    title: '渡口',
    chapter: '结局 · 渡口',
    art: 'ev_treasure_fleet_ship',
    loc: '烟河下游',
    date: '1759年夏',
    first: ['flag fin_r', 'quest q_main done', 'quest q_accord done', 'quest q_temples done'],
    text: ['（待写）'],
    choices: [
      { text: '告诉他：一碗饭，上岸吃', result: ['（待写）'], goto: 'end_r_b' },
      { text: '看看他的脚，从舱里翻出一只靴子递过去', if: 'flag.r_boy_lives', result: ['（待写）'], goto: 'end_r_b' },
      { text: '什么也不说，把桨分给他一把', result: ['（待写）'], goto: 'end_r_b' }
    ]
  },

  end_r_b: {
    id: 'end_r_b',
    title: '渡口',
    loc: '烟河下游',
    date: '1759年夏',
    text: ['（待写）'],
    ending: 'the_ferry'
  }
};
