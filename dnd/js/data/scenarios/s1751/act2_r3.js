export const SCENES = {
  a2s_01: {
    id: 'a2s_01',
    title: '三百头骡子',
    chapter: '第二幕 · 铁律 · 你管三百个拉炮的',
    art: 'load_12',
    loc: '圣岛城外龙令大营',
    date: '1751年3月25日',
    first: ['level 4', 'companion -baiwei', 'quest q_steel start', 'quest q_main stage 3', 'quest q_temples stage 3'],
    text: ['（待写）'],
    choices: [
      { text: '坐进泥里，跟他们吃同一锅饭', effects: ['flag s_ate_with_men'], result: ['（待写）'], goto: 'a2s_02' },
      { text: '抓住诺里科的手问她：你的手怎么跟我一样凉', effects: ['flag s_noriko_cold'], result: ['（待写）'], goto: 'a2s_02' },
      { text: '掏二十块钱，押自己活过三天', req: 'gold >= 20', reqText: '需要二十块钱', effects: ['gold -20'], result: ['（待写）'], goto: 'a2s_02' },
      {
        text: '套上挽具，跟最壮的那个对拉一根炮绳',
        if: 'origin != \'wuhyun\'',
        check: { skill: 'athletics', dc: 14 },
        ok: { text: ['（待写）'], goto: 'a2s_02' },
        fail: { text: ['（待写）'], effects: ['damage 1d4'], goto: 'a2s_02' }
      },
      { text: '接过罗大勺给你留的旧挽具，跟他们对拉炮绳', tag: '出身', if: 'origin == \'wuhyun\'', result: ['（待写）'], goto: 'a2s_02' }
    ]
  },

  a2s_02: {
    id: 'a2s_02',
    title: '十二门炮',
    art: 'ev_goblin_gunner',
    loc: '黑石岭炮台',
    date: '1751年3月25日夜',
    first: ['rest short'],
    text: ['（待写）'],
    choices: [
      {
        text: '把三百副挽具接成绳子，爬没人守的悬崖',
        if: '!flag.t_s22',
        check: { skill: 'athletics', dc: 13, adv: 'flag.s_ate_with_men' },
        ok: {
          text: ['（待写）'],
          combat: {
            title: '黑石岭炮台',
            intro: ['（待写）'],
            enemies: [{ id: 's1751_boxiu', name: '波休' }, { id: 'hobgoblin_legionary', n: 2, name: '叛军' }],
            allies: [{ id: 'man_at_arms', n: 2, name: '骡子营的人' }],
            specials: [
              {
                id: 'turn_gun',
                name: '把炮掉头',
                desc: '抱住炮尾，让炮口冲着他们自己',
                check: { skill: 'athletics', dc: 14, adv: 'class == \'artificer\'' },
                success: { text: '（待写）', dmgAll: '3d8', type: 'fire' },
                fail: { text: '（待写）' }
              }
            ],
            beats: [
              { when: 'round 1', applyFoes: { cond: 'stunned', turns: 1 }, text: ['（待写）'] },
              { when: 'foe:s1751_boxiu 50%', dmgParty: '1d8', dmgFoes: '2d8', type: 'fire', text: ['（待写）'] }
            ],
            fleeable: false,
            win: { effects: ['flag t_s22', 'flag s_guns_won'], text: ['（待写）'], goto: 'a2s_02' },
            lose: { effects: ['flag t_s22', 'hp -8'], text: ['（待写）'], goto: 'a2s_02' }
          }
        },
        fail: {
          text: ['（待写）'],
          effects: ['damage 1d8'],
          combat: {
            title: '黑石岭炮台',
            intro: ['（待写）'],
            enemies: [{ id: 's1751_boxiu', name: '波休' }, { id: 'hobgoblin_legionary', n: 2, name: '叛军' }],
            allies: [{ id: 'man_at_arms', n: 2, name: '骡子营的人' }],
            specials: [
              {
                id: 'turn_gun',
                name: '把炮掉头',
                desc: '抱住炮尾，让炮口冲着他们自己',
                check: { skill: 'athletics', dc: 14, adv: 'class == \'artificer\'' },
                success: { text: '（待写）', dmgAll: '3d8', type: 'fire' },
                fail: { text: '（待写）' }
              }
            ],
            beats: [{ when: 'foe:s1751_boxiu 50%', dmgParty: '1d8', dmgFoes: '2d8', type: 'fire', text: ['（待写）'] }],
            fleeable: false,
            win: { effects: ['flag t_s22', 'flag s_guns_won'], text: ['（待写）'], goto: 'a2s_02' },
            lose: { effects: ['flag t_s22', 'hp -8'], text: ['（待写）'], goto: 'a2s_02' }
          }
        }
      },
      {
        text: '让贝兰点着山下的茅房，拿烟熏他们',
        if: '!flag.t_s22',
        effects: ['damage 1d8'],
        result: ['（待写）'],
        combat: {
          title: '黑石岭炮台',
          intro: ['（待写）'],
          enemies: [{ id: 's1751_boxiu', name: '波休' }, { id: 'hobgoblin_legionary', n: 2, name: '叛军' }],
          allies: [{ id: 'man_at_arms', n: 2, name: '骡子营的人' }],
          specials: [
            {
              id: 'turn_gun',
              name: '把炮掉头',
              desc: '抱住炮尾，让炮口冲着他们自己',
              check: { skill: 'athletics', dc: 14, adv: 'class == \'artificer\'' },
              success: { text: '（待写）', dmgAll: '3d8', type: 'fire' },
              fail: { text: '（待写）' }
            }
          ],
          beats: [
            { when: 'round 1', applyFoes: { cond: 'stunned', turns: 1 }, text: ['（待写）'] },
            { when: 'foe:s1751_boxiu 50%', dmgParty: '1d8', dmgFoes: '2d8', type: 'fire', text: ['（待写）'] }
          ],
          fleeable: false,
          win: { effects: ['flag t_s22', 'flag s_guns_won'], text: ['（待写）'], goto: 'a2s_02' },
          lose: { effects: ['flag t_s22', 'hp -8'], text: ['（待写）'], goto: 'a2s_02' }
        }
      },
      {
        text: '举着白旗走上去：我来投降',
        if: '!flag.t_s22',
        check: { skill: 'deception', dc: 14 },
        ok: {
          text: ['（待写）'],
          combat: {
            title: '黑石岭炮台',
            intro: ['（待写）'],
            enemies: [{ id: 's1751_boxiu', name: '波休' }, { id: 'hobgoblin_legionary', n: 2, name: '叛军' }],
            allies: [{ id: 'man_at_arms', n: 2, name: '骡子营的人' }],
            specials: [
              {
                id: 'turn_gun',
                name: '把炮掉头',
                desc: '抱住炮尾，让炮口冲着他们自己',
                check: { skill: 'athletics', dc: 14, adv: 'class == \'artificer\'' },
                success: { text: '（待写）', dmgAll: '3d8', type: 'fire' },
                fail: { text: '（待写）' }
              }
            ],
            beats: [
              { when: 'round 1', applyFoes: { cond: 'stunned', turns: 1 }, text: ['（待写）'] },
              { when: 'foe:s1751_boxiu 50%', dmgParty: '1d8', dmgFoes: '2d8', type: 'fire', text: ['（待写）'] }
            ],
            fleeable: false,
            win: { effects: ['flag t_s22', 'flag s_guns_won'], text: ['（待写）'], goto: 'a2s_02' },
            lose: { effects: ['flag t_s22', 'hp -8'], text: ['（待写）'], goto: 'a2s_02' }
          }
        },
        fail: {
          text: ['（待写）'],
          effects: ['hp -8'],
          combat: {
            title: '黑石岭炮台',
            intro: ['（待写）'],
            enemies: [{ id: 's1751_boxiu', name: '波休' }, { id: 'hobgoblin_legionary', n: 2, name: '叛军' }],
            allies: [{ id: 'man_at_arms', n: 2, name: '骡子营的人' }],
            specials: [
              {
                id: 'turn_gun',
                name: '把炮掉头',
                desc: '抱住炮尾，让炮口冲着他们自己',
                check: { skill: 'athletics', dc: 14, adv: 'class == \'artificer\'' },
                success: { text: '（待写）', dmgAll: '3d8', type: 'fire' },
                fail: { text: '（待写）' }
              }
            ],
            beats: [{ when: 'foe:s1751_boxiu 50%', dmgParty: '1d8', dmgFoes: '2d8', type: 'fire', text: ['（待写）'] }],
            fleeable: false,
            win: { effects: ['flag t_s22', 'flag s_guns_won'], text: ['（待写）'], goto: 'a2s_02' },
            lose: { effects: ['flag t_s22', 'hp -8'], text: ['（待写）'], goto: 'a2s_02' }
          }
        }
      },
      {
        text: '摸进炮位，把十二根火绳全掐了',
        tag: '专长',
        if: '!flag.t_s22 && (class == \'rogue\' || class == \'ranger\' || class == \'monk\')',
        check: { skill: 'stealth', dc: 14 },
        ok: {
          text: ['（待写）'],
          combat: {
            title: '黑石岭炮台',
            intro: ['（待写）'],
            enemies: [{ id: 's1751_boxiu', name: '波休' }, { id: 'hobgoblin_legionary', n: 2, name: '叛军' }],
            allies: [{ id: 'man_at_arms', n: 2, name: '骡子营的人' }],
            specials: [
              {
                id: 'turn_gun',
                name: '把炮掉头',
                desc: '抱住炮尾，让炮口冲着他们自己',
                check: { skill: 'athletics', dc: 14, adv: 'class == \'artificer\'' },
                success: { text: '（待写）', dmgAll: '3d8', type: 'fire' },
                fail: { text: '（待写）' }
              }
            ],
            beats: [
              { when: 'round 1', applyFoes: { cond: 'stunned', turns: 1 }, text: ['（待写）'] },
              { when: 'foe:s1751_boxiu 50%', dmgParty: '1d8', dmgFoes: '2d8', type: 'fire', text: ['（待写）'] }
            ],
            fleeable: false,
            win: { effects: ['flag t_s22', 'flag s_guns_won'], text: ['（待写）'], goto: 'a2s_02' },
            lose: { effects: ['flag t_s22', 'hp -8'], text: ['（待写）'], goto: 'a2s_02' }
          }
        },
        fail: {
          text: ['（待写）'],
          combat: {
            title: '黑石岭炮台',
            intro: ['（待写）'],
            enemies: [{ id: 's1751_boxiu', name: '波休' }, { id: 'hobgoblin_legionary', n: 2, name: '叛军' }],
            allies: [{ id: 'man_at_arms', n: 2, name: '骡子营的人' }],
            specials: [
              {
                id: 'turn_gun',
                name: '把炮掉头',
                desc: '抱住炮尾，让炮口冲着他们自己',
                check: { skill: 'athletics', dc: 14, adv: 'class == \'artificer\'' },
                success: { text: '（待写）', dmgAll: '3d8', type: 'fire' },
                fail: { text: '（待写）' }
              }
            ],
            beats: [{ when: 'foe:s1751_boxiu 50%', dmgParty: '1d8', dmgFoes: '2d8', type: 'fire', text: ['（待写）'] }],
            fleeable: false,
            win: { effects: ['flag t_s22', 'flag s_guns_won'], text: ['（待写）'], goto: 'a2s_02' },
            lose: { effects: ['flag t_s22', 'hp -8'], text: ['（待写）'], goto: 'a2s_02' }
          }
        }
      },
      { text: '按住波休的伤口，留他一命', if: 'flag.t_s22 && flag.s_guns_won', effects: ['flag s_boxiu_lives'], result: ['（待写）'], goto: 'a2s_03' },
      { text: '转过身去，由着三百个人收拾他', if: 'flag.t_s22 && flag.s_guns_won', result: ['（待写）'], goto: 'a2s_03' },
      { text: '从人堆里爬起来，去看那十二门炮', if: 'flag.t_s22 && !flag.s_guns_won', result: ['（待写）'], goto: 'a2s_03' }
    ]
  },

  a2s_03: {
    id: 'a2s_03',
    title: '军法官',
    art: 'ev_fireball',
    loc: '圣岛城',
    date: '1751年4月2日',
    first: ['world folk +1', 'rest long'],
    text: ['（待写）'],
    shop: {
      name: '抄来的军需摊',
      blurb: '从贪官库里搬出来的东西，罗大勺坐在旁边收钱，收来的钱买米。',
      stock: [
        'healing_potion',
        'greater_healing_potion',
        'antidote',
        'bandage',
        'alchemist_fire',
        'longsword',
        'warhammer',
        'greatsword',
        'rapier',
        'longbow',
        'arquebus',
        'chain_mail',
        'breastplate',
        'half_plate',
        'shield',
        'wand',
        'holy_symbol'
      ]
    },
    choices: [
      {
        text: '撞开军需官冲进去，一起往外扔鞋',
        if: '!flag.t_s23',
        check: { skill: 'athletics', dc: 13 },
        ok: { text: ['（待写）'], goto: 'a2s_03', effects: ['flag t_s23'] },
        fail: { text: ['（待写）'], effects: ['flag t_s23', 'damage 1d8'], goto: 'a2s_03' }
      },
      { text: '站在窗户下面喊：都过来接鞋', if: '!flag.t_s23', effects: ['flag t_s23'], result: ['（待写）'], goto: 'a2s_03' },
      { text: '拿刀顶着军需官的脖子，叫他自己进去搬', if: '!flag.t_s23', effects: ['flag t_s23'], result: ['（待写）'], goto: 'a2s_03' },
      {
        text: '把井里的水全拽上来，浇在房顶上',
        tag: '专长',
        if: '!flag.t_s23 && (class == \'wizard\' || class == \'sorcerer\' || class == \'druid\')',
        effects: ['flag t_s23'],
        result: ['（待写）'],
        goto: 'a2s_03'
      },
      {
        text: '扯掉军需官嘴里的布，问他换俘的车怎么了',
        if: 'flag.t_s23 && !flag.t_s23b',
        check: { skill: 'intimidation', dc: 15 },
        ok: { text: ['（待写）'], effects: ['flag t_s23b'], goto: 'a2s_03' },
        fail: { text: ['（待写）'], effects: ['flag t_s23b'], goto: 'a2s_03' }
      },
      {
        text: '盖印，判丁阿谷三年苦役',
        if: 'flag.t_s23',
        effects: ['unflag s_thief_freed', 'flag s_thief_sent', 'rep dragon +1'],
        result: ['（待写）'],
        goto: 'a2s_04'
      },
      {
        text: '当众放了丁阿谷，自己掏钱赔那半袋米',
        if: 'flag.t_s23',
        req: 'gold >= 30',
        reqText: '需要三十块钱',
        effects: ['gold -30', 'unflag s_thief_sent', 'flag s_thief_freed'],
        result: ['（待写）'],
        goto: 'a2s_04'
      },
      {
        text: '放了丁阿谷，叫印报丧帖的那个贪官替他服苦役',
        tag: '出身',
        if: 'flag.t_s23 && origin == \'hunter\'',
        effects: ['unflag s_thief_sent', 'flag s_thief_freed', 'rep commons +1'],
        result: ['（待写）'],
        goto: 'a2s_04'
      },
      { text: '当场打二十棍，打完送回伤兵棚干活', if: 'flag.t_s23', effects: ['unflag s_thief_sent', 'flag s_thief_freed'], result: ['（待写）'], goto: 'a2s_04' }
    ]
  },

  a2s_04: {
    id: 'a2s_04',
    title: '三年到了吗',
    art: 'ev_priest_phantom',
    loc: '蓝巾府高庙，第七座',
    date: '1751年4月10日夜',
    first: ['level 5', 'world wards =2', 'item +s1751_article_nine', 'quest q_temples stage 4'],
    text: ['（待写）'],
    choices: [
      {
        text: '踹开庙门，去找那二十七个人',
        if: '!flag.t_s24a',
        result: ['（待写）'],
        combat: {
          title: '第七盏灯前面',
          intro: ['（待写）'],
          enemies: [{ id: 's1751_temple_soldier', n: 3, name: '庙兵' }, { id: 's1751_chain_acolyte', name: '守灯的信徒' }],
          specials: [
            {
              id: 'cut_chain',
              name: '砍断锁链',
              desc: '他拿锁链拖着灯里的人挡刀',
              check: { skill: 'athletics', dc: 13 },
              success: { text: '（待写）', dmgAll: '2d8' },
              fail: { text: '（待写）' }
            }
          ],
          beats: [{ when: 'foe:s1751_chain_acolyte 50%', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'a2s_04', effects: ['flag t_s24a'] },
          lose: { effects: ['flag t_s24a', 'hp -10'], text: ['（待写）'], goto: 'a2s_04' }
        }
      },
      { text: '告诉灯里的孩子：到了，回家', if: 'flag.t_s24a && !flag.t_s24b', effects: ['flag t_s24b'], result: ['（待写）'], goto: 'a2s_04' },
      { text: '告诉他：没到，是我害了你', if: 'flag.t_s24a && !flag.t_s24b', effects: ['flag t_s24b'], result: ['（待写）'], goto: 'a2s_04' },
      { text: '把手伸进石座里替他顶着，让他看一眼天', if: 'flag.t_s24a && !flag.t_s24b', effects: ['flag t_s24b', 'hp -8'], result: ['（待写）'], goto: 'a2s_04' },
      {
        text: '吊住他一口气',
        if: 'flag.t_s24a && !flag.t_s24b',
        check: { skill: 'medicine', dc: 15 },
        ok: { text: ['（待写）'], effects: ['flag t_s24b', 'world folk +1'], goto: 'a2s_04' },
        fail: { text: ['（待写）'], goto: 'a2s_04', effects: ['flag t_s24b'] }
      },
      { text: '现在就砸开牢门，放那二十六个人走', if: 'flag.t_s24b', effects: ['flag s_27_freed'], result: ['（待写）'], goto: 'a2s_05' },
      { text: '先不砸，揣着第九条回去问她', if: 'flag.t_s24b', result: ['（待写）'], goto: 'a2s_05' }
    ]
  },

  a2s_05: {
    id: 'a2s_05',
    title: '绞了浪费',
    art: 'ev_diverse_court',
    loc: '圣岛大营，军法庭',
    date: '1751年4月14日',
    first: ['companion -hansu', 'rep dragon -1'],
    text: ['（待写）'],
    choices: [
      { text: '把二十七双鞋一双一双摆在她桌上', effects: ['flag s_shoes_table'], result: ['（待写）'], goto: 'a2s_06' },
      { text: '问她：名单里有没有你自己', check: { skill: 'insight', dc: 15 }, ok: { text: ['（待写）'], goto: 'a2s_06' }, fail: { text: ['（待写）'], goto: 'a2s_06' } },
      {
        text: '拔刀架在她脖子上，叫他们放你走',
        check: { skill: 'sleight', dc: 15 },
        ok: { text: ['（待写）'], goto: 'a2s_06' },
        fail: { text: ['（待写）'], effects: ['hp -6'], goto: 'a2s_06' }
      },
      { text: '指着老营官说：你儿子回不来了', effects: ['hp -3'], result: ['（待写）'], goto: 'a2s_06' }
    ]
  },

  a2s_06: {
    id: 'a2s_06',
    title: '隔壁的皇帝',
    art: 'load_14',
    loc: '圣岛地牢',
    date: '1751年4月20日夜',
    first: ['flag s_named', 'codex s1751_harimar', 'quest q_main stage 4', 'quest q_steel stage 2', 'rest short'],
    text: ['（待写）'],
    choices: [
      { text: '冲牢头举起半个馒头，问墙那边：我拿的是什么', if: '!flag.t_s26', effects: ['flag t_s26', 'flag s_trial_lesson'], result: ['（待写）'], goto: 'a2s_06' },
      { text: '问他：一人一年是你写的，你自己坐了几年', if: '!flag.t_s26', effects: ['flag t_s26', 'flag s_trial_lesson'], result: ['（待写）'], goto: 'a2s_06' },
      { text: '念出灯律末尾的落款：诃利秣', if: '!flag.t_s26', effects: ['flag t_s26'], result: ['（待写）'], goto: 'a2s_06' },
      { text: '当面喊满三声诃利秣，把师父抢回来', if: 'flag.t_s26', effects: ['flag s_cen_out', 'hp -6'], result: ['（待写）'], goto: 'a2s_07' },
      { text: '不喊，叫他把师父的身子养好了再还你', if: 'flag.t_s26', result: ['（待写）'], goto: 'a2s_07' },
      { text: '问他：你就不怕我出去以后回来审你', if: 'flag.t_s26', result: ['（待写）'], goto: 'a2s_07' }
    ]
  },

  a2s_07: {
    id: 'a2s_07',
    title: '第八盏灯是谁',
    art: 'ev_sarhel_mengi_temple',
    loc: '朱阁高庙，第八座',
    date: '1751年4月28日',
    first: ['codex s1751_nine_lamps'],
    text: ['（待写）'],
    choices: [
      {
        text: '推开暗门，迎上守灯的石像',
        if: '!flag.t_s27',
        result: ['（待写）'],
        combat: {
          title: '朱阁地底',
          intro: ['（待写）'],
          enemies: [{ id: 's1751_chamber_guard', n: 2, name: '石像' }],
          specials: [
            {
              id: 'bad_floor',
              name: '把石像引到塌了的地板上',
              desc: '它追着你走，你知道哪块砖是空的',
              check: { skill: 'sleight', dc: 13, adv: 'flag.belan_map' },
              success: { text: '（待写）', dmgAll: '3d8' },
              fail: { text: '（待写）' }
            }
          ],
          beats: [{ when: 'foe 50%', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'a2s_07', effects: ['flag t_s27'] },
          lose: { effects: ['flag t_s27', 'hp -8'], text: ['（待写）'], goto: 'a2s_07' }
        }
      },
      { text: '冒充诺里科，握紧她的手：对，就你一个', if: 'flag.t_s27', effects: ['flag s_songli_shell', 'item +s1751_songli_shell'], result: ['（待写）'], goto: 'a2s_08' },
      {
        text: '告诉她：你认错人了，也有人替我坐了三年',
        if: 'flag.t_s27',
        effects: ['flag s_songli_shell', 'item +s1751_songli_shell'],
        result: ['（待写）'],
        goto: 'a2s_08'
      },
      { text: '告诉她：诺里科每年往庙里送九个人', if: 'flag.t_s27', effects: ['flag s_songli_shell', 'item +s1751_songli_shell'], result: ['（待写）'], goto: 'a2s_08' },
      {
        text: '什么也不答，硬把她抱出来',
        if: 'flag.t_s27',
        check: { skill: 'athletics', dc: 15 },
        ok: { text: ['（待写）'], effects: ['world tide +1'], goto: 'a2s_08' },
        fail: { text: ['（待写）'], effects: ['hp -4'], goto: 'a2s_08' }
      }
    ]
  },

  a2s_08: {
    id: 'a2s_08',
    title: '刀在你手里',
    art: 'ev_wex_precipice',
    loc: '朱阁庙门外',
    date: '1751年4月28日黄昏',
    text: ['（待写）'],
    choices: [
      { text: '真的割下去一寸', effects: ['flag s_cut_her', 'world tide +1'], result: ['（待写）'], goto: 'a2s_09' },
      { text: '把刀架到自己脖子上：六月十九你舍得缺一个吗', effects: ['hp -4'], result: ['（待写）'], goto: 'a2s_09' },
      {
        text: '把子弹壳放进她手心：松莉叫我还给你的',
        req: 'flag.s_songli_shell',
        reqText: '需要：松莉在朱阁地底交给你的那枚子弹壳',
        effects: ['flag s_shell_given', 'item -s1751_songli_shell'],
        result: ['（待写）'],
        goto: 'a2s_09'
      },
      {
        text: '把刀还给她：我回来替你干',
        check: { skill: 'deception', dc: 14 },
        ok: { text: ['（待写）'], goto: 'a2s_09' },
        fail: { text: ['（待写）'], effects: ['hp -3'], goto: 'a2s_09' }
      }
    ]
  },

  a2s_09: {
    id: 'a2s_09',
    title: '引信',
    art: 'ev_fireball',
    loc: '圣岛东桥',
    date: '1751年5月10日夜',
    first: ['world folk +1', 'quest q_hansu stage 2'],
    text: ['（待写）'],
    choices: [
      { text: '把自己的手也按上去，跟他一起攥', effects: ['hp -10', 'unflag hansu_hand', 'flag hand_shared'], result: ['（待写）'], goto: 'a2s_10' },
      { text: '冲上桥喊：桥要塌了，往两头跑', effects: ['unflag hand_shared', 'flag hansu_hand'], result: ['（待写）'], goto: 'a2s_10' },
      {
        text: '把桥墩下的火药桶一只一只推进河里',
        check: { skill: 'athletics', dc: 14 },
        ok: { text: ['（待写）'], effects: ['unflag hand_shared', 'flag hansu_hand'], goto: 'a2s_10' },
        fail: { text: ['（待写）'], effects: ['hp -5', 'unflag hand_shared', 'flag hansu_hand'], goto: 'a2s_10' }
      },
      {
        text: '抱住他的腰：你不用照办，我在这里',
        if: 'flag.love_hansu',
        effects: ['hp -10', 'unflag hansu_hand', 'flag hand_shared'],
        result: ['（待写）'],
        goto: 'a2s_10'
      }
    ]
  },

  a2s_10: {
    id: 'a2s_10',
    title: '帐子是我掀的',
    art: 'ev_the_heroine',
    loc: '圣岛大营校场',
    date: '1751年5月12日',
    first: ['companion +hansu'],
    text: ['（待写）'],
    choices: [
      { text: '对韩肃说：照办吧，我不怪你', if: '!flag.t_s210a', effects: ['flag t_s210a', 'approval hansu +1'], result: ['（待写）'], goto: 'a2s_10' },
      { text: '当着五万人问她：桥上有四千人，你知不知道', if: '!flag.t_s210a', effects: ['flag t_s210a', 'world folk +1'], result: ['（待写）'], goto: 'a2s_10' },
      { text: '朝她脚下吐一口血：来，你自己下来杀', if: '!flag.t_s210a', effects: ['flag t_s210a', 'hp -2'], result: ['（待写）'], goto: 'a2s_10' },
      {
        text: '告诉五万人：这七年，我是替谁拉的炮',
        tag: '出身',
        if: '!flag.t_s210a && origin == \'wuhyun\'',
        effects: ['flag t_s210a', 'rep dragon +1'],
        result: ['（待写）'],
        goto: 'a2s_10'
      },
      {
        text: '握住韩肃的手：账清了',
        if: 'flag.t_s210a',
        effects: ['unflag hansu_owed', 'flag hansu_forgiven', 'approval hansu +2'],
        result: ['（待写）'],
        combat: {
          title: '点将台',
          intro: ['（待写）'],
          enemies: [{ id: 'hobgoblin_banneret', name: '旗官' }, { id: 'hobgoblin_legionary', n: 2, name: '行刑的兵' }],
          allies: [{ id: 'man_at_arms', name: '老兵' }],
          specials: [
            {
              id: 'crowd',
              name: '冲台下喊：老元帅的兵，站出来',
              desc: '五万人里有人守过那顶帐子',
              check: { skill: 'persuasion', dc: 14, alt: ['intimidation'] },
              success: { text: '（待写）', applyAll: { cond: 'stunned', turns: 1 } },
              fail: { text: '（待写）' }
            }
          ],
          beats: [{ when: 'round 3', dmgFoes: '3d8', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'a2s_11' },
          lose: { effects: ['hp -8'], text: ['（待写）'], goto: 'a2s_11' }
        }
      },
      {
        text: '告诉韩肃：账还在，活着还',
        if: 'flag.t_s210a',
        effects: ['unflag hansu_forgiven', 'flag hansu_owed'],
        result: ['（待写）'],
        combat: {
          title: '点将台',
          intro: ['（待写）'],
          enemies: [{ id: 'hobgoblin_banneret', name: '旗官' }, { id: 'hobgoblin_legionary', n: 2, name: '行刑的兵' }],
          allies: [{ id: 'man_at_arms', name: '老兵' }],
          specials: [
            {
              id: 'crowd',
              name: '冲台下喊：老元帅的兵，站出来',
              desc: '五万人里有人守过那顶帐子',
              check: { skill: 'persuasion', dc: 14, alt: ['intimidation'] },
              success: { text: '（待写）', applyAll: { cond: 'stunned', turns: 1 } },
              fail: { text: '（待写）' }
            }
          ],
          beats: [{ when: 'round 3', dmgFoes: '3d8', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'a2s_11' },
          lose: { effects: ['hp -8'], text: ['（待写）'], goto: 'a2s_11' }
        }
      },
      {
        text: '一拳打掉他一颗牙，再把背后交给他',
        if: 'flag.t_s210a',
        effects: ['unflag hansu_owed', 'flag hansu_forgiven', 'approval hansu +1'],
        result: ['（待写）'],
        combat: {
          title: '点将台',
          intro: ['（待写）'],
          enemies: [{ id: 'hobgoblin_banneret', name: '旗官' }, { id: 'hobgoblin_legionary', n: 2, name: '行刑的兵' }],
          allies: [{ id: 'man_at_arms', name: '老兵' }],
          specials: [
            {
              id: 'crowd',
              name: '冲台下喊：老元帅的兵，站出来',
              desc: '五万人里有人守过那顶帐子',
              check: { skill: 'persuasion', dc: 14, alt: ['intimidation'] },
              success: { text: '（待写）', applyAll: { cond: 'stunned', turns: 1 } },
              fail: { text: '（待写）' }
            }
          ],
          beats: [{ when: 'round 3', dmgFoes: '3d8', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'a2s_11' },
          lose: { effects: ['hp -8'], text: ['（待写）'], goto: 'a2s_11' }
        }
      }
    ]
  },

  a2s_11: {
    id: 'a2s_11',
    title: '这次一门半',
    art: 'ev_elephants_and_peasants',
    loc: '圣岛城外的瓜棚',
    date: '1751年5月13日夜',
    first: ['item +s1751_ledger', 'rest short'],
    text: ['（待写）'],
    choices: [
      { text: '帮诺里科抬价：我会打仗，会写字，还死过一次', if: '!flag.t_s211', effects: ['flag t_s211'], result: ['（待写）'], goto: 'a2s_11' },
      { text: '往自己身上砍价：我手脚冰凉，掉水里还不沉', if: '!flag.t_s211', effects: ['flag t_s211'], result: ['（待写）'], goto: 'a2s_11' },
      { text: '提议：你们一人一半，把我劈了', if: '!flag.t_s211', effects: ['flag t_s211'], result: ['（待写）'], goto: 'a2s_11' },
      { text: '卖人要有契，上次你写过，这次也得写', tag: '出身', if: '!flag.t_s211 && origin == \'keeper\'', effects: ['flag t_s211'], result: ['（待写）'], goto: 'a2s_11' },
      { text: '坐在麻袋上叹一口气，叫满棚的秤一起翻', tag: '神', if: '!flag.t_s211 && is.god', effects: ['flag t_s211'], result: ['（待写）'], goto: 'a2s_11' },
      { text: '扑向陆承礼', if: 'flag.t_s211', effects: ['flag s_box', 'rep tianlou -1'], result: ['（待写）'], goto: 'a2s_12' },
      { text: '扑向诺里科', if: 'flag.t_s211', effects: ['flag s_box', 'rep dragon -1'], result: ['（待写）'], goto: 'a2s_12' },
      { text: '先抢那两门炮：你的身价，不能便宜了他们', if: 'flag.t_s211', effects: ['flag s_box', 'approval belan +1'], result: ['（待写）'], goto: 'a2s_12' }
    ]
  },

  a2s_12: {
    id: 'a2s_12',
    title: '四十五年的账',
    art: 'ev_leechmen_centipede',
    loc: '干了一半的河滩',
    date: '1751年5月20日夜',
    first: ['quest q_conspiracy stage 4'],
    text: ['（待写）'],
    choices: [
      {
        text: '扑上去揪住马尾巴',
        if: '!flag.t_s212',
        check: { skill: 'athletics', dc: 14 },
        ok: { text: ['（待写）'], goto: 'a2s_12', effects: ['flag t_s212'] },
        fail: { text: ['（待写）'], effects: ['flag t_s212', 'damage 1d8'], goto: 'a2s_12' }
      },
      { text: '喊罗大勺：放炮！', if: '!flag.t_s212', effects: ['flag t_s212'], result: ['（待写）'], goto: 'a2s_12' },
      {
        text: '射断缰绳',
        tag: '专长',
        if: '!flag.t_s212 && (class == \'ranger\' || item.shortbow || item.longbow || item.light_crossbow || item.heavy_crossbow || item.elven_longbow)',
        effects: ['flag t_s212'],
        result: ['（待写）'],
        goto: 'a2s_12'
      },
      {
        text: '问她：判我拉炮那天，你知不知道我冤枉',
        tag: '出身',
        if: '!flag.t_s212 && origin == \'wuhyun\'',
        effects: ['flag t_s212'],
        result: ['（待写）'],
        goto: 'a2s_12'
      },
      {
        text: '把手伸进火里，抢那一页',
        if: 'flag.t_s212',
        check: { skill: 'sleight', dc: 14 },
        ok: { text: ['（待写）'], effects: ['flag s_page_kept', 'rest long'], goto: 'a2s_13' },
        fail: { text: ['（待写）'], effects: ['rest long', 'hp -3'], goto: 'a2s_13' }
      },
      { text: '让她烧，一边看着火一边把整页背给她听', if: 'flag.t_s212', effects: ['flag s_page_kept', 'rest long', 'hp -5'], result: ['（待写）'], goto: 'a2s_13' },
      { text: '告诉她：松莉眼睛瞎了，还当你只烧她一个', if: 'flag.t_s212', effects: ['flag s_told_songli', 'rest long'], result: ['（待写）'], goto: 'a2s_13' },
      { text: '喊人把她绑起来', if: 'flag.t_s212', effects: ['rest long', 'rep dragon -1'], result: ['（待写）'], goto: 'a2s_13' }
    ]
  },

  a2s_13: {
    id: 'a2s_13',
    title: '桥门',
    art: 'ev_undead_army',
    loc: '圣岛桥',
    date: '1751年6月3日夜',
    text: ['（待写）'],
    choices: [
      {
        text: '踩着人梯爬上桥门去抓她',
        if: '!flag.t_s213a && flag.s_27_freed',
        check: { skill: 'athletics', dc: 16 },
        ok: {
          text: ['（待写）'],
          combat: {
            title: '桥门外的一夜',
            intro: ['（待写）'],
            enemies: [{ id: 's1751_faceless', n: 2, name: '无面者' }, { id: 's1751_temple_soldier', n: 3, name: '庙兵' }],
            allies: [{ id: 'man_at_arms', n: 3, name: '外圈的老兵' }],
            rounds: 5,
            roundsOutcome: 'win',
            specials: [{ id: 'cookpot', name: '掀翻罗大勺的粥锅，泼过去', desc: '一百斤滚粥，躲不开', success: { text: '（待写）', dmgAll: '2d8', type: 'fire' } }],
            beats: [{ when: 'round 3', dmgParty: '1d6', text: ['（待写）'] }, { when: 'round 5', text: ['（待写）'] }],
            fleeable: false,
            win: {
              text: ['（待写）'],
              goto: 'a2s_13',
              effects: ['flag t_s213a', 'level 6', 'world wards =1', 'world tide +2', 'rep dragon -2', 'quest q_temples stage 5']
            },
            lose: {
              effects: ['flag t_s213a', 'hp -10', 'level 6', 'world wards =1', 'world tide +2', 'rep dragon -2', 'quest q_temples stage 5'],
              text: ['（待写）'],
              goto: 'a2s_13'
            }
          }
        },
        fail: {
          text: ['（待写）'],
          effects: ['hp -6'],
          combat: {
            title: '桥门外的一夜',
            intro: ['（待写）'],
            enemies: [{ id: 's1751_faceless', n: 2, name: '无面者' }, { id: 's1751_temple_soldier', n: 3, name: '庙兵' }],
            allies: [{ id: 'man_at_arms', n: 3, name: '外圈的老兵' }],
            rounds: 5,
            roundsOutcome: 'win',
            specials: [{ id: 'cookpot', name: '掀翻罗大勺的粥锅，泼过去', desc: '一百斤滚粥，躲不开', success: { text: '（待写）', dmgAll: '2d8', type: 'fire' } }],
            beats: [{ when: 'round 3', dmgParty: '1d6', text: ['（待写）'] }, { when: 'round 5', text: ['（待写）'] }],
            fleeable: false,
            win: {
              text: ['（待写）'],
              goto: 'a2s_13',
              effects: ['flag t_s213a', 'level 6', 'world wards =1', 'world tide +2', 'rep dragon -2', 'quest q_temples stage 5']
            },
            lose: {
              effects: ['flag t_s213a', 'hp -10', 'level 6', 'world wards =1', 'world tide +2', 'rep dragon -2', 'quest q_temples stage 5'],
              text: ['（待写）'],
              goto: 'a2s_13'
            }
          }
        }
      },
      {
        text: '踩着人梯爬上桥门去抓她',
        if: '!flag.t_s213a && !flag.s_27_freed',
        check: { skill: 'athletics', dc: 16 },
        ok: {
          text: ['（待写）'],
          combat: {
            title: '桥门外的一夜',
            intro: ['（待写）'],
            enemies: [{ id: 's1751_faceless', n: 2, name: '无面者' }, { id: 's1751_temple_soldier', n: 4, name: '庙兵' }],
            allies: [{ id: 'man_at_arms', n: 3, name: '外圈的老兵' }],
            rounds: 5,
            roundsOutcome: 'win',
            specials: [{ id: 'cookpot', name: '掀翻罗大勺的粥锅，泼过去', desc: '一百斤滚粥，躲不开', success: { text: '（待写）', dmgAll: '2d8', type: 'fire' } }],
            beats: [{ when: 'round 3', dmgParty: '1d6', text: ['（待写）'] }, { when: 'round 5', text: ['（待写）'] }],
            fleeable: false,
            win: {
              text: ['（待写）'],
              goto: 'a2s_13',
              effects: ['flag t_s213a', 'level 6', 'world wards =1', 'world tide +2', 'rep dragon -2', 'quest q_temples stage 5']
            },
            lose: {
              effects: ['flag t_s213a', 'hp -10', 'level 6', 'world wards =1', 'world tide +2', 'rep dragon -2', 'quest q_temples stage 5'],
              text: ['（待写）'],
              goto: 'a2s_13'
            }
          }
        },
        fail: {
          text: ['（待写）'],
          effects: ['hp -6'],
          combat: {
            title: '桥门外的一夜',
            intro: ['（待写）'],
            enemies: [{ id: 's1751_faceless', n: 2, name: '无面者' }, { id: 's1751_temple_soldier', n: 4, name: '庙兵' }],
            allies: [{ id: 'man_at_arms', n: 3, name: '外圈的老兵' }],
            rounds: 5,
            roundsOutcome: 'win',
            specials: [{ id: 'cookpot', name: '掀翻罗大勺的粥锅，泼过去', desc: '一百斤滚粥，躲不开', success: { text: '（待写）', dmgAll: '2d8', type: 'fire' } }],
            beats: [{ when: 'round 3', dmgParty: '1d6', text: ['（待写）'] }, { when: 'round 5', text: ['（待写）'] }],
            fleeable: false,
            win: {
              text: ['（待写）'],
              goto: 'a2s_13',
              effects: ['flag t_s213a', 'level 6', 'world wards =1', 'world tide +2', 'rep dragon -2', 'quest q_temples stage 5']
            },
            lose: {
              effects: ['flag t_s213a', 'hp -10', 'level 6', 'world wards =1', 'world tide +2', 'rep dragon -2', 'quest q_temples stage 5'],
              text: ['（待写）'],
              goto: 'a2s_13'
            }
          }
        }
      },
      {
        text: '让老兵站外圈，拉炮的站里圈，背靠背',
        if: '!flag.t_s213a && flag.s_27_freed',
        result: ['（待写）'],
        combat: {
          title: '桥门外的一夜',
          intro: ['（待写）'],
          enemies: [{ id: 's1751_faceless', n: 2, name: '无面者' }, { id: 's1751_temple_soldier', n: 3, name: '庙兵' }],
          allies: [{ id: 'man_at_arms', n: 3, name: '外圈的老兵' }],
          rounds: 5,
          roundsOutcome: 'win',
          specials: [{ id: 'cookpot', name: '掀翻罗大勺的粥锅，泼过去', desc: '一百斤滚粥，躲不开', success: { text: '（待写）', dmgAll: '2d8', type: 'fire' } }],
          beats: [{ when: 'round 3', dmgParty: '1d6', text: ['（待写）'] }, { when: 'round 5', text: ['（待写）'] }],
          fleeable: false,
          win: {
            text: ['（待写）'],
            goto: 'a2s_13',
            effects: ['flag t_s213a', 'level 6', 'world wards =1', 'world tide +2', 'rep dragon -2', 'quest q_temples stage 5']
          },
          lose: {
            effects: ['flag t_s213a', 'hp -10', 'level 6', 'world wards =1', 'world tide +2', 'rep dragon -2', 'quest q_temples stage 5'],
            text: ['（待写）'],
            goto: 'a2s_13'
          }
        }
      },
      {
        text: '让老兵站外圈，拉炮的站里圈，背靠背',
        if: '!flag.t_s213a && !flag.s_27_freed',
        result: ['（待写）'],
        combat: {
          title: '桥门外的一夜',
          intro: ['（待写）'],
          enemies: [{ id: 's1751_faceless', n: 2, name: '无面者' }, { id: 's1751_temple_soldier', n: 4, name: '庙兵' }],
          allies: [{ id: 'man_at_arms', n: 3, name: '外圈的老兵' }],
          rounds: 5,
          roundsOutcome: 'win',
          specials: [{ id: 'cookpot', name: '掀翻罗大勺的粥锅，泼过去', desc: '一百斤滚粥，躲不开', success: { text: '（待写）', dmgAll: '2d8', type: 'fire' } }],
          beats: [{ when: 'round 3', dmgParty: '1d6', text: ['（待写）'] }, { when: 'round 5', text: ['（待写）'] }],
          fleeable: false,
          win: {
            text: ['（待写）'],
            goto: 'a2s_13',
            effects: ['flag t_s213a', 'level 6', 'world wards =1', 'world tide +2', 'rep dragon -2', 'quest q_temples stage 5']
          },
          lose: {
            effects: ['flag t_s213a', 'hp -10', 'level 6', 'world wards =1', 'world tide +2', 'rep dragon -2', 'quest q_temples stage 5'],
            text: ['（待写）'],
            goto: 'a2s_13'
          }
        }
      },
      {
        text: '叫波休带人去抢河滩',
        if: '!flag.t_s213a && flag.s_boxiu_lives',
        result: ['（待写）'],
        combat: {
          title: '桥门外的一夜',
          intro: ['（待写）'],
          enemies: [{ id: 's1751_faceless', n: 2, name: '无面者' }, { id: 's1751_temple_soldier', n: 2, name: '庙兵' }],
          allies: [{ id: 'man_at_arms', n: 3, name: '外圈的老兵' }],
          rounds: 5,
          roundsOutcome: 'win',
          specials: [{ id: 'cookpot', name: '掀翻罗大勺的粥锅，泼过去', desc: '一百斤滚粥，躲不开', success: { text: '（待写）', dmgAll: '2d8', type: 'fire' } }],
          beats: [{ when: 'round 3', dmgParty: '1d6', text: ['（待写）'] }, { when: 'round 5', text: ['（待写）'] }],
          fleeable: false,
          win: {
            text: ['（待写）'],
            goto: 'a2s_13',
            effects: ['flag t_s213a', 'level 6', 'world wards =1', 'world tide +2', 'rep dragon -2', 'quest q_temples stage 5']
          },
          lose: {
            effects: ['flag t_s213a', 'hp -10', 'level 6', 'world wards =1', 'world tide +2', 'rep dragon -2', 'quest q_temples stage 5'],
            text: ['（待写）'],
            goto: 'a2s_13'
          }
        }
      },
      {
        text: '把韩肃推回去，自己留下断后',
        if: 'flag.t_s213a && !flag.t_s213b',
        effects: ['flag t_s213b', 'hp -12', 'flag hansu_rear', 'approval hansu +2'],
        result: ['（待写）'],
        goto: 'a2s_13'
      },
      {
        text: '让韩肃留下',
        if: 'flag.t_s213a && !flag.t_s213b',
        effects: ['flag t_s213b', 'flag hansu_dead', 'companion -hansu'],
        result: ['（待写）'],
        goto: 'a2s_13'
      },
      {
        text: '打晕韩肃，绑在罗大勺背上拖走',
        if: 'flag.t_s213a && !flag.t_s213b',
        effects: ['flag t_s213b', 'approval hansu -1'],
        result: ['（待写）'],
        goto: 'a2s_13'
      },
      { text: '数一数，还剩谁', if: 'flag.t_s213b', result: ['（待写）'], goto: 'a3s_01' },
      {
        text: '倒在路边睡着，自己走回了鳝鱼田',
        tag: '换路',
        if: 'flag.t_s213b',
        effects: ['unflag rt_s', 'flag rt_k', 'flag crossed', 'rep dragon -1'],
        result: ['（待写）'],
        goto: 'a3k_01'
      },
      {
        text: '跳进河里，让雾接住你',
        tag: '换路',
        if: 'flag.t_s213b',
        effects: ['unflag rt_s', 'flag rt_r', 'flag crossed', 'rep dragon -1'],
        result: ['（待写）'],
        goto: 'a3r_01'
      },
      {
        text: '叫诺里科的军令，一道也传不下去',
        tag: '神',
        if: 'flag.t_s213b && is.god',
        effects: ['unflag gd_from_a1', 'unflag gd_from_a3', 'flag gd_from_a2'],
        result: ['（待写）'],
        goto: 'gd_s_01'
      },
      { text: '谁也不找了，带愿意走的人出海（故事到此结束）', tag: '出海', if: 'flag.t_s213b', effects: ['flag walked_away'], result: ['（待写）'], goto: 'end_away' }
    ]
  }
};
