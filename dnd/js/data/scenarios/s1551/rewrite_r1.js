export const SCENES = {
  rw_l_01: {
    id: 'rw_l_01',
    title: '三百匹马',
    chapter: '改写 · 光 · 三百匹马',
    art: 'ev_centaur_campfire',
    loc: '加马克里特河滩',
    date: '1562年3月，大战当天清晨',
    text: ['（待写）'],
    first: [
      'level 10',
      'quest q_main stage 4',
      'quest q_light stage 4',
      { if: '!party.kamala', then: ['companion +kamala', 'unflag kamala_left', 'unflag kamala_jailed'] },
      { if: '!party.layena', then: ['companion +layena', 'unflag layena_gone'] }
    ],
    choices: [
      { text: '答应先知：等我把刀劝下来，你再开口', if: '!flag.rw_l_01_calm', effects: ['flag rw_l_01_calm'], result: ['（待写）'], goto: 'rw_l_01' },
      { text: '蹲下来，替先知把那双布鞋穿上', if: '!flag.rw_l_01_calm && flag.kalesh_supper', effects: ['flag rw_l_01_calm'], result: ['（待写）'], goto: 'rw_l_01' },
      { text: '把刀插进土里，站在河边不躲', if: 'flag.rw_l_01_calm', effects: ['world radiance +1'], result: ['（待写）'], goto: 'rw_l_02' },
      { text: '叫精灵和豺狼人两人一面盾，横在河滩上', if: 'flag.rw_l_01_calm', effects: ['world host +1'], result: ['（待写）'], goto: 'rw_l_02' },
      {
        text: '抢一匹马追上去，抓校尉的缰绳',
        if: 'flag.rw_l_01_calm',
        check: { skill: 'animal', dc: 14 },
        ok: { text: ['（待写）'], goto: 'rw_l_02' },
        fail: { text: ['（待写）'], effects: ['hp -3'], goto: 'rw_l_02' }
      }
    ]
  },

  rw_l_02: {
    id: 'rw_l_02',
    title: '给国王倒一杯酒',
    art: 'ev_tiger_throne',
    loc: '罗阇王帐',
    date: '1562年3月，上午',
    text: ['（待写）'],
    choices: [
      { text: '端着酒走到阇耶僧面前：这一次是我自己要端的', result: ['（待写）'], goto: 'rw_l_03' },
      { text: '先把阇耶僧那杯喝干，再给他满上：该你了', effects: ['hp -5', 'rep raj +1'], result: ['（待写）'], goto: 'rw_l_03' },
      { text: '把凭据一样一样摆到桌上', if: 'item.s1551_autopsy || flag.king_proof', result: ['（待写）'], goto: 'rw_l_03' },
      { text: '告诉国王：帐帘后面有二十个人', result: ['（待写）'], goto: 'rw_l_03' }
    ]
  },

  rw_l_03: {
    id: 'rw_l_03',
    title: '替敌人守右翼',
    art: 'ev_invasion_allies',
    loc: '罗阇右翼',
    date: '1562年3月，上午',
    text: ['（待写）'],
    choices: [
      {
        text: '让精灵和豺狼人空着右手先上岸',
        if: '!flag.rw_l_03_won',
        effects: ['rep raj +1'],
        result: ['（待写）'],
        combat: {
          title: '血爪家的右翼',
          intro: ['（待写）'],
          enemies: [{ id: 's1551_jayasena' }, { id: 's1551_claw_elite', n: 2, name: '血爪亲兵' }],
          beats: [{ when: 'foe:s1551_jayasena 50%', applyParty: { cond: 'emboldened', turns: 2 }, text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'rw_l_03', effects: ['flag rw_l_03_won'] },
          lose: { effects: ['flag rw_l_03_won', 'hp -6'], text: ['（待写）'], goto: 'rw_l_03' }
        }
      },
      {
        text: '让毗罗阇朝弓手喊话',
        if: '!flag.rw_l_03_won',
        effects: ['flag viraj_told'],
        result: ['（待写）'],
        combat: {
          title: '血爪家的右翼',
          intro: ['（待写）'],
          enemies: [{ id: 's1551_jayasena' }, { id: 's1551_claw_elite', n: 2, name: '血爪亲兵' }],
          beats: [{ when: 'foe:s1551_jayasena 50%', applyParty: { cond: 'emboldened', turns: 2 }, text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'rw_l_03', effects: ['flag rw_l_03_won'] },
          lose: { effects: ['flag rw_l_03_won', 'hp -6'], text: ['（待写）'], goto: 'rw_l_03' }
        }
      },
      {
        text: '站在最前面，朝罗阇的弓手张开两只手',
        if: '!flag.rw_l_03_won',
        effects: ['world peril +1'],
        result: ['（待写）'],
        combat: {
          title: '血爪家的右翼',
          intro: ['（待写）'],
          enemies: [{ id: 's1551_jayasena' }, { id: 's1551_claw_elite', n: 2, name: '血爪亲兵' }],
          beats: [{ when: 'foe:s1551_jayasena 50%', applyParty: { cond: 'emboldened', turns: 2 }, text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'rw_l_03', effects: ['flag rw_l_03_won'] },
          lose: { effects: ['flag rw_l_03_won', 'hp -6'], text: ['（待写）'], goto: 'rw_l_03' }
        }
      },
      {
        text: '把王子从他爹身后拉出来，给他一把刀',
        if: '!flag.rw_l_03_won',
        effects: ['flag prince_alive'],
        result: ['（待写）'],
        combat: {
          title: '血爪家的右翼',
          intro: ['（待写）'],
          enemies: [{ id: 's1551_jayasena' }, { id: 's1551_claw_elite', n: 2, name: '血爪亲兵' }],
          beats: [{ when: 'foe:s1551_jayasena 50%', applyParty: { cond: 'emboldened', turns: 2 }, text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'rw_l_03', effects: ['flag rw_l_03_won'] },
          lose: { effects: ['flag rw_l_03_won', 'hp -6'], text: ['（待写）'], goto: 'rw_l_03' }
        }
      },
      {
        text: '让阇耶僧当着八千人把那杯酒的事说一遍',
        if: 'flag.rw_l_03_won',
        effects: ['flag king_told_truth', 'flag prince_alive'],
        result: ['（待写）'],
        goto: 'rw_l_04'
      },
      { text: '把阇耶僧自己那杯酒推给他', if: 'flag.rw_l_03_won', effects: ['flag king_told_truth', 'flag prince_alive'], result: ['（待写）'], goto: 'rw_l_04' }
    ]
  },

  rw_l_04: {
    id: 'rw_l_04',
    title: '往左三步',
    art: 'ev_looming_death',
    loc: '两军之间',
    date: '1562年3月，正午',
    text: ['（待写）'],
    choices: [
      {
        text: '报自己的位置：我在这里。往左三步',
        if: '!flag.rw_l_04_down',
        result: ['（待写）'],
        combat: {
          title: '往左三步',
          intro: ['（待写）'],
          enemies: [{ id: 's1551_ariathra_2' }],
          noAwe: true,
          specials: [
            {
              id: 'hold_breath',
              name: '憋住气',
              desc: '不让她听见你喉咙里漏的那口气',
              check: { abil: 'con', save: true, dc: 14 },
              success: { text: '（待写）', applyAll: { cond: 'dazed', turns: 1 } },
              fail: { text: '（待写）' }
            },
            {
              id: 'goat',
              name: '放圣羊',
              desc: '松开圣羊的绳子，它认得她',
              check: { skill: 'animal', dc: 13 },
              success: { text: '（待写）', dmgAll: '3d8', type: 'bludgeoning' },
              fail: { text: '（待写）' }
            },
            {
              id: 'bottle',
              name: '摔碎酒瓶',
              desc: '把酒瓶摔在远处引她放箭',
              check: { skill: 'sleight', dc: 14 },
              success: { text: '（待写）', applyAll: { cond: 'dazed', turns: 1 } },
              fail: { text: '（待写）' }
            }
          ],
          beats: [
            { when: 'foe 70%', applyParty: { cond: 'blinded', turns: 1 }, text: ['（待写）'] },
            { when: 'foe 40%', applyFoes: { cond: 'emboldened', turns: 2 }, text: ['（待写）'] },
            { when: 'foe 10%', end: 'win', text: ['（待写）'] },
            { when: 'hero 25%', dmgFoes: '3d6', text: ['（待写）'] }
          ],
          fleeable: false,
          win: { effects: ['flag rw_l_04_down', 'flag rw_won', 'flag rw_l_won', 'item +s1551_named_arrow'], text: ['（待写）'], goto: 'rw_l_04' },
          lose: { effects: ['flag rw_l_04_down', 'flag rw_won', 'flag rw_l_won', 'item +s1551_named_arrow', 'hp -6'], text: ['（待写）'], goto: 'rw_l_04' }
        }
      },
      {
        text: '学她爹叫错她的名字：阿瓦琳',
        if: '!flag.rw_l_04_down && (flag.ari_drunk || flag.ari_called)',
        result: ['（待写）'],
        combat: {
          title: '往左三步',
          intro: ['（待写）'],
          enemies: [{ id: 's1551_ariathra_2' }],
          noAwe: true,
          specials: [
            {
              id: 'hold_breath',
              name: '憋住气',
              desc: '不让她听见你喉咙里漏的那口气',
              check: { abil: 'con', save: true, dc: 14 },
              success: { text: '（待写）', applyAll: { cond: 'dazed', turns: 1 } },
              fail: { text: '（待写）' }
            },
            {
              id: 'goat',
              name: '放圣羊',
              desc: '松开圣羊的绳子，它认得她',
              check: { skill: 'animal', dc: 13 },
              success: { text: '（待写）', dmgAll: '3d8', type: 'bludgeoning' },
              fail: { text: '（待写）' }
            },
            {
              id: 'bottle',
              name: '摔碎酒瓶',
              desc: '把酒瓶摔在远处引她放箭',
              check: { skill: 'sleight', dc: 14 },
              success: { text: '（待写）', applyAll: { cond: 'dazed', turns: 1 } },
              fail: { text: '（待写）' }
            }
          ],
          beats: [
            { when: 'foe 70%', applyParty: { cond: 'blinded', turns: 1 }, text: ['（待写）'] },
            { when: 'foe 40%', applyFoes: { cond: 'emboldened', turns: 2 }, text: ['（待写）'] },
            { when: 'foe 10%', end: 'win', text: ['（待写）'] },
            { when: 'hero 25%', dmgFoes: '3d6', text: ['（待写）'] }
          ],
          fleeable: false,
          win: { effects: ['flag rw_l_04_down', 'flag rw_won', 'flag rw_l_won', 'item +s1551_named_arrow'], text: ['（待写）'], goto: 'rw_l_04' },
          lose: { effects: ['flag rw_l_04_down', 'flag rw_won', 'flag rw_l_won', 'item +s1551_named_arrow', 'hp -6'], text: ['（待写）'], goto: 'rw_l_04' }
        }
      },
      {
        text: '问她：信要办，你腰上挂着的又是谁？',
        if: '!flag.rw_l_04_down',
        result: ['（待写）'],
        combat: {
          title: '往左三步',
          intro: ['（待写）'],
          enemies: [{ id: 's1551_ariathra_2' }],
          noAwe: true,
          specials: [
            {
              id: 'hold_breath',
              name: '憋住气',
              desc: '不让她听见你喉咙里漏的那口气',
              check: { abil: 'con', save: true, dc: 14 },
              success: { text: '（待写）', applyAll: { cond: 'dazed', turns: 1 } },
              fail: { text: '（待写）' }
            },
            {
              id: 'goat',
              name: '放圣羊',
              desc: '松开圣羊的绳子，它认得她',
              check: { skill: 'animal', dc: 13 },
              success: { text: '（待写）', dmgAll: '3d8', type: 'bludgeoning' },
              fail: { text: '（待写）' }
            },
            {
              id: 'bottle',
              name: '摔碎酒瓶',
              desc: '把酒瓶摔在远处引她放箭',
              check: { skill: 'sleight', dc: 14 },
              success: { text: '（待写）', applyAll: { cond: 'dazed', turns: 1 } },
              fail: { text: '（待写）' }
            }
          ],
          beats: [
            { when: 'foe 70%', applyParty: { cond: 'blinded', turns: 1 }, text: ['（待写）'] },
            { when: 'foe 40%', applyFoes: { cond: 'emboldened', turns: 2 }, text: ['（待写）'] },
            { when: 'foe 10%', end: 'win', text: ['（待写）'] },
            { when: 'hero 25%', dmgFoes: '3d6', text: ['（待写）'] }
          ],
          fleeable: false,
          win: { effects: ['flag rw_l_04_down', 'flag rw_won', 'flag rw_l_won', 'item +s1551_named_arrow'], text: ['（待写）'], goto: 'rw_l_04' },
          lose: { effects: ['flag rw_l_04_down', 'flag rw_won', 'flag rw_l_won', 'item +s1551_named_arrow', 'hp -6'], text: ['（待写）'], goto: 'rw_l_04' }
        }
      },
      {
        text: '把那页信举在胸口，一步一步往前走',
        if: '!flag.rw_l_04_down && flag.letter_taken',
        effects: ['hp -8'],
        result: ['（待写）'],
        combat: {
          title: '往左三步',
          intro: ['（待写）'],
          enemies: [{ id: 's1551_ariathra_2' }],
          noAwe: true,
          specials: [
            {
              id: 'hold_breath',
              name: '憋住气',
              desc: '不让她听见你喉咙里漏的那口气',
              check: { abil: 'con', save: true, dc: 14 },
              success: { text: '（待写）', applyAll: { cond: 'dazed', turns: 1 } },
              fail: { text: '（待写）' }
            },
            {
              id: 'goat',
              name: '放圣羊',
              desc: '松开圣羊的绳子，它认得她',
              check: { skill: 'animal', dc: 13 },
              success: { text: '（待写）', dmgAll: '3d8', type: 'bludgeoning' },
              fail: { text: '（待写）' }
            },
            {
              id: 'bottle',
              name: '摔碎酒瓶',
              desc: '把酒瓶摔在远处引她放箭',
              check: { skill: 'sleight', dc: 14 },
              success: { text: '（待写）', applyAll: { cond: 'dazed', turns: 1 } },
              fail: { text: '（待写）' }
            }
          ],
          beats: [
            { when: 'foe 70%', applyParty: { cond: 'blinded', turns: 1 }, text: ['（待写）'] },
            { when: 'foe 40%', applyFoes: { cond: 'emboldened', turns: 2 }, text: ['（待写）'] },
            { when: 'foe 10%', end: 'win', text: ['（待写）'] },
            { when: 'hero 25%', dmgFoes: '3d6', text: ['（待写）'] }
          ],
          fleeable: false,
          win: { effects: ['flag rw_l_04_down', 'flag rw_won', 'flag rw_l_won', 'item +s1551_named_arrow'], text: ['（待写）'], goto: 'rw_l_04' },
          lose: { effects: ['flag rw_l_04_down', 'flag rw_won', 'flag rw_l_won', 'item +s1551_named_arrow', 'hp -6'], text: ['（待写）'], goto: 'rw_l_04' }
        }
      },
      { text: '答：以后谁加回那四个字，你就来射我', if: 'flag.rw_l_04_down', effects: ['flag ari_spared'], result: ['（待写）'], goto: 'rw_l_05' },
      { text: '答：让拉津那些学生管，他们识字了', if: 'flag.rw_l_04_down', effects: ['flag ari_spared'], result: ['（待写）'], goto: 'rw_l_05' },
      { text: '把指骨放在她手上：等她走了，把你爹埋全', if: 'flag.rw_l_04_down', effects: ['flag ari_buried_father'], result: ['（待写）'], goto: 'rw_l_05' }
    ]
  },

  rw_l_05: {
    id: 'rw_l_05',
    title: '算不算我',
    art: 'ev_sun_cult_debate',
    loc: '两军之间',
    date: '1562年3月，下午',
    text: ['（待写）'],
    choices: [
      { text: '实话实说：下令的人在这里', if: '!flag.rw_l_05_a', effects: ['flag rw_l_05_a', 'flag rw_l_05_paid'], result: ['（待写）'], goto: 'rw_l_05' },
      { text: '解开领口，把刀柄递给国王：先拿我的抵', if: '!flag.rw_l_05_a', effects: ['flag rw_l_05_a'], result: ['（待写）'], goto: 'rw_l_05' },
      { text: '说：偿不起。活人一座一座盖回去', if: '!flag.rw_l_05_a', effects: ['flag rw_l_05_a'], result: ['（待写）'], goto: 'rw_l_05' },
      { text: '对国王说：那你站着听', if: 'flag.rw_l_05_a && !flag.rw_l_05_b', effects: ['flag rw_l_05_b'], result: ['（待写）'], goto: 'rw_l_05' },
      { text: '对国王说：我也不跪', if: 'flag.rw_l_05_a && !flag.rw_l_05_b', effects: ['flag rw_l_05_b'], result: ['（待写）'], goto: 'rw_l_05' },
      { text: '伸手扶先知上车', if: 'flag.rw_l_05_b && !flag.rw_l_05_c', effects: ['flag rw_l_05_c'], result: ['（待写）'], goto: 'rw_l_05' },
      { text: '松开骨头，退后一步', if: 'flag.rw_l_05_b && !flag.rw_l_05_c', effects: ['flag rw_l_05_c'], result: ['（待写）'], goto: 'rw_l_05' },
      { text: '站到先知前面，替她挡箭', if: 'flag.rw_l_05_b && !flag.rw_l_05_c', effects: ['flag rw_l_05_c'], result: ['（待写）'], goto: 'rw_l_05' },
      { text: '问她：你疼不疼？', if: 'flag.rw_l_05_c && !flag.asked_pain', once: true, effects: ['flag asked_pain'], result: ['（待写）'] },
      {
        text: '撕下豺狼除外四个字，点着火',
        if: 'flag.rw_l_05_c',
        effects: ['world shadow 0', 'world radiance +2', 'flag prince_alive'],
        result: ['（待写）'],
        goto: 'rw_l_06'
      },
      {
        text: '把信递给阿莉亚斯拉，让她自己烧',
        if: 'flag.rw_l_05_c',
        effects: ['world shadow 0', 'world radiance +2', 'flag prince_alive'],
        result: ['（待写）'],
        goto: 'rw_l_06'
      }
    ]
  },

  rw_l_06: {
    id: 'rw_l_06',
    title: '全醉了',
    art: 'ev_piety',
    loc: '加马克里特河滩',
    date: '1562年3月，傍晚',
    text: ['（待写）'],
    choices: [
      { text: '抱住迦摩罗，让她哭', if: '!flag.rw_l_06_a', effects: ['flag rw_l_06_a', 'approval kamala +1'], result: ['（待写）'], goto: 'rw_l_06' },
      { text: '把针捡起来还给迦摩罗：缝吧', if: '!flag.rw_l_06_a', effects: ['flag rw_l_06_a'], result: ['（待写）'], goto: 'rw_l_06' },
      {
        text: '让贾希德把那张军令带走',
        tag: '出身',
        if: 'flag.rw_l_06_a && !flag.rw_l_06_b && origin == \'book\'',
        effects: [
          'flag rw_l_06_b',
          { if: 'origin == \'book\'', then: ['quest q_book done'] },
          { if: 'origin == \'clerk\'', then: ['quest q_clerk done'] },
          { if: 'origin == \'convert\'', then: ['quest q_convert done'] }
        ],
        result: ['（待写）'],
        goto: 'rw_l_06'
      },
      {
        text: '把那张军令自己收着',
        tag: '出身',
        if: 'flag.rw_l_06_a && !flag.rw_l_06_b && origin == \'book\'',
        effects: [
          'flag rw_l_06_b',
          { if: 'origin == \'book\'', then: ['quest q_book done'] },
          { if: 'origin == \'clerk\'', then: ['quest q_clerk done'] },
          { if: 'origin == \'convert\'', then: ['quest q_convert done'] }
        ],
        result: ['（待写）'],
        goto: 'rw_l_06'
      },
      {
        text: '把锤子递给姐姐',
        tag: '出身',
        if: 'flag.rw_l_06_a && !flag.rw_l_06_b && origin == \'clerk\'',
        effects: [
          'flag rw_l_06_b',
          { if: 'origin == \'book\'', then: ['quest q_book done'] },
          { if: 'origin == \'clerk\'', then: ['quest q_clerk done'] },
          { if: 'origin == \'convert\'', then: ['quest q_convert done'] }
        ],
        result: ['（待写）'],
        goto: 'rw_l_06'
      },
      {
        text: '按住姐姐拿锤子的手',
        tag: '出身',
        if: 'flag.rw_l_06_a && !flag.rw_l_06_b && origin == \'clerk\'',
        effects: [
          'flag rw_l_06_b',
          { if: 'origin == \'book\'', then: ['quest q_book done'] },
          { if: 'origin == \'clerk\'', then: ['quest q_clerk done'] },
          { if: 'origin == \'convert\'', then: ['quest q_convert done'] }
        ],
        result: ['（待写）'],
        goto: 'rw_l_06'
      },
      {
        text: '请祖母开口唱',
        tag: '出身',
        if: 'flag.rw_l_06_a && !flag.rw_l_06_b && origin == \'convert\'',
        effects: [
          'flag rw_l_06_b',
          { if: 'origin == \'book\'', then: ['quest q_book done'] },
          { if: 'origin == \'clerk\'', then: ['quest q_clerk done'] },
          { if: 'origin == \'convert\'', then: ['quest q_convert done'] }
        ],
        result: ['（待写）'],
        goto: 'rw_l_06'
      },
      {
        text: '自己先开口唱，等祖母接上',
        tag: '出身',
        if: 'flag.rw_l_06_a && !flag.rw_l_06_b && origin == \'convert\'',
        effects: [
          'flag rw_l_06_b',
          { if: 'origin == \'book\'', then: ['quest q_book done'] },
          { if: 'origin == \'clerk\'', then: ['quest q_clerk done'] },
          { if: 'origin == \'convert\'', then: ['quest q_convert done'] }
        ],
        result: ['（待写）'],
        goto: 'rw_l_06'
      },
      {
        text: '按军礼喊他：统帅，贾希德',
        if: 'flag.rw_l_06_b',
        effects: ['quest q_main done', 'quest q_light done', 'quest q_layena done', 'quest q_kamala done', 'quest q_sahrek done', 'quest q_viraj done'],
        result: ['（待写）'],
        goto: 'rw_l_end'
      },
      {
        text: '叫他：孩子，天黑了',
        if: 'flag.rw_l_06_b',
        effects: ['quest q_main done', 'quest q_light done', 'quest q_layena done', 'quest q_kamala done', 'quest q_sahrek done', 'quest q_viraj done'],
        result: ['（待写）'],
        goto: 'rw_l_end'
      },
      {
        text: '问他：你家在哪里？',
        if: 'flag.rw_l_06_b',
        effects: ['quest q_main done', 'quest q_light done', 'quest q_layena done', 'quest q_kamala done', 'quest q_sahrek done', 'quest q_viraj done'],
        result: ['（待写）'],
        goto: 'rw_l_end'
      }
    ]
  },

  rw_l_end: {
    id: 'rw_l_end',
    title: '万族',
    loc: '加马克里特',
    date: '1563年春',
    text: ['（待写）'],
    enter: ['flag fin_all_peoples'],
    ending: 'all_peoples'
  },

  gd_l_01: {
    id: 'gd_l_01',
    title: '正午不走了',
    chapter: '神 · 光 · 正午不走了',
    art: 'ev_surakes_sun_garden',
    loc: '两军之间',
    date: '正午',
    text: ['（待写）'],
    first: [
      'level 10',
      'quest q_main stage 4',
      'quest q_light start',
      'quest q_light stage 4',
      { if: '!party.kamala', then: ['companion +kamala', 'unflag kamala_left', 'unflag kamala_jailed'] },
      { if: '!party.layena', then: ['companion +layena', 'unflag layena_gone'] }
    ],
    choices: [
      { text: '不说话，让守日晷的小兵自己发现', tag: '神', if: 'is.god', result: ['（待写）'], goto: 'gd_l_02' },
      { text: '拔下旗杆上那支箭，走过去还给阿莉亚斯拉', tag: '神', if: 'is.god', result: ['（待写）'], goto: 'gd_l_02' },
      { text: '问两边：等什么？正午到了，不走了', tag: '神', if: 'is.god', result: ['（待写）'], goto: 'gd_l_02' },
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
        goto: 'a2l_11'
      },
      {
        text: '抹掉脸上的血，接着打这一仗',
        if: '!is.god && flag.gd_from_f',
        effects: ['unflag gd_from_a1', 'unflag gd_from_a2', 'unflag gd_from_a3', 'unflag gd_from_f'],
        result: ['（待写）'],
        goto: 'f_l_02'
      },
      {
        text: '先不出手，照凡人的办法打',
        if: '!flag.gd_from_a1 && !flag.gd_from_a2',
        effects: ['unflag gd_from_a1', 'unflag gd_from_a2', 'unflag gd_from_a3', 'unflag gd_from_f'],
        result: ['（待写）'],
        goto: 'f_l_01'
      }
    ]
  },

  gd_l_02: {
    id: 'gd_l_02',
    title: '踩住影子',
    art: 'ev_elephant_king',
    loc: '两军之间',
    date: '还是那个正午',
    text: ['（待写）'],
    choices: [
      { text: '解下阇耶僧腰上的杯子递给国王：闻闻杯沿', effects: ['flag king_told_truth'], result: ['（待写）'], goto: 'gd_l_03' },
      { text: '抬起脚，让阇耶僧自己说', effects: ['flag king_told_truth'], result: ['（待写）'], goto: 'gd_l_03' },
      { text: '挪开脚让象先走，留他一个人悬在半空', result: ['（待写）'], goto: 'gd_l_03' }
    ]
  },

  gd_l_03: {
    id: 'gd_l_03',
    title: '求你断他们的',
    loc: '两军之间',
    date: '还是那个正午',
    text: ['（待写）'],
    choices: [
      { text: '断开阿莉亚斯拉的影子，再给她接上', effects: ['flag gd_cut_ari'], result: ['（待写）'], goto: 'gd_l_04' },
      { text: '断开国王和贾希德的影子', result: ['（待写）'], goto: 'gd_l_04' },
      { text: '一条都不断，问那个母亲要不要跟他换', result: ['（待写）'], goto: 'gd_l_04' },
      { text: '断开来求你断孩子影子的那个人', result: ['（待写）'], goto: 'gd_l_04' }
    ]
  },

  gd_l_04: {
    id: 'gd_l_04',
    title: '打一个结',
    art: 'ev_multi_racial_merc',
    loc: '两军之间',
    date: '还是那个正午',
    text: ['（待写）'],
    choices: [
      { text: '挨着谁就系谁，一路系过去', if: '!flag.gd_l_04_tied', effects: ['flag gd_l_04_tied'], result: ['（待写）'], goto: 'gd_l_04' },
      { text: '专挑互相最恨的系', if: '!flag.gd_l_04_tied', effects: ['flag gd_l_04_tied'], result: ['（待写）'], goto: 'gd_l_04' },
      { text: '先系阿莉亚斯拉和拉津', if: '!flag.gd_l_04_tied', effects: ['flag gd_l_04_tied'], result: ['（待写）'], goto: 'gd_l_04' },
      {
        text: '撕下豺狼除外四个字，扔进两军中间烧掉',
        if: 'flag.gd_l_04_tied',
        effects: ['flag gd_won', 'flag gd_l_won', 'world radiance +2', 'flag prince_alive'],
        result: ['（待写）'],
        goto: 'gd_l_05'
      },
      {
        text: '把信递给阿莉亚斯拉，让她自己烧',
        if: 'flag.gd_l_04_tied',
        effects: ['flag gd_won', 'flag gd_l_won', 'world radiance +2', 'flag prince_alive'],
        result: ['（待写）'],
        goto: 'gd_l_05'
      }
    ]
  },

  gd_l_05: {
    id: 'gd_l_05',
    title: '三千条影子',
    art: 'ev_undead_army',
    loc: '两军之间',
    date: '还是那个正午',
    text: ['（待写）'],
    first: ['world shadow 0', 'codex s1551_1446'],
    choices: [
      { text: '给埃兰多也系上：回家把那棵树种完', if: '!flag.gd_l_05_a', effects: ['flag gd_l_05_a'], result: ['（待写）'], goto: 'gd_l_05' },
      { text: '依埃兰多的意思，替他合上眼', if: '!flag.gd_l_05_a', effects: ['flag gd_l_05_a', 'flag gd_elando_rests'], result: ['（待写）'], goto: 'gd_l_05' },
      { text: '给贾希德系上影子：你爹在喊你吃饭', if: 'flag.gd_l_05_a && !flag.gd_l_05_b', effects: ['flag gd_l_05_b'], result: ['（待写）'], goto: 'gd_l_05' },
      { text: '按住贾希德的头，硬给他系上', if: 'flag.gd_l_05_a && !flag.gd_l_05_b', effects: ['flag gd_l_05_b'], result: ['（待写）'], goto: 'gd_l_05' },
      {
        text: '让贾希德当场给你父亲刻碑',
        tag: '出身',
        if: 'flag.gd_l_05_b && origin == \'book\'',
        effects: [
          { if: 'origin == \'book\'', then: ['quest q_book done'] },
          { if: 'origin == \'clerk\'', then: ['quest q_clerk done'] },
          { if: 'origin == \'convert\'', then: ['quest q_convert done'] },
          'quest q_main done',
          'quest q_light done',
          'quest q_layena done',
          'quest q_kamala done',
          'quest q_sahrek done',
          'quest q_viraj done'
        ],
        result: ['（待写）'],
        goto: 'gd_l_06'
      },
      {
        text: '自己动手给父亲刻碑',
        tag: '出身',
        if: 'flag.gd_l_05_b && origin == \'book\'',
        effects: [
          { if: 'origin == \'book\'', then: ['quest q_book done'] },
          { if: 'origin == \'clerk\'', then: ['quest q_clerk done'] },
          { if: 'origin == \'convert\'', then: ['quest q_convert done'] },
          'quest q_main done',
          'quest q_light done',
          'quest q_layena done',
          'quest q_kamala done',
          'quest q_sahrek done',
          'quest q_viraj done'
        ],
        result: ['（待写）'],
        goto: 'gd_l_06'
      },
      {
        text: '把姐姐的右手治好',
        tag: '出身',
        if: 'flag.gd_l_05_b && origin == \'clerk\'',
        effects: [
          { if: 'origin == \'book\'', then: ['quest q_book done'] },
          { if: 'origin == \'clerk\'', then: ['quest q_clerk done'] },
          { if: 'origin == \'convert\'', then: ['quest q_convert done'] },
          'quest q_main done',
          'quest q_light done',
          'quest q_layena done',
          'quest q_kamala done',
          'quest q_sahrek done',
          'quest q_viraj done'
        ],
        result: ['（待写）'],
        goto: 'gd_l_06'
      },
      {
        text: '问姐姐：这只手你还要不要？',
        tag: '出身',
        if: 'flag.gd_l_05_b && origin == \'clerk\'',
        effects: [
          { if: 'origin == \'book\'', then: ['quest q_book done'] },
          { if: 'origin == \'clerk\'', then: ['quest q_clerk done'] },
          { if: 'origin == \'convert\'', then: ['quest q_convert done'] },
          'quest q_main done',
          'quest q_light done',
          'quest q_layena done',
          'quest q_kamala done',
          'quest q_sahrek done',
          'quest q_viraj done'
        ],
        result: ['（待写）'],
        goto: 'gd_l_06'
      },
      {
        text: '把祖宗佐迦的骨头入土，碑上刻：他没有输',
        tag: '出身',
        if: 'flag.gd_l_05_b && origin == \'convert\'',
        effects: [
          { if: 'origin == \'book\'', then: ['quest q_book done'] },
          { if: 'origin == \'clerk\'', then: ['quest q_clerk done'] },
          { if: 'origin == \'convert\'', then: ['quest q_convert done'] },
          'quest q_main done',
          'quest q_light done',
          'quest q_layena done',
          'quest q_kamala done',
          'quest q_sahrek done',
          'quest q_viraj done'
        ],
        result: ['（待写）'],
        goto: 'gd_l_06'
      },
      {
        text: '把祖宗的骨头入土，让祖母说碑上刻什么',
        tag: '出身',
        if: 'flag.gd_l_05_b && origin == \'convert\'',
        effects: [
          { if: 'origin == \'book\'', then: ['quest q_book done'] },
          { if: 'origin == \'clerk\'', then: ['quest q_clerk done'] },
          { if: 'origin == \'convert\'', then: ['quest q_convert done'] },
          'quest q_main done',
          'quest q_light done',
          'quest q_layena done',
          'quest q_kamala done',
          'quest q_sahrek done',
          'quest q_viraj done'
        ],
        result: ['（待写）'],
        goto: 'gd_l_06'
      }
    ]
  },

  gd_l_06: {
    id: 'gd_l_06',
    title: '各国来看太阳',
    art: 'ev_invasion_allies',
    loc: '两军之间',
    date: '一个月以后，还是那个正午',
    text: ['（待写）'],
    choices: [
      {
        text: '再按低一指，让后排的影子也够得着',
        tag: '神',
        if: '!flag.gd_l_06_tied && is.god',
        effects: ['flag gd_l_06_tied', 'world radiance +1'],
        result: ['（待写）'],
        goto: 'gd_l_06'
      },
      { text: '把五个王公的伞一把一把收走', if: '!flag.gd_l_06_tied', effects: ['flag gd_l_06_tied'], result: ['（待写）'], goto: 'gd_l_06' },
      { text: '把脖子伸给领头的王公：来，砍', if: '!flag.gd_l_06_tied', effects: ['flag gd_l_06_tied'], result: ['（待写）'], goto: 'gd_l_06' },
      { text: '叫阿莉亚斯拉去给四万人系影子', if: '!flag.gd_l_06_tied', effects: ['flag gd_l_06_tied'], result: ['（待写）'], goto: 'gd_l_06' },
      { text: '在旗上写：万族皆可承光', if: 'flag.gd_l_06_tied', result: ['（待写）'], goto: 'gd_l_end' },
      { text: '在旗上写拉津刚学会的三个字：算我的', if: 'flag.gd_l_06_tied', result: ['（待写）'], goto: 'gd_l_end' }
    ]
  },

  gd_l_end: {
    id: 'gd_l_end',
    title: '正午',
    loc: '加马克里特',
    date: '许多年以后',
    text: ['（待写）'],
    enter: ['flag fin_high_noon'],
    ending: 'high_noon'
  }
};
