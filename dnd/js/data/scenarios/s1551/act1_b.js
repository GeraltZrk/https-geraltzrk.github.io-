export const SCENES = {
  a1_12: {
    id: 'a1_12',
    title: '全城朝你跪下',
    art: 'ev_elephants_and_peasants',
    loc: '雄流城正门',
    date: '1555年2月，将近正午',
    text: ['（待写）'],
    first: ['codex s1551_dhenijansar', 'codex s1551_raj'],
    choices: [
      { text: '把跪着的人一个一个扶起来：光照的是所有人', effects: ['rep faithful +1', 'world peril +1', 'flag bully_half'], result: ['（待写）'], goto: 'a1_13' },
      { text: '指着王宫喊：光是来看你们王后的！', effects: ['rep raj +1', 'world peril +1', 'flag bully_half'], result: ['（待写）'], goto: 'a1_13' },
      { text: '叫仇人当着全队敬礼，当场数清克扣的军饷', effects: ['rep legion +1', 'gold +40', 'world peril +1', 'flag bully_half'], result: ['（待写）'], goto: 'a1_13' },
      {
        text: '把骨头弹进他领口里',
        check: { skill: 'sleight', dc: 14, mods: [{ if: 'world.peril >= 3', n: -2, why: '盯着你的人太多' }] },
        ok: { text: ['（待写）'], effects: ['flag bully_half'], goto: 'a1_13' },
        fail: { text: ['（待写）'], effects: ['world peril +1', 'flag bully_half'], goto: 'a1_13' }
      },
      { text: '钻进旁边的菜车里，拿白菜盖住自己', result: ['（待写）'], goto: 'a1_13' },
      { text: '从他身边走过去', tag: '神', if: 'is.god', effects: ['flag a1_12_tigers', 'flag bully_half'], result: ['（待写）'], goto: 'a1_13' }
    ]
  },

  a1_13: {
    id: 'a1_13',
    title: '六双靴子',
    art: 'ev_female_spy',
    loc: '雄流城，王后的暗室',
    date: '1555年2月，夜',
    text: ['（待写）'],
    first: ['codex s1551_jira', 'codex s1551_claw', 'codex s1551_philosophy'],
    choices: [
      {
        text: '咬住帘子，一声不出',
        if: '!flag.a1_13_alone',
        check: { abil: 'con', save: true, dc: 12, mods: [{ if: 'world.peril >= 3', n: -2, why: '盯着你的人太多' }] },
        ok: { text: ['（待写）'], effects: ['flag a1_13_alone'], goto: 'a1_13' },
        fail: { text: ['（待写）'], effects: ['flag a1_13_alone', 'hp -3'], goto: 'a1_13' }
      },
      { text: '隔着帘子，拿刀尖顶住阇耶僧的肚子', if: '!flag.a1_13_alone', effects: ['flag a1_13_alone', 'rep claw -1'], result: ['（待写）'], goto: 'a1_13' },
      { text: '掀开帘子走出来：您踩着我了', if: '!flag.a1_13_alone', effects: ['flag a1_13_alone'], result: ['（待写）'], goto: 'a1_13' },
      { text: '向王后要第六双靴子，送回塞利姆家里去', if: 'flag.a1_13_alone', once: true, effects: ['flag a1_13_boots'], result: ['（待写）'] },
      { text: '把指骨放在王后手心里', if: 'flag.a1_13_alone', effects: ['flag queen_pact', 'rep raj +1'], result: ['（待写）'], goto: 'a1_14' },
      { text: '求她别当众说破：三万豺狼人会先死', if: 'flag.a1_13_alone', effects: ['rep faithful +1'], result: ['（待写）'], goto: 'a1_14' },
      { text: '跟她换东西：六条人命的军令在哪里？', if: 'flag.a1_13_alone', effects: ['rep legion +1', 'flag a1_13_seal'], result: ['（待写）'], goto: 'a1_14' },
      { text: '脱下自己的靴子，摆到第七双的位置上', if: 'flag.a1_13_alone', effects: ['hp -1', 'rep raj +1'], result: ['（待写）'], goto: 'a1_14' }
    ]
  },

  a1_14: {
    id: 'a1_14',
    title: '夜宴',
    art: 'ev_tiger_throne',
    loc: '雄流城，黄金宫',
    date: '1555年2月，第二天夜里',
    text: ['（待写）'],
    first: ['codex s1551_hemantsen'],
    choices: [
      { text: '攥死骨头，不让先知点灯', effects: ['flag banquet_clench', 'world peril +1', 'rep raj +1', 'world realm +1'], result: ['（待写）'], goto: 'a1_15' },
      { text: '掰开贾希德的小指头，抢先喊：万族皆可承光！', effects: ['rep faithful +1', 'world realm -1'], result: ['（待写）'], goto: 'a1_15' },
      { text: '甩开贾希德，趁灯灭溜出去换掉西门的岗', effects: ['rep legion +1', 'world realm -1'], result: ['（待写）'], goto: 'a1_15' },
      { text: '谁的话都不听，攥一半', effects: ['flag banquet_clench', 'world peril +1'], result: ['（待写）'], goto: 'a1_15' },
      {
        text: '攥紧骨头，请先知背达里安抄过的最后一句',
        tag: '出身',
        if: 'origin == \'book\'',
        effects: ['flag banquet_clench', 'world peril +1', 'rep raj +1'],
        result: ['（待写）'],
        goto: 'a1_15'
      },
      {
        text: '等先知把灯灭了，说：我来点',
        tag: '神',
        if: 'is.god',
        effects: ['flag banquet_clench', 'rep raj +1', 'world realm +1'],
        result: ['（待写）'],
        goto: 'a1_15'
      }
    ]
  },

  a1_15: {
    id: 'a1_15',
    title: '是谁让你端来的',
    loc: '雄流城，黄金宫',
    date: '1555年2月，同一夜',
    text: ['（待写）'],
    choices: [
      { text: '答：迦摩罗', effects: ['flag named_kamala', 'approval kamala -1'], result: ['（待写）'], goto: 'a1_16' },
      { text: '答：贾希德。你也有当众认账的一天', effects: ['flag named_jahid'], result: ['（待写）'], goto: 'a1_16' },
      { text: '答：先知', effects: ['flag named_prophet', 'rep faithful -1'], result: ['（待写）'], goto: 'a1_16' },
      { text: '答：阇耶僧。昨晚他说再查就要王后的命', effects: ['flag named_claw', 'rep claw -1'], result: ['（待写）'], goto: 'a1_16' },
      { text: '不肯答：说出谁，今晚两边就得打起来', effects: ['flag named_none'], result: ['（待写）'], goto: 'a1_16' },
      {
        text: '按住王后的肚子：不许死',
        tag: '神',
        if: 'is.god',
        effects: [
          'unflag gd_from_a1',
          'unflag gd_from_a2',
          'unflag gd_from_a3',
          'unflag gd_from_f',
          'flag gd_from_a1',
          'flag queen_saved',
          'flag rt_h',
          'unflag rt_l',
          'unflag rt_d'
        ],
        result: ['（待写）'],
        goto: 'gd_h_01'
      }
    ]
  },

  a1_16: {
    id: 'a1_16',
    title: '只能带一个人飞',
    art: 'ev_harpy_town',
    loc: '雄流城，黄金宫宫顶',
    date: '1555年2月，同一夜',
    text: ['（待写）'],
    choices: [
      {
        text: '叫莱耶娜带走阿班：六个死人只剩他能作证',
        if: 'world.peril < 4',
        result: ['（待写）'],
        combat: {
          title: '宫顶上的卫兵',
          intro: ['（待写）'],
          enemies: [{ id: 'man_at_arms', n: 2, name: '宫廷卫兵' }, { id: 'archer', name: '宫廷弓手' }],
          specials: [
            {
              id: 'roof_tiles',
              name: '掀瓦',
              desc: '掀起一排琉璃瓦，朝卫兵脚下推过去',
              check: { skill: 'athletics', dc: 13 },
              success: { text: '（待写）', dmgAll: '2d8', type: 'bludgeoning', applyAll: { cond: 'prone', turns: 1 } },
              fail: { text: '（待写）' }
            }
          ],
          fleeable: false,
          win: { effects: ['flag kamala_hurt', 'companion -kamala', 'gold -40'], text: ['（待写）'], goto: 'a1_17' },
          lose: { effects: ['flag kamala_hurt', 'companion -kamala', 'gold -40', 'hp -10'], text: ['（待写）'], goto: 'a1_17' }
        }
      },
      {
        text: '叫莱耶娜带走阿班：六个死人只剩他能作证（卫兵多了一倍）',
        if: 'world.peril >= 4',
        result: ['（待写）'],
        combat: {
          title: '宫顶上的卫兵',
          intro: ['（待写）'],
          enemies: [{ id: 'man_at_arms', n: 4, name: '宫廷卫兵' }, { id: 'archer', name: '宫廷弓手' }],
          specials: [
            {
              id: 'roof_tiles',
              name: '掀瓦',
              desc: '掀起一排琉璃瓦，朝卫兵脚下推过去',
              check: { skill: 'athletics', dc: 13 },
              success: { text: '（待写）', dmgAll: '2d8', type: 'bludgeoning', applyAll: { cond: 'prone', turns: 1 } },
              fail: { text: '（待写）' }
            }
          ],
          fleeable: false,
          win: { effects: ['flag kamala_hurt', 'companion -kamala', 'gold -40'], text: ['（待写）'], goto: 'a1_17' },
          lose: { effects: ['flag kamala_hurt', 'companion -kamala', 'gold -40', 'hp -10'], text: ['（待写）'], goto: 'a1_17' }
        }
      },
      {
        text: '叫莱耶娜带走迦摩罗：三百个孩子靠她活命',
        if: 'world.peril < 4',
        result: ['（待写）'],
        combat: {
          title: '宫顶上的卫兵',
          intro: ['（待写）'],
          enemies: [{ id: 'man_at_arms', n: 2, name: '宫廷卫兵' }, { id: 'archer', name: '宫廷弓手' }],
          specials: [
            {
              id: 'roof_tiles',
              name: '掀瓦',
              desc: '掀起一排琉璃瓦，朝卫兵脚下推过去',
              check: { skill: 'athletics', dc: 13 },
              success: { text: '（待写）', dmgAll: '2d8', type: 'bludgeoning', applyAll: { cond: 'prone', turns: 1 } },
              fail: { text: '（待写）' }
            }
          ],
          fleeable: false,
          win: { effects: ['flag groom_dead', 'gold -40'], text: ['（待写）'], goto: 'a1_17' },
          lose: { effects: ['flag groom_dead', 'gold -40', 'hp -10'], text: ['（待写）'], goto: 'a1_17' }
        }
      },
      {
        text: '叫莱耶娜带走迦摩罗：三百个孩子靠她活命（卫兵多了一倍）',
        if: 'world.peril >= 4',
        result: ['（待写）'],
        combat: {
          title: '宫顶上的卫兵',
          intro: ['（待写）'],
          enemies: [{ id: 'man_at_arms', n: 4, name: '宫廷卫兵' }, { id: 'archer', name: '宫廷弓手' }],
          specials: [
            {
              id: 'roof_tiles',
              name: '掀瓦',
              desc: '掀起一排琉璃瓦，朝卫兵脚下推过去',
              check: { skill: 'athletics', dc: 13 },
              success: { text: '（待写）', dmgAll: '2d8', type: 'bludgeoning', applyAll: { cond: 'prone', turns: 1 } },
              fail: { text: '（待写）' }
            }
          ],
          fleeable: false,
          win: { effects: ['flag groom_dead', 'gold -40'], text: ['（待写）'], goto: 'a1_17' },
          lose: { effects: ['flag groom_dead', 'gold -40', 'hp -10'], text: ['（待写）'], goto: 'a1_17' }
        }
      },
      { text: '说：带我走', effects: ['flag groom_dead', 'flag kamala_hurt', 'companion -kamala'], result: ['（待写）'], goto: 'a1_17' },
      { text: '朝院子里吼：军团的，上房顶！', effects: ['rep legion +1', 'rep raj -2', 'hp -4', 'gold -40'], result: ['（待写）'], goto: 'a1_17' },
      {
        text: '攥紧骨头朝先知走过去：莱耶娜，跑两趟！',
        check: { abil: 'con', save: true, dc: 14, mods: [{ if: 'world.peril >= 3', n: -2, why: '盯着你的人太多' }] },
        ok: { text: ['（待写）'], effects: ['hp -8', 'world peril +1', 'gold -40'], goto: 'a1_17' },
        fail: { text: ['（待写）'], effects: ['flag groom_dead', 'hp -8', 'world peril +1', 'gold -40'], goto: 'a1_17' }
      }
    ]
  },

  a1_17: {
    id: 'a1_17',
    title: '这一碗没有下药',
    loc: '雄流城外的破庙',
    date: '1555年秋',
    text: ['（待写）'],
    first: ['rest short', 'world peril -1', { if: '!party.kamala', then: ['companion +kamala'] }],
    choices: [
      {
        text: '端起药碗一口喝干',
        if: '!flag.kamala_trust',
        effects: ['flag kamala_trust', 'flag kamala_trust', 'item +s1551_autopsy', 'quest q_kamala stage 2'],
        result: ['（待写）'],
        goto: 'a1_17'
      },
      {
        text: '你先喝一半，另一半推给她',
        if: '!flag.kamala_trust',
        effects: ['flag kamala_trust', 'flag kamala_trust', 'item +s1551_autopsy', 'quest q_kamala stage 2'],
        result: ['（待写）'],
        goto: 'a1_17'
      },
      {
        text: '不喝，爬到房梁上去',
        if: '!flag.kamala_trust',
        effects: ['flag kamala_trust', 'hp -8', 'flag kamala_left', 'companion -kamala'],
        result: ['（待写）'],
        goto: 'a1_18'
      },
      {
        text: '砸了碗，拿碎片抵着她：谁毒死的王后，说！',
        if: '!flag.kamala_trust',
        check: { skill: 'intimidation', dc: 13, mods: [{ if: 'world.peril >= 3', n: -2, why: '盯着你的人太多' }] },
        ok: {
          text: ['（待写）'],
          combat: {
            title: '搜兵踹开了庙门',
            intro: ['（待写）'],
            enemies: [{ id: 'man_at_arms', n: 2, name: '搜兵' }],
            specials: [
              {
                id: 'clay_idol',
                name: '推倒泥菩萨',
                desc: '把一人高的泥菩萨朝门口推倒',
                check: { skill: 'athletics', dc: 13 },
                success: { text: '（待写）', dmgAll: '2d8', type: 'bludgeoning', applyAll: { cond: 'prone', turns: 1 } },
                fail: { text: '（待写）' }
              }
            ],
            fleeable: false,
            win: { effects: ['flag kamala_trust', 'flag kamala_trust', 'flag kamala_left', 'companion -kamala'], text: ['（待写）'], goto: 'a1_18' },
            lose: { effects: ['flag kamala_trust', 'flag kamala_trust', 'flag kamala_left', 'companion -kamala', 'hp -6'], text: ['（待写）'], goto: 'a1_18' }
          }
        },
        fail: {
          text: ['（待写）'],
          combat: {
            title: '搜兵踹开了庙门',
            intro: ['（待写）'],
            enemies: [{ id: 'man_at_arms', n: 2, name: '搜兵' }],
            specials: [
              {
                id: 'clay_idol',
                name: '推倒泥菩萨',
                desc: '把一人高的泥菩萨朝门口推倒',
                check: { skill: 'athletics', dc: 13 },
                success: { text: '（待写）', dmgAll: '2d8', type: 'bludgeoning', applyAll: { cond: 'prone', turns: 1 } },
                fail: { text: '（待写）' }
              }
            ],
            fleeable: false,
            win: { effects: ['flag kamala_trust', 'flag kamala_trust', 'flag kamala_left', 'companion -kamala'], text: ['（待写）'], goto: 'a1_18' },
            lose: { effects: ['flag kamala_trust', 'flag kamala_trust', 'flag kamala_left', 'companion -kamala', 'hp -6'], text: ['（待写）'], goto: 'a1_18' }
          }
        }
      },
      { text: '把验尸稿收好，谁都不给', if: 'flag.kamala_trust', effects: ['rep faithful +1'], result: ['（待写）'], goto: 'a1_18' },
      { text: '抄一份验尸稿，今晚就送给国王', if: 'flag.kamala_trust', effects: ['rep raj +1', 'gold +50', 'flag a1_17_king'], result: ['（待写）'], goto: 'a1_18' },
      { text: '抄一份送给贾希德，跟他换一队兵', if: 'flag.kamala_trust', effects: ['rep legion +1'], result: ['（待写）'], goto: 'a1_18' }
    ]
  },

  a1_18: {
    id: 'a1_18',
    title: '一口井，四个探子',
    loc: '雄流城外的破庙，井边',
    date: '1556年，半夜',
    text: ['（待写）'],
    first: ['var eve_n =0'],
    choices: [
      {
        text: '给莱耶娜盛一碗汤，叫她坐到桌边来吃',
        if: 'var.eve_n < 2',
        once: true,
        effects: ['var eve_n +1', 'flag layena_table', 'approval layena +1', 'quest q_layena start'],
        result: ['（待写）']
      },
      {
        text: '当众念毗罗阇的家信',
        if: 'var.eve_n < 2',
        once: true,
        effects: ['var eve_n +1', 'flag viraj_letter', 'approval viraj -1', 'quest q_viraj stage 2'],
        result: ['（待写）']
      },
      {
        text: '抓住沙雷克的手，问那圈牙印',
        if: 'var.eve_n < 2',
        once: true,
        effects: ['var eve_n +1', 'flag sahrek_doubt', 'quest q_sahrek start'],
        result: ['（待写）']
      },
      {
        text: '叫他们互相交换，念对方写的你',
        if: 'var.eve_n < 2',
        once: true,
        effects: ['var eve_n +1', 'approval layena +1', 'approval viraj +1', 'approval sahrek +1', 'approval kamala +1'],
        result: ['（待写）']
      },
      { text: '全放过，罚他们挑水挑到天亮', if: 'var.eve_n < 2', once: true, effects: ['var eve_n =2'], result: ['（待写）'] },
      { text: '叫他们都写：圣骨看守病得快死了', effects: ['rep faithful +1'], result: ['（待写）'], goto: 'a1_19' },
      { text: '给国王多写一句：军团会从山剌来，先修墙', effects: ['rep raj +1'], result: ['（待写）'], goto: 'a1_19' },
      { text: '给贾希德多写一句：开打时给我留个位子', effects: ['rep legion +1'], result: ['（待写）'], goto: 'a1_19' },
      {
        text: '叫两边的人明天正午都来见你',
        tag: '神',
        if: 'is.god',
        effects: [
          'unflag gd_from_a1',
          'unflag gd_from_a2',
          'unflag gd_from_a3',
          'unflag gd_from_f',
          'flag gd_from_a1',
          'flag rt_l',
          'unflag rt_h',
          'unflag rt_d'
        ],
        result: ['（待写）'],
        goto: 'gd_l_01'
      },
      {
        text: '走回黄金宫，揭下先知的脸',
        tag: '神',
        if: 'is.god',
        effects: [
          'unflag gd_from_a1',
          'unflag gd_from_a2',
          'unflag gd_from_a3',
          'unflag gd_from_f',
          'flag gd_from_a1',
          'flag rt_h',
          'unflag rt_l',
          'unflag rt_d'
        ],
        result: ['（待写）'],
        goto: 'gd_h_01'
      },
      {
        text: '走进军团大营，接过贾希德的死亡名册',
        tag: '神',
        if: 'is.god',
        effects: [
          'unflag gd_from_a1',
          'unflag gd_from_a2',
          'unflag gd_from_a3',
          'unflag gd_from_f',
          'flag gd_from_a1',
          'flag rt_d',
          'unflag rt_l',
          'unflag rt_h'
        ],
        result: ['（待写）'],
        goto: 'gd_d_01'
      }
    ]
  },

  a1_19: {
    id: 'a1_19',
    title: '从天上吊下来的马',
    art: 'ev_war_elephant',
    loc: '山剌山口',
    date: '1559年春，夜',
    text: ['（待写）'],
    first: ['world shadow 3', 'codex s1551_shenral'],
    choices: [
      {
        text: '把摔下墙的人都往坑里拖，不管是哪边的',
        check: { skill: 'athletics', dc: 13, mods: [{ if: 'world.peril >= 3', n: -2, why: '盯着你的人太多' }] },
        ok: {
          text: ['（待写）'],
          effects: ['rep faithful +1'],
          combat: {
            title: '夜袭山剌山口',
            intro: ['（待写）'],
            enemies: [{ id: 'man_at_arms', n: 2, name: '山剌守军' }, { id: 'archer', n: 2, name: '山剌弓手' }],
            specials: [
              {
                id: 'fodder_cart',
                name: '点着马料车',
                desc: '把火把扔进守军脚边的马料车',
                check: { skill: 'sleight', dc: 13 },
                success: { text: '（待写）', dmgAll: '3d6', type: 'fire', applyAll: { cond: 'burning', turns: 1 } },
                fail: { text: '（待写）' }
              }
            ],
            beats: [{ when: 'round 2', text: ['（待写）'] }],
            fleeable: false,
            win: { text: ['（待写）'], goto: 'a1_20' },
            lose: { effects: ['hp -6'], text: ['（待写）'], goto: 'a1_20' }
          }
        },
        fail: {
          text: ['（待写）'],
          effects: ['rep faithful +1', 'hp -5'],
          combat: {
            title: '夜袭山剌山口',
            intro: ['（待写）'],
            enemies: [{ id: 'man_at_arms', n: 2, name: '山剌守军' }, { id: 'archer', n: 2, name: '山剌弓手' }],
            specials: [
              {
                id: 'fodder_cart',
                name: '点着马料车',
                desc: '把火把扔进守军脚边的马料车',
                check: { skill: 'sleight', dc: 13 },
                success: { text: '（待写）', dmgAll: '3d6', type: 'fire', applyAll: { cond: 'burning', turns: 1 } },
                fail: { text: '（待写）' }
              }
            ],
            beats: [{ when: 'round 2', text: ['（待写）'] }],
            fleeable: false,
            win: { text: ['（待写）'], goto: 'a1_20' },
            lose: { effects: ['hp -6'], text: ['（待写）'], goto: 'a1_20' }
          }
        }
      },
      {
        text: '趁乱砍断最后两根吊索',
        check: { skill: 'stealth', dc: 13, mods: [{ if: 'world.peril >= 3', n: -2, why: '盯着你的人太多' }] },
        ok: {
          text: ['（待写）'],
          effects: ['rep raj +1'],
          combat: {
            title: '夜袭山剌山口',
            intro: ['（待写）'],
            enemies: [{ id: 'man_at_arms', n: 2, name: '山剌守军' }, { id: 'archer', name: '山剌弓手' }],
            specials: [
              {
                id: 'fodder_cart',
                name: '点着马料车',
                desc: '把火把扔进守军脚边的马料车',
                check: { skill: 'sleight', dc: 13 },
                success: { text: '（待写）', dmgAll: '3d6', type: 'fire', applyAll: { cond: 'burning', turns: 1 } },
                fail: { text: '（待写）' }
              }
            ],
            beats: [{ when: 'round 2', text: ['（待写）'] }],
            fleeable: false,
            win: { text: ['（待写）'], goto: 'a1_20' },
            lose: { effects: ['hp -6'], text: ['（待写）'], goto: 'a1_20' }
          }
        },
        fail: {
          text: ['（待写）'],
          effects: ['rep raj +1'],
          combat: {
            title: '夜袭山剌山口',
            intro: ['（待写）'],
            enemies: [{ id: 'man_at_arms', n: 2, name: '山剌守军' }, { id: 'archer', name: '山剌弓手' }],
            specials: [
              {
                id: 'fodder_cart',
                name: '点着马料车',
                desc: '把火把扔进守军脚边的马料车',
                check: { skill: 'sleight', dc: 13 },
                success: { text: '（待写）', dmgAll: '3d6', type: 'fire', applyAll: { cond: 'burning', turns: 1 } },
                fail: { text: '（待写）' }
              }
            ],
            beats: [{ when: 'round 2', text: ['（待写）'] }],
            fleeable: false,
            win: { text: ['（待写）'], goto: 'a1_20' },
            lose: { effects: ['hp -6'], text: ['（待写）'], goto: 'a1_20' }
          }
        }
      },
      {
        text: '骑上摔下来还活着的马，带人从破口冲出去',
        effects: ['rep legion +1'],
        result: ['（待写）'],
        combat: {
          title: '夜袭山剌山口',
          intro: ['（待写）'],
          enemies: [{ id: 'man_at_arms', n: 3, name: '山剌守军' }, { id: 'archer', n: 2, name: '山剌弓手' }],
          specials: [
            {
              id: 'fodder_cart',
              name: '点着马料车',
              desc: '把火把扔进守军脚边的马料车',
              check: { skill: 'sleight', dc: 13 },
              success: { text: '（待写）', dmgAll: '3d6', type: 'fire', applyAll: { cond: 'burning', turns: 1 } },
              fail: { text: '（待写）' }
            }
          ],
          beats: [{ when: 'round 2', text: ['（待写）'] }],
          fleeable: false,
          win: { effects: ['item +longsword'], text: ['（待写）'], goto: 'a1_20' },
          lose: { effects: ['hp -6'], text: ['（待写）'], goto: 'a1_20' }
        }
      },
      {
        text: '用罗阇话朝守军喊：东墙是假的，主力在西门！',
        check: { skill: 'deception', dc: 14, adv: 'race == \'harimari\'', mods: [{ if: 'world.peril >= 3', n: -2, why: '盯着你的人太多' }] },
        ok: {
          text: ['（待写）'],
          combat: {
            title: '夜袭山剌山口',
            intro: ['（待写）'],
            enemies: [{ id: 'man_at_arms', name: '山剌守军' }, { id: 'archer', name: '山剌弓手' }],
            specials: [
              {
                id: 'fodder_cart',
                name: '点着马料车',
                desc: '把火把扔进守军脚边的马料车',
                check: { skill: 'sleight', dc: 13 },
                success: { text: '（待写）', dmgAll: '3d6', type: 'fire', applyAll: { cond: 'burning', turns: 1 } },
                fail: { text: '（待写）' }
              }
            ],
            beats: [{ when: 'round 2', text: ['（待写）'] }],
            fleeable: false,
            win: { text: ['（待写）'], goto: 'a1_20' },
            lose: { effects: ['hp -6'], text: ['（待写）'], goto: 'a1_20' }
          }
        },
        fail: {
          text: ['（待写）'],
          effects: ['hp -4'],
          combat: {
            title: '夜袭山剌山口',
            intro: ['（待写）'],
            enemies: [{ id: 'man_at_arms', n: 2, name: '山剌守军' }, { id: 'archer', n: 2, name: '山剌弓手' }],
            specials: [
              {
                id: 'fodder_cart',
                name: '点着马料车',
                desc: '把火把扔进守军脚边的马料车',
                check: { skill: 'sleight', dc: 13 },
                success: { text: '（待写）', dmgAll: '3d6', type: 'fire', applyAll: { cond: 'burning', turns: 1 } },
                fail: { text: '（待写）' }
              }
            ],
            beats: [{ when: 'round 2', text: ['（待写）'] }],
            fleeable: false,
            win: { text: ['（待写）'], goto: 'a1_20' },
            lose: { effects: ['hp -6'], text: ['（待写）'], goto: 'a1_20' }
          }
        }
      }
    ]
  },

  a1_20: {
    id: 'a1_20',
    title: '射屋顶上那个',
    loc: '山剌山口关前',
    date: '1559年春，第二天正午',
    text: ['（待写）'],
    choices: [
      {
        text: '站直了不躲：射我！填沟队，撤！',
        check: { abil: 'con', save: true, dc: 14, mods: [{ if: 'world.peril >= 3', n: -2, why: '盯着你的人太多' }] },
        ok: { text: ['（待写）'], effects: ['flag vanguard_saved', 'world peril +1', 'world host +1', 'rep legion +1'], goto: 'a1_21' },
        fail: { text: ['（待写）'], effects: ['flag vanguard_saved', 'world peril +1', 'world host +1', 'rep legion +1', 'hp -10'], goto: 'a1_21' }
      },
      {
        text: '跳下屋顶，带填沟队绕到崖壁下的死角',
        check: { skill: 'athletics', dc: 14, mods: [{ if: 'world.peril >= 3', n: -2, why: '盯着你的人太多' }] },
        ok: { text: ['（待写）'], effects: ['flag vanguard_saved', 'rep faithful +1'], goto: 'a1_21' },
        fail: { text: ['（待写）'], effects: ['flag vanguard_saved', 'rep faithful +1', 'hp -5'], goto: 'a1_21' }
      },
      {
        text: '攥紧骨头朝关墙喊：你停箭，我叫他们退！',
        check: { skill: 'persuasion', dc: 14, mods: [{ if: 'world.peril >= 3', n: -2, why: '盯着你的人太多' }] },
        ok: { text: ['（待写）'], effects: ['flag vanguard_saved', 'rep raj +1'], goto: 'a1_21' },
        fail: { text: ['（待写）'], effects: ['flag vanguard_saved', 'rep raj +1', 'hp -5'], goto: 'a1_21' }
      },
      {
        text: '把骨头塞给莱耶娜：飞到弓手头顶上去',
        if: 'flag.layena_wing || flag.layena_table',
        effects: ['flag vanguard_saved', 'approval layena +1'],
        result: ['（待写）'],
        goto: 'a1_21'
      },
      {
        text: '求莱耶娜带着骨头飞到弓手头顶上去',
        if: '!flag.layena_wing && !flag.layena_table',
        check: { skill: 'persuasion', dc: 14, mods: [{ if: 'world.peril >= 3', n: -2, why: '盯着你的人太多' }] },
        ok: { text: ['（待写）'], effects: ['flag vanguard_saved', 'approval layena +1'], goto: 'a1_21' },
        fail: { text: ['（待写）'], goto: 'a1_21' }
      },
      { text: '看着那片箭，让它们长出叶子', tag: '神', if: 'is.god', effects: ['flag vanguard_saved', 'world host +2'], result: ['（待写）'], goto: 'a1_21' }
    ]
  },

  a1_21: {
    id: 'a1_21',
    title: '铺上睡的是谁',
    loc: '拉津的帐篷',
    date: '1559年春，夜',
    text: ['（待写）'],
    choices: [
      {
        text: '从背后捂住他的嘴，掰他的小指头',
        if: '!flag.a1_21_lit',
        check: { skill: 'athletics', dc: 13, mods: [{ if: 'world.peril >= 3', n: -2, why: '盯着你的人太多' }] },
        ok: { text: ['（待写）'], effects: ['flag a1_21_lit'], goto: 'a1_21' },
        fail: { text: ['（待写）'], effects: ['flag a1_21_lit', 'hp -4'], goto: 'a1_21' }
      },
      { text: '扑到铺上，拿自己的背挡着老太太', if: '!flag.a1_21_lit', effects: ['flag a1_21_lit', 'hp -5'], result: ['（待写）'], goto: 'a1_21' },
      { text: '学塞利姆的口气，在黑地里答：娘，是我', if: '!flag.a1_21_lit', effects: ['flag a1_21_lit'], result: ['（待写）'], goto: 'a1_21' },
      { text: '不拦他，等他跑，跟在后面', if: '!flag.a1_21_lit', effects: ['flag a1_21_lit', 'flag sahrek_followed'], result: ['（待写）'], goto: 'a1_21' },
      {
        text: '吹一声口哨',
        tag: '神',
        if: '!flag.a1_21_lit && is.god',
        effects: ['flag a1_21_lit', 'flag sahrek_followed'],
        result: ['（待写）'],
        goto: 'a1_21'
      },
      {
        text: '叫莱耶娜进来坐下吃饭',
        if: 'flag.a1_21_lit && !flag.layena_table',
        once: true,
        effects: ['flag layena_table', 'flag a1_21_seat', 'approval layena +1'],
        result: ['（待写）']
      },
      {
        text: '吻莱耶娜',
        if: 'flag.a1_21_lit && flag.layena_table && !flag.a1_21_seat',
        once: true,
        effects: ['flag layena_love', 'approval layena +1'],
        result: ['（待写）']
      },
      {
        text: '拿着布去找先知：你的统帅又杀人了',
        if: 'flag.a1_21_lit',
        effects: ['rep faithful +1', 'flag a1_21_kalesh', 'rest long'],
        result: ['（待写）'],
        goto: 'a1_22'
      },
      {
        text: '背上老太太，连夜把她送过关墙',
        if: 'flag.a1_21_lit',
        check: { skill: 'stealth', dc: 13, mods: [{ if: 'world.peril >= 3', n: -2, why: '盯着你的人太多' }] },
        ok: { text: ['（待写）'], effects: ['rep raj +1', 'flag a1_21_shield', 'rest long'], goto: 'a1_22' },
        fail: { text: ['（待写）'], effects: ['rep raj +1', 'flag a1_21_shield', 'hp -5', 'rest long'], goto: 'a1_22' }
      },
      { text: '领老太太闯进帅帐，把布拍在贾希德桌上', if: 'flag.a1_21_lit', effects: ['rep legion +1', 'rest long'], result: ['（待写）'], goto: 'a1_22' },
      { text: '揪住值夜的埃兰多：有人摸进来你没看见？', if: 'flag.a1_21_lit', effects: ['flag elando_mirror', 'rest long'], result: ['（待写）'], goto: 'a1_22' }
    ]
  },

  a1_22: {
    id: 'a1_22',
    title: '我现在还像他吗',
    art: 'ev_undead_army',
    loc: '山剌山口，圣骨车上',
    date: '1559年春，天亮，总攻',
    text: ['（待写）'],
    first: ['level 4', 'quest q_main stage 2'],
    choices: [
      {
        text: '低声告诉她：像。然后替她把脸稳住',
        if: 'faction == \'light\' || faction == \'\'',
        effects: ['flag rt_l', 'unflag rt_h', 'unflag rt_d', 'rep faithful +1', 'world radiance +1'],
        result: ['（待写）'],
        goto: 'a2l_01'
      },
      {
        text: '你明明另有打算，还是开了口：像',
        if: 'faction != \'light\' && faction != \'\'',
        effects: [
          'flag rt_l',
          'unflag rt_h',
          'unflag rt_d',
          'flag rt_paid',
          'rep faithful +1',
          'world radiance +1',
          { if: 'faction == \'home\'', then: ['rep raj -2', 'approval viraj -2'] },
          { if: 'faction == \'duty\'', then: ['rep legion -1', 'approval sahrek -1'] }
        ],
        result: ['（待写）'],
        goto: 'a2l_01'
      },
      {
        text: '攥死骨头，告诉她：不像，我要喊了',
        if: 'faction == \'home\' || faction == \'\'',
        effects: ['flag rt_h', 'unflag rt_l', 'unflag rt_d', 'rep raj +1', 'world realm +1'],
        result: ['（待写）'],
        goto: 'a2h_01'
      },
      {
        text: '你明明另有打算，还是攥死骨头：不像',
        if: 'faction != \'home\' && faction != \'\'',
        effects: [
          'flag rt_h',
          'unflag rt_l',
          'unflag rt_d',
          'flag rt_paid',
          'rep raj +1',
          'world realm +1',
          { if: 'faction == \'light\'', then: ['rep faithful -2', 'approval sahrek -2'] },
          { if: 'faction == \'duty\'', then: ['rep legion -2', 'hp -6'] }
        ],
        result: ['（待写）'],
        goto: 'a2h_01'
      },
      {
        text: '不答话，夺过贾希德的号，把填沟队吹回来',
        if: 'faction == \'duty\' || faction == \'\'',
        effects: ['flag rt_d', 'unflag rt_l', 'unflag rt_h', 'rep legion +1', 'world host +1'],
        result: ['（待写）'],
        goto: 'a2d_01'
      },
      {
        text: '你明明另有打算，还是夺过号吹了收兵',
        if: 'faction != \'duty\' && faction != \'\'',
        effects: [
          'flag rt_d',
          'unflag rt_l',
          'unflag rt_h',
          'flag rt_paid',
          'rep legion +1',
          'world host +1',
          { if: 'faction == \'light\'', then: ['rep faithful -1', 'approval layena -1'] },
          { if: 'faction == \'home\'', then: ['rep raj -2', 'approval viraj -2'] }
        ],
        result: ['（待写）'],
        goto: 'a2d_01'
      },
      { text: '把骨头亮给贾希德看：三车金子，还有塞利姆', effects: ['flag walked_away'], result: ['（待写）'], goto: 'end_away' },
      { text: '跺了跺脚', tag: '神', if: 'is.god', once: true, effects: ['flag gd_ditch'], result: ['（待写）'] }
    ]
  },

  end_away: {
    id: 'end_away',
    title: '少了一根',
    loc: '你自己家的院子',
    date: '1562年',
    text: ['（待写）'],
    enter: ['flag fin_one_missing', 'item -s1551_finger'],
    ending: 'one_missing'
  }
};
