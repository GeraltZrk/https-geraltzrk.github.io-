export const SCENES = {
  a2l_01: {
    id: 'a2l_01',
    title: '谁动你我杀谁',
    chapter: '第二幕 · 光 · 替她把脸扶稳',
    art: 'ev_sun_cult_priest',
    loc: '山剌南口，你的帐篷',
    date: '1559年4月',
    text: ['（待写）'],
    first: ['quest q_light start', { if: 'party.viraj', then: ['companion -viraj'] }, 'flag viraj_foe', 'world peril -2'],
    choices: [
      { text: '告诉她：你爹一百年前就死了，车里那副骨头就是他', effects: ['flag ari_told', 'rep faithful -1'], result: ['（待写）'], goto: 'a2l_02' },
      {
        text: '撒谎：他问的是脸上的灰擦干净没有',
        check: { skill: 'deception', dc: 14 },
        ok: { text: ['（待写）'], effects: ['flag ari_lied'], goto: 'a2l_02' },
        fail: { text: ['（待写）'], effects: ['flag ari_lied', 'hp -3'], goto: 'a2l_02' }
      },
      { text: '让贾希德把她关起来', effects: ['flag ari_caged', 'world host -1'], result: ['（待写）'], goto: 'a2l_02' },
      { text: '把酒壶推给她：他后来怎么就不叫错你的名字了？', if: 'flag.ari_drunk', effects: ['flag ari_told'], result: ['（待写）'], goto: 'a2l_02' }
    ]
  },

  a2l_02: {
    id: 'a2l_02',
    title: '他到死都不知道是谁在道歉',
    loc: '帕西拉加城外，军中学堂',
    date: '1559年秋，夜',
    text: ['（待写）'],
    first: ['quest q_sahrek start', 'quest q_sahrek stage 2'],
    choices: [
      {
        text: '拔刀：塞利姆没有得选，你也没有',
        result: ['（待写）'],
        combat: {
          title: '两个学生扑上来拉你',
          intro: ['（待写）'],
          enemies: [{ id: 'thug', n: 2, name: '学写字的兵' }],
          beats: [{ when: 'foes 1', text: ['（待写）'] }],
          fleeable: false,
          win: { effects: ['flag sahrek_dead', 'companion -sahrek', 'world host -1'], text: ['（待写）'], goto: 'a2l_03' },
          lose: { effects: ['flag sahrek_dead', 'companion -sahrek', 'world host -1'], text: ['（待写）'], goto: 'a2l_03' }
        }
      },
      { text: '让他滚', effects: ['flag sahrek_gone', 'companion -sahrek'], result: ['（待写）'], goto: 'a2l_03' },
      { text: '留下他：从今晚起你每天替塞利姆讲一个笑话', effects: ['flag sahrek_kept', 'approval sahrek +2'], result: ['（待写）'], goto: 'a2l_03' },
      { text: '把布交给拉津：你是他教出来的，你判', effects: ['flag sahrek_kept', 'world radiance -1'], result: ['（待写）'], goto: 'a2l_03' }
    ]
  },

  a2l_03: {
    id: 'a2l_03',
    title: '光该照谁',
    art: 'ev_elephants_and_peasants',
    loc: '帕西拉加城里',
    date: '1559年秋，次日将近正午',
    text: ['（待写）'],
    choices: [
      { text: '找那个死了儿子的寡妇，对她说实话', effects: ['flag widow_light', 'world peril +1', 'world radiance +1'], result: ['（待写）'], goto: 'a2l_04' },
      {
        text: '指着寡妇的指甲缝：城外三口井的盐是你撒的',
        tag: '出身',
        if: "origin == 'clerk'",
        effects: ['flag widow_light', 'world radiance +1'],
        result: ['（待写）'],
        goto: 'a2l_04'
      },
      {
        text: '趁寡妇打水，把骨头滑进她的围裙兜',
        check: { skill: 'sleight', dc: 14 },
        ok: { text: ['（待写）'], effects: ['flag widow_light', 'world radiance +1'], goto: 'a2l_04' },
        fail: {
          text: ['（待写）'],
          combat: {
            title: '井边的守城兵',
            intro: ['（待写）'],
            enemies: [{ id: 'man_at_arms', n: 3, name: '守城兵' }],
            rounds: 3,
            roundsOutcome: 'win',
            specials: [
              {
                id: 'shield_widow',
                name: '护住寡妇',
                desc: '把她拉到身后，用背挡着',
                check: { skill: 'athletics', dc: 13 },
                success: { text: '（待写）', applyAll: { cond: 'dazed', turns: 1 } },
                fail: { text: '（待写）' }
              }
            ],
            fleeable: false,
            win: { effects: ['flag widow_light', 'world radiance +1'], text: ['（待写）'], goto: 'a2l_04' },
            lose: { effects: ['flag widow_light', 'world radiance +1'], text: ['（待写）'], goto: 'a2l_04' }
          }
        }
      },
      { text: '把骨头拍在那个骂先知的老塾师书桌上', effects: ['flag teacher_light', 'world radiance +1', 'rep legion -1'], result: ['（待写）'], goto: 'a2l_04' },
      { text: '站到街心，让光从每一个人头顶走过去', tag: '神', if: 'is.god', effects: ['flag widow_light', 'world radiance +2'], result: ['（待写）'], goto: 'a2l_04' }
    ]
  },

  a2l_04: {
    id: 'a2l_04',
    title: '箱子里有人骂娘',
    art: 'ev_fat_loot',
    loc: '军营，瑟拉迪的送亲驼队',
    date: '1560年春，清早',
    text: ['（待写）'],
    first: [
      'quest q_kamala start',
      { if: 'flag.kamala_left && !party.kamala', then: ['companion +kamala', 'unflag kamala_left', 'flag kamala_back', 'item +s1551_autopsy'] }
    ],
    shop: {
      name: '瑟拉迪的嫁妆箱',
      blurb: '嫁是假的，货是真的，她当场给你开箱。',
      stock: [
        'healing_potion',
        'greater_healing_potion',
        'antidote',
        'strong_antitoxin',
        'bandage',
        'alchemist_fire',
        'flash_powder',
        'heroism_draught',
        'longbow',
        'scimitar',
        'greatsword',
        'halberd',
        'scale',
        'breastplate',
        'half_plate',
        'chain_mail',
        'shield',
        'elven_cloak'
      ]
    },
    choices: [
      {
        text: '答应瑟拉迪：选下一位使者那天替你家说句话',
        if: '!flag.a2l_04_box',
        effects: ['flag a2l_04_box', 'flag theladi_word', 'gold +60', 'rep caravans +1'],
        result: ['（待写）'],
        goto: 'a2l_04'
      },
      {
        text: '什么都不答应，扛起箱子往河边跑',
        if: '!flag.a2l_04_box',
        check: { skill: 'athletics', dc: 14 },
        ok: { text: ['（待写）'], effects: ['flag a2l_04_box'], goto: 'a2l_04' },
        fail: { text: ['（待写）'], effects: ['flag a2l_04_box', 'world peril +1'], goto: 'a2l_04' }
      },
      {
        text: '真摆酒：今天不出操，拿喜箱当酒桌',
        if: '!flag.a2l_04_box',
        effects: ['flag a2l_04_box', 'flag theladi_word', 'gold -50', 'rep legion -1', 'flag a2l_04_feast'],
        result: ['（待写）'],
        goto: 'a2l_04'
      },
      {
        text: '抢先开箱喊：这个人收了钱，要卖圣骨车！',
        if: '!flag.a2l_04_box',
        effects: ['flag a2l_04_box', 'rep legion +1', 'rep caravans -1', 'flag a2l_04_blind'],
        result: ['（待写）'],
        goto: 'a2l_04'
      },
      {
        text: '拍拍箱子空着的半边，叫莱耶娜坐过来',
        if: 'flag.a2l_04_box && flag.a2l_04_feast && !flag.layena_table',
        once: true,
        effects: ['flag layena_table', 'approval layena +1'],
        result: ['（待写）']
      },
      { text: '送走驼队，回营准备明天的公审', if: 'flag.a2l_04_box', result: ['（待写）'], goto: 'a2l_05' }
    ]
  },

  a2l_05: {
    id: 'a2l_05',
    title: '念出来',
    loc: '军中公审场',
    date: '1560年春，次日',
    text: ['（待写）'],
    choices: [
      { text: '判他当众还账，一个字都不许少', if: '!flag.a2l_05_judged', effects: ['flag a2l_05_judged', 'rep legion -1'], result: ['（待写）'], goto: 'a2l_05' },
      {
        text: '指着三个城主：保他可以，拿自己的脑袋保',
        if: '!flag.a2l_05_judged',
        check: { skill: 'intimidation', dc: 14 },
        ok: { text: ['（待写）'], effects: ['flag a2l_05_judged'], goto: 'a2l_05' },
        fail: { text: ['（待写）'], effects: ['flag a2l_05_judged', 'world host -1'], goto: 'a2l_05' }
      },
      { text: '走下主审席，把位子让给被他害过的人', if: '!flag.a2l_05_judged', effects: ['flag a2l_05_judged', 'world radiance +1'], result: ['（待写）'], goto: 'a2l_05' },
      {
        text: '当场放了他，换六千兵',
        if: '!flag.a2l_05_judged',
        effects: ['flag a2l_05_judged', 'world host +1', 'world radiance -1'],
        result: ['（待写）'],
        goto: 'a2l_05'
      },
      {
        text: '接下泽隆达尔的刀',
        tag: '出身',
        if: 'flag.a2l_05_judged && origin == \'book\'',
        result: ['（待写）'],
        combat: {
          title: '泽隆达尔拔刀了',
          intro: ['（待写）'],
          enemies: [{ id: 's1551_zelondar' }],
          specials: [],
          beats: [{ when: 'foe:s1551_zelondar 40%', text: ['（待写）'] }],
          fleeable: false,
          win: {
            effects: [
              { if: 'origin == \'book\'', then: ['quest q_book stage 3'] },
              { if: 'origin == \'clerk\'', then: ['quest q_clerk stage 3'] },
              { if: 'origin == \'convert\'', then: ['quest q_convert stage 3'] },
              'flag bully_paid'
            ],
            text: ['（待写）'],
            goto: 'a2l_06'
          },
          lose: {
            effects: [
              'hp -5',
              { if: 'origin == \'book\'', then: ['quest q_book stage 3'] },
              { if: 'origin == \'clerk\'', then: ['quest q_clerk stage 3'] },
              { if: 'origin == \'convert\'', then: ['quest q_convert stage 3'] },
              'flag bully_paid'
            ],
            text: ['（待写）'],
            goto: 'a2l_06'
          }
        }
      },
      {
        text: '接下那罗延和他的家丁',
        tag: '出身',
        if: 'flag.a2l_05_judged && origin == \'clerk\'',
        result: ['（待写）'],
        combat: {
          title: '那罗延叫来了家丁',
          intro: ['（待写）'],
          enemies: [{ id: 's1551_narayana' }, { id: 'thug', n: 3, name: '那罗延的家丁' }],
          specials: [],
          beats: [{ when: 'foe:s1551_narayana 40%', text: ['（待写）'] }],
          fleeable: false,
          win: {
            effects: [
              { if: 'origin == \'book\'', then: ['quest q_book stage 3'] },
              { if: 'origin == \'clerk\'', then: ['quest q_clerk stage 3'] },
              { if: 'origin == \'convert\'', then: ['quest q_convert stage 3'] },
              'flag bully_paid'
            ],
            text: ['（待写）'],
            goto: 'a2l_06'
          },
          lose: {
            effects: [
              'hp -5',
              { if: 'origin == \'book\'', then: ['quest q_book stage 3'] },
              { if: 'origin == \'clerk\'', then: ['quest q_clerk stage 3'] },
              { if: 'origin == \'convert\'', then: ['quest q_convert stage 3'] },
              'flag bully_paid'
            ],
            text: ['（待写）'],
            goto: 'a2l_06'
          }
        }
      },
      {
        text: '接下卡尔宗的铁钳',
        tag: '出身',
        if: 'flag.a2l_05_judged && origin == \'convert\'',
        result: ['（待写）'],
        combat: {
          title: '卡尔宗抡起了铁钳',
          intro: ['（待写）'],
          enemies: [{ id: 's1551_karzon' }],
          specials: [],
          beats: [{ when: 'foe:s1551_karzon 40%', text: ['（待写）'] }],
          fleeable: false,
          win: {
            effects: [
              { if: 'origin == \'book\'', then: ['quest q_book stage 3'] },
              { if: 'origin == \'clerk\'', then: ['quest q_clerk stage 3'] },
              { if: 'origin == \'convert\'', then: ['quest q_convert stage 3'] },
              'flag bully_paid'
            ],
            text: ['（待写）'],
            goto: 'a2l_06'
          },
          lose: {
            effects: [
              'hp -5',
              { if: 'origin == \'book\'', then: ['quest q_book stage 3'] },
              { if: 'origin == \'clerk\'', then: ['quest q_clerk stage 3'] },
              { if: 'origin == \'convert\'', then: ['quest q_convert stage 3'] },
              'flag bully_paid'
            ],
            text: ['（待写）'],
            goto: 'a2l_06'
          }
        }
      }
    ]
  },

  a2l_06: {
    id: 'a2l_06',
    title: '肋骨里的两个贼',
    art: 'ev_genie_ruins',
    loc: '圣骨车里',
    date: '1560年春，次日夜',
    text: ['（待写）'],
    choices: [
      {
        text: '摇响骆驼铃，再往反方向滚',
        check: { skill: 'sleight', dc: 14, mods: [{ if: 'world.peril >= 3', n: -2, why: '盯着你的人太多' }, { if: 'flag.a2l_04_blind', n: -2, why: '你不知道今晚有人来' }] },
        ok: {
          text: ['（待写）'],
          combat: {
            title: '肋骨里的两个贼',
            intro: ['（待写）'],
            enemies: [{ id: 's1551_ariathra_1' }],
            rounds: 4,
            roundsOutcome: 'win',
            specials: [
              {
                id: 'bell',
                name: '摇铃引箭',
                desc: '把骆驼铃扔到车尾，让她朝铃声放箭',
                check: { skill: 'sleight', dc: 13 },
                success: { text: '（待写）', applyAll: { cond: 'dazed', turns: 1 } },
                fail: { text: '（待写）' }
              },
              {
                id: 'rib',
                name: '掰肋骨当盾',
                desc: '掰下一根佐迦的肋骨挡在胸前',
                check: { skill: 'athletics', dc: 13 },
                success: { text: '（待写）', effects: ['heal 2d8'] },
                fail: { text: '（待写）' }
              },
              {
                id: 'sheep',
                name: '学羊叫',
                desc: '学一声羊叫，车外的圣羊应了一声',
                check: { skill: 'performance', dc: 12 },
                success: { text: '（待写）', applyAll: { cond: 'dazed', turns: 1 } },
                fail: { text: '（待写）' }
              }
            ],
            beats: [{ when: 'round 2', text: ['（待写）'] }, { when: 'foe 60%', applyFoes: { cond: 'stunned', turns: 1 }, text: ['（待写）'] }],
            fleeable: false,
            win: { text: ['（待写）'], goto: 'a2l_06b' },
            lose: { text: ['（待写）'], goto: 'a2l_06b' }
          }
        },
        fail: {
          text: ['（待写）'],
          effects: ['hp -5'],
          combat: {
            title: '肋骨里的两个贼',
            intro: ['（待写）'],
            enemies: [{ id: 's1551_ariathra_1' }],
            rounds: 4,
            roundsOutcome: 'win',
            specials: [
              {
                id: 'bell',
                name: '摇铃引箭',
                desc: '把骆驼铃扔到车尾，让她朝铃声放箭',
                check: { skill: 'sleight', dc: 13 },
                success: { text: '（待写）', applyAll: { cond: 'dazed', turns: 1 } },
                fail: { text: '（待写）' }
              },
              {
                id: 'rib',
                name: '掰肋骨当盾',
                desc: '掰下一根佐迦的肋骨挡在胸前',
                check: { skill: 'athletics', dc: 13 },
                success: { text: '（待写）', effects: ['heal 2d8'] },
                fail: { text: '（待写）' }
              },
              {
                id: 'sheep',
                name: '学羊叫',
                desc: '学一声羊叫，车外的圣羊应了一声',
                check: { skill: 'performance', dc: 12 },
                success: { text: '（待写）', applyAll: { cond: 'dazed', turns: 1 } },
                fail: { text: '（待写）' }
              }
            ],
            beats: [{ when: 'round 2', text: ['（待写）'] }, { when: 'foe 60%', applyFoes: { cond: 'stunned', turns: 1 }, text: ['（待写）'] }],
            fleeable: false,
            win: { text: ['（待写）'], goto: 'a2l_06b' },
            lose: { text: ['（待写）'], goto: 'a2l_06b' }
          }
        }
      },
      {
        text: '学守车兵的腔调：再不出来放火了',
        check: {
          skill: 'deception',
          dc: 14,
          mods: [{ if: 'world.peril >= 3', n: -2, why: '盯着你的人太多' }, { if: 'flag.a2l_04_blind', n: -2, why: '你不知道今晚有人来' }]
        },
        ok: {
          text: ['（待写）'],
          combat: {
            title: '肋骨里的两个贼',
            intro: ['（待写）'],
            enemies: [{ id: 's1551_ariathra_1' }],
            rounds: 4,
            roundsOutcome: 'win',
            specials: [
              {
                id: 'bell',
                name: '摇铃引箭',
                desc: '把骆驼铃扔到车尾，让她朝铃声放箭',
                check: { skill: 'sleight', dc: 13 },
                success: { text: '（待写）', applyAll: { cond: 'dazed', turns: 1 } },
                fail: { text: '（待写）' }
              },
              {
                id: 'rib',
                name: '掰肋骨当盾',
                desc: '掰下一根佐迦的肋骨挡在胸前',
                check: { skill: 'athletics', dc: 13 },
                success: { text: '（待写）', effects: ['heal 2d8'] },
                fail: { text: '（待写）' }
              },
              {
                id: 'sheep',
                name: '学羊叫',
                desc: '学一声羊叫，车外的圣羊应了一声',
                check: { skill: 'performance', dc: 12 },
                success: { text: '（待写）', applyAll: { cond: 'dazed', turns: 1 } },
                fail: { text: '（待写）' }
              }
            ],
            beats: [{ when: 'round 2', text: ['（待写）'] }, { when: 'foe 60%', applyFoes: { cond: 'stunned', turns: 1 }, text: ['（待写）'] }],
            fleeable: false,
            win: { text: ['（待写）'], goto: 'a2l_06b' },
            lose: { text: ['（待写）'], goto: 'a2l_06b' }
          }
        },
        fail: {
          text: ['（待写）'],
          combat: {
            title: '肋骨里的两个贼',
            intro: ['（待写）'],
            enemies: [{ id: 's1551_ariathra_1' }],
            rounds: 4,
            roundsOutcome: 'win',
            specials: [
              {
                id: 'bell',
                name: '摇铃引箭',
                desc: '把骆驼铃扔到车尾，让她朝铃声放箭',
                check: { skill: 'sleight', dc: 13 },
                success: { text: '（待写）', applyAll: { cond: 'dazed', turns: 1 } },
                fail: { text: '（待写）' }
              },
              {
                id: 'rib',
                name: '掰肋骨当盾',
                desc: '掰下一根佐迦的肋骨挡在胸前',
                check: { skill: 'athletics', dc: 13 },
                success: { text: '（待写）', effects: ['heal 2d8'] },
                fail: { text: '（待写）' }
              },
              {
                id: 'sheep',
                name: '学羊叫',
                desc: '学一声羊叫，车外的圣羊应了一声',
                check: { skill: 'performance', dc: 12 },
                success: { text: '（待写）', applyAll: { cond: 'dazed', turns: 1 } },
                fail: { text: '（待写）' }
              }
            ],
            beats: [{ when: 'round 2', text: ['（待写）'] }, { when: 'foe 60%', applyFoes: { cond: 'stunned', turns: 1 }, text: ['（待写）'] }],
            fleeable: false,
            win: { text: ['（待写）'], goto: 'a2l_06b' },
            lose: { text: ['（待写）'], goto: 'a2l_06b' }
          }
        }
      },
      {
        text: '不藏了，报自己的名字，叫她住手',
        result: ['（待写）'],
        combat: {
          title: '肋骨里的两个贼',
          intro: ['（待写）'],
          enemies: [{ id: 's1551_ariathra_1' }],
          rounds: 4,
          roundsOutcome: 'win',
          specials: [
            {
              id: 'bell',
              name: '摇铃引箭',
              desc: '把骆驼铃扔到车尾，让她朝铃声放箭',
              check: { skill: 'sleight', dc: 13 },
              success: { text: '（待写）', applyAll: { cond: 'dazed', turns: 1 } },
              fail: { text: '（待写）' }
            },
            {
              id: 'rib',
              name: '掰肋骨当盾',
              desc: '掰下一根佐迦的肋骨挡在胸前',
              check: { skill: 'athletics', dc: 13 },
              success: { text: '（待写）', effects: ['heal 2d8'] },
              fail: { text: '（待写）' }
            },
            {
              id: 'sheep',
              name: '学羊叫',
              desc: '学一声羊叫，车外的圣羊应了一声',
              check: { skill: 'performance', dc: 12 },
              success: { text: '（待写）', applyAll: { cond: 'dazed', turns: 1 } },
              fail: { text: '（待写）' }
            }
          ],
          beats: [{ when: 'round 2', text: ['（待写）'] }, { when: 'foe 60%', applyFoes: { cond: 'stunned', turns: 1 }, text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'a2l_06b' },
          lose: { text: ['（待写）'], goto: 'a2l_06b' }
        }
      },
      {
        text: '抱着臂骨撞断肋骨往外冲',
        check: {
          skill: 'athletics',
          dc: 15,
          mods: [{ if: 'world.peril >= 3', n: -2, why: '盯着你的人太多' }, { if: 'flag.a2l_04_blind', n: -2, why: '你不知道今晚有人来' }]
        },
        ok: {
          text: ['（待写）'],
          combat: {
            title: '肋骨里的两个贼',
            intro: ['（待写）'],
            enemies: [{ id: 's1551_ariathra_1' }],
            rounds: 4,
            roundsOutcome: 'win',
            specials: [
              {
                id: 'bell',
                name: '摇铃引箭',
                desc: '把骆驼铃扔到车尾，让她朝铃声放箭',
                check: { skill: 'sleight', dc: 13 },
                success: { text: '（待写）', applyAll: { cond: 'dazed', turns: 1 } },
                fail: { text: '（待写）' }
              },
              {
                id: 'rib',
                name: '掰肋骨当盾',
                desc: '掰下一根佐迦的肋骨挡在胸前',
                check: { skill: 'athletics', dc: 13 },
                success: { text: '（待写）', effects: ['heal 2d8'] },
                fail: { text: '（待写）' }
              },
              {
                id: 'sheep',
                name: '学羊叫',
                desc: '学一声羊叫，车外的圣羊应了一声',
                check: { skill: 'performance', dc: 12 },
                success: { text: '（待写）', applyAll: { cond: 'dazed', turns: 1 } },
                fail: { text: '（待写）' }
              }
            ],
            beats: [{ when: 'round 2', text: ['（待写）'] }, { when: 'foe 60%', applyFoes: { cond: 'stunned', turns: 1 }, text: ['（待写）'] }],
            fleeable: false,
            win: { text: ['（待写）'], goto: 'a2l_06b' },
            lose: { text: ['（待写）'], goto: 'a2l_06b' }
          }
        },
        fail: {
          text: ['（待写）'],
          effects: ['hp -5'],
          combat: {
            title: '肋骨里的两个贼',
            intro: ['（待写）'],
            enemies: [{ id: 's1551_ariathra_1' }],
            rounds: 4,
            roundsOutcome: 'win',
            specials: [
              {
                id: 'bell',
                name: '摇铃引箭',
                desc: '把骆驼铃扔到车尾，让她朝铃声放箭',
                check: { skill: 'sleight', dc: 13 },
                success: { text: '（待写）', applyAll: { cond: 'dazed', turns: 1 } },
                fail: { text: '（待写）' }
              },
              {
                id: 'rib',
                name: '掰肋骨当盾',
                desc: '掰下一根佐迦的肋骨挡在胸前',
                check: { skill: 'athletics', dc: 13 },
                success: { text: '（待写）', effects: ['heal 2d8'] },
                fail: { text: '（待写）' }
              },
              {
                id: 'sheep',
                name: '学羊叫',
                desc: '学一声羊叫，车外的圣羊应了一声',
                check: { skill: 'performance', dc: 12 },
                success: { text: '（待写）', applyAll: { cond: 'dazed', turns: 1 } },
                fail: { text: '（待写）' }
              }
            ],
            beats: [{ when: 'round 2', text: ['（待写）'] }, { when: 'foe 60%', applyFoes: { cond: 'stunned', turns: 1 }, text: ['（待写）'] }],
            fleeable: false,
            win: { text: ['（待写）'], goto: 'a2l_06b' },
            lose: { text: ['（待写）'], goto: 'a2l_06b' }
          }
        }
      }
    ]
  },

  a2l_06b: {
    id: 'a2l_06b',
    title: '我若没回来，再拆',
    loc: '圣骨车里',
    date: '1560年春，同一夜',
    text: ['（待写）'],
    first: ['world radiance -1'],
    choices: [
      { text: '扑上去抢信', once: true, check: { skill: 'athletics', dc: 15 }, ok: { text: ['（待写）'] }, fail: { text: ['（待写）'] } },
      { text: '让她拆：这是你爹给你的，该你看', effects: ['flag told_letter'], result: ['（待写）'], goto: 'a2l_07' },
      { text: '求她先听塞利姆的事：他想过要告诉你', effects: ['flag begged_letter'], result: ['（待写）'], goto: 'a2l_07' },
      { text: '骗她：这是别人的骨头，戒指是偷来的', effects: ['flag lied_letter', 'hp -2'], result: ['（待写）'], goto: 'a2l_07' }
    ]
  },

  a2l_07: {
    id: 'a2l_07',
    title: '站在血里编的',
    loc: '先知的帐篷',
    date: '1560年春，同一夜',
    text: ['（待写）'],
    first: ['codex s1551_three_thousand'],
    choices: [
      {
        text: '今夜就告诉三万豺狼人',
        effects: ['flag gnolls_warned', 'world host -1', 'quest q_main stage 3', 'quest q_light stage 2'],
        result: ['（待写）'],
        goto: 'a2l_08'
      },
      { text: '谁也不说', effects: ['flag kept_quiet', 'quest q_main stage 3', 'quest q_light stage 2'], result: ['（待写）'], goto: 'a2l_08' },
      {
        text: '只告诉那个教人识字的豺狼人，叫他留个心眼',
        effects: ['flag kept_quiet', 'flag a2l_07_one', 'quest q_main stage 3', 'quest q_light stage 2'],
        result: ['（待写）'],
        goto: 'a2l_08'
      },
      {
        text: '让贾希德去把信抢回来',
        effects: ['flag kept_quiet', 'rep legion +1', 'quest q_main stage 3', 'quest q_light stage 2'],
        result: ['（待写）'],
        goto: 'a2l_08'
      }
    ]
  },

  a2l_08: {
    id: 'a2l_08',
    title: '射低了算死',
    art: 'ev_centaur_campfire',
    loc: '红岩峡谷',
    date: '1560年夏，上午',
    text: ['（待写）'],
    choices: [
      {
        text: '拉弓，射她头上的石榴',
        if: '!flag.a2l_08_shot',
        check: { skill: 'sleight', dc: 14 },
        ok: { text: ['（待写）'], effects: ['flag a2l_08_shot'], goto: 'a2l_08' },
        fail: { text: ['（待写）'], effects: ['flag a2l_08_shot'], goto: 'a2l_08' }
      },
      { text: '拿下石榴，换成她爹的手指顶在头上：射啊', if: '!flag.a2l_08_shot', effects: ['flag a2l_08_shot', 'world peril +1'], result: ['（待写）'], goto: 'a2l_08' },
      { text: '扔了弓，让她先射', if: '!flag.a2l_08_shot', effects: ['flag a2l_08_shot', 'hp -3'], result: ['（待写）'], goto: 'a2l_08' },
      {
        text: '挡在谷口，冲自己人喊停',
        if: 'flag.a2l_08_shot && !flag.a2l_08_rode',
        result: ['（待写）'],
        combat: {
          title: '自己人的骑兵冲进谷口',
          intro: ['（待写）'],
          enemies: [{ id: 's1551_rider', n: 3, name: '军团骑兵' }],
          rounds: 3,
          roundsOutcome: 'win',
          beats: [{ when: 'round 2', text: ['（待写）'] }],
          fleeable: false,
          win: { effects: ['flag a2l_08_rode', 'flag layena_even', 'rep legion -1'], text: ['（待写）'], goto: 'a2l_08' },
          lose: { effects: ['flag a2l_08_rode', 'flag layena_even', 'rep legion -1'], text: ['（待写）'], goto: 'a2l_08' }
        }
      },
      {
        text: '叫莱耶娜唱，把骑兵骗到东边去',
        if: 'flag.a2l_08_shot && !flag.a2l_08_rode',
        effects: ['flag a2l_08_rode', 'flag layena_even'],
        result: ['（待写）'],
        goto: 'a2l_08'
      },
      {
        text: '趁乱扑过去抢信',
        if: 'flag.a2l_08_shot && !flag.a2l_08_rode',
        effects: ['flag a2l_08_rode', 'flag ari_men_killed', 'rep legion +1'],
        result: ['（待写）'],
        goto: 'a2l_08'
      },
      {
        text: '吻莱耶娜',
        if: 'flag.a2l_08_rode && flag.layena_table && !flag.layena_love',
        effects: ['flag layena_love', 'approval layena +1'],
        result: ['（待写）'],
        goto: 'a2l_09'
      },
      {
        text: '把莱耶娜带回营，按在你自己的凳子上',
        if: 'flag.a2l_08_rode && !flag.layena_table',
        effects: ['flag layena_table', 'world host -1'],
        result: ['（待写）'],
        goto: 'a2l_09'
      },
      { text: '一句话不说，回营', if: 'flag.a2l_08_rode', result: ['（待写）'], goto: 'a2l_09' }
    ]
  },

  a2l_09: {
    id: 'a2l_09',
    title: '河心的酒席',
    art: 'ev_tiger_bodyguard',
    loc: '雄流河中央，国王的船',
    date: '1560年冬',
    text: ['（待写）'],
    first: ['rest long'],
    choices: [
      {
        text: '把真验尸稿递给国王',
        if: 'item.s1551_autopsy',
        result: ['（待写）'],
        combat: {
          title: '船底来了水鬼',
          intro: ['（待写）'],
          enemies: [{ id: 's1551_claw_diver', n: 3, name: '血爪家的水鬼' }],
          specials: [
            {
              id: 'flip_table',
              name: '掀翻酒桌',
              desc: '掀翻酒桌堵住船底的窟窿',
              check: { skill: 'athletics', dc: 13 },
              success: { text: '（待写）', dmgAll: '2d6', type: 'bludgeoning', applyAll: { cond: 'prone', turns: 1 } },
              fail: { text: '（待写）' }
            }
          ],
          beats: [{ when: 'round 2', applyParty: { cond: 'slowed', turns: 1 }, text: ['（待写）'] }],
          fleeable: false,
          win: { effects: ['flag king_proof'], text: ['（待写）'], goto: 'a2l_10' },
          lose: { effects: ['flag king_proof', { if: 'gold >= 200', then: ['gold -150'], else: ['gold -50'] }], text: ['（待写）'], goto: 'a2l_10' }
        }
      },
      {
        text: '告诉国王：她把一张字条缝在我领子里',
        effects: ['rep raj +1'],
        result: ['（待写）'],
        combat: {
          title: '船底来了水鬼',
          intro: ['（待写）'],
          enemies: [{ id: 's1551_claw_diver', n: 3, name: '血爪家的水鬼' }],
          specials: [
            {
              id: 'flip_table',
              name: '掀翻酒桌',
              desc: '掀翻酒桌堵住船底的窟窿',
              check: { skill: 'athletics', dc: 13 },
              success: { text: '（待写）', dmgAll: '2d6', type: 'bludgeoning', applyAll: { cond: 'prone', turns: 1 } },
              fail: { text: '（待写）' }
            }
          ],
          beats: [{ when: 'round 2', applyParty: { cond: 'slowed', turns: 1 }, text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'a2l_10' },
          lose: { effects: [{ if: 'gold >= 200', then: ['gold -150'], else: ['gold -50'] }], text: ['（待写）'], goto: 'a2l_10' }
        }
      },
      {
        text: '反问国王：你给杀你妻子的人倒酒？',
        effects: ['hp -4'],
        result: ['（待写）'],
        combat: {
          title: '船底来了水鬼',
          intro: ['（待写）'],
          enemies: [{ id: 's1551_claw_diver', n: 3, name: '血爪家的水鬼' }],
          specials: [
            {
              id: 'flip_table',
              name: '掀翻酒桌',
              desc: '掀翻酒桌堵住船底的窟窿',
              check: { skill: 'athletics', dc: 13 },
              success: { text: '（待写）', dmgAll: '2d6', type: 'bludgeoning', applyAll: { cond: 'prone', turns: 1 } },
              fail: { text: '（待写）' }
            }
          ],
          beats: [{ when: 'round 2', applyParty: { cond: 'slowed', turns: 1 }, text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'a2l_10' },
          lose: { effects: [{ if: 'gold >= 200', then: ['gold -150'], else: ['gold -50'] }], text: ['（待写）'], goto: 'a2l_10' }
        }
      },
      {
        text: '给国王只讲一句经：万族皆可承光',
        check: { skill: 'performance', dc: 15, alt: ['religion'] },
        ok: {
          text: ['（待写）'],
          effects: ['rep raj +1', 'flag a2l_09_heard'],
          combat: {
            title: '船底来了水鬼',
            intro: ['（待写）'],
            enemies: [{ id: 's1551_claw_diver', n: 3, name: '血爪家的水鬼' }],
            specials: [
              {
                id: 'flip_table',
                name: '掀翻酒桌',
                desc: '掀翻酒桌堵住船底的窟窿',
                check: { skill: 'athletics', dc: 13 },
                success: { text: '（待写）', dmgAll: '2d6', type: 'bludgeoning', applyAll: { cond: 'prone', turns: 1 } },
                fail: { text: '（待写）' }
              }
            ],
            beats: [{ when: 'round 2', applyParty: { cond: 'slowed', turns: 1 }, text: ['（待写）'] }],
            fleeable: false,
            win: { text: ['（待写）'], goto: 'a2l_10' },
            lose: { effects: [{ if: 'gold >= 200', then: ['gold -150'], else: ['gold -50'] }], text: ['（待写）'], goto: 'a2l_10' }
          }
        },
        fail: {
          text: ['（待写）'],
          combat: {
            title: '船底来了水鬼',
            intro: ['（待写）'],
            enemies: [{ id: 's1551_claw_diver', n: 3, name: '血爪家的水鬼' }],
            specials: [
              {
                id: 'flip_table',
                name: '掀翻酒桌',
                desc: '掀翻酒桌堵住船底的窟窿',
                check: { skill: 'athletics', dc: 13 },
                success: { text: '（待写）', dmgAll: '2d6', type: 'bludgeoning', applyAll: { cond: 'prone', turns: 1 } },
                fail: { text: '（待写）' }
              }
            ],
            beats: [{ when: 'round 2', applyParty: { cond: 'slowed', turns: 1 }, text: ['（待写）'] }],
            fleeable: false,
            win: { text: ['（待写）'], goto: 'a2l_10' },
            lose: { effects: [{ if: 'gold >= 200', then: ['gold -150'], else: ['gold -50'] }], text: ['（待写）'], goto: 'a2l_10' }
          }
        }
      }
    ]
  },

  a2l_10: {
    id: 'a2l_10',
    title: '求他变成我儿子',
    loc: '三岛城外，布道场',
    date: '1561年春',
    text: ['（待写）'],
    choices: [
      {
        text: '砍断华盖的绳子，把她整个盖住',
        if: '!flag.faces_lined',
        check: { skill: 'athletics', dc: 13 },
        ok: { text: ['（待写）'], effects: ['flag faces_lined', 'world radiance +1'], goto: 'a2l_10' },
        fail: { text: ['（待写）'], effects: ['flag faces_lined', 'world radiance +1'], goto: 'a2l_10' }
      },
      {
        text: '把骨头抛上西边的塔',
        if: '!flag.faces_lined',
        check: { skill: 'sleight', dc: 14 },
        ok: { text: ['（待写）'], effects: ['flag faces_lined', 'world radiance +1'], goto: 'a2l_10' },
        fail: { text: ['（待写）'], effects: ['flag faces_lined', 'world radiance +1'], goto: 'a2l_10' }
      },
      {
        text: '朝两千人喊：他在替死人说话！谁家有人没回来？',
        if: '!flag.faces_lined',
        effects: ['flag faces_lined', 'world peril +1', 'world radiance +1'],
        result: ['（待写）'],
        goto: 'a2l_10'
      },
      {
        text: '陪那个豺狼老兵排队，替他认一认儿子',
        tag: '出身',
        if: "flag.faces_lined && origin == 'convert'",
        once: true,
        effects: ['rep faithful +1'],
        result: ['（待写）']
      },
      { text: '叫停，剩下的六百人你挨个去赔不是', if: 'flag.faces_lined', result: ['（待写）'], goto: 'a2l_11' },
      { text: '让她变完最后一个', if: 'flag.faces_lined', effects: ['world radiance +1', 'world host -1'], result: ['（待写）'], goto: 'a2l_11' },
      { text: '让老妇人把她领回家吃顿饭', if: 'flag.faces_lined', effects: ['flag kalesh_supper'], result: ['（待写）'], goto: 'a2l_11' },
      {
        text: '叫两边的人明天正午都到河边来见你',
        tag: '神',
        if: 'flag.faces_lined && is.god',
        effects: ['unflag gd_from_a1', 'unflag gd_from_a2', 'unflag gd_from_a3', 'unflag gd_from_f', 'flag gd_from_a2'],
        result: ['（待写）'],
        goto: 'gd_l_01'
      }
    ]
  },

  a2l_11: {
    id: 'a2l_11',
    title: '不死一个人',
    art: 'ev_surakes_sun_garden',
    loc: '罗耶瓦沙帕尔城下',
    date: '1561年秋，得胜节',
    text: ['（待写）'],
    first: ['world shadow 2', 'world radiance +1'],
    choices: [
      { text: '拿自己的命起誓：死一个，我赔一条', if: '!flag.a2l_11_open', effects: ['flag a2l_11_open', 'flag a2l_11_life'], result: ['（待写）'], goto: 'a2l_11' },
      { text: '拉贾希德上前，两个人一起起誓', if: '!flag.a2l_11_open', effects: ['flag a2l_11_open', 'rep legion +1'], result: ['（待写）'], goto: 'a2l_11' },
      { text: '让先知自己来念', if: '!flag.a2l_11_open', effects: ['flag a2l_11_open', 'world radiance +1'], result: ['（待写）'], goto: 'a2l_11' },
      { text: '捡起石头塞回那孩子手里：冲我来', if: 'flag.a2l_11_open', result: ['（待写）'], goto: 'a2l_12' },
      {
        text: '让全军把刀留在城外',
        if: 'flag.a2l_11_open',
        effects: ['flag swords_outside', 'world radiance +1', 'world host -1'],
        result: ['（待写）'],
        goto: 'a2l_12'
      },
      { text: '不插手，让拉津自己去跟孩子说', if: 'flag.a2l_11_open', result: ['（待写）'], goto: 'a2l_12' }
    ]
  },

  a2l_12: {
    id: 'a2l_12',
    title: '钟楼上念信',
    art: 'ev_looming_death',
    loc: '罗耶瓦沙帕尔城中',
    date: '1561年秋，得胜节当夜',
    text: ['（待写）'],
    choices: [
      {
        text: '堵住巷子口，护住那四十个人',
        result: ['（待写）'],
        combat: {
          title: '巷子口',
          intro: ['（待写）'],
          enemies: [{ id: 's1551_plunderer', n: 2, name: '杀红了眼的精灵兵' }],
          specials: [
            {
              id: 'water_jar',
              name: '推倒水缸',
              desc: '推倒巷口那口大水缸',
              check: { skill: 'athletics', dc: 13 },
              success: { text: '（待写）', applyAll: { cond: 'prone', turns: 1 } },
              fail: { text: '（待写）' }
            },
            {
              id: 'door',
              name: '拆门板',
              desc: '卸下门板朝他们撞过去',
              check: { skill: 'athletics', dc: 14 },
              success: { text: '（待写）', dmgAll: '3d6', type: 'bludgeoning' },
              fail: { text: '（待写）' }
            }
          ],
          beats: [{ when: 'round 3', summon: [{ id: 's1551_plunderer', n: 2, name: '杀红了眼的豺狼人兵' }], text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'a2l_13' },
          lose: { effects: ['world radiance -1'], text: ['（待写）'], goto: 'a2l_13' }
        }
      },
      { text: '冲向圣骨车，和贾希德一起徒手扒骨头', effects: ['hp -8', 'rep legion +1', 'world radiance -1'], result: ['（待写）'], goto: 'a2l_13' },
      {
        text: '站到两拨人中间：我的誓还算数，要砍先砍我',
        check: { skill: 'persuasion', dc: 17, adv: 'flag.swords_outside || flag.gnolls_warned' },
        ok: { text: ['（待写）'], goto: 'a2l_13' },
        fail: { text: ['（待写）'], effects: ['hp -8'], goto: 'a2l_13' }
      },
      { text: '往巷口一坐，让他们砍', tag: '神', if: 'is.god', effects: ['world radiance +2'], result: ['（待写）'], goto: 'a2l_13' }
    ]
  },

  a2l_13: {
    id: 'a2l_13',
    title: '下一支是你的',
    loc: '罗耶瓦沙帕尔，钟楼顶',
    date: '1561年秋，得胜节后半夜',
    text: ['（待写）'],
    first: ['level 6', 'rest short'],
    choices: [
      { text: '放下骨头', if: '!flag.a2l_13_shot && !is.god', effects: ['flag a2l_13_shot'], result: ['（待写）'], goto: 'a2l_13' },
      {
        text: '扑过去抢信',
        if: '!flag.a2l_13_shot && !is.god',
        check: { skill: 'athletics', dc: 16 },
        ok: { text: ['（待写）'], effects: ['flag a2l_13_shot', 'flag letter_taken'], goto: 'a2l_13' },
        fail: { text: ['（待写）'], effects: ['flag a2l_13_shot'], goto: 'a2l_13' }
      },
      { text: '告诉她：信上每个字都是真的，照办你就是刽子手', if: '!flag.a2l_13_shot && !is.god', effects: ['flag a2l_13_shot'], result: ['（待写）'], goto: 'a2l_13' },
      { text: '接住那支箭，插回她的箭壶', tag: '神', if: '!flag.a2l_13_shot && is.god', effects: ['flag a2l_13_shot'], result: ['（待写）'], goto: 'a2l_13' },
      { text: '抓住迦摩罗的手，留下', if: 'flag.a2l_13_shot', result: ['（待写）'], goto: 'a3l_01' },
      {
        text: '朝国王的船夫伸手：带我去你们那边',
        if: 'flag.a2l_13_shot',
        effects: [{ if: 'is.god', then: ['flag gd_night'], else: ['flag throat_cut'] }, 'flag crossed', 'rep raj +1', 'rep legion -2'],
        result: ['（待写）'],
        goto: 'a3h_01'
      },
      {
        text: '滚进城壕，让老营长埃兰多捞你',
        if: 'flag.a2l_13_shot',
        effects: [{ if: 'is.god', then: ['flag gd_night'], else: ['flag throat_cut'] }, 'flag crossed', 'rep legion +1', 'rep raj -1'],
        result: ['（待写）'],
        goto: 'a3d_01'
      },
      { text: '接过贾希德的钱袋：三车金子，还有塞利姆', if: 'flag.a2l_13_shot', effects: ['flag walked_away'], result: ['（待写）'], goto: 'end_away' }
    ]
  },

  a3l_01: {
    id: 'a3l_01',
    title: '只剩气声',
    chapter: '第三幕 · 光 · 三句话',
    loc: '罗耶瓦沙帕尔城外，军中病帐',
    date: '1561年秋，后半夜',
    text: ['（待写）'],
    first: [
      { if: 'flag.crossed && flag.rt_h', then: ['quest q_home fail'] },
      { if: 'flag.crossed && flag.rt_d', then: ['quest q_duty fail'] },
      { if: 'is.god && !flag.gd_night', then: ['flag gd_night'] },
      { if: '!flag.gd_night', then: ['flag throat_cut'] },
      'unflag kamala_jailed',
      'item +s1551_collar_note',
      { if: 'party.viraj', then: ['companion -viraj'] },
      'flag viraj_foe',
      { if: '!party.kamala', then: ['companion +kamala'] },
      { if: '!party.layena', then: ['companion +layena', 'unflag layena_gone'] },
      { if: '!party.sahrek && !flag.sahrek_dead', then: ['companion +sahrek', 'unflag sahrek_gone'] },
      'quest q_light stage 3',
      'quest q_sahrek start',
      'quest q_sahrek stage 3'
    ],
    choices: [
      { text: '把一个豺狼人的手按在自己喉咙上：你替我喊', effects: [{ if: '!flag.sahrek_dead', then: ['approval sahrek +1'] }], result: ['（待写）'], goto: 'a3l_02' },
      {
        text: '自己硬喊',
        if: '!flag.gd_night',
        check: { abil: 'con', save: true, dc: 15 },
        ok: { text: ['（待写）'], goto: 'a3l_02' },
        fail: { text: ['（待写）'], effects: ['hp -6'], goto: 'a3l_02' }
      },
      { text: '点头，让先知变成你的样子上去喊', effects: ['rep faithful -1'], result: ['（待写）'], goto: 'a3l_02' },
      { text: '说了一个字，帐顶塌了下来', if: 'flag.gd_night', result: ['（待写）'], goto: 'a3l_02' }
    ]
  }
};
