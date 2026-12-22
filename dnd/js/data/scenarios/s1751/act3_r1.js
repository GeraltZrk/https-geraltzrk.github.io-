export const SCENES = {
  a3k_01: {
    id: 'a3k_01',
    title: '你叫什么',
    chapter: '第三幕 · 护庙 · 石座里的一万五千人',
    art: 'ev_priest_phantom',
    loc: '鳝鱼田高庙，第四座的石座里',
    date: '1751年6月4日',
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
          'quest q_keep start'
        ]
      },
      'quest q_main stage 5',
      'quest q_keep stage 3',
      'codex s1751_true_name'
    ],
    text: ['（待写）'],
    choices: [
      { text: '问离你最近的那个：你叫什么', if: '!flag.t_k31', effects: ['flag t_k31'], result: ['（待写）'], goto: 'a3k_01' },
      { text: '喊阿照', if: '!flag.t_k31', effects: ['flag t_k31', 'hp -8'], result: ['（待写）'], goto: 'a3k_01' },
      { text: '不说话，敲两长一短', if: '!flag.t_k31', effects: ['flag t_k31'], result: ['（待写）'], goto: 'a3k_01' },
      { text: '一个一个问下去，一个也不落下', if: 'flag.t_k31', effects: ['hp -5', 'flag k_father_found'], result: ['（待写）'], goto: 'a3k_02' },
      { text: '只问一句：谁见过一个拿凿子的姑娘', if: 'flag.t_k31', result: ['（待写）'], goto: 'a3k_02' },
      { text: '对石头说：让开', tag: '神', if: 'flag.t_k31 && is.god', effects: ['flag k_father_found'], result: ['（待写）'], goto: 'a3k_02' }
    ]
  },

  a3k_02: {
    id: 'a3k_02',
    title: '洗衣棒槌',
    art: 'ev_adventurers_estate',
    loc: '鳝鱼田庙墙外',
    date: '1751年6月7日',
    first: ['rest short', 'quest q_shenyan stage 2', 'quest q_hansu stage 2'],
    text: ['（待写）'],
    choices: [
      {
        text: '怎么捶衣裳，就怎么捶他们！带老太太们冲',
        if: '!flag.t_k32',
        result: ['（待写）'],
        combat: {
          title: '墙洞里',
          intro: ['（待写）'],
          enemies: [{ id: 's1751_temple_soldier', n: 4, name: '庙兵' }],
          allies: [{ id: 'village_militia', n: 2, name: '洗衣妇' }],
          beats: [{ when: 'round 2', dmgFoes: '1d6', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'a3k_02', effects: ['flag t_k32'] },
          lose: { effects: ['flag t_k32', 'hp -8'], text: ['（待写）'], goto: 'a3k_02' }
        }
      },
      {
        text: '蹲在墙洞两边，钻进来一个敲一个',
        if: '!flag.t_k32',
        check: { skill: 'acrobatics', dc: 13 },
        ok: { text: ['（待写）'], goto: 'a3k_02', effects: ['flag t_k32'] },
        fail: {
          text: ['（待写）'],
          combat: {
            title: '墙洞里',
            intro: ['（待写）'],
            enemies: [{ id: 's1751_temple_soldier', n: 4, name: '庙兵' }],
            allies: [{ id: 'village_militia', n: 2, name: '洗衣妇' }],
            beats: [{ when: 'round 2', dmgFoes: '1d6', text: ['（待写）'] }],
            fleeable: false,
            win: { text: ['（待写）'], goto: 'a3k_02', effects: ['flag t_k32'] },
            lose: { effects: ['flag t_k32', 'hp -8'], text: ['（待写）'], goto: 'a3k_02' }
          }
        }
      },
      {
        text: '披着一身石灰走出去：你们谁来替我坐？',
        if: '!flag.t_k32',
        check: { skill: 'intimidation', dc: 13, adv: 'flag.k_crowd_told' },
        ok: { text: ['（待写）'], goto: 'a3k_02', effects: ['flag t_k32'] },
        fail: {
          text: ['（待写）'],
          combat: {
            title: '墙洞里',
            intro: ['（待写）'],
            enemies: [{ id: 's1751_temple_soldier', n: 4, name: '庙兵' }],
            allies: [{ id: 'village_militia', n: 2, name: '洗衣妇' }],
            beats: [{ when: 'round 2', dmgFoes: '1d6', text: ['（待写）'] }],
            fleeable: false,
            win: { text: ['（待写）'], goto: 'a3k_02', effects: ['flag t_k32'] },
            lose: { effects: ['flag t_k32', 'hp -8'], text: ['（待写）'], goto: 'a3k_02' }
          }
        }
      },
      { text: '带大家从夹墙里走，把庙丁反锁在洞里', tag: '出身', if: '!flag.t_k32 && origin == \'keeper\'', effects: ['flag t_k32'], result: ['（待写）'], goto: 'a3k_02' },
      { text: '吹一口气，把整面墙吹到河对岸', tag: '神', if: '!flag.t_k32 && is.god', effects: ['flag t_k32'], result: ['（待写）'], goto: 'a3k_02' },
      {
        text: '拉沈砚起来：你爹在下面问你长多高了',
        if: 'flag.t_k32 && flag.k_father_found',
        effects: ['flag shenyan_stays', 'approval shenyan +2'],
        result: ['（待写）'],
        goto: 'a3k_03'
      },
      { text: '拉沈砚起来：跟我走', if: 'flag.t_k32', effects: ['flag shenyan_stays', 'approval shenyan +1'], result: ['（待写）'], goto: 'a3k_03' },
      { text: '叫沈砚去盯住陆承礼，抓到他以前别回来', if: 'flag.t_k32', effects: ['flag shenyan_sent', 'companion -shenyan'], result: ['（待写）'], goto: 'a3k_03' }
    ]
  },

  a3k_03: {
    id: 'a3k_03',
    title: '两个皇帝',
    art: 'ev_tiger_throne',
    loc: '天楼北营，庙兵大营',
    date: '1751年6月9日夜',
    text: ['（待写）'],
    shop: {
      name: '营门外的宵夜担子',
      blurb: '卖馄饨的老头把药和刀压在碗筷下面，今天晚上他不敢吆喝。',
      stock: ['healing_potion', 'greater_healing_potion', 'antidote', 'bandage', 'rosemetal_saber', 'elven_longbow', 'breastplate']
    },
    choices: [
      { text: '把手伸过去，叫校尉自己摸', if: '!flag.t_k33', effects: ['flag t_k33'], result: ['（待写）'], goto: 'a3k_03' },
      { text: '骂他：营门口那棵花是朕从烟州挖来的，谁踩的', if: '!flag.t_k33 && flag.r1_shi', effects: ['flag t_k33'], result: ['（待写）'], goto: 'a3k_03' },
      { text: '揪住韩肃的后脖子：朕的人，你也敢拦', if: '!flag.t_k33 && !flag.hansu_dead', effects: ['flag t_k33'], result: ['（待写）'], goto: 'a3k_03' },
      { text: '揪住罗大勺的后脖子：朕的人，你也敢拦', if: '!flag.t_k33 && flag.hansu_dead', effects: ['flag t_k33'], result: ['（待写）'], goto: 'a3k_03' },
      { text: '伸手让他割，歪着头笑：这一件当然流血', if: 'flag.t_k33', effects: ['hp -4'], result: ['（待写）'], goto: 'a3k_04' },
      {
        text: '抢先下令：拿下他！别伤着皮，朕还要穿',
        if: 'flag.t_k33',
        check: { skill: 'deception', dc: 14 },
        ok: { text: ['（待写）'], goto: 'a3k_04' },
        fail: {
          text: ['（待写）'],
          combat: {
            title: '两个皇帝的庙兵',
            intro: ['（待写）'],
            enemies: [{ id: 's1751_temple_soldier', n: 3, name: '庙兵' }],
            beats: [{ when: 'foe 50%', end: 'win', text: ['（待写）'] }],
            fleeable: false,
            win: { text: ['（待写）'], goto: 'a3k_04' },
            lose: { effects: ['hp -8'], text: ['（待写）'], goto: 'a3k_04' }
          }
        }
      },
      { text: '扯开领口，把袍子的花样亮给他看', if: 'flag.t_k33 && flag.k_robe', result: ['（待写）'], goto: 'a3k_04' },
      { text: '看他们一眼，叫四百个庙兵一起歪头下令', tag: '神', if: 'flag.t_k33 && is.god', result: ['（待写）'], goto: 'a3k_04' }
    ]
  },

  a3k_04: {
    id: 'a3k_04',
    title: '点名',
    art: 'ev_the_heroine',
    loc: '执政府前广场',
    date: '1751年6月10日正午',
    first: ['level 7', 'world folk +2', 'rep commons +2', 'world truce -1'],
    text: ['（待写）'],
    choices: [
      {
        text: '不躲，迎着枪口，自己喊完第三声',
        effects: ['hp -8'],
        result: ['（待写）'],
        combat: {
          title: '执政府的门前',
          intro: ['（待写）'],
          enemies: [{ id: 's1751_harimar_host', name: '卫队长' }, { id: 'man_at_arms', n: 2, name: '执政府卫兵' }],
          allies: [{ id: 'village_militia', name: '罗婆婆' }],
          specials: [
            {
              id: 'call_name',
              name: '喊他的名字',
              desc: '当着全城喊诃利秣，喊满三声他就得出来',
              check: { skill: 'persuasion', dc: 13, alt: ['intimidation'] },
              success: { text: '（待写）', end: 'win' },
              fail: { text: '（待写）' }
            }
          ],
          beats: [{ when: 'foe:s1751_harimar_host 50%', end: 'win', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'a3k_05' },
          lose: { effects: ['hp -12'], text: ['（待写）'], goto: 'a3k_05' }
        }
      },
      {
        text: '转过身，对着全城说：第三声，你们来',
        if: '!flag.k_crowd_told',
        check: { skill: 'persuasion', dc: 13 },
        ok: {
          text: ['（待写）'],
          combat: {
            title: '执政府的门前',
            intro: ['（待写）'],
            enemies: [{ id: 's1751_harimar_host', name: '卫队长' }, { id: 'man_at_arms', n: 2, name: '执政府卫兵' }],
            allies: [{ id: 'village_militia', name: '罗婆婆' }],
            specials: [
              {
                id: 'call_name',
                name: '喊他的名字',
                desc: '当着全城喊诃利秣，喊满三声他就得出来',
                check: { skill: 'persuasion', dc: 13, alt: ['intimidation'] },
                success: { text: '（待写）', end: 'win' },
                fail: { text: '（待写）' }
              }
            ],
            beats: [{ when: 'foe:s1751_harimar_host 50%', end: 'win', text: ['（待写）'] }],
            fleeable: false,
            win: { text: ['（待写）'], goto: 'a3k_05' },
            lose: { effects: ['hp -12'], text: ['（待写）'], goto: 'a3k_05' }
          }
        },
        fail: {
          text: ['（待写）'],
          effects: ['hp -4'],
          combat: {
            title: '执政府的门前',
            intro: ['（待写）'],
            enemies: [{ id: 's1751_harimar_host', name: '卫队长' }, { id: 'man_at_arms', n: 2, name: '执政府卫兵' }],
            allies: [{ id: 'village_militia', name: '罗婆婆' }],
            specials: [
              {
                id: 'call_name',
                name: '喊他的名字',
                desc: '当着全城喊诃利秣，喊满三声他就得出来',
                check: { skill: 'persuasion', dc: 13, alt: ['intimidation'] },
                success: { text: '（待写）', end: 'win' },
                fail: { text: '（待写）' }
              }
            ],
            beats: [{ when: 'foe:s1751_harimar_host 50%', end: 'win', text: ['（待写）'] }],
            fleeable: false,
            win: { text: ['（待写）'], goto: 'a3k_05' },
            lose: { effects: ['hp -12'], text: ['（待写）'], goto: 'a3k_05' }
          }
        }
      },
      {
        text: '转过身，对着全城说：第三声，你们来',
        if: 'flag.k_crowd_told',
        result: ['（待写）'],
        combat: {
          title: '执政府的门前',
          intro: ['（待写）'],
          enemies: [{ id: 's1751_harimar_host', name: '卫队长' }, { id: 'man_at_arms', n: 2, name: '执政府卫兵' }],
          allies: [{ id: 'village_militia', name: '罗婆婆' }],
          specials: [
            {
              id: 'call_name',
              name: '喊他的名字',
              desc: '当着全城喊诃利秣，喊满三声他就得出来',
              check: { skill: 'persuasion', dc: 13, alt: ['intimidation'] },
              success: { text: '（待写）', end: 'win' },
              fail: { text: '（待写）' }
            }
          ],
          beats: [{ when: 'foe:s1751_harimar_host 50%', end: 'win', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'a3k_05' },
          lose: { effects: ['hp -12'], text: ['（待写）'], goto: 'a3k_05' }
        }
      },
      {
        text: '念他自己的军法：三声不到者斩，朕也一样',
        if: 'flag.stele_copied',
        result: ['（待写）'],
        combat: {
          title: '执政府的门前',
          intro: ['（待写）'],
          enemies: [{ id: 's1751_harimar_host', name: '卫队长' }, { id: 'man_at_arms', n: 2, name: '执政府卫兵' }],
          allies: [{ id: 'village_militia', name: '罗婆婆' }],
          specials: [
            {
              id: 'call_name',
              name: '喊他的名字',
              desc: '当着全城喊诃利秣，喊满三声他就得出来',
              check: { skill: 'persuasion', dc: 13, alt: ['intimidation'] },
              success: { text: '（待写）', end: 'win' },
              fail: { text: '（待写）' }
            }
          ],
          beats: [{ when: 'foe:s1751_harimar_host 50%', end: 'win', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'a3k_05' },
          lose: { effects: ['hp -12'], text: ['（待写）'], goto: 'a3k_05' }
        }
      },
      { text: '让全天楼的人同时开口喊他', tag: '神', if: 'is.god', result: ['（待写）'], goto: 'a3k_05' }
    ]
  },

  a3k_05: {
    id: 'a3k_05',
    title: '念出声',
    art: 'ev_high_temple_city',
    loc: '天楼高庙台阶',
    date: '1751年6月11日',
    first: [{ if: 'flag.shenyan_sent', then: ['companion +shenyan'] }, 'quest q_shenyan done', 'quest q_conspiracy done'],
    text: ['（待写）'],
    choices: [
      { text: '给他一碗水：接着念', effects: ['flag k_names'], result: ['（待写）'], goto: 'a3k_06' },
      { text: '让沈砚把名册接过去念', effects: ['flag k_names', 'approval shenyan +1'], result: ['（待写）'], goto: 'a3k_06' },
      { text: '你自己接着念，念到嗓子出血', effects: ['flag k_names', 'hp -4'], result: ['（待写）'], goto: 'a3k_06' },
      { text: '别念了，说清楚庙里四百个兵都站在哪里', effects: ['flag k_posts'], result: ['（待写）'], goto: 'a3k_06' }
    ]
  },

  a3k_06: {
    id: 'a3k_06',
    title: '闭嘴的一夜',
    art: 'ev_priest_phantom',
    loc: '天楼七万户',
    date: '1751年6月12日夜',
    first: ['companion +baiwei', 'quest q_baiwei done', 'codex s1751_huszien'],
    text: ['（待写）'],
    choices: [
      { text: '扑过去捂住小满的嘴', if: '!flag.t_k36', effects: ['flag t_k36', 'hp -4'], result: ['（待写）'], goto: 'a3k_06' },
      { text: '在她手心里写：你问她叫什么', if: '!flag.t_k36', effects: ['flag t_k36'], result: ['（待写）'], goto: 'a3k_06' },
      { text: '点起猎灵灯，挂到门楣上', tag: '出身', if: '!flag.t_k36 && origin == \'hunter\'', effects: ['flag t_k36'], result: ['（待写）'], goto: 'a3k_06' },
      {
        text: '叫七万户人家同时睡着，只有你醒着',
        tag: '神',
        if: '!flag.t_k36 && is.god',
        effects: ['flag t_k36', 'flag k_quiet_night'],
        result: ['（待写）'],
        goto: 'a3k_06'
      },
      { text: '捂住自己的嘴，坐到天亮', if: 'flag.t_k36', effects: ['flag k_quiet_night'], result: ['（待写）'], goto: 'a3k_07' },
      { text: '隔着门问他：你叫什么', if: 'flag.t_k36', effects: ['flag k_quiet_night'], result: ['（待写）'], goto: 'a3k_07' },
      { text: '开门', if: 'flag.t_k36', effects: ['hp -8'], result: ['（待写）'], goto: 'a3k_07' }
    ]
  },

  a3k_07: {
    id: 'a3k_07',
    title: '满街跑的钻机',
    art: 'ev_mechanim_awakening',
    loc: '天楼大街',
    date: '1751年6月13日天刚亮',
    text: ['（待写）'],
    choices: [
      {
        text: '从屋顶上追，跳到车顶上去',
        check: { skill: 'acrobatics', dc: 14 },
        ok: {
          text: ['（待写）'],
          combat: {
            title: '开动的钻机车顶',
            intro: ['（待写）'],
            enemies: [{ id: 's1751_drill_raider', n: 2, name: '盗庙团枪手' }],
            noAwe: true,
            rounds: 4,
            roundsOutcome: 'lose',
            specials: [
              {
                id: 'lever',
                name: '抢操纵杆',
                desc: '扳一次，钻机慢一条街',
                check: { skill: 'athletics', dc: 13, alt: ['sleight'] },
                success: { text: '（待写）', dmgAll: '1d8' },
                fail: { text: '（待写）' }
              }
            ],
            beats: [{ when: 'round 1', applyFoes: { cond: 'stunned', turns: 1 }, text: ['（待写）'] }, { when: 'round 3', dmgFoes: '1d8', text: ['（待写）'] }],
            fleeable: false,
            win: { text: ['（待写）'], goto: 'a3k_07b' },
            lose: { effects: ['hp -10'], text: ['（待写）'], goto: 'a3k_07b' }
          }
        },
        fail: {
          text: ['（待写）'],
          effects: ['hp -8'],
          combat: {
            title: '开动的钻机车顶',
            intro: ['（待写）'],
            enemies: [{ id: 's1751_drill_raider', n: 2, name: '盗庙团枪手' }],
            noAwe: true,
            rounds: 4,
            roundsOutcome: 'lose',
            specials: [
              {
                id: 'lever',
                name: '抢操纵杆',
                desc: '扳一次，钻机慢一条街',
                check: { skill: 'athletics', dc: 13, alt: ['sleight'] },
                success: { text: '（待写）', dmgAll: '1d8' },
                fail: { text: '（待写）' }
              }
            ],
            beats: [{ when: 'round 3', dmgFoes: '1d8', text: ['（待写）'] }],
            fleeable: false,
            win: { text: ['（待写）'], goto: 'a3k_07b' },
            lose: { effects: ['hp -10'], text: ['（待写）'], goto: 'a3k_07b' }
          }
        }
      },
      {
        text: '冲马蒂斯喊：诃利秣专挑离庙心最近的人穿！',
        check: { skill: 'persuasion', dc: 14, adv: 'flag.mathis_alive' },
        ok: {
          text: ['（待写）'],
          combat: {
            title: '开动的钻机车顶',
            intro: ['（待写）'],
            enemies: [{ id: 's1751_drill_raider', name: '盗庙团枪手' }],
            noAwe: true,
            rounds: 4,
            roundsOutcome: 'lose',
            specials: [
              {
                id: 'lever',
                name: '抢操纵杆',
                desc: '扳一次，钻机慢一条街',
                check: { skill: 'athletics', dc: 13, alt: ['sleight'] },
                success: { text: '（待写）', dmgAll: '1d8' },
                fail: { text: '（待写）' }
              }
            ],
            beats: [{ when: 'round 3', dmgFoes: '1d8', text: ['（待写）'] }],
            fleeable: false,
            win: { text: ['（待写）'], goto: 'a3k_07b' },
            lose: { effects: ['hp -10'], text: ['（待写）'], goto: 'a3k_07b' }
          }
        },
        fail: {
          text: ['（待写）'],
          combat: {
            title: '开动的钻机车顶',
            intro: ['（待写）'],
            enemies: [{ id: 's1751_drill_raider', n: 2, name: '盗庙团枪手' }],
            noAwe: true,
            rounds: 4,
            roundsOutcome: 'lose',
            specials: [
              {
                id: 'lever',
                name: '抢操纵杆',
                desc: '扳一次，钻机慢一条街',
                check: { skill: 'athletics', dc: 13, alt: ['sleight'] },
                success: { text: '（待写）', dmgAll: '1d8' },
                fail: { text: '（待写）' }
              }
            ],
            beats: [{ when: 'round 1', dmgParty: '1d6', text: ['（待写）'] }, { when: 'round 3', dmgFoes: '1d8', text: ['（待写）'] }],
            fleeable: false,
            win: { text: ['（待写）'], goto: 'a3k_07b' },
            lose: { effects: ['hp -10'], text: ['（待写）'], goto: 'a3k_07b' }
          }
        }
      },
      {
        text: '拔掉左边第三颗螺丝',
        if: 'flag.belan_map || race == \'gnome\' || class == \'artificer\'',
        result: ['（待写）'],
        combat: {
          title: '开动的钻机车顶',
          intro: ['（待写）'],
          enemies: [{ id: 's1751_drill_raider', n: 2, name: '盗庙团枪手' }],
          noAwe: true,
          specials: [
            {
              id: 'lever',
              name: '抢操纵杆',
              desc: '扳一次，钻机慢一条街',
              check: { skill: 'athletics', dc: 13, alt: ['sleight'] },
              success: { text: '（待写）', dmgAll: '1d8' },
              fail: { text: '（待写）' }
            }
          ],
          beats: [{ when: 'round 3', dmgFoes: '1d8', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'a3k_07b' },
          lose: { effects: ['hp -10'], text: ['（待写）'], goto: 'a3k_07b' }
        }
      },
      {
        text: '抄陆承礼那张图上的近路，推倒一堵墙',
        if: 'flag.k_posts',
        result: ['（待写）'],
        combat: {
          title: '开动的钻机车顶',
          intro: ['（待写）'],
          enemies: [{ id: 's1751_drill_raider', n: 2, name: '盗庙团枪手' }],
          noAwe: true,
          rounds: 5,
          roundsOutcome: 'lose',
          specials: [
            {
              id: 'lever',
              name: '抢操纵杆',
              desc: '扳一次，钻机慢一条街',
              check: { skill: 'athletics', dc: 13, alt: ['sleight'] },
              success: { text: '（待写）', dmgAll: '1d8' },
              fail: { text: '（待写）' }
            }
          ],
          beats: [{ when: 'round 3', dmgFoes: '1d8', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'a3k_07b' },
          lose: { effects: ['hp -10'], text: ['（待写）'], goto: 'a3k_07b' }
        }
      },
      {
        text: '喊一声拉炮的号子，叫老弟兄横炮拦街',
        tag: '出身',
        if: 'origin == \'wuhyun\'',
        result: ['（待写）'],
        combat: {
          title: '开动的钻机车顶',
          intro: ['（待写）'],
          enemies: [{ id: 's1751_drill_raider', n: 2, name: '盗庙团枪手' }],
          noAwe: true,
          rounds: 5,
          roundsOutcome: 'lose',
          specials: [
            {
              id: 'lever',
              name: '抢操纵杆',
              desc: '扳一次，钻机慢一条街',
              check: { skill: 'athletics', dc: 13, alt: ['sleight'] },
              success: { text: '（待写）', dmgAll: '1d8' },
              fail: { text: '（待写）' }
            }
          ],
          beats: [{ when: 'round 3', dmgFoes: '1d8', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'a3k_07b' },
          lose: { effects: ['hp -10'], text: ['（待写）'], goto: 'a3k_07b' }
        }
      },
      { text: '伸一只手挡在车头前面', tag: '神', if: 'is.god', result: ['（待写）'], goto: 'a3k_07b' }
    ]
  },

  a3k_07b: {
    id: 'a3k_07b',
    title: '谁来踩踏板',
    art: 'ev_dwarven_dungeon_ongoing',
    loc: '庙心下面的巷道',
    date: '1751年6月13日早晨',
    first: ['item +s1751_dora_wrench', 'quest q_belan done'],
    text: ['（待写）'],
    choices: [
      { text: '把他拽起来：我来踩，你进去放', effects: ['hp -12', 'flag arm_broken', 'flag k_heart', 'approval belan +2'], result: ['（待写）'], goto: 'a3k_08' },
      { text: '让他踩', effects: ['flag belan_dead', 'flag k_heart', 'companion -belan'], result: ['（待写）'], goto: 'a3k_08' },
      {
        text: '学朵拉，拿扳手卡住踏板，两个人一起跑',
        check: { skill: 'athletics', dc: 15, adv: 'flag.belan_dora' },
        ok: { text: ['（待写）'], effects: ['flag k_heart', 'approval belan +2'], goto: 'a3k_08' },
        fail: { text: ['（待写）'], effects: ['hp -12', 'flag arm_broken', 'flag k_heart'], goto: 'a3k_08' }
      },
      { text: '谁也不进去，把庙心从洞口扔下去', result: ['（待写）'], goto: 'a3k_08' },
      { text: '拿一只手托住巷道的顶', tag: '神', if: 'is.god', effects: ['flag k_heart', 'approval belan +2'], result: ['（待写）'], goto: 'a3k_08' }
    ]
  },

  a3k_08: {
    id: 'a3k_08',
    title: '试衣服',
    art: 'ev_tiger_throne',
    loc: '师父的旧屋',
    date: '1751年6月17日夜',
    text: ['（待写）'],
    choices: [
      {
        text: '挑毛病：袖子长了，腰肥了，拆了重缝',
        check: { skill: 'deception', dc: 14, adv: 'flag.k_lent' },
        ok: { text: ['（待写）'], effects: ['flag k_seat'], goto: 'a3k_09' },
        fail: { text: ['（待写）'], goto: 'a3k_09' }
      },
      { text: '问他：领子上绣的两朵花，是给谁戴的', if: 'flag.r1_shi', effects: ['flag k_seat'], result: ['（待写）'], goto: 'a3k_09' },
      { text: '往剪刀上撞一下，把血流到袍子上', effects: ['hp -8', 'flag k_seat'], result: ['（待写）'], goto: 'a3k_09' },
      { text: '告诉他你最怕的事：她喊过我，我没听见', effects: ['flag k_told_fear', 'flag k_seat'], result: ['（待写）'], goto: 'a3k_09' },
      { text: '把二十把锤子的响声攥在手心里', tag: '神', if: 'is.god', effects: ['flag k_seat'], result: ['（待写）'], goto: 'a3k_09' }
    ]
  },

  a3k_09: {
    id: 'a3k_09',
    title: '天黑以前',
    art: 'ev_high_temple_in_distance',
    loc: '高庙前的大街',
    date: '1751年6月18日傍晚',
    first: ['level 8', 'rest long', 'quest q_main stage 6', 'quest q_keep stage 4', 'quest q_hansu done', { if: 'visited.a2s_13 && !flag.hansu_dead', then: ['flag t_k39'] }],
    text: ['（待写）'],
    choices: [
      {
        text: '把手套给他戴回去：今晚用得着这只手',
        if: '!flag.t_k39 && !flag.hansu_dead',
        effects: ['flag t_k39', 'unflag hansu_owed', 'flag hansu_forgiven', 'approval hansu +2'],
        result: ['（待写）'],
        goto: 'a3k_09'
      },
      {
        text: '把脸贴在他那只手上',
        if: '!flag.t_k39 && !flag.hansu_dead && flag.love_hansu',
        effects: ['flag t_k39', 'unflag hansu_owed', 'flag hansu_forgiven', 'approval hansu +2'],
        result: ['（待写）'],
        goto: 'a3k_09'
      },
      {
        text: '照样掐回来，掐到他数完五下',
        if: '!flag.t_k39 && !flag.hansu_dead',
        effects: ['flag t_k39', 'unflag hansu_forgiven', 'flag hansu_owed'],
        result: ['（待写）'],
        goto: 'a3k_09'
      },
      {
        text: '欠着，活过今晚再还',
        if: '!flag.t_k39 && !flag.hansu_dead',
        effects: ['flag t_k39', 'unflag hansu_forgiven', 'flag hansu_owed'],
        result: ['（待写）'],
        goto: 'a3k_09'
      },
      { text: '把手套从罗大勺手里接过来，揣进怀里', if: '!flag.t_k39 && flag.hansu_dead', effects: ['flag t_k39'], result: ['（待写）'], goto: 'a3k_09' },
      { text: '去罗婆婆那里吃一碗面', if: 'flag.t_k39 && var.k_eve < 2', once: true, effects: ['var k_eve +1', 'hp full'], result: ['（待写）'], goto: 'a3k_09' },
      {
        text: '把绳子交给所有人一起拉',
        if: 'flag.t_k39 && var.k_eve < 2',
        once: true,
        effects: ['var k_eve +1', 'flag k_rope_all'],
        result: ['（待写）'],
        goto: 'a3k_09'
      },
      { text: '给师父上一炷香', if: 'flag.t_k39 && var.k_eve < 2 && !flag.crossed', once: true, effects: ['var k_eve +1'], result: ['（待写）'], goto: 'a3k_09' },
      {
        text: '隔着石头跟岑九说话',
        if: 'flag.t_k39 && var.k_eve < 2 && flag.crossed',
        once: true,
        effects: ['var k_eve +1', 'flag k_crooked'],
        result: ['（待写）'],
        goto: 'a3k_09'
      },
      {
        text: '去屋顶上找白苇',
        if: 'flag.t_k39 && var.k_eve < 2',
        once: true,
        effects: ['var k_eve +1', 'approval baiwei +1'],
        result: ['（待写）'],
        goto: 'a3k_09'
      },
      {
        text: '看一眼小满，听孩子们练那句话',
        if: 'flag.t_k39 && var.k_eve < 2',
        once: true,
        effects: ['var k_eve +1', 'world folk +1'],
        result: ['（待写）'],
        goto: 'a3k_09'
      },
      { text: '砸了庙心，把他埋在下面，往后我们自己守城', if: 'flag.t_k39', result: ['（待写）'], goto: 'f_k_01' },
      {
        text: '不砸庙心。让他穿上我，我带他坐回那张椅子还班',
        tag: '改写',
        if: 'flag.t_k39',
        req: 'is.god || (flag.k_names && flag.k_heart && flag.k_seat)',
        reqText: '需要：陆承礼的名册当众念完了，庙心没被钻坏，主座的靠背已经凿穿',
        result: ['（待写）'],
        goto: 'rw_k_01'
      },
      {
        text: '不砸也不坐，把九颗灯扔到天上去',
        tag: '神',
        if: 'flag.t_k39 && is.god',
        effects: ['unflag gd_from_a1', 'unflag gd_from_a2', 'flag gd_from_a3'],
        result: ['（待写）'],
        goto: 'gd_k_01'
      }
    ]
  },

  f_k_01: {
    id: 'f_k_01',
    title: '一条街一盏灯',
    chapter: '终章 · 护庙 · 砸了庙心',
    art: 'ev_the_covenant',
    loc: '天楼全城',
    date: '1751年6月18日夜',
    first: ['level 10'],
    text: ['（待写）'],
    choices: [
      {
        text: '提着灯走最前面，一条街一条街点过去',
        effects: ['flag k_streets'],
        result: ['（待写）'],
        combat: {
          title: '染坊街',
          intro: ['（待写）'],
          enemies: [
            { id: 's1751_harimar_host', name: '诃利秣的新身子' },
            { id: 's1751_faceless', n: 2, name: '无面者' },
            { id: 's1751_temple_soldier', n: 3, name: '庙兵' }
          ],
          allies: [{ id: 'village_militia', n: 2, name: '提灯的街坊' }],
          specials: [
            {
              id: 'light_street',
              name: '点亮一条街',
              desc: '把灯递给下一个街口的人',
              check: { skill: 'acrobatics', dc: 14, alt: ['persuasion'] },
              success: { text: '（待写）', applyAll: { cond: 'stunned', turns: 1 } },
              fail: { text: '（待写）' }
            },
            {
              id: 'call_name',
              name: '喊他的名字',
              desc: '喊诃利秣，喊满三声他就得出来',
              check: { skill: 'persuasion', dc: 14, alt: ['intimidation'] },
              success: { text: '（待写）', dmgAll: '3d8', type: 'radiant' },
              fail: { text: '（待写）' }
            }
          ],
          beats: [{ when: 'foe:s1751_harimar_host 50%', dmgFoes: '2d8', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'f_k_02' },
          lose: { effects: ['hp -20'], text: ['（待写）'], goto: 'f_k_02' }
        }
      },
      {
        text: '去找鲁大成：你侄子鲁平在石头里，你去问他',
        if: 'flag.k_lu_nephew',
        effects: ['flag k_streets'],
        result: ['（待写）'],
        combat: {
          title: '染坊街',
          intro: ['（待写）'],
          enemies: [{ id: 's1751_harimar_host', name: '诃利秣的新身子' }, { id: 's1751_faceless', name: '无面者' }, { id: 's1751_temple_soldier', n: 2, name: '庙兵' }],
          allies: [{ id: 'village_militia', n: 2, name: '提灯的街坊' }],
          specials: [
            {
              id: 'light_street',
              name: '点亮一条街',
              desc: '把灯递给下一个街口的人',
              check: { skill: 'acrobatics', dc: 14, alt: ['persuasion'] },
              success: { text: '（待写）', applyAll: { cond: 'stunned', turns: 1 } },
              fail: { text: '（待写）' }
            },
            {
              id: 'call_name',
              name: '喊他的名字',
              desc: '喊诃利秣，喊满三声他就得出来',
              check: { skill: 'persuasion', dc: 14, alt: ['intimidation'] },
              success: { text: '（待写）', dmgAll: '3d8', type: 'radiant' },
              fail: { text: '（待写）' }
            }
          ],
          beats: [{ when: 'foe:s1751_harimar_host 50%', dmgFoes: '2d8', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'f_k_02' },
          lose: { effects: ['hp -20'], text: ['（待写）'], goto: 'f_k_02' }
        }
      },
      {
        text: '爬上钟楼敲钟，叫全城自己点',
        effects: ['hp -8', 'flag k_streets'],
        result: ['（待写）'],
        combat: {
          title: '染坊街',
          intro: ['（待写）'],
          enemies: [
            { id: 's1751_harimar_host', name: '诃利秣的新身子' },
            { id: 's1751_faceless', n: 2, name: '无面者' },
            { id: 's1751_temple_soldier', n: 3, name: '庙兵' }
          ],
          allies: [{ id: 'village_militia', n: 2, name: '提灯的街坊' }],
          specials: [
            {
              id: 'light_street',
              name: '点亮一条街',
              desc: '把灯递给下一个街口的人',
              check: { skill: 'acrobatics', dc: 14, alt: ['persuasion'] },
              success: { text: '（待写）', applyAll: { cond: 'stunned', turns: 1 } },
              fail: { text: '（待写）' }
            },
            {
              id: 'call_name',
              name: '喊他的名字',
              desc: '喊诃利秣，喊满三声他就得出来',
              check: { skill: 'persuasion', dc: 14, alt: ['intimidation'] },
              success: { text: '（待写）', dmgAll: '3d8', type: 'radiant' },
              fail: { text: '（待写）' }
            }
          ],
          beats: [{ when: 'foe:s1751_harimar_host 50%', dmgFoes: '2d8', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'f_k_02' },
          lose: { effects: ['hp -20'], text: ['（待写）'], goto: 'f_k_02' }
        }
      },
      {
        text: '不管街上了，直奔庙门',
        effects: ['rep commons -2'],
        result: ['（待写）'],
        combat: {
          title: '染坊街',
          intro: ['（待写）'],
          enemies: [
            { id: 's1751_harimar_host', name: '诃利秣的新身子' },
            { id: 's1751_faceless', n: 3, name: '无面者' },
            { id: 's1751_temple_soldier', n: 3, name: '庙兵' }
          ],
          allies: [{ id: 'village_militia', n: 2, name: '提灯的街坊' }],
          specials: [
            {
              id: 'light_street',
              name: '点亮一条街',
              desc: '把灯递给下一个街口的人',
              check: { skill: 'acrobatics', dc: 14, alt: ['persuasion'] },
              success: { text: '（待写）', applyAll: { cond: 'stunned', turns: 1 } },
              fail: { text: '（待写）' }
            },
            {
              id: 'call_name',
              name: '喊他的名字',
              desc: '喊诃利秣，喊满三声他就得出来',
              check: { skill: 'persuasion', dc: 14, alt: ['intimidation'] },
              success: { text: '（待写）', dmgAll: '3d8', type: 'radiant' },
              fail: { text: '（待写）' }
            }
          ],
          beats: [{ when: 'foe:s1751_harimar_host 50%', dmgFoes: '2d8', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'f_k_02' },
          lose: { effects: ['hp -20'], text: ['（待写）'], goto: 'f_k_02' }
        }
      }
    ]
  },

  f_k_02: {
    id: 'f_k_02',
    title: '三年的账',
    art: 'load_14',
    loc: '高庙门前',
    date: '1751年6月18日夜',
    first: [
      'world wards =0',
      'quest q_temples stage 6',
      { if: 'origin == \'keeper\'', then: ['quest q_keeper done'] },
      { if: 'origin == \'hunter\'', then: ['quest q_hunter done'] },
      { if: 'origin == \'wuhyun\'', then: ['quest q_wuhyun done'] }
    ],
    text: ['（待写）'],
    choices: [
      { text: '当着满庙的人把卖身契烧了', tag: '出身', if: '!flag.t_kf2 && origin == \'keeper\'', effects: ['flag t_kf2'], result: ['（待写）'], goto: 'f_k_02' },
      { text: '把卖身契递给他：你写的，你吃下去', tag: '出身', if: '!flag.t_kf2 && origin == \'keeper\'', effects: ['flag t_kf2'], result: ['（待写）'], goto: 'f_k_02' },
      {
        text: '叫他大声说：人没有死，帖子是假的。再喊娘',
        tag: '出身',
        if: '!flag.t_kf2 && origin == \'hunter\'',
        effects: ['flag t_kf2'],
        result: ['（待写）'],
        goto: 'f_k_02'
      },
      {
        text: '把1744年的军报递给诺里科，叫她自己看',
        tag: '出身',
        if: '!flag.t_kf2 && origin == \'wuhyun\'',
        effects: ['flag t_kf2'],
        result: ['（待写）'],
        goto: 'f_k_02'
      },
      { text: '活着，一家一家去赔罪，一万五千家', if: 'flag.t_kf2', effects: ['unflag lu_dead', 'flag lu_lives'], result: ['（待写）'], goto: 'f_k_03' },
      { text: '叫他下去给阿福磕个头', if: 'flag.t_kf2', effects: ['unflag lu_dead', 'flag lu_lives'], result: ['（待写）'], goto: 'f_k_03' },
      { text: '告诉他：第九座空着，你坐进去', if: 'flag.t_kf2 && !flag.crossed', effects: ['unflag lu_lives', 'flag lu_dead'], result: ['（待写）'], goto: 'f_k_03' },
      { text: '告诉他：第八座空着，去替老岑分一刻钟', if: 'flag.t_kf2 && flag.crossed', effects: ['unflag lu_lives', 'flag lu_dead'], result: ['（待写）'], goto: 'f_k_03' }
    ]
  },

  f_k_03: {
    id: 'f_k_03',
    title: '他叫我的名字',
    art: 'ev_tiger_throne',
    loc: '主座',
    date: '1751年6月19日凌晨',
    first: [{ if: 'flag.k_told_fear', then: ['hp -8'] }],
    text: ['（待写）'],
    choices: [
      {
        text: '把凿子咬在嘴里，不许自己答应',
        if: '!flag.t_kf3',
        check: { abil: 'con', save: true, dc: 16 },
        ok: {
          text: ['（待写）'],
          combat: {
            title: '主座前的第一声',
            intro: ['（待写）'],
            enemies: [{ id: 's1751_harimar', name: '诃利秣', hpMult: 0.5 }],
            beats: [{ when: 'hero 50%', text: ['（待写）'] }],
            fleeable: false,
            win: { text: ['（待写）'], goto: 'f_k_03', effects: ['flag t_kf3'] },
            lose: { effects: ['flag t_kf3', 'hp -15'], text: ['（待写）'], goto: 'f_k_03' }
          }
        },
        fail: {
          text: ['（待写）'],
          effects: ['hp -8'],
          combat: {
            title: '主座前的第一声',
            intro: ['（待写）'],
            enemies: [{ id: 's1751_harimar', name: '诃利秣', hpMult: 0.5 }],
            beats: [{ when: 'hero 50%', text: ['（待写）'] }],
            fleeable: false,
            win: { text: ['（待写）'], goto: 'f_k_03', effects: ['flag t_kf3'] },
            lose: { effects: ['flag t_kf3', 'hp -15'], text: ['（待写）'], goto: 'f_k_03' }
          }
        }
      },
      {
        text: '冲绳子那头喊：拉！',
        if: '!flag.t_kf3 && flag.k_rope_all',
        result: ['（待写）'],
        combat: {
          title: '主座前的第一声',
          intro: ['（待写）'],
          enemies: [{ id: 's1751_harimar', name: '诃利秣', hpMult: 0.5 }],
          beats: [{ when: 'hero 50%', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'f_k_03', effects: ['flag t_kf3'] },
          lose: { effects: ['flag t_kf3', 'hp -15'], text: ['（待写）'], goto: 'f_k_03' }
        }
      },
      {
        text: '冲绳子那头喊：拉！',
        if: '!flag.t_kf3 && !flag.k_rope_all',
        effects: ['hp -6'],
        result: ['（待写）'],
        combat: {
          title: '主座前的第一声',
          intro: ['（待写）'],
          enemies: [{ id: 's1751_harimar', name: '诃利秣', hpMult: 0.5 }],
          beats: [{ when: 'hero 50%', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'f_k_03', effects: ['flag t_kf3'] },
          lose: { effects: ['flag t_kf3', 'hp -15'], text: ['（待写）'], goto: 'f_k_03' }
        }
      },
      {
        text: '反过来喊他的名字，趁他站直跑过去',
        if: '!flag.t_kf3',
        result: ['（待写）'],
        combat: {
          title: '主座前的第一声',
          intro: ['（待写）'],
          enemies: [{ id: 's1751_harimar', name: '诃利秣', hpMult: 0.5 }],
          beats: [{ when: 'hero 50%', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'f_k_03', effects: ['flag t_kf3'] },
          lose: { effects: ['flag t_kf3', 'hp -15'], text: ['（待写）'], goto: 'f_k_03' }
        }
      },
      { text: '答应他一声，站着没动：然后呢？', tag: '神', if: '!flag.t_kf3 && is.god', effects: ['flag t_kf3'], result: ['（待写）'], goto: 'f_k_03' },
      {
        text: '凿掉宝石上自己的名字',
        if: 'flag.t_kf3',
        check: { skill: 'athletics', dc: 16, alt: ['sleight'], dis: 'flag.arm_broken' },
        ok: {
          text: ['（待写）'],
          combat: {
            title: '他没有名字可喊',
            intro: ['（待写）'],
            enemies: [{ id: 's1751_harimar', name: '诃利秣', hpMult: 0.6 }],
            noAwe: true,
            specials: [
              {
                id: 'crooked',
                name: '歪着拿剑',
                desc: '用岑九教的那一下',
                check: { skill: 'athletics', dc: 14, alt: ['acrobatics'] },
                success: { text: '（待写）', dmgAll: '4d8' },
                fail: { text: '（待写）' }
              }
            ],
            beats: [{ when: 'round 1', text: ['（待写）'] }, { when: 'foe 40%', text: ['（待写）'] }],
            fleeable: false,
            win: { text: ['（待写）'], goto: 'f_k_04' },
            lose: { effects: ['hp -20'], text: ['（待写）'], goto: 'f_k_04' }
          }
        },
        fail: {
          text: ['（待写）'],
          effects: ['hp -10'],
          combat: {
            title: '他没有名字可喊',
            intro: ['（待写）'],
            enemies: [{ id: 's1751_harimar', name: '诃利秣', hpMult: 0.6 }],
            noAwe: true,
            specials: [
              {
                id: 'crooked',
                name: '歪着拿剑',
                desc: '用岑九教的那一下',
                check: { skill: 'athletics', dc: 14, alt: ['acrobatics'] },
                success: { text: '（待写）', dmgAll: '4d8' },
                fail: { text: '（待写）' }
              }
            ],
            beats: [{ when: 'round 1', text: ['（待写）'] }, { when: 'foe 40%', text: ['（待写）'] }],
            fleeable: false,
            win: { text: ['（待写）'], goto: 'f_k_04' },
            lose: { effects: ['hp -20'], text: ['（待写）'], goto: 'f_k_04' }
          }
        }
      },
      {
        text: '连下面“阿照”两个字一起凿掉，让她先走',
        if: 'flag.t_kf3',
        effects: ['hp -8'],
        result: ['（待写）'],
        combat: {
          title: '他没有名字可喊',
          intro: ['（待写）'],
          enemies: [{ id: 's1751_harimar', name: '诃利秣', hpMult: 0.42 }],
          noAwe: true,
          specials: [
            {
              id: 'crooked',
              name: '歪着拿剑',
              desc: '用岑九教的那一下',
              check: { skill: 'athletics', dc: 14, alt: ['acrobatics'] },
              success: { text: '（待写）', dmgAll: '4d8' },
              fail: { text: '（待写）' }
            }
          ],
          beats: [{ when: 'round 1', text: ['（待写）'] }, { when: 'foe 40%', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'f_k_04' },
          lose: { effects: ['hp -20'], text: ['（待写）'], goto: 'f_k_04' }
        }
      },
      {
        text: '跳到他脸上，把宝石塞进空着的左眼再凿',
        if: 'flag.t_kf3',
        check: { skill: 'acrobatics', dc: 16 },
        ok: {
          text: ['（待写）'],
          combat: {
            title: '他没有名字可喊',
            intro: ['（待写）'],
            enemies: [{ id: 's1751_harimar', name: '诃利秣', hpMult: 0.6 }],
            noAwe: true,
            specials: [
              {
                id: 'crooked',
                name: '歪着拿剑',
                desc: '用岑九教的那一下',
                check: { skill: 'athletics', dc: 14, alt: ['acrobatics'] },
                success: { text: '（待写）', dmgAll: '4d8' },
                fail: { text: '（待写）' }
              }
            ],
            beats: [{ when: 'round 1', applyFoes: { cond: 'stunned', turns: 1 }, text: ['（待写）'] }, { when: 'foe 40%', text: ['（待写）'] }],
            fleeable: false,
            win: { text: ['（待写）'], goto: 'f_k_04' },
            lose: { effects: ['hp -20'], text: ['（待写）'], goto: 'f_k_04' }
          }
        },
        fail: {
          text: ['（待写）'],
          effects: ['hp -12'],
          combat: {
            title: '他没有名字可喊',
            intro: ['（待写）'],
            enemies: [{ id: 's1751_harimar', name: '诃利秣', hpMult: 0.6 }],
            noAwe: true,
            specials: [
              {
                id: 'crooked',
                name: '歪着拿剑',
                desc: '用岑九教的那一下',
                check: { skill: 'athletics', dc: 14, alt: ['acrobatics'] },
                success: { text: '（待写）', dmgAll: '4d8' },
                fail: { text: '（待写）' }
              }
            ],
            beats: [{ when: 'round 1', text: ['（待写）'] }, { when: 'foe 40%', text: ['（待写）'] }],
            fleeable: false,
            win: { text: ['（待写）'], goto: 'f_k_04' },
            lose: { effects: ['hp -20'], text: ['（待写）'], goto: 'f_k_04' }
          }
        }
      }
    ]
  },

  f_k_04: {
    id: 'f_k_04',
    title: '庙心',
    art: 'ev_looming_death',
    loc: '庙心室',
    date: '1751年6月19日凌晨',
    first: ['world tide =8'],
    text: ['（待写）'],
    choices: [
      { text: '隔着墙说：饭给你留着', if: '!flag.t_kf4', effects: ['flag t_kf4', 'flag azhao_goodbye'], result: ['（待写）'], goto: 'f_k_04' },
      { text: '隔着墙说：你爹教我的剑，管用', if: '!flag.t_kf4', effects: ['flag t_kf4', 'flag azhao_goodbye'], result: ['（待写）'], goto: 'f_k_04' },
      { text: '隔着墙说：我在石头外面，没听见你喊我', if: '!flag.t_kf4', effects: ['flag t_kf4', 'flag azhao_goodbye'], result: ['（待写）'], goto: 'f_k_04' },
      { text: '一凿子砸下去', if: 'flag.t_kf4', effects: ['hp -5'], result: ['（待写）'], goto: 'end_k' },
      {
        text: '抱住庙心和他一起滚，拿庙心压住他',
        if: 'flag.t_kf4',
        check: { skill: 'athletics', dc: 15 },
        ok: { text: ['（待写）'], goto: 'end_k' },
        fail: { text: ['（待写）'], effects: ['hp -10'], goto: 'end_k' }
      },
      { text: '坐下，陪他坐十口气，再砸', if: 'flag.t_kf4', result: ['（待写）'], goto: 'end_k' },
      { text: '把他桌上那枝花塞进他爪子里，再砸', if: 'flag.t_kf4 && flag.r1_shi', result: ['（待写）'], goto: 'end_k' }
    ]
  },

  end_k: {
    id: 'end_k',
    title: '十二年',
    chapter: '结局 · 十二年',
    art: 'ev_high_temple_city',
    loc: '天楼城外',
    date: '1763年冬',
    first: ['flag fin_k', 'quest q_main done', 'quest q_keep done', 'quest q_temples done'],
    text: ['（待写）'],
    choices: [
      { text: '把名册留在城外，让他们自己翻', result: ['（待写）'], goto: 'end_k_b' },
      { text: '领着周大有进城找门牌', result: ['（待写）'], goto: 'end_k_b' },
      { text: '把灯放在两边中间，坐下来等天亮', result: ['（待写）'], goto: 'end_k_b' }
    ]
  },

  end_k_b: {
    id: 'end_k_b',
    title: '十二年',
    loc: '天楼城外',
    date: '1763年冬',
    text: ['（待写）'],
    ending: 'twelve_years'
  }
};
