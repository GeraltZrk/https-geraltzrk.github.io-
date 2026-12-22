export const SCENES = {
  a1_12: {
    id: 'a1_12',
    title: '恭喜',
    chapter: '第一幕 · 下一批九个人',
    art: 'ev_sarhel_mengi_temple',
    loc: '天楼学士坊',
    date: '1751年1月20日',
    first: ['level 3', 'codex s1751_lamp_law', 'quest q_conspiracy stage 2'],
    text: ['（待写）'],
    shop: {
      name: '学士坊门口的跌打铺',
      blurb: '掌柜的只问你哪里疼，不问你是谁。墙上挂着几把没人来赎的刀。',
      stock: [
        'healing_potion',
        'greater_healing_potion',
        'antidote',
        'bandage',
        'holy_water',
        'alchemist_fire',
        'longsword',
        'spear',
        'shortbow',
        'rapier',
        'leather',
        'studded',
        'shield',
        'wand'
      ]
    },
    choices: [
      {
        text: '接下官印：有了它，庙门见了我就得开',
        if: '!flag.t_seal',
        effects: ['flag t_seal', 'unflag refused_seal', 'flag vice_warden', 'rep tianlou +1'],
        result: ['（待写）'],
        goto: 'a1_12'
      },
      {
        text: '把官印扔进炭盆',
        if: '!flag.t_seal',
        effects: ['flag t_seal', 'unflag vice_warden', 'flag refused_seal', 'rep commons +1'],
        result: ['（待写）'],
        goto: 'a1_12'
      },
      { text: '问他：灯律上第一个签字的是谁', if: '!flag.t_seal', effects: ['flag t_seal', 'flag asked_signer'], result: ['（待写）'], goto: 'a1_12' },
      {
        text: '把他按到窗口：九个人里，哪年有过你家的人',
        if: '!flag.t_seal',
        check: { skill: 'intimidation', dc: 14 },
        ok: { text: ['（待写）'], goto: 'a1_12', effects: ['flag t_seal'] },
        fail: { text: ['（待写）'], effects: ['flag t_seal', 'hp -3'], goto: 'a1_12' }
      },
      { text: '告诉沈砚：下一页第二个就是你，你义父填的', if: 'flag.t_seal', effects: ['flag shenyan_told', 'approval shenyan -1'], result: ['（待写）'], goto: 'a1_13' },
      { text: '合上名册，瞒着他，免得他难受', if: 'flag.t_seal', result: ['（待写）'], goto: 'a1_13' },
      { text: '当面问陆承礼：第二个名字也是你写的？', if: 'flag.t_seal', effects: ['flag shenyan_told', 'rep tianlou -1'], result: ['（待写）'], goto: 'a1_13' }
    ]
  },

  a1_13: {
    id: 'a1_13',
    title: '洞里有人',
    art: 'ev_dwarven_dungeon_ongoing',
    loc: '罗邑高庙',
    date: '1751年2月3日',
    first: ['companion +belan', 'quest q_belan start', 'codex s1751_korashi'],
    text: ['（待写）'],
    choices: [
      {
        text: '一脚把火药桶踢出门去',
        if: '!flag.t_raid',
        check: { skill: 'athletics', dc: 12 },
        ok: {
          text: ['（待写）'],
          combat: {
            title: '罗邑空庙',
            intro: ['（待写）'],
            enemies: [{ id: 's1751_drill_raider', name: '马蒂斯' }, { id: 's1751_drill_hireling', name: '枪手' }],
            allies: [{ id: 'village_militia', name: '贝兰' }],
            specials: [
              {
                id: 'pump',
                name: '让水泵喷一次',
                desc: '贝兰修的泵，拉一下把手试试',
                check: { skill: 'sleight', dc: 12 },
                success: { text: '（待写）', dmgAll: '2d6' },
                fail: { text: '（待写）' }
              }
            ],
            beats: [{ when: 'foe:s1751_drill_raider 50%', text: ['（待写）'] }],
            fleeable: false,
            win: { text: ['（待写）'], goto: 'a1_13', effects: ['flag t_raid'] },
            lose: { effects: ['flag t_raid', 'hp -5'], text: ['（待写）'], goto: 'a1_13' }
          }
        },
        fail: {
          text: ['（待写）'],
          effects: ['hp -3'],
          combat: {
            title: '罗邑空庙',
            intro: ['（待写）'],
            enemies: [{ id: 's1751_drill_raider', name: '马蒂斯' }, { id: 's1751_drill_hireling', n: 2, name: '枪手' }],
            allies: [{ id: 'village_militia', name: '贝兰' }],
            specials: [
              {
                id: 'pump',
                name: '让水泵喷一次',
                desc: '贝兰修的泵，拉一下把手试试',
                check: { skill: 'sleight', dc: 12 },
                success: { text: '（待写）', dmgAll: '2d6' },
                fail: { text: '（待写）' }
              }
            ],
            beats: [{ when: 'foe:s1751_drill_raider 50%', text: ['（待写）'] }],
            fleeable: false,
            win: { text: ['（待写）'], goto: 'a1_13', effects: ['flag t_raid'] },
            lose: { effects: ['flag t_raid', 'hp -5'], text: ['（待写）'], goto: 'a1_13' }
          }
        }
      },
      {
        text: '趴到洞口冲下面喊：要炸了，快躲！',
        if: '!flag.t_raid',
        result: ['（待写）'],
        combat: {
          title: '罗邑空庙',
          intro: ['（待写）'],
          enemies: [{ id: 's1751_drill_raider', name: '马蒂斯' }, { id: 's1751_drill_hireling', n: 2, name: '枪手' }],
          allies: [{ id: 'village_militia', name: '贝兰' }],
          specials: [
            {
              id: 'pump',
              name: '让水泵喷一次',
              desc: '贝兰修的泵，拉一下把手试试',
              check: { skill: 'sleight', dc: 12 },
              success: { text: '（待写）', dmgAll: '2d6' },
              fail: { text: '（待写）' }
            }
          ],
          beats: [{ when: 'round 1', applyFoes: { cond: 'stunned', turns: 1 }, text: ['（待写）'] }, { when: 'foe:s1751_drill_raider 50%', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'a1_13', effects: ['flag t_raid'] },
          lose: { effects: ['flag t_raid', 'hp -5'], text: ['（待写）'], goto: 'a1_13' }
        }
      },
      {
        text: '跟马蒂斯说：图我卖，先付钱',
        if: '!flag.t_raid',
        check: { skill: 'deception', dc: 13 },
        ok: {
          text: ['（待写）'],
          effects: ['gold +50'],
          combat: {
            title: '罗邑空庙',
            intro: ['（待写）'],
            enemies: [{ id: 's1751_drill_raider', name: '马蒂斯' }, { id: 's1751_drill_hireling', n: 2, name: '枪手' }],
            allies: [{ id: 'village_militia', name: '贝兰' }],
            specials: [
              {
                id: 'pump',
                name: '让水泵喷一次',
                desc: '贝兰修的泵，拉一下把手试试',
                check: { skill: 'sleight', dc: 12 },
                success: { text: '（待写）', dmgAll: '2d6' },
                fail: { text: '（待写）' }
              }
            ],
            beats: [{ when: 'round 1', applyFoes: { cond: 'stunned', turns: 1 }, text: ['（待写）'] }, { when: 'foe:s1751_drill_raider 50%', text: ['（待写）'] }],
            fleeable: false,
            win: { text: ['（待写）'], goto: 'a1_13', effects: ['flag t_raid'] },
            lose: { effects: ['flag t_raid', 'hp -5'], text: ['（待写）'], goto: 'a1_13' }
          }
        },
        fail: {
          text: ['（待写）'],
          combat: {
            title: '罗邑空庙',
            intro: ['（待写）'],
            enemies: [{ id: 's1751_drill_raider', name: '马蒂斯' }, { id: 's1751_drill_hireling', n: 2, name: '枪手' }],
            allies: [{ id: 'village_militia', name: '贝兰' }],
            specials: [
              {
                id: 'pump',
                name: '让水泵喷一次',
                desc: '贝兰修的泵，拉一下把手试试',
                check: { skill: 'sleight', dc: 12 },
                success: { text: '（待写）', dmgAll: '2d6' },
                fail: { text: '（待写）' }
              }
            ],
            beats: [{ when: 'foe:s1751_drill_raider 50%', text: ['（待写）'] }],
            fleeable: false,
            win: { text: ['（待写）'], goto: 'a1_13', effects: ['flag t_raid'] },
            lose: { effects: ['flag t_raid', 'hp -5'], text: ['（待写）'], goto: 'a1_13' }
          }
        }
      },
      { text: '让贝兰把天楼高庙下面的路全画出来', if: 'flag.t_raid', effects: ['flag belan_map'], result: ['（待写）'], goto: 'a1_14' },
      { text: '问贝兰：你的钻机，钻不钻得断锁龙的铁链', if: 'flag.t_raid', effects: ['flag belan_chain'], result: ['（待写）'], goto: 'a1_14' },
      { text: '留马蒂斯一个活口：说，谁雇的你', if: 'flag.t_raid', effects: ['flag mathis_alive'], result: ['（待写）'], goto: 'a1_14' }
    ]
  },

  a1_14: {
    id: 'a1_14',
    title: '河退了一里',
    art: 'ev_wex_precipice',
    loc: '天楼河口',
    date: '1751年2月20日',
    first: ['level 4', 'world wards =3', 'world tide +1', 'quest q_temples stage 3'],
    text: ['（待写）'],
    choices: [
      { text: '拿巡庙副使的印叫庙丁让开，去撞大钟', if: 'flag.vice_warden', effects: ['flag crowd_saved', 'world folk +1'], result: ['（待写）'], goto: 'a1_15' },
      {
        text: '去撞高庙的大钟',
        if: '!flag.vice_warden',
        check: { skill: 'athletics', dc: 13 },
        ok: { text: ['（待写）'], effects: ['flag crowd_saved', 'world folk +1'], goto: 'a1_15' },
        fail: { text: ['（待写）'], effects: ['world folk -1'], goto: 'a1_15' }
      },
      {
        text: '叫白苇求河里的雾拖住水',
        check: { skill: 'persuasion', dc: 13, adv: 'flag.baiwei_truth' },
        ok: { text: ['（待写）'], effects: ['flag crowd_saved', 'rep spirits +1', 'world folk +1'], goto: 'a1_15' },
        fail: { text: ['（待写）'], effects: ['world folk -1'], goto: 'a1_15' }
      },
      {
        text: '借龙令使团的礼炮，朝天放三响',
        check: { skill: 'intimidation', dc: 13, adv: 'flag.refused_seal' },
        ok: { text: ['（待写）'], effects: ['flag crowd_saved', 'rep dragon +1', 'world folk +1'], goto: 'a1_15' },
        fail: { text: ['（待写）'], effects: ['world folk -1'], goto: 'a1_15' }
      },
      {
        text: '爬到船顶上喊：陆公公来收鱼税了！',
        effects: ['flag crowd_saved', 'rep commons +2', 'rep tianlou -1', 'world folk +1'],
        result: ['（待写）'],
        goto: 'a1_15'
      },
      { text: '一只手抵住水墙', tag: '神', if: 'is.god', effects: ['flag crowd_saved', 'world folk +1'], result: ['（待写）'], goto: 'a1_15' }
    ]
  },

  a1_15: {
    id: 'a1_15',
    title: '梦里有你',
    art: 'load_12',
    loc: '一间地窖',
    date: '1751年2月21日夜',
    first: ['rest short'],
    text: ['（待写）'],
    choices: [
      { text: '锁着，留四个人看住，等我了结了灯再来接人', effects: ['unflag cellar_killed', 'flag cellar_spared'], result: ['（待写）'], goto: 'a1_16' },
      { text: '打开窗，让蓝雾进来认人', effects: ['unflag cellar_killed', 'flag cellar_spared', 'flag baiwei_knows'], result: ['（待写）'], goto: 'a1_16' },
      { text: '叫韩肃找两个老弟兄看着，谁靠近砍谁', effects: ['unflag cellar_killed', 'flag cellar_spared', 'rep dragon +1'], result: ['（待写）'], goto: 'a1_16' },
      { text: '跟它换一刻钟：你放人醒，我放你走', effects: ['unflag cellar_killed', 'flag cellar_spared', 'flag cellar_talked'], result: ['（待写）'], goto: 'a1_16' },
      {
        text: '拔剑：不许你再用这张脸说话',
        if: 'origin != \'hunter\'',
        effects: ['unflag cellar_spared', 'flag cellar_killed', 'approval baiwei -1'],
        result: ['（待写）'],
        goto: 'a1_16'
      },
      {
        text: '把剑举起来',
        tag: '出身',
        if: 'origin == \'hunter\'',
        effects: ['unflag cellar_killed', 'flag cellar_spared'],
        result: ['（待写）'],
        goto: 'a1_16'
      }
    ]
  },

  a1_16: {
    id: 'a1_16',
    title: '二百两年俸',
    art: 'ev_high_temple_city',
    loc: '天楼的屋顶',
    date: '1751年3月1日',
    text: ['（待写）'],
    choices: [
      { text: '亮出巡庙副使的牌子：这个人我收了', if: 'flag.vice_warden', effects: ['flag changshun_saved'], result: ['（待写）'], goto: 'a1_17' },
      {
        text: '叫白苇变成常顺，把庙丁引开',
        check: { skill: 'deception', dc: 12 },
        ok: { text: ['（待写）'], effects: ['flag changshun_saved'], goto: 'a1_17' },
        fail: { text: ['（待写）'], goto: 'a1_17' }
      },
      {
        text: '跳下去，打',
        result: ['（待写）'],
        combat: {
          title: '染坊街',
          intro: ['（待写）'],
          enemies: [{ id: 's1751_temple_guard', n: 3, name: '庙丁' }],
          beats: [{ when: 'foe 50%', dmgFoes: '1d4', text: ['（待写）'] }],
          fleeable: false,
          win: { effects: ['flag changshun_saved', 'rep commons +1'], text: ['（待写）'], goto: 'a1_17' },
          lose: { effects: ['hp -5'], text: ['（待写）'], goto: 'a1_17' }
        }
      },
      {
        text: '从屋顶跳下来，一拳打晕常顺，扛着就跑',
        check: { skill: 'athletics', dc: 13, alt: ['acrobatics'], adv: 'class == \'monk\' || class == \'rogue\'' },
        ok: { text: ['（待写）'], effects: ['flag changshun_saved'], goto: 'a1_17' },
        fail: { text: ['（待写）'], goto: 'a1_17' }
      },
      { text: '吹一声口哨', if: 'flag.a1_let_go', effects: ['flag changshun_saved'], result: ['（待写）'], goto: 'a1_17' }
    ]
  },

  a1_17: {
    id: 'a1_17',
    title: '多出来的那一个',
    art: 'ev_female_spy',
    loc: '圣岛档房',
    date: '1751年3月10日夜',
    first: ['codex s1751_shengdao_pact', 'codex s1751_shengdao', 'quest q_conspiracy stage 3'],
    text: ['（待写）'],
    choices: [
      {
        text: '抄下今年要送的人住在哪里',
        check: { skill: 'stealth', dc: 13 },
        ok: { text: ['（待写）'], effects: ['flag a1_addresses'], goto: 'a1_18' },
        fail: {
          text: ['（待写）'],
          combat: {
            title: '圣岛档房',
            intro: ['（待写）'],
            enemies: [{ id: 's1751_faceless', name: '领头的无面者' }],
            allies: [{ id: 'man_at_arms', name: '第十个人' }],
            noAwe: true,
            specials: [
              {
                id: 'lantern',
                name: '砸掉它的灯笼',
                desc: '灯笼里的黑石头压着法术，砸了就好',
                check: { skill: 'athletics', dc: 13, alt: ['acrobatics'] },
                success: { text: '（待写）', dmgAll: '2d8' },
                fail: { text: '（待写）' }
              }
            ],
            beats: [{ when: 'round 2', text: ['（待写）'] }],
            fleeable: false,
            win: { effects: ['flag a1_addresses'], text: ['（待写）'], goto: 'a1_18' },
            lose: { effects: ['flag a1_addresses', 'hp -5'], text: ['（待写）'], goto: 'a1_18' }
          }
        }
      },
      {
        text: '把庙下河道的老图从墙上揭走',
        check: { skill: 'sleight', dc: 13 },
        ok: { text: ['（待写）'], effects: ['flag a1_river_map'], goto: 'a1_18' },
        fail: {
          text: ['（待写）'],
          combat: {
            title: '圣岛档房',
            intro: ['（待写）'],
            enemies: [{ id: 's1751_faceless', name: '领头的无面者' }],
            allies: [{ id: 'man_at_arms', name: '第十个人' }],
            noAwe: true,
            specials: [
              {
                id: 'lantern',
                name: '砸掉它的灯笼',
                desc: '灯笼里的黑石头压着法术，砸了就好',
                check: { skill: 'athletics', dc: 13, alt: ['acrobatics'] },
                success: { text: '（待写）', dmgAll: '2d8' },
                fail: { text: '（待写）' }
              }
            ],
            beats: [{ when: 'round 2', text: ['（待写）'] }],
            fleeable: false,
            win: { effects: ['flag a1_river_map'], text: ['（待写）'], goto: 'a1_18' },
            lose: { effects: ['flag a1_river_map', 'hp -5'], text: ['（待写）'], goto: 'a1_18' }
          }
        }
      },
      { text: '抓住第十个人的手腕：你也是假的', if: 'flag.hansu_saved', effects: ['flag art9_half'], result: ['（待写）'], goto: 'a1_18' },
      {
        text: '抓住第十个人的手腕：你也是假的',
        if: '!flag.hansu_saved',
        check: { skill: 'athletics', dc: 13 },
        ok: { text: ['（待写）'], effects: ['flag art9_half'], goto: 'a1_18' },
        fail: {
          text: ['（待写）'],
          effects: ['hp -2'],
          combat: {
            title: '圣岛档房',
            intro: ['（待写）'],
            enemies: [{ id: 's1751_faceless', name: '领头的无面者' }],
            allies: [{ id: 'man_at_arms', name: '第十个人' }],
            noAwe: true,
            specials: [
              {
                id: 'lantern',
                name: '砸掉它的灯笼',
                desc: '灯笼里的黑石头压着法术，砸了就好',
                check: { skill: 'athletics', dc: 13, alt: ['acrobatics'] },
                success: { text: '（待写）', dmgAll: '2d8' },
                fail: { text: '（待写）' }
              }
            ],
            beats: [{ when: 'round 2', text: ['（待写）'] }],
            fleeable: false,
            win: { effects: ['flag art9_half'], text: ['（待写）'], goto: 'a1_18' },
            lose: { effects: ['flag art9_half', 'hp -5'], text: ['（待写）'], goto: 'a1_18' }
          }
        }
      },
      { text: '掀翻油灯，把整座档房点着', effects: ['rep tianlou -1', 'approval shenyan +1', 'hp -3'], result: ['（待写）'], goto: 'a1_18' }
    ]
  },

  a1_18: {
    id: 'a1_18',
    title: '在吃面',
    art: 'ev_adventurers_estate',
    loc: '圣岛议事厅外的面摊',
    date: '1751年3月18日',
    text: ['（待写）'],
    choices: [
      {
        text: '先把碑文拓下来，再跑',
        check: { skill: 'sleight', dc: 12 },
        ok: { text: ['（待写）'], effects: ['flag stele_copied'], goto: 'a1_19' },
        fail: { text: ['（待写）'], effects: ['flag stele_copied', 'hp -3'], goto: 'a1_19' }
      },
      { text: '拉着白苇边跑边问：这个名字怎么没人敢提', effects: ['approval baiwei +1'], result: ['（待写）'], goto: 'a1_19' },
      { text: '一边跑，一边让沈砚把军法再背一遍', effects: ['approval hansu +1', 'approval shenyan +1'], result: ['（待写）'], goto: 'a1_19' },
      { text: '端起一碗热面，扣在官差头上', effects: ['gold -5', 'rep commons +1'], result: ['（待写）'], goto: 'a1_19' }
    ]
  },

  a1_19: {
    id: 'a1_19',
    title: '拦得住两个',
    art: 'load_14',
    loc: '圣岛客栈',
    date: '1751年3月20日后半夜',
    text: ['（待写）'],
    shop: {
      name: '客栈楼下的蒙脸贩子',
      blurb: '贩子拿布蒙着脸，货摆在被单上，巡丁一来，四个角一提就能跑。',
      stock: [
        'healing_potion',
        'greater_healing_potion',
        'antidote',
        'bandage',
        'alchemist_fire',
        'goblin_bomb',
        'gnomish_smoke_bomb',
        'flash_powder',
        'longsword',
        'pistol',
        'arquebus',
        'longbow',
        'chain_mail',
        'scale',
        'wand',
        'holy_symbol'
      ]
    },
    choices: [
      {
        text: '先不挣手上的发带，叫白苇把话说完',
        if: 'var.a1_rest < 2 && !flag.r1_baiwei',
        effects: ['flag r1_baiwei', 'var a1_rest +1', 'approval baiwei +1', 'codex s1751_huszien'],
        result: ['（待写）'],
        goto: 'a1_19'
      },
      {
        text: '把韩肃从墙头上拽下来',
        if: 'var.a1_rest < 2 && !flag.r1_hansu',
        effects: ['flag r1_hansu', 'var a1_rest +1', 'approval hansu +1'],
        result: ['（待写）'],
        goto: 'a1_19'
      },
      {
        text: '在码头截住沈砚',
        if: 'var.a1_rest < 2 && !flag.r1_shenyan',
        effects: ['flag r1_shenyan', 'var a1_rest +1', 'approval shenyan +1'],
        result: ['（待写）'],
        goto: 'a1_19'
      },
      {
        text: '去拆贝兰的锁',
        if: 'var.a1_rest < 2 && !flag.r1_belan',
        effects: ['flag r1_belan', 'var a1_rest +1', 'approval belan +1', 'hp -2'],
        result: ['（待写）'],
        goto: 'a1_19'
      },
      { text: '把石老六从巡丁的灯笼下面拖走', if: 'var.a1_rest < 2 && !flag.r1_shi', effects: ['flag r1_shi', 'var a1_rest +1'], result: ['（待写）'], goto: 'a1_19' },
      {
        text: '低头亲白苇',
        if: 'flag.r1_baiwei && !flag.love_baiwei',
        effects: ['flag love_baiwei', 'approval baiwei +2'],
        result: ['（待写）'],
        goto: 'a1_19'
      },
      {
        text: '隔着手套握住韩肃的手',
        if: 'flag.r1_hansu && flag.hansu_saved && !flag.love_hansu',
        effects: ['flag love_hansu', 'approval hansu +2'],
        result: ['（待写）'],
        goto: 'a1_19'
      },
      { text: '告诉沈砚：下一批第二个是你，你义父填的', if: 'flag.r1_shenyan && !flag.shenyan_told', effects: ['flag shenyan_told'], result: ['（待写）'], goto: 'a1_19' },
      { text: '换身衣服，赴宴', effects: ['rest long'], result: ['（待写）'], goto: 'a1_20' }
    ]
  },

  a1_20: {
    id: 'a1_20',
    title: '十把椅子',
    art: 'ev_diverse_court',
    loc: '圣岛议事厅',
    date: '1751年3月21日夜',
    first: ['world truce -1', 'quest q_conspiracy stage 4', 'codex s1751_yinquan'],
    text: ['（待写）'],
    choices: [
      { text: '不坐，靠着柱子站着喝汤', if: '!flag.t_seated', effects: ['flag t_seated'], result: ['（待写）'], goto: 'a1_20' },
      { text: '坐下去，看他敢不敢合铁扣', if: '!flag.t_seated', effects: ['flag t_seated', 'hp -2'], result: ['（待写）'], goto: 'a1_20' },
      {
        text: '拎起陆承礼，把他按进第一把椅子',
        if: '!flag.t_seated',
        check: { skill: 'athletics', dc: 13 },
        ok: { text: ['（待写）'], effects: ['flag t_seated', 'flag banquet_lu_cuffed'], goto: 'a1_20' },
        fail: { text: ['（待写）'], effects: ['flag t_seated', 'hp -2'], goto: 'a1_20' }
      },
      { text: '站到椅子上喊：灯里烧的是活人！', if: 'flag.t_seated', effects: ['flag banquet_told'], result: ['（待写）'], goto: 'a1_21' },
      { text: '抢过红纸，塞进嘴里吃了', if: 'flag.t_seated', effects: ['flag banquet_ate'], result: ['（待写）'], goto: 'a1_21' },
      { text: '把红纸拍在诺里科脸前：你欠我一笔，念！', if: 'flag.t_seated && flag.noriko_owes', effects: ['flag banquet_read'], result: ['（待写）'], goto: 'a1_21' },
      {
        text: '把红纸拍在诺里科脸前：念给你的兵听',
        if: 'flag.t_seated && !flag.noriko_owes',
        check: { skill: 'intimidation', dc: 13 },
        ok: { text: ['（待写）'], effects: ['flag banquet_read'], goto: 'a1_21' },
        fail: { text: ['（待写）'], effects: ['flag banquet_read'], goto: 'a1_21' }
      },
      { text: '把那盘鱼吃完：好，我去，放他们八个', if: 'flag.t_seated', effects: ['approval hansu +1', 'rep commons +1'], result: ['（待写）'], goto: 'a1_21' }
    ]
  },

  a1_21: {
    id: 'a1_21',
    title: '跪',
    art: 'ev_oni_fortress',
    loc: '议事厅和下面的地宫',
    date: '1751年3月21日夜',
    first: ['codex s1751_faceless_men'],
    text: ['（待写）'],
    choices: [
      {
        text: '趁他们还在找自己的靴子，先冲上去',
        if: '!flag.t_fell',
        result: ['（待写）'],
        combat: {
          title: '议事厅下面的地宫',
          intro: ['（待写）'],
          enemies: [
            { id: 's1751_faceless', name: '无面者' },
            { id: 'hobgoblin_legionary', name: '龙令卫队长' },
            { id: 's1751_temple_captain', name: '庙丁统领', hpMult: 0.7 }
          ],
          specials: [
            {
              id: 'kneel',
              name: '让他再跪一次',
              desc: '叫希纳加再跪一次，天花板会往下掉砖',
              success: { text: '（待写）', applyAll: { cond: 'prone', turns: 1 }, dmgAll: '1d8' }
            }
          ],
          beats: [
            { when: 'round 1', applyFoes: { cond: 'stunned', turns: 1 }, text: ['（待写）'] },
            { when: 'foes 2', text: ['（待写）'] },
            { when: 'foe:s1751_temple_captain 50%', text: ['（待写）'] }
          ],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'a1_21', effects: ['flag t_fell'] },
          lose: { effects: ['flag t_fell', 'hp -8'], text: ['（待写）'], goto: 'a1_21' }
        }
      },
      {
        text: '摸黑叫两边的人名：庙丁，龙令的砍你了！',
        if: '!flag.t_fell',
        check: { skill: 'deception', dc: 13 },
        ok: {
          text: ['（待写）'],
          combat: {
            title: '议事厅下面的地宫',
            intro: ['（待写）'],
            enemies: [
              { id: 's1751_faceless', name: '无面者' },
              { id: 'hobgoblin_legionary', name: '龙令卫队长' },
              { id: 's1751_temple_captain', name: '庙丁统领', hpMult: 0.7 }
            ],
            specials: [
              {
                id: 'kneel',
                name: '让他再跪一次',
                desc: '叫希纳加再跪一次，天花板会往下掉砖',
                success: { text: '（待写）', applyAll: { cond: 'prone', turns: 1 }, dmgAll: '1d8' }
              }
            ],
            beats: [
              { when: 'round 1', dmgFoes: '2d6', text: ['（待写）'] },
              { when: 'foes 2', text: ['（待写）'] },
              { when: 'foe:s1751_temple_captain 50%', text: ['（待写）'] }
            ],
            fleeable: false,
            win: { text: ['（待写）'], goto: 'a1_21', effects: ['flag t_fell'] },
            lose: { effects: ['flag t_fell', 'hp -8'], text: ['（待写）'], goto: 'a1_21' }
          }
        },
        fail: {
          text: ['（待写）'],
          effects: ['hp -3'],
          combat: {
            title: '议事厅下面的地宫',
            intro: ['（待写）'],
            enemies: [
              { id: 's1751_faceless', name: '无面者' },
              { id: 'hobgoblin_legionary', name: '龙令卫队长' },
              { id: 's1751_temple_captain', name: '庙丁统领', hpMult: 0.7 }
            ],
            specials: [
              {
                id: 'kneel',
                name: '让他再跪一次',
                desc: '叫希纳加再跪一次，天花板会往下掉砖',
                success: { text: '（待写）', applyAll: { cond: 'prone', turns: 1 }, dmgAll: '1d8' }
              }
            ],
            beats: [{ when: 'foes 2', text: ['（待写）'] }, { when: 'foe:s1751_temple_captain 50%', text: ['（待写）'] }],
            fleeable: false,
            win: { text: ['（待写）'], goto: 'a1_21', effects: ['flag t_fell'] },
            lose: { effects: ['flag t_fell', 'hp -8'], text: ['（待写）'], goto: 'a1_21' }
          }
        }
      },
      {
        text: '把八个客人先推到柱子后面',
        if: '!flag.t_fell',
        effects: ['hp -4'],
        result: ['（待写）'],
        combat: {
          title: '议事厅下面的地宫',
          intro: ['（待写）'],
          enemies: [
            { id: 's1751_faceless', name: '无面者' },
            { id: 'hobgoblin_legionary', name: '龙令卫队长' },
            { id: 's1751_temple_captain', name: '庙丁统领', hpMult: 0.7 }
          ],
          allies: [{ id: 'village_militia', name: '挑鱼刺的老头' }],
          specials: [
            {
              id: 'kneel',
              name: '让他再跪一次',
              desc: '叫希纳加再跪一次，天花板会往下掉砖',
              success: { text: '（待写）', applyAll: { cond: 'prone', turns: 1 }, dmgAll: '1d8' }
            }
          ],
          beats: [{ when: 'foes 2', text: ['（待写）'] }, { when: 'foe:s1751_temple_captain 50%', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'a1_21', effects: ['flag t_fell'] },
          lose: { effects: ['flag t_fell', 'hp -8'], text: ['（待写）'], goto: 'a1_21' }
        }
      },
      { text: '伸手托住整座议事厅', tag: '神', if: '!flag.t_fell && is.god', effects: ['flag t_fell', 'flag guests_freed'], result: ['（待写）'], goto: 'a1_21' },
      { text: '砸开旧庙道的铁门，放客人们出去', if: 'flag.t_fell', effects: ['flag guests_freed'], result: ['（待写）'], goto: 'a1_22' },
      { text: '砸开通往暗河的水门，送他们上船', if: 'flag.t_fell', effects: ['flag guests_freed', 'rep spirits +1'], result: ['（待写）'], goto: 'a1_22' },
      { text: '拿第二副脚镣把两边的队长铐在一起', if: 'flag.t_fell', effects: ['flag guests_freed', 'rep dragon +1'], result: ['（待写）'], goto: 'a1_22' },
      { text: '扯下刻着你名字的那块名牌，去找陆承礼', if: 'flag.t_fell && flag.banquet_lu_cuffed', effects: ['rep commons +2'], result: ['（待写）'], goto: 'a1_22' }
    ]
  },

  a1_22: {
    id: 'a1_22',
    title: '十口气',
    art: 'ev_the_covenant',
    loc: '要塌的地宫',
    date: '1751年3月21日夜',
    text: ['（待写）'],
    choices: [
      { text: '叫石老六扯断脚镣：庙不能倒，人不能再烧！', if: 'faction == \'keep\' || faction == \'\'', effects: ['flag rt_k'], result: ['（待写）'], goto: 'a2k_01' },
      {
        text: '把公民牌砸回去，挨诺里科亲卫一箭，叫石老六扯断脚镣',
        if: 'faction != \'keep\' && faction != \'\'',
        effects: ['flag rt_k', 'flag rt_paid', 'hp -10', 'rep dragon -2'],
        result: ['（待写）'],
        goto: 'a2k_01'
      },
      { text: '叫白苇开闸：拆了这座庙，把龙还给河！', if: 'faction == \'accord\' || faction == \'\'', effects: ['flag rt_r'], result: ['（待写）'], goto: 'a2r_01' },
      {
        text: '把手伸进蓝雾里让它们认人，半边头发白了，跟白苇下水',
        if: 'faction != \'accord\' && faction != \'\'',
        effects: ['flag rt_r', 'flag rt_paid', 'hp -8', 'rep tianlou -2'],
        result: ['（待写）'],
        goto: 'a2r_01'
      },
      { text: '搬开柱子，拿诺里科的钥匙开锁：谁也不许再卖人！', if: 'faction == \'steel\' || faction == \'\'', effects: ['flag rt_s'], result: ['（待写）'], goto: 'a2s_01' },
      {
        text: '让诺里科拿血锁换下脚镣，扣在你脖子上，换她信你',
        if: 'faction != \'steel\' && faction != \'\'',
        effects: ['flag rt_s', 'flag rt_paid', 'rep spirits -1', 'rep tianlou -1'],
        result: ['（待写）'],
        goto: 'a2s_01'
      },
      { text: '谁也不叫，拿阿照的凿子撬开铁环，带愿意走的人上船（故事到此结束）', effects: ['flag walked_away'], result: ['（待写）'], goto: 'end_away' },
      {
        text: '不走了，现在就把九座庙里的人都拉出来',
        tag: '神',
        if: 'is.god',
        effects: ['flag rt_k', 'unflag gd_from_a2', 'unflag gd_from_a3', 'flag gd_from_a1'],
        result: ['（待写）'],
        goto: 'gd_k_01'
      },
      {
        text: '现在就去把那座庙连根拔了',
        tag: '神',
        if: 'is.god',
        effects: ['flag rt_r', 'unflag gd_from_a2', 'unflag gd_from_a3', 'flag gd_from_a1'],
        result: ['（待写）'],
        goto: 'gd_r_01'
      },
      {
        text: '坐下，叫诺里科的军令一道也传不下去',
        tag: '神',
        if: 'is.god',
        effects: ['flag rt_s', 'unflag gd_from_a2', 'unflag gd_from_a3', 'flag gd_from_a1'],
        result: ['（待写）'],
        goto: 'gd_s_01'
      }
    ]
  },

  end_away: {
    id: 'end_away',
    title: '出海',
    chapter: '结局 · 出海',
    art: 'ev_treasure_fleet_ship',
    loc: '北渡港',
    date: '1751年4月',
    first: ['flag fin_away', 'quest q_main fail'],
    text: ['（待写）'],
    choices: [{ text: '把阿照那副碗筷摆在靠窗的位子', result: ['（待写）'], goto: 'end_away_b' }, { text: '把阿照那副碗筷摆在灶台旁边', result: ['（待写）'], goto: 'end_away_b' }]
  },

  end_away_b: {
    id: 'end_away_b',
    title: '出海',
    loc: '北渡港',
    date: '1751年4月',
    text: ['（待写）'],
    ending: 'out_to_sea'
  }
};
