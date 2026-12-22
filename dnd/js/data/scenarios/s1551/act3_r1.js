export const SCENES = {
  a3l_02: {
    id: 'a3l_02',
    title: '三句话',
    art: 'ev_undead_army',
    loc: '两军之间，圣骨车烧剩的架子上',
    date: '1561年秋，天亮',
    text: ['（待写）'],
    choices: [
      { text: '叫他喊：信是真的！先知亲手写的，一个不留！', if: '!flag.a3l_02_a', effects: ['flag a3l_02_a'], result: ['（待写）'], goto: 'a3l_02' },
      { text: '叫他喊：信是假的！', if: '!flag.a3l_02_a', effects: ['flag a3l_02_a', 'rep legion -1'], result: ['（待写）'], goto: 'a3l_02' },
      {
        text: '叫他喊：他没有从肚子里出来！',
        tag: '出身',
        if: '!flag.a3l_02_a && origin == \'book\'',
        effects: ['flag a3l_02_a', 'world radiance +1'],
        result: ['（待写）'],
        goto: 'a3l_02'
      },
      { text: '按倒替你喊话的人，自己肩膀迎上去', if: 'flag.a3l_02_a && !flag.a3l_02_b', effects: ['flag a3l_02_b', 'hp -8'], result: ['（待写）'], goto: 'a3l_02' },
      {
        text: '掀起烧焦的车板挡箭',
        if: 'flag.a3l_02_a && !flag.a3l_02_b',
        check: { skill: 'athletics', dc: 14 },
        ok: { text: ['（待写）'], effects: ['flag a3l_02_b'], goto: 'a3l_02' },
        fail: { text: ['（待写）'], effects: ['flag a3l_02_b', 'hp -3'], goto: 'a3l_02' }
      },
      {
        text: '把她父亲的信举在他喉咙前面',
        if: 'flag.a3l_02_a && !flag.a3l_02_b && flag.letter_taken',
        effects: ['flag a3l_02_b'],
        result: ['（待写）'],
        goto: 'a3l_02'
      },
      { text: '叫他喊：好话也是先知说的！他后来改了主意！', if: 'flag.a3l_02_b && !flag.a3l_02_c', effects: ['flag a3l_02_c'], result: ['（待写）'], goto: 'a3l_02' },
      {
        text: '叫他喊：好话是一个女人说的，没人谢过她！',
        if: 'flag.a3l_02_b && !flag.a3l_02_c',
        effects: ['flag a3l_02_c', 'flag woman_said'],
        result: ['（待写）'],
        goto: 'a3l_02'
      },
      {
        text: '叫他喊：是你们自己！你们照着做了一百年！',
        if: 'flag.a3l_02_b && !flag.a3l_02_c',
        effects: ['flag a3l_02_c', 'world radiance +1'],
        result: ['（待写）'],
        goto: 'a3l_02'
      },
      { text: '站着不躲，让她朝你漏气的声音射', if: 'flag.a3l_02_c && !flag.a3l_02_d', effects: ['flag a3l_02_d', 'hp -6'], result: ['（待写）'], goto: 'a3l_02' },
      { text: '把圣羊放上架子', if: 'flag.a3l_02_c && !flag.a3l_02_d', effects: ['flag a3l_02_d'], result: ['（待写）'], goto: 'a3l_02' },
      { text: '叫莱耶娜把你提离车架', if: 'flag.a3l_02_c && !flag.a3l_02_d && party.layena', effects: ['flag a3l_02_d'], result: ['（待写）'], goto: 'a3l_02' },
      {
        text: '叫他喊：这句话现在是我说的！我叫{pc}！',
        if: 'flag.a3l_02_d',
        effects: ['flag own_name', 'world peril +1', 'world radiance +1', 'world host +1'],
        result: ['（待写）'],
        goto: 'a3l_03'
      },
      { text: '叫他喊：这句话还是先知的！', if: 'flag.a3l_02_d', effects: ['world radiance +1', 'world host +1'], result: ['（待写）'], goto: 'a3l_03' },
      {
        text: '叫他喊：这句话归三万豺狼人！',
        if: 'flag.a3l_02_d',
        effects: ['rep faithful +1', 'world radiance +1', 'world host +1'],
        result: ['（待写）'],
        goto: 'a3l_03'
      },
      {
        text: '在风里写下那句话，让五万人同时听见',
        tag: '神',
        if: 'flag.a3l_02_d && is.god',
        effects: ['flag own_name', 'world radiance +1', 'world host +1'],
        result: ['（待写）'],
        goto: 'a3l_03'
      }
    ]
  },

  a3l_03: {
    id: 'a3l_03',
    title: '她开的价',
    loc: '精灵营',
    date: '1561年秋，当天夜里',
    text: ['（待写）'],
    choices: [
      {
        text: '点头，让他认罪',
        effects: [{ if: '!flag.sahrek_dead', then: ['flag sahrek_dead', 'companion -sahrek', 'rep faithful -2'], else: ['rep faithful -1'] }],
        result: ['（待写）'],
        goto: 'a3l_04'
      },
      {
        text: '替他认：塞利姆是我捂死的',
        effects: ['hp -4', 'world radiance +1', { if: '!flag.sahrek_dead', then: ['approval sahrek +3'] }],
        result: ['（待写）'],
        goto: 'a3l_04'
      },
      { text: '当场拆穿她：山口埋了多少弓手？', effects: ['flag one_line', 'hp -4'], result: ['（待写）'], goto: 'a3l_04' },
      { text: '把塞利姆的骰子拍在桌上：掷得小的赢', if: 'flag.selim_dice', effects: ['rep legion +1'], result: ['（待写）'], goto: 'a3l_04' }
    ]
  },

  a3l_04: {
    id: 'a3l_04',
    title: '胖老虎的酒杯',
    art: 'ev_tiger_throne',
    loc: '雄流城，血爪府寿宴',
    date: '1561年冬',
    text: ['（待写）'],
    choices: [
      { text: '雇八个脚夫抬一扇磨盘进来当寿礼', cost: { gold: 100 }, effects: ['flag king_proof', 'item +s1551_claw_cup'], result: ['（待写）'], goto: 'a3l_05' },
      { text: '摔碎一摞盘子挨顿打，趁乱揣走杯子', effects: ['flag king_proof', 'item +s1551_claw_cup', 'hp -8'], result: ['（待写）'], goto: 'a3l_05' },
      {
        text: '换一只一样的杯子给他',
        check: { skill: 'sleight', dc: 16 },
        ok: { text: ['（待写）'], effects: ['flag king_proof', 'item +s1551_claw_cup'], goto: 'a3l_05' },
        fail: { text: ['（待写）'], goto: 'a3l_05' }
      },
      {
        text: '用气声叫毗罗阇的名字，求他一次',
        if: 'flag.viraj_letter || flag.rt_h',
        effects: ['flag king_proof', 'item +s1551_claw_cup'],
        result: ['（待写）'],
        goto: 'a3l_05'
      },
      { text: '用气声叫毗罗阇的名字，求他一次', if: '!flag.viraj_letter && !flag.rt_h', result: ['（待写）'], goto: 'a3l_05' }
    ]
  },

  a3l_05: {
    id: 'a3l_05',
    title: '名单最后一行',
    loc: '北岸大营，贾希德的帐篷',
    date: '1561年冬，夜',
    text: ['（待写）'],
    first: ['codex s1551_1446', 'codex s1551_zokka'],
    choices: [
      { text: '掰他的小指头，往外掰', if: '!flag.a3l_05_told', effects: ['flag a3l_05_told'], result: ['（待写）'], goto: 'a3l_05' },
      { text: '抢先把骨灰坛子护在怀里', if: '!flag.a3l_05_told', effects: ['flag a3l_05_told', 'hp -4', 'flag ashes_kept'], result: ['（待写）'], goto: 'a3l_05' },
      { text: '把那张名单扔进火里', if: '!flag.a3l_05_told', effects: ['flag a3l_05_told', 'rep legion +1'], result: ['（待写）'], goto: 'a3l_05' },
      {
        text: '问他：那三千人要不要你？你自己去问',
        if: '!flag.a3l_05_told',
        effects: ['flag a3l_05_told', 'flag vets_know', 'world host -1'],
        result: ['（待写）'],
        goto: 'a3l_05'
      },
      { text: '点头：到了那天，我来合你的眼', if: 'flag.a3l_05_told', effects: ['flag jahid_eyes'], result: ['（待写）'], goto: 'a3l_06' },
      { text: '摇头：我不合，你给我活到那天再说', if: 'flag.a3l_05_told', result: ['（待写）'], goto: 'a3l_06' }
    ]
  },

  a3l_06: {
    id: 'a3l_06',
    title: '她想说实话',
    art: 'ev_sun_cult_priest',
    loc: '北岸大营，讲经台后面',
    date: '1562年1月',
    text: ['（待写）'],
    choices: [
      { text: '攥紧骨头，让她一个字也说不出来', effects: ['world peril +1'], result: ['（待写）'], goto: 'a3l_06b' },
      { text: '答应她：两边放下刀那天，我扶你上台自己说', effects: ['flag kalesh_wait'], result: ['（待写）'], goto: 'a3l_06b' },
      { text: '把圣羊推上台', effects: ['world radiance +1'], result: ['（待写）'], goto: 'a3l_06b' },
      { text: '告诉她：对岸也有人等这句话，等了十年', if: 'flag.crossed', effects: ['flag kalesh_wait'], result: ['（待写）'], goto: 'a3l_06b' }
    ]
  },

  a3l_06b: {
    id: 'a3l_06b',
    title: '你为什么从来没叫错过我的名字',
    loc: '先知的帐篷',
    date: '1562年1月，当天傍晚',
    text: ['（待写）'],
    choices: [
      { text: '攥紧骨头，让先知只能说真话', effects: ['flag ari_called'], result: ['（待写）'], goto: 'a3l_07' },
      { text: '抢先替先知撒谎：她拿本子记着', result: ['（待写）'], goto: 'a3l_07' },
      {
        text: '守在门外，让她们自己说',
        effects: ['flag ari_called'],
        result: ['（待写）'],
        combat: {
          title: '有刀摸向先知的帐篷',
          intro: ['（待写）'],
          enemies: [{ id: 'assassin', n: 2, name: '血爪家的刺客' }],
          beats: [{ when: 'round 2', dmgFoes: '2d8', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'a3l_07' },
          lose: { effects: ['hp -6'], text: ['（待写）'], goto: 'a3l_07' }
        }
      },
      { text: '替她把话问完：你为什么一次都没叫错？', if: 'flag.ari_drunk', effects: ['flag ari_called'], result: ['（待写）'], goto: 'a3l_07' }
    ]
  },

  a3l_07: {
    id: 'a3l_07',
    title: '骨头没了',
    loc: '雄流河北岔，北岸大营',
    date: '1562年2月，后半夜',
    text: ['（待写）'],
    first: ['rest long', 'var eve_n =0', 'quest q_kamala stage 3', 'quest q_layena stage 3'],
    shop: {
      name: '瑟拉迪的货堆',
      blurb: '搜可以，搜一件买一件。',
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
      {
        text: '搜豺狼人营',
        if: 'var.eve_n < 2 && !flag.a3l_07_tent && !flag.own_name',
        once: true,
        effects: ['var eve_n +1', 'flag own_name'],
        result: ['（待写）']
      },
      {
        text: '叫精灵和豺狼人两人一组，互相搜铺',
        if: 'var.eve_n < 2 && !flag.a3l_07_tent && !flag.one_line',
        once: true,
        effects: ['var eve_n +1', 'flag one_line', 'rep legion -1'],
        result: ['（待写）']
      },
      {
        text: '搜莱耶娜的行李，跟她道歉，吻她',
        if: 'var.eve_n < 2 && !flag.a3l_07_tent && flag.layena_table && !flag.layena_love',
        once: true,
        effects: ['var eve_n +1', 'flag layena_love', 'approval layena +1'],
        result: ['（待写）']
      },
      {
        text: '搜莱耶娜的行李',
        if: 'var.eve_n < 2 && !flag.a3l_07_tent && (!flag.layena_table || flag.layena_love)',
        once: true,
        effects: ['var eve_n +1'],
        result: ['（待写）']
      },
      { text: '搜迦摩罗的药箱', if: 'var.eve_n < 2 && !flag.a3l_07_tent', once: true, effects: ['var eve_n +1', 'approval kamala +1'], result: ['（待写）'] },
      { text: '去看苏尼塔抄你父亲那句话', tag: '出身', if: '!flag.a3l_07_tent && origin == \'book\'', once: true, result: ['（待写）'] },
      { text: '去看姐姐用左手写的新经', tag: '出身', if: '!flag.a3l_07_tent && origin == \'clerk\'', once: true, result: ['（待写）'] },
      { text: '去囚棚外听祖母唱歌', tag: '出身', if: '!flag.a3l_07_tent && origin == \'convert\'', once: true, result: ['（待写）'] },
      { text: '掀开老营长埃兰多的帐帘', if: '!flag.a3l_07_tent', effects: ['flag a3l_07_tent'], result: ['（待写）'], goto: 'a3l_07' },
      { text: '把手盖在骨头上：先砸我的手', if: 'flag.a3l_07_tent', effects: ['flag vets_know'], result: ['（待写）'], goto: 'a3l_08' },
      { text: '跟他说实话：先知一走，先死的是拉津', if: 'flag.a3l_07_tent', effects: ['flag vets_know'], result: ['（待写）'], goto: 'a3l_08' },
      { text: '一把抢回来，什么都不解释', if: 'flag.a3l_07_tent', result: ['（待写）'], goto: 'a3l_08' }
    ]
  },

  a3l_08: {
    id: 'a3l_08',
    title: '头三箭都射你',
    art: 'ev_harpy_town',
    loc: '雄流河北岔，河心',
    date: '1562年2月，次日',
    text: ['（待写）'],
    choices: [
      {
        text: '把绳子绑死在筏头，后面的筏子一只拴一只',
        effects: ['world host +1'],
        result: ['（待写）'],
        combat: {
          title: '血爪督战兵',
          intro: ['（待写）'],
          enemies: [{ id: 's1551_claw_elite', name: '督战队长' }, { id: 'man_at_arms', n: 2, name: '血爪督战兵' }],
          beats: [{ when: 'round 2', applyFoes: { cond: 'dazed', turns: 1 }, text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'a3l_09' },
          lose: { effects: ['hp -6'], text: ['（待写）'], goto: 'a3l_09' }
        }
      },
      {
        text: '把骨头绑在圣羊脖子上，放羊下水',
        effects: ['rep raj +1'],
        result: ['（待写）'],
        combat: {
          title: '血爪督战兵',
          intro: ['（待写）'],
          enemies: [{ id: 's1551_claw_elite', name: '督战队长' }, { id: 'man_at_arms', n: 2, name: '血爪督战兵' }],
          beats: [{ when: 'round 2', applyFoes: { cond: 'dazed', turns: 1 }, text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'a3l_09' },
          lose: { effects: ['hp -6'], text: ['（待写）'], goto: 'a3l_09' }
        }
      },
      {
        text: '不信他，砍断绳子自己划',
        check: { skill: 'athletics', dc: 15 },
        ok: {
          text: ['（待写）'],
          combat: {
            title: '血爪督战兵',
            intro: ['（待写）'],
            enemies: [{ id: 's1551_claw_elite', name: '督战队长' }, { id: 'man_at_arms', n: 2, name: '血爪督战兵' }],
            beats: [{ when: 'round 2', applyFoes: { cond: 'dazed', turns: 1 }, text: ['（待写）'] }],
            fleeable: false,
            win: { text: ['（待写）'], goto: 'a3l_09' },
            lose: { effects: ['hp -6'], text: ['（待写）'], goto: 'a3l_09' }
          }
        },
        fail: {
          text: ['（待写）'],
          effects: ['world host -1'],
          combat: {
            title: '血爪督战兵',
            intro: ['（待写）'],
            enemies: [{ id: 's1551_claw_elite', name: '督战队长' }, { id: 'man_at_arms', n: 2, name: '血爪督战兵' }],
            beats: [{ when: 'round 2', applyFoes: { cond: 'dazed', turns: 1 }, text: ['（待写）'] }],
            fleeable: false,
            win: { text: ['（待写）'], goto: 'a3l_09' },
            lose: { effects: ['hp -6'], text: ['（待写）'], goto: 'a3l_09' }
          }
        }
      },
      { text: '从筏子上走下来，踩着水过去', tag: '神', if: 'is.god', effects: ['world host +1', 'rep raj +1'], result: ['（待写）'], goto: 'a3l_09' }
    ]
  },

  a3l_09: {
    id: 'a3l_09',
    title: '胖老虎上门',
    loc: '加马克里特，主河北岸',
    date: '1562年3月，决战前夜',
    text: ['（待写）'],
    first: ['level 8', 'world shadow 1', 'codex s1551_ghamakrit'],
    choices: [
      { text: '答应先知：仗停那天让你自己说', if: '!flag.a3l_09_asked', once: true, effects: ['flag kalesh_wait', 'flag a3l_09_asked'], result: ['（待写）'] },
      { text: '告诉先知：那句话不算数了', if: '!flag.a3l_09_asked', once: true, effects: ['unflag kalesh_wait', 'flag a3l_09_asked'], result: ['（待写）'] },
      {
        text: '扶他上船，告诉贾希德：明天不打，我去找国王喝酒',
        req: 'is.god || (flag.own_name && flag.one_line && flag.king_proof)',
        reqText: '三万豺狼人认得你的名字，精灵和豺狼人肯站成一排，你手里有阇耶僧毒死王后的凭据',
        result: ['（待写）'],
        goto: 'rw_l_01'
      },
      {
        text: '跟阇耶僧成交：杯子拿去，右翼归我',
        effects: ['flag claw_deal', 'gold +300', 'unflag king_proof', { if: 'item.s1551_claw_cup', then: ['item -s1551_claw_cup'] }],
        result: ['（待写）'],
        goto: 'f_l_01'
      },
      { text: '一脚把他踹进河里：国王我自己打', result: ['（待写）'], goto: 'f_l_01' },
      {
        text: '叫他给两军捎话：明天正午，都来见我',
        tag: '神',
        if: 'is.god',
        effects: ['unflag gd_from_a1', 'unflag gd_from_a2', 'unflag gd_from_a3', 'unflag gd_from_f', 'flag gd_from_a3'],
        result: ['（待写）'],
        goto: 'gd_l_01'
      }
    ]
  },

  f_l_01: {
    id: 'f_l_01',
    title: '半夜的正午',
    chapter: '终章 · 光 · 半夜的正午',
    art: 'ev_looming_death',
    loc: '加马克里特河滩',
    date: '1562年3月，正午',
    text: ['（待写）'],
    first: ['level 10', 'quest q_main stage 4', 'quest q_light stage 4'],
    choices: [
      { text: '推开拉津，一个人往空地里走', result: ['（待写）'], goto: 'f_l_02' },
      { text: '抓住旁边的人，让整条战线都学你漏气', if: 'flag.one_line || flag.own_name', result: ['（待写）'], goto: 'f_l_02' },
      {
        text: '捂死自己的嘴，憋着气冲过去',
        check: { abil: 'con', save: true, dc: 15 },
        ok: { text: ['（待写）'], goto: 'f_l_02' },
        fail: { text: ['（待写）'], effects: ['hp -8'], goto: 'f_l_02' }
      },
      {
        text: '跟撞过来的罗阇骑兵拼杀，拿他们挡箭',
        result: ['（待写）'],
        combat: {
          title: '沙暴里撞过来的骑兵',
          intro: ['（待写）'],
          enemies: [{ id: 's1551_rider', n: 3, name: '罗阇骑兵' }],
          beats: [{ when: 'round 1', applyParty: { cond: 'blinded', turns: 2 }, text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'f_l_02' },
          lose: { effects: ['hp -8'], text: ['（待写）'], goto: 'f_l_02' }
        }
      },
      {
        text: '说：够了，让太阳出来',
        tag: '神',
        if: 'is.god',
        effects: ['unflag gd_from_a1', 'unflag gd_from_a2', 'unflag gd_from_a3', 'unflag gd_from_f', 'flag gd_from_f'],
        result: ['（待写）'],
        goto: 'gd_l_01'
      }
    ]
  },

  f_l_02: {
    id: 'f_l_02',
    title: '下一支',
    loc: '加马克里特河滩，沙暴里',
    date: '1562年3月，正午',
    text: ['（待写）'],
    choices: [
      {
        text: '闭上眼，朝弓弦响的地方走过去',
        if: '!flag.f_l_02_down && (flag.ari_drunk || flag.ari_called)',
        result: ['（待写）'],
        combat: {
          title: '下一支',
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
              id: 'bottle',
              name: '摔碎酒瓶',
              desc: '把酒瓶摔在远处引她放箭',
              check: { skill: 'sleight', dc: 14 },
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
              id: 'avarin',
              name: '喊阿瓦琳',
              desc: '用她姐姐的名字叫她',
              check: { skill: 'persuasion', dc: 16 },
              success: { text: '（待写）', end: 'win' },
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
          win: { effects: ['flag f_l_02_down', 'item +s1551_named_arrow'], text: ['（待写）'], goto: 'f_l_02' },
          lose: {
            effects: ['flag f_l_02_down', 'flag f_lost', 'flag ari_spared', 'item +s1551_named_arrow', 'item +s1551_ariathra_bow'],
            text: ['（待写）'],
            goto: 'f_l_03'
          }
        }
      },
      {
        text: '闭上眼，朝弓弦响的地方走过去',
        if: '!flag.f_l_02_down && !flag.ari_drunk && !flag.ari_called',
        result: ['（待写）'],
        combat: {
          title: '下一支',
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
              id: 'bottle',
              name: '摔碎酒瓶',
              desc: '把酒瓶摔在远处引她放箭',
              check: { skill: 'sleight', dc: 14 },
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
            }
          ],
          beats: [
            { when: 'foe 70%', applyParty: { cond: 'blinded', turns: 1 }, text: ['（待写）'] },
            { when: 'foe 40%', applyFoes: { cond: 'emboldened', turns: 2 }, text: ['（待写）'] },
            { when: 'foe 10%', end: 'win', text: ['（待写）'] },
            { when: 'hero 25%', dmgFoes: '3d6', text: ['（待写）'] }
          ],
          fleeable: false,
          win: { effects: ['flag f_l_02_down', 'item +s1551_named_arrow'], text: ['（待写）'], goto: 'f_l_02' },
          lose: {
            effects: ['flag f_l_02_down', 'flag f_lost', 'flag ari_spared', 'item +s1551_named_arrow', 'item +s1551_ariathra_bow'],
            text: ['（待写）'],
            goto: 'f_l_03'
          }
        }
      },
      { text: '杀了她', if: 'flag.f_l_02_down', effects: ['flag ari_dead'], result: ['（待写）'], goto: 'f_l_03' },
      { text: '把弓折了，放她走', if: 'flag.f_l_02_down', effects: ['flag ari_spared', 'item +s1551_ariathra_bow'], result: ['（待写）'], goto: 'f_l_03' },
      {
        text: '答应她：先知走了，这根手指跟你爹埋在一起',
        if: 'flag.f_l_02_down',
        effects: ['flag ari_buried_father', 'item +s1551_ariathra_bow'],
        result: ['（待写）'],
        goto: 'f_l_03'
      },
      {
        text: '把弓还她：替我射一箭',
        if: 'flag.f_l_02_down',
        effects: ['flag ari_spared', 'flag prince_alive', 'item +s1551_ariathra_bow'],
        result: ['（待写）'],
        goto: 'f_l_03'
      }
    ]
  },

  f_l_03: {
    id: 'f_l_03',
    title: '国王杀到车前',
    art: 'ev_tiger_bodyguard',
    loc: '新的圣骨车旁',
    date: '1562年3月，沙暴将停',
    text: ['（待写）'],
    choices: [
      { text: '把阇耶僧下毒的凭据放进国王手里', if: 'flag.king_proof', effects: ['flag king_told_truth'], result: ['（待写）'], goto: 'f_l_04' },
      { text: '把王后的字条念给他听，陪他坐到最后', result: ['（待写）'], goto: 'f_l_04' },
      {
        text: '拔刀，陪他打完最后一场',
        result: ['（待写）'],
        combat: {
          title: '国王的最后一场',
          intro: ['（待写）'],
          enemies: [{ id: 's1551_hemantsen' }],
          noAwe: true,
          beats: [{ when: 'foe 40%', text: ['（待写）'] }],
          fleeable: false,
          win: { effects: ['rep raj +1'], text: ['（待写）'], goto: 'f_l_04' },
          lose: { effects: ['rep raj +1'], text: ['（待写）'], goto: 'f_l_04' }
        }
      },
      { text: '拦住长矛，放走他的小儿子提婆佉伽', effects: ['flag prince_alive', 'rep legion -1'], result: ['（待写）'], goto: 'f_l_04' },
      { text: '把他身上四支箭一支一支拔出来', tag: '神', if: 'is.god', effects: ['flag king_hidden', 'flag king_told_truth'], result: ['（待写）'], goto: 'f_l_04' },
      { text: '不打了，把骨头卖给贾希德', if: 'flag.f_lost', effects: ['flag walked_away'], result: ['（待写）'], goto: 'end_away' }
    ]
  },

  f_l_04: {
    id: 'f_l_04',
    title: '把那四个字加回去',
    art: 'ev_raj_settings',
    loc: '雄流城，黄金宫',
    date: '1562年冬，夜',
    text: ['（待写）'],
    first: ['codex s1551_empire'],
    choices: [
      { text: '点瑟拉迪当下一位使者', if: '!flag.f_l_04_heir', effects: ['flag f_l_04_heir', 'flag heir_theladi'], result: ['（待写）'], goto: 'f_l_04' },
      { text: '点苏尼塔当下一位使者', if: '!flag.f_l_04_heir', effects: ['flag f_l_04_heir', 'flag heir_suneta'], result: ['（待写）'], goto: 'f_l_04' },
      {
        text: '点沙雷克当下一位使者',
        if: '!flag.f_l_04_heir && !flag.sahrek_dead',
        effects: ['flag f_l_04_heir', 'flag heir_sahrek'],
        result: ['（待写）'],
        goto: 'f_l_04'
      },
      {
        text: '说：谁也不当，把那句话刻在石头上',
        if: '!flag.f_l_04_heir',
        effects: ['flag f_l_04_heir', 'flag heir_none', 'rep legion -1'],
        result: ['（待写）'],
        goto: 'f_l_04'
      },
      { text: '烧了那张纸，连贾达尔亲笔的那一页一起烧', if: 'flag.f_l_04_heir', effects: ['flag f_l_04_burned'], result: ['（待写）'], goto: 'f_l_05' },
      { text: '把它原样钉进国史，写上三个城主的名字', if: 'flag.f_l_04_heir', result: ['（待写）'], goto: 'f_l_05' }
    ]
  },

  f_l_05: {
    id: 'f_l_05',
    title: '两个贾希德',
    art: 'ev_elephants_and_peasants',
    loc: '雄流城最后一条街',
    date: '1563年春，上午',
    text: ['（待写）'],
    choices: [
      { text: '攥紧骨头问她：我睡着时你为什么不来抢？', if: '!flag.f_l_05_a', effects: ['flag f_l_05_a'], result: ['（待写）'], goto: 'f_l_05' },
      {
        text: '扑过去垫在老太太的膝盖下面',
        if: '!flag.f_l_05_a',
        check: { skill: 'athletics', dc: 13 },
        ok: { text: ['（待写）'], effects: ['flag f_l_05_a'], goto: 'f_l_05' },
        fail: { text: ['（待写）'], effects: ['flag f_l_05_a', 'hp -3'], goto: 'f_l_05' }
      },
      { text: '指给提婆佉伽看：贾希德在那里', if: '!flag.f_l_05_a && flag.prince_alive', effects: ['flag f_l_05_a'], result: ['（待写）'], goto: 'f_l_05' },
      {
        text: '把父亲的军令贴在城门上',
        tag: '出身',
        if: 'flag.f_l_05_a && !flag.f_l_05_b && origin == \'book\'',
        effects: [
          'flag f_l_05_b',
          { if: 'origin == \'book\'', then: ['quest q_book done'] },
          { if: 'origin == \'clerk\'', then: ['quest q_clerk done'] },
          { if: 'origin == \'convert\'', then: ['quest q_convert done'] }
        ],
        result: ['（待写）'],
        goto: 'f_l_05'
      },
      {
        text: '把父亲的军令放进父亲坟里',
        tag: '出身',
        if: 'flag.f_l_05_a && !flag.f_l_05_b && origin == \'book\'',
        effects: [
          'flag f_l_05_b',
          { if: 'origin == \'book\'', then: ['quest q_book done'] },
          { if: 'origin == \'clerk\'', then: ['quest q_clerk done'] },
          { if: 'origin == \'convert\'', then: ['quest q_convert done'] }
        ],
        result: ['（待写）'],
        goto: 'f_l_05'
      },
      {
        text: '对姐姐说：砸',
        tag: '出身',
        if: 'flag.f_l_05_a && !flag.f_l_05_b && origin == \'clerk\'',
        effects: [
          'flag f_l_05_b',
          { if: 'origin == \'book\'', then: ['quest q_book done'] },
          { if: 'origin == \'clerk\'', then: ['quest q_clerk done'] },
          { if: 'origin == \'convert\'', then: ['quest q_convert done'] }
        ],
        result: ['（待写）'],
        goto: 'f_l_05'
      },
      {
        text: '对姐姐说：别砸',
        tag: '出身',
        if: 'flag.f_l_05_a && !flag.f_l_05_b && origin == \'clerk\'',
        effects: [
          'flag f_l_05_b',
          { if: 'origin == \'book\'', then: ['quest q_book done'] },
          { if: 'origin == \'clerk\'', then: ['quest q_clerk done'] },
          { if: 'origin == \'convert\'', then: ['quest q_convert done'] }
        ],
        result: ['（待写）'],
        goto: 'f_l_05'
      },
      {
        text: '站到祖母旁边，跟她一起唱',
        tag: '出身',
        if: 'flag.f_l_05_a && !flag.f_l_05_b && origin == \'convert\'',
        effects: [
          'flag f_l_05_b',
          { if: 'origin == \'book\'', then: ['quest q_book done'] },
          { if: 'origin == \'clerk\'', then: ['quest q_clerk done'] },
          { if: 'origin == \'convert\'', then: ['quest q_convert done'] }
        ],
        result: ['（待写）'],
        goto: 'f_l_05'
      },
      {
        text: '松开骨头，扶那个老太太跪下',
        if: 'flag.f_l_05_b',
        effects: [
          'world shadow 0',
          'quest q_main done',
          'quest q_light done',
          'quest q_layena done',
          'quest q_kamala done',
          'quest q_sahrek done',
          'quest q_viraj done'
        ],
        result: ['（待写）'],
        goto: 'end_light'
      },
      {
        text: '求他再留一天',
        if: 'flag.f_l_05_b',
        effects: [
          'flag f_l_05_day',
          'world shadow 0',
          'quest q_main done',
          'quest q_light done',
          'quest q_layena done',
          'quest q_kamala done',
          'quest q_sahrek done',
          'quest q_viraj done'
        ],
        result: ['（待写）'],
        goto: 'end_light'
      },
      {
        text: '自己去敲最后一家的门',
        if: 'flag.f_l_05_b',
        effects: [
          'world shadow 0',
          'quest q_main done',
          'quest q_light done',
          'quest q_layena done',
          'quest q_kamala done',
          'quest q_sahrek done',
          'quest q_viraj done'
        ],
        result: ['（待写）'],
        goto: 'end_light'
      }
    ]
  },

  end_light: {
    id: 'end_light',
    title: '合上他的眼',
    loc: '雄流城',
    date: '1563年春',
    text: ['（待写）'],
    enter: ['flag fin_closed_eyes'],
    ending: 'closed_eyes'
  }
};
