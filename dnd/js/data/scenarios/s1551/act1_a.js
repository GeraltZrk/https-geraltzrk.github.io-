export const SCENES = {
  a1_01: {
    id: 'a1_01',
    title: '到',
    chapter: '第一幕 · 含在嘴里的骨头',
    art: 'ev_sun_cult_priest',
    loc: '贾达尔军团营场',
    date: '1551年3月，天亮',
    text: ['（待写）'],
    first: ['flag has_finger', 'quest q_main start', 'codex s1551_legion', 'codex s1551_jadd', 'codex s1551_border'],
    choices: [
      { text: '跪下接钥匙，朝三万人喊：我守！', effects: ['rep faithful +1'], result: ['（待写）'], goto: 'a1_02' },
      { text: '当众要求罗阇派人上车共管', effects: ['rep raj +1', 'flag a1_01_coguard'], result: ['（待写）'], goto: 'a1_02' },
      { text: '要全军给塞利姆送葬，统帅敬礼', effects: ['rep legion +1'], result: ['（待写）'], goto: 'a1_02' },
      {
        text: '当着三万人问：昨夜我们帐外是谁值的夜？',
        check: { skill: 'intimidation', dc: 12, adv: 'flag.p_06_guards', mods: [{ if: 'world.peril >= 3', n: -2, why: '盯着你的人太多' }] },
        ok: { text: ['（待写）'], goto: 'a1_02' },
        fail: { text: ['（待写）'], goto: 'a1_02' }
      }
    ]
  },

  a1_02: {
    id: 'a1_02',
    title: '还差十息',
    loc: '共市渡口，运圣骨车的船上',
    date: '1551年3月，将近正午',
    text: ['（待写）'],
    first: ['codex s1551_harpies', 'codex s1551_jaddar'],
    choices: [
      { text: '走到船头仰起脸：我是看圣骨的，不照我照谁？', effects: ['companion +layena', 'rep faithful +1', 'world peril +1'], result: ['（待写）'], goto: 'a1_03' },
      { text: '拔掉船底的塞子，连船带人一起沉', effects: ['companion +layena', 'rep raj +1', 'world peril +1', 'hp -3'], result: ['（待写）'], goto: 'a1_03' },
      { text: '跳下河，去捞那个落水的小兵', effects: ['companion +layena', 'rep legion +1', 'hp -3'], result: ['（待写）'], goto: 'a1_03' },
      {
        text: '把骨头塞进贾希德的鞍袋',
        check: { skill: 'sleight', dc: 13, mods: [{ if: 'world.peril >= 3', n: -2, why: '盯着你的人太多' }] },
        ok: { text: ['（待写）'], effects: ['companion +layena', 'flag light_on_jahid'], goto: 'a1_03' },
        fail: { text: ['（待写）'], effects: ['companion +layena', 'flag layena_wing'], goto: 'a1_03' }
      },
      {
        text: '爬上桅杆，钻进鹰身女妖的翅膀下面',
        check: { skill: 'acrobatics', dc: 12, mods: [{ if: 'world.peril >= 3', n: -2, why: '盯着你的人太多' }] },
        ok: { text: ['（待写）'], effects: ['companion +layena', 'flag layena_wing'], goto: 'a1_03' },
        fail: { text: ['（待写）'], effects: ['companion +layena', 'flag layena_wing'], goto: 'a1_03' }
      },
      { text: '站起来，伸了个懒腰', tag: '神', if: 'is.god', effects: ['companion +layena'], result: ['（待写）'], goto: 'a1_03' }
    ]
  },

  a1_03: {
    id: 'a1_03',
    title: '亲它，发誓',
    loc: '军团营场',
    date: '1551年3月，傍晚',
    text: ['（待写）'],
    first: ['codex s1551_lightbringers'],
    choices: [
      { text: '喊：圣骨慈悲，连狗都肯喂！', effects: ['item +s1551_sheep_finger', 'rep faithful +1'], result: ['（待写）'], goto: 'a1_04' },
      { text: '喊：往后圣骨过夜，得有外人作证！', effects: ['item +s1551_sheep_finger', 'rep raj +1'], result: ['（待写）'], goto: 'a1_04' },
      { text: '喊：好狗！它闻过圣骨了，给我一队军犬！', effects: ['item +s1551_sheep_finger', 'rep legion +1', 'flag a1_03_dogs'], result: ['（待写）'], goto: 'a1_04' },
      {
        text: '扑上去，从狗嘴里把圣骨抢回来',
        check: { skill: 'athletics', dc: 12, mods: [{ if: 'world.peril >= 3', n: -2, why: '盯着你的人太多' }] },
        ok: { text: ['（待写）'], effects: ['item +s1551_sheep_finger'], goto: 'a1_04' },
        fail: { text: ['（待写）'], effects: ['item +s1551_sheep_finger', 'hp -2'], goto: 'a1_04' }
      },
      {
        text: '背一段旧经：有一日，犬也要衔着光奔走',
        tag: '出身',
        if: 'origin == \'book\'',
        effects: ['item +s1551_sheep_finger', 'rep faithful +1'],
        result: ['（待写）'],
        goto: 'a1_04'
      }
    ]
  },

  a1_04: {
    id: 'a1_04',
    title: '圣羊',
    loc: '军团营场',
    date: '1551年3月，第二天正午',
    text: ['（待写）'],
    choices: [
      { text: '扯下彩绸披在羊身上，领着信众围上去唱', effects: ['rep faithful +1'], result: ['（待写）'], goto: 'a1_05' },
      {
        text: '趁全营看羊，拉罗阇使者去看圣骨车里面',
        check: { skill: 'stealth', dc: 12, mods: [{ if: 'world.peril >= 3', n: -2, why: '盯着你的人太多' }] },
        ok: { text: ['（待写）'], effects: ['rep raj +1'], goto: 'a1_05' },
        fail: { text: ['（待写）'], effects: ['rep raj +1', 'hp -2'], goto: 'a1_05' }
      },
      { text: '喊：圣羊要看望伤兵！牵着羊进军官大帐', effects: ['rep legion +1'], result: ['（待写）'], goto: 'a1_05' },
      { text: '抢上一步，把骨头塞进羊嘴里让它吞了', effects: ['flag a1_04_swallowed'], result: ['（待写）'], goto: 'a1_05' }
    ]
  },

  a1_05: {
    id: 'a1_05',
    title: '有人求他一刀捅准',
    loc: '圣骨车旁',
    date: '1551年3月，夜',
    text: ['（待写）'],
    choices: [
      {
        text: '从车底扑出去',
        if: '!flag.a1_05_caught && !flag.a1_03_dogs',
        result: ['（待写）'],
        combat: {
          title: '有人摸向毗罗阇的铺盖',
          intro: ['（待写）'],
          enemies: [{ id: 's1551_street_thug', name: '拉津' }, { id: 's1551_street_thug', n: 2, name: '拉津的同乡' }],
          specials: [
            {
              id: 'grab_knife',
              name: '抓住他的刀',
              desc: '空手去抓拉津握刀的手',
              check: { skill: 'sleight', dc: 12 },
              success: { text: '（待写）', dmgAll: '2d6', type: 'bludgeoning', applyAll: { cond: 'dazed', turns: 1 } },
              fail: { text: '（待写）' }
            }
          ],
          beats: [{ when: 'foe 50%', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'a1_05', effects: ['flag a1_05_caught'] },
          lose: { effects: ['flag a1_05_caught', 'hp -4'], text: ['（待写）'], goto: 'a1_05' }
        }
      },
      {
        text: '从车底扑出去，军犬先叫了',
        if: '!flag.a1_05_caught && flag.a1_03_dogs',
        result: ['（待写）'],
        combat: {
          title: '有人摸向毗罗阇的铺盖',
          intro: ['（待写）'],
          enemies: [{ id: 's1551_street_thug', name: '拉津' }, { id: 's1551_street_thug', name: '拉津的同乡' }],
          specials: [
            {
              id: 'grab_knife',
              name: '抓住他的刀',
              desc: '空手去抓拉津握刀的手',
              check: { skill: 'sleight', dc: 12 },
              success: { text: '（待写）', dmgAll: '2d6', type: 'bludgeoning', applyAll: { cond: 'dazed', turns: 1 } },
              fail: { text: '（待写）' }
            }
          ],
          beats: [{ when: 'foe 50%', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'a1_05', effects: ['flag a1_05_caught'] },
          lose: { effects: ['flag a1_05_caught', 'hp -4'], text: ['（待写）'], goto: 'a1_05' }
        }
      },
      {
        text: '用豺狼话说：拉津，你娘叫你回去吃饭',
        tag: '出身',
        if: '!flag.a1_05_caught && origin == \'convert\'',
        effects: ['flag a1_05_caught'],
        result: ['（待写）'],
        goto: 'a1_05'
      },
      {
        text: '踢醒毗罗阇：你们的账，你们自己算',
        if: '!flag.a1_05_caught',
        effects: ['flag a1_05_caught', 'companion +viraj', 'approval viraj +1'],
        result: ['（待写）'],
        goto: 'a1_05'
      },
      { text: '抓住拉津的脚脖子，把他拖进车底', if: '!flag.a1_05_caught', effects: ['flag a1_05_caught', 'hp -4'], result: ['（待写）'], goto: 'a1_05' },
      {
        text: '替拉津求情，送他去沙雷克那里念书',
        if: 'flag.a1_05_caught',
        effects: ['companion +viraj', 'companion +sahrek', 'item -s1551_sheep_finger', 'quest q_viraj start', 'flag lajin_school', 'rep faithful +1'],
        result: ['（待写）'],
        goto: 'a1_06'
      },
      {
        text: '扣下拉津的刀，把毗罗阇藏进你的帐篷',
        if: 'flag.a1_05_caught',
        effects: ['companion +viraj', 'companion +sahrek', 'item -s1551_sheep_finger', 'quest q_viraj start', 'rep raj +1', 'approval viraj +1'],
        result: ['（待写）'],
        goto: 'a1_06'
      },
      {
        text: '按军法打二十棍，打完编进你的车队',
        if: 'flag.a1_05_caught',
        effects: ['companion +viraj', 'companion +sahrek', 'item -s1551_sheep_finger', 'quest q_viraj start', 'flag lajin_squad', 'rep legion +1'],
        result: ['（待写）'],
        goto: 'a1_06'
      }
    ]
  },

  a1_06: {
    id: 'a1_06',
    title: '深夜召见',
    art: 'ev_genie_ruins',
    loc: '先知大帐',
    date: '1551年3月，深夜',
    text: ['（待写）'],
    first: ['codex s1551_kaleshtaral'],
    choices: [
      {
        text: '答：不烧。车一没，三万豺狼人今晚就得打起来',
        if: '!flag.a1_06_choked',
        result: ['（待写）'],
        combat: {
          title: '她掐住了你的脖子',
          intro: ['（待写）'],
          enemies: [{ id: 's1551_kalesh_mask' }],
          noAwe: true,
          rounds: 3,
          roundsOutcome: 'win',
          specials: [{ id: 'grip_bone', name: '攥紧骨头', desc: '把那根指骨死死攥在手心里', success: { text: '（待写）', end: 'win' } }],
          beats: [{ when: 'round 2', applyParty: { cond: 'slowed', turns: 1 }, text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'a1_06', effects: ['flag a1_06_choked'] },
          lose: { text: ['（待写）'], goto: 'a1_06', effects: ['flag a1_06_choked'] }
        }
      },
      {
        text: '答：好，您先给我写一道手令',
        if: '!flag.a1_06_choked',
        result: ['（待写）'],
        combat: {
          title: '她掐住了你的脖子',
          intro: ['（待写）'],
          enemies: [{ id: 's1551_kalesh_mask' }],
          noAwe: true,
          rounds: 3,
          roundsOutcome: 'win',
          specials: [{ id: 'grip_bone', name: '攥紧骨头', desc: '把那根指骨死死攥在手心里', success: { text: '（待写）', end: 'win' } }],
          beats: [{ when: 'round 2', applyParty: { cond: 'slowed', turns: 1 }, text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'a1_06', effects: ['flag a1_06_choked'] },
          lose: { text: ['（待写）'], goto: 'a1_06', effects: ['flag a1_06_choked'] }
        }
      },
      {
        text: '答：您先把右手伸出来给我看看',
        if: '!flag.a1_06_choked',
        result: ['（待写）'],
        combat: {
          title: '她掐住了你的脖子',
          intro: ['（待写）'],
          enemies: [{ id: 's1551_kalesh_mask' }],
          noAwe: true,
          rounds: 3,
          roundsOutcome: 'win',
          specials: [{ id: 'grip_bone', name: '攥紧骨头', desc: '把那根指骨死死攥在手心里', success: { text: '（待写）', end: 'win' } }],
          beats: [{ when: 'round 2', applyParty: { cond: 'slowed', turns: 1 }, text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'a1_06', effects: ['flag a1_06_choked'] },
          lose: { text: ['（待写）'], goto: 'a1_06', effects: ['flag a1_06_choked'] }
        }
      },
      { text: '问：你到底是什么东西，怎么坐到这个位子上的？', if: 'flag.a1_06_choked', effects: ['flag asked_who', 'rep raj +1'], result: ['（待写）'], goto: 'a1_07' },
      { text: '问：真的贾达尔在哪里？', if: 'flag.a1_06_choked', effects: ['flag asked_where'], result: ['（待写）'], goto: 'a1_07' },
      { text: '问：你疼不疼？', if: 'flag.a1_06_choked', effects: ['flag asked_pain', 'rep faithful +1'], result: ['（待写）'], goto: 'a1_07' },
      { text: '问：捂死塞利姆，是谁下的令？', if: 'flag.a1_06_choked', effects: ['flag a1_06_order', 'rep legion +1'], result: ['（待写）'], goto: 'a1_07' }
    ]
  },

  a1_07: {
    id: 'a1_07',
    title: '三万人等着',
    art: 'ev_sun_cult_priest',
    loc: '军团刑场',
    date: '1551年3月，第三天早上',
    text: ['（待写）'],
    first: ['codex s1551_finger_rules'],
    choices: [
      { text: '攥死骨头，让看台上的罗阇使者看个够', effects: ['flag first_silence', 'world peril +1', 'rep raj +1'], result: ['（待写）'], goto: 'a1_08' },
      { text: '攥一下就松，抢着喊：苏雷尔不愿意杀人！', effects: ['rep faithful +1', 'world peril +1'], result: ['（待写）'], goto: 'a1_08' },
      { text: '攥死，跳上台喊：苏雷尔不管的案子，归军法管！', effects: ['flag first_silence', 'rep legion +1', 'world peril +1'], result: ['（待写）'], goto: 'a1_08' },
      { text: '走上台，把自己的脖子伸到阿班旁边', effects: ['rep commons +1'], result: ['（待写）'], goto: 'a1_08' },
      { text: '打了个哈欠', tag: '神', if: 'is.god', effects: ['flag first_silence'], result: ['（待写）'], goto: 'a1_08' }
    ]
  },

  a1_08: {
    id: 'a1_08',
    title: '火舞',
    art: 'ev_centaur_campfire',
    loc: '军团营场，炭火场',
    date: '1551年3月，夜',
    text: ['（待写）'],
    first: ['codex s1551_fire_dance'],
    choices: [
      {
        text: '伸手拉住阿莉亚斯拉，把对跳改成一起跳',
        check: { skill: 'performance', dc: 12, mods: [{ if: 'world.peril >= 3', n: -2, why: '盯着你的人太多' }] },
        ok: {
          text: ['（待写）'],
          effects: ['flag groom_drawing', 'companion +kamala', 'quest q_kamala start', 'flag dance_won', 'rep faithful +1'],
          goto: 'a1_09'
        },
        fail: { text: ['（待写）'], effects: ['flag groom_drawing', 'companion +kamala', 'quest q_kamala start', 'hp -4', 'rep faithful +1'], goto: 'a1_09' }
      },
      {
        text: '跳罗阇过节的步子',
        check: { skill: 'acrobatics', dc: 12, mods: [{ if: 'world.peril >= 3', n: -2, why: '盯着你的人太多' }] },
        ok: {
          text: ['（待写）'],
          effects: ['flag groom_drawing', 'companion +kamala', 'quest q_kamala start', 'flag dance_won', 'rep raj +1'],
          goto: 'a1_09'
        },
        fail: { text: ['（待写）'], effects: ['flag groom_drawing', 'companion +kamala', 'quest q_kamala start', 'hp -4', 'rep raj +1'], goto: 'a1_09' }
      },
      {
        text: '站在最红的那块炭上不动',
        check: { abil: 'con', save: true, dc: 12, mods: [{ if: 'world.peril >= 3', n: -2, why: '盯着你的人太多' }] },
        ok: {
          text: ['（待写）'],
          effects: ['flag groom_drawing', 'companion +kamala', 'quest q_kamala start', 'flag dance_won', 'rep legion +1'],
          goto: 'a1_09'
        },
        fail: { text: ['（待写）'], effects: ['flag groom_drawing', 'companion +kamala', 'quest q_kamala start', 'hp -6', 'rep legion +1'], goto: 'a1_09' }
      },
      {
        text: '一把抱起她，两个人一起跳出火场',
        effects: ['flag groom_drawing', 'companion +kamala', 'quest q_kamala start', 'hp -3'],
        result: ['（待写）'],
        goto: 'a1_09'
      },
      {
        text: '说破她左手小指七岁那年断过',
        tag: '出身',
        if: 'origin == \'clerk\'',
        effects: ['flag groom_drawing', 'companion +kamala', 'quest q_kamala start', 'flag dance_won'],
        result: ['（待写）'],
        goto: 'a1_09'
      }
    ]
  },

  a1_09: {
    id: 'a1_09',
    title: '三个铜板一根',
    art: 'ev_anb_global_trade',
    loc: '共市集市',
    date: '1551年4月',
    text: ['（待写）'],
    first: ['codex s1551_oath', 'codex s1551_theladi'],
    shop: {
      name: '瑟拉迪的骆驼摊',
      blurb: '她什么都卖，价钱看她今天心情。',
      stock: [
        'healing_potion',
        'greater_healing_potion',
        'antidote',
        'bandage',
        'holy_water',
        'alchemist_fire',
        'acid_flask',
        'flash_powder',
        'shortbow',
        'longbow',
        'light_crossbow',
        'dagger',
        'shortsword',
        'rapier',
        'scimitar',
        'longsword',
        'battleaxe',
        'mace',
        'warhammer',
        'spear',
        'halberd',
        'greatsword',
        'quarterstaff',
        'wand',
        'holy_symbol',
        'leather',
        'studded',
        'chain_shirt',
        'scale',
        'chain_mail',
        'shield'
      ]
    },
    choices: [
      { text: '冲莱耶娜喊：坐下吃，算我的', once: true, effects: ['flag layena_table', 'approval layena +1', 'quest q_layena start'], result: ['（待写）'] },
      { text: '要她拿骆驼换粮，养豺狼人的孤儿', effects: ['rep faithful +1', 'flag camels_sixty'], result: ['（待写）'], goto: 'a1_10' },
      { text: '踢翻筐子满街喊：圣骨撒了，谁抢到是谁的！', effects: ['rep raj +1'], result: ['（待写）'], goto: 'a1_10' },
      { text: '不要骆驼，要六十头骆驼驮的皮甲', effects: ['rep legion +1', 'flag camels_sixty'], result: ['（待写）'], goto: 'a1_10' },
      { text: '当着骑兵的面一根一根咬：假的，假的，假的', effects: ['gold +60', 'flag camels_sixty'], result: ['（待写）'], goto: 'a1_10' },
      { text: '当街唱起祖母那支歌', tag: '出身', if: 'origin == \'convert\'', effects: ['flag camels_sixty', 'gold +30'], result: ['（待写）'], goto: 'a1_10' }
    ]
  },

  a1_10: {
    id: 'a1_10',
    title: '小指头',
    loc: '靶场后面的马厩',
    date: '1551年4月',
    text: ['（待写）'],
    first: ['codex s1551_gold_hold', 'codex s1551_sources'],
    choices: [
      { text: '说：那晚我醒着。别动先知，也别动我', effects: ['flag jahid_knows', 'rep faithful +1'], result: ['（待写）'], goto: 'a1_11' },
      {
        text: '反手捂住贾希德的嘴：教我打仗',
        check: { skill: 'athletics', dc: 14, mods: [{ if: 'world.peril >= 3', n: -2, why: '盯着你的人太多' }] },
        ok: { text: ['（待写）'], effects: ['flag jahid_knows', 'rep legion +1'], goto: 'a1_11' },
        fail: { text: ['（待写）'], effects: ['flag jahid_knows', 'rep legion +1'], goto: 'a1_11' }
      },
      { text: '装作头次听说，绕回来从木板缝里偷看', effects: ['flag jahid_knows', 'rep raj +1', 'flag a1_10_bandage'], result: ['（待写）'], goto: 'a1_11' },
      { text: '把刀抵在他喉咙上：谁动的手？说名字', effects: ['flag jahid_knows'], result: ['（待写）'], goto: 'a1_11' }
    ]
  },

  a1_11: {
    id: 'a1_11',
    title: '放跑俘虏的贼',
    art: 'ev_sun_cult_debate',
    loc: '共市大营，俘虏栅栏',
    date: '1551年初夏，宣誓前一夜',
    text: ['（待写）'],
    first: [
      'rest short',
      { if: '!party.layena', then: ['companion +layena'] },
      { if: '!party.viraj', then: ['companion +viraj'] },
      { if: '!party.sahrek', then: ['companion +sahrek'] },
      { if: '!party.kamala', then: ['companion +kamala'] }
    ],
    choices: [
      {
        text: '走出去挽住阿莉亚斯拉：我睡不着，陪我走一圈',
        if: '!flag.a1_11_sworn',
        effects: ['flag a1_11_sworn', 'world shadow 4', 'codex s1551_shadow', 'rep legion +1', 'flag a1_11_owes'],
        result: ['（待写）'],
        goto: 'a1_11'
      },
      {
        text: '关上栅门，劝里面的人明天跪一下',
        if: '!flag.a1_11_sworn',
        effects: ['flag a1_11_sworn', 'world shadow 4', 'codex s1551_shadow', 'rep faithful +1'],
        result: ['（待写）'],
        goto: 'a1_11'
      },
      {
        text: '领着六百人从圣骨车下面钻出营，送到河边',
        if: '!flag.a1_11_sworn',
        check: { skill: 'stealth', dc: 13, mods: [{ if: 'world.peril >= 3', n: -2, why: '盯着你的人太多' }] },
        ok: { text: ['（待写）'], effects: ['flag a1_11_sworn', 'world shadow 4', 'codex s1551_shadow', 'rep raj +1', 'rep commons +1'], goto: 'a1_11' },
        fail: {
          text: ['（待写）'],
          effects: ['flag a1_11_sworn', 'world shadow 4', 'codex s1551_shadow', 'gold -20', 'rep raj +1', 'rep commons +1'],
          goto: 'a1_11'
        }
      },
      {
        text: '敲响铜锣满营喊：统帅放人啦！',
        if: '!flag.a1_11_sworn',
        effects: ['flag a1_11_sworn', 'world shadow 4', 'codex s1551_shadow', 'rep commons +1', 'rep legion -1'],
        result: ['（待写）'],
        goto: 'a1_11'
      },
      { text: '掏钱陪阿莉亚斯拉喝，问她昨晚为什么不喊', if: 'flag.a1_11_sworn', effects: ['flag ari_drunk', 'gold -5'], result: ['（待写）'], goto: 'a1_12' },
      { text: '问她：要是他根本不是你爹呢？', if: 'flag.a1_11_sworn', effects: ['flag ari_drunk'], result: ['（待写）'], goto: 'a1_12' },
      { text: '把酒钱放在车辕上，不喝', if: 'flag.a1_11_sworn', result: ['（待写）'], goto: 'a1_12' }
    ]
  }
};
